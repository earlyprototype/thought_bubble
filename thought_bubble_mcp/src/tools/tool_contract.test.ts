import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { Ajv2020 } from 'ajv/dist/2020.js';
import { server } from '../server.js';
import { afterAll, beforeAll, expect, it, vi } from 'vitest';

const client = new Client({ name: 'tool-contract-test', version: '1' });
let workspace: string;

beforeAll(async () => {
  workspace = await mkdtemp(path.join(tmpdir(), 'thought-bubble-'));
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);
});

afterAll(async () => {
  await client.close();
  await server.close();
  vi.unstubAllEnvs();
  if (workspace) await rm(workspace, { recursive: true, force: true });
});

it('advertises when to call each tool and what to do with its result', async () => {
  const { tools } = await client.listTools();
  const descriptions = Object.fromEntries(tools.map(tool => [tool.name, tool.description]));
  expect(Object.keys(descriptions).sort()).toEqual([
    'analyze_content', 'generate_mermaid_prompt', 'generate_visualization', 'get_design_guide', 'list_themes',
  ]);
  for (const description of Object.values(descriptions)) {
    expect(description).toMatch(/^Use this when/i);
    expect(description).toMatch(/^RETURNS: .+/m);
  }
  expect(descriptions.analyze_content).toMatch(/RETURNS: .*prompt/i);
  expect(descriptions.analyze_content).toContain('generate_visualization');
  expect(descriptions.analyze_content).toContain('selectedSystems');
  expect(descriptions.generate_visualization).toContain('analyze_content');
  expect(descriptions.generate_visualization).toContain('mermaidCode');
  expect(descriptions.generate_visualization).toContain('chartData');
  expect(descriptions.generate_visualization).toContain('test_outputs/visualization_<timestamp>.html');
  for (const stat of ['theme', 'layout', 'sections processed', 'successful renders before layout', 'file size']) {
    expect(descriptions.generate_visualization?.toLowerCase()).toContain(stat);
  }
});

it('publishes required inputs and chart field guidance to the client', async () => {
  const { tools } = await client.listTools();
  const schemas = Object.fromEntries(tools.map(tool => [tool.name, tool.inputSchema]));
  expect(schemas.analyze_content.required).toEqual(['content']);
  expect(schemas.generate_visualization.required).toEqual(['selectedSystems']);
  expect(schemas.generate_visualization.properties).toMatchObject({
    content: { type: 'string' },
    theme: { default: 'tokyo_night', description: expect.stringContaining('dracula') },
    layout: { description: expect.stringContaining('magazine') },
  });
  expect(schemas.generate_visualization.properties?.selectedSystems).toMatchObject({
    items: { properties: {
      mermaidCode: { description: expect.stringMatching(/flowchart/i) },
      chartData: { description: expect.stringMatching(/bar/i) },
      chartOptions: { properties: {
        title: { description: expect.stringMatching(/SVG.*caption.*layout/is) },
        xLabel: { description: expect.stringMatching(/axis/i) },
        yLabel: { description: expect.stringMatching(/axis/i) },
      } },
    } },
  });
});

it('compiles every published input schema with a JSON Schema 2020-12 validator', async () => {
  const ajv = new Ajv2020();
  const { tools } = await client.listTools();
  for (const tool of tools) {
    expect.soft(() => ajv.compile(tool.inputSchema), tool.name).not.toThrow();
  }
});

it.each([
  { options: {}, layout: 'sidebar' },
  { options: { navigationStyle: 'minimal' }, layout: 'minimal' },
])('writes the HTML file and reports its $layout layout with source text omitted', async ({ options, layout }) => {
  const outputWorkspace = path.join(workspace, layout);
  vi.stubEnv('THOUGHT_BUBBLE_WORKSPACE', outputWorkspace);
  const result = await client.callTool({
    name: 'generate_visualization',
    arguments: { ...options, selectedSystems: [{
      id: 1, title: 'Orders', description: 'Orders by month', diagramType: 'bar',
      chartData: [{ label: 'May', value: 4 }],
      chartOptions: { title: 'Monthly order count' },
    }] },
  });
  const dir = path.join(outputWorkspace, 'test_outputs');
  const files = await readdir(dir);
  expect(files).toEqual([expect.stringMatching(/^visualization_\d+\.html$/)]);
  const filename = path.join(dir, files[0]);
  const html = await readFile(filename, 'utf8');
  expect(html).toContain('>Monthly order count</text>');
  expect(html).toContain('<svg');
  expect(html).toContain(`class="layout-${layout}`);
  expect(result.content).toEqual([{ type: 'text', text: expect.stringContaining(`File: ${filename}`) }]);
  for (const stat of ['Theme: Tokyo Night', `Layout: ${layout}`, 'Sections processed: 1', 'Successful renders before layout: 1',
    `File size: ${(Buffer.byteLength(html) / 1024).toFixed(1)} KB`]) {
    expect(result.content).toMatchObject([{ text: expect.stringContaining(stat) }]);
  }
});

it('reports both renders before the scorecard picks its single overall metric', async () => {
  const outputWorkspace = path.join(workspace, 'scorecard');
  vi.stubEnv('THOUGHT_BUBBLE_WORKSPACE', outputWorkspace);
  const result = await client.callTool({
    name: 'generate_visualization',
    arguments: {
      layout: 'scorecard',
      selectedSystems: ['Order volume', 'Return volume'].map((title, i) => ({
        id: i + 1, title, description: 'Monthly total', role: 'metric', diagramType: 'bar',
        chartData: [{ label: 'May', value: 4 }],
      })),
    },
  });
  const dir = path.join(outputWorkspace, 'test_outputs');
  const [filename] = await readdir(dir);
  const html = await readFile(path.join(dir, filename), 'utf8');
  expect(html).toContain('Order volume');
  expect(html).not.toContain('Return volume');
  expect(html.match(/<svg\b/g)).toHaveLength(1);
  expect(result.content).toMatchObject([{ text: expect.stringContaining('Sections processed: 2') }]);
  expect(result.content).toMatchObject([{ text: expect.stringContaining('Successful renders before layout: 2') }]);
});

it('labels selected Mermaid sections with their original analysis IDs', async () => {
  const result = await client.callTool({
    name: 'generate_mermaid_prompt',
    arguments: {
      content: 'Orders are submitted and refunds are reviewed.',
      selectedSystems: [
        { id: 2, title: 'Order submission', description: 'Submit an order', diagramType: 'sequence' },
        { id: 5, title: 'Refund review', description: 'Review a refund', diagramType: 'flowchart' },
      ],
    },
  });
  expect(result.content).toMatchObject([{ text: expect.stringMatching(/^2\. Order submission \(/m) }]);
  expect(result.content).toMatchObject([{ text: expect.stringMatching(/^5\. Refund review \(/m) }]);
});

it('lists Print & Material themes and generates visualizations with them', async () => {
  const listRes = await client.callTool({ name: 'list_themes', arguments: {} });
  const listText = (listRes.content as Array<{ type: string; text: string }>)[0]?.text ?? '';
  expect(listText).toContain('Print & Material Themes (9)');
  for (const id of [
    'obsidian_pine', 'silver_clay', 'swiss_carmine', 'white_claret',
    'chalk_mulberry', 'midnight_bronze', 'civic_spruce', 'lilac_cobalt', 'glacier_lagoon',
  ]) {
    expect(listText).toContain(`(${id})`);
  }

  const outDir = path.join(workspace, 'editorial-theme');
  vi.stubEnv('THOUGHT_BUBBLE_WORKSPACE', outDir);
  const visRes = await client.callTool({
    name: 'generate_visualization',
    arguments: {
      theme: 'midnight_bronze',
      layout: 'report',
      selectedSystems: [{
        id: 1,
        title: 'Settlement Architecture',
        description: 'Replay pipeline',
        diagramType: 'flowchart',
        mermaidCode: 'flowchart LR\n  A[Ingress] --> B[Ledger]\n  B --> C[Guard]',
      }],
    },
  });
  expect(visRes.content).toMatchObject([{ text: expect.stringContaining('Theme: Midnight & Bronze') }]);
  const dir = path.join(outDir, 'test_outputs');
  const [filename] = await readdir(dir);
  const html = await readFile(path.join(dir, filename), 'utf8');
  expect(html).toContain('data-theme="midnight_bronze"');
  expect(html).toContain('<optgroup label="Print & Material">');
});
