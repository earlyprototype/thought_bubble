/**
 * Print & Material Editorial Themes (9)
 *
 * Light-mode editorial themes derived from the OKLCH Print & Material
 * colour system (wp-theme-tokens v6.5). Every light ground is strictly
 * pure achromatic white/grey (R === G === B) or cool-tinted (B >= R, G),
 * paired with WCAG AAA body ink (>= 12:1), AA accents (>= 4.5:1), and
 * Datawrapper-disciplined categorical, sequential, and diverging D3 scales.
 */

import type { ThemeTokens } from './types.js';

export type PrintMaterialThemeName =
  | 'obsidian_pine'
  | 'silver_clay'
  | 'swiss_carmine'
  | 'white_claret'
  | 'chalk_mulberry'
  | 'midnight_bronze'
  | 'civic_spruce'
  | 'lilac_cobalt'
  | 'glacier_lagoon';

/**
 * Obsidian & Pine - Studio White paper with deep obsidian ink and pine green
 */
export const obsidianPine: ThemeTokens = {
  id: 'obsidian_pine',
  name: 'Obsidian & Pine',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#FAFAFC',
    fg: '#0C0D10',
    accent: '#1A634C',
    muted: '#4E515C',
  },
  scales: {
    primary: ['#1A6647', '#47487C', '#8C2F3C', '#274F83', '#86502D'],
    sequential: ['#FFFFFF', '#EDF7F2', '#DFF0E8', '#ABC7BB', '#78A08F', '#457A66', '#03553F', '#07352A', '#0C0D10'],
    diverging: ['#9E333F', '#AE5963', '#BF7F88', '#CFA5AC', '#E0CBD1', '#F0F1F5', '#C5D5D3', '#9AB8B1', '#709C90', '#457F6E', '#1A634C'],
  },
  semantic: {
    success: '#1A634C',
    warning: '#854F20',
    error: '#9E333F',
    info: '#2E4E7E',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#DCDFE6',
    shadow: 'rgba(12, 13, 16, 0.08)',
    textSecondary: '#4E515C',
  },
  typography: {
    display: {
      family: 'Plus Jakarta Sans',
      fallback: 'Inter, system-ui, sans-serif',
      weights: '600;700',
    },
    body: {
      family: 'Inter',
      fallback: 'system-ui, sans-serif',
      weights: '300;400;500;600',
    },
    mono: {
      family: 'Geist Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Silver & Clay - Brushed Silver hardware chassis with muted terracotta signal
 */
export const silverClay: ThemeTokens = {
  id: 'silver_clay',
  name: 'Silver & Clay',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#F2F3F5',
    fg: '#16171A',
    accent: '#933E29',
    muted: '#50545E',
  },
  scales: {
    primary: ['#8F3C2A', '#2A6143', '#354D80', '#6A3D67', '#85502B'],
    sequential: ['#FFFFFF', '#FBF2EF', '#F8E7E2', '#DBB6AC', '#BC8678', '#9C5846', '#7B2813', '#4E2016', '#16171A'],
    diverging: ['#9F3629', '#AD5A50', '#BC7E78', '#CAA19F', '#D9C5C7', '#E7E9EE', '#C0CDCD', '#9AB1AB', '#73968A', '#4D7A68', '#265E47'],
  },
  semantic: {
    success: '#265E47',
    warning: '#865029',
    error: '#9F3629',
    info: '#314E73',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#CBD0D9',
    shadow: 'rgba(22, 23, 26, 0.08)',
    textSecondary: '#50545E',
  },
  typography: {
    display: {
      family: 'Albert Sans',
      fallback: 'system-ui, sans-serif',
      weights: '250;400;700',
    },
    body: {
      family: 'Albert Sans',
      fallback: 'system-ui, sans-serif',
      weights: '400;500;600',
    },
    mono: {
      family: 'Fira Code',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Swiss Carmine - Pure white Zurich poster sheet with architectural black rules and carmine accent
 */
export const swissCarmine: ThemeTokens = {
  id: 'swiss_carmine',
  name: 'Swiss Carmine',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#FFFFFF',
    fg: '#0D0D0F',
    accent: '#9C3133',
    muted: '#4C4C54',
  },
  scales: {
    primary: ['#912832', '#244B83', '#24603E', '#653B6F', '#884E2B'],
    sequential: ['#FFFFFF', '#FBF1F1', '#F8E6E5', '#DEB3B0', '#C2817D', '#A4504E', '#84171F', '#4E1218', '#0D0D0F'],
    diverging: ['#9F3436', '#B05A5C', '#C18083', '#D1A7A9', '#E2CDD0', '#F3F3F6', '#C9D5D2', '#9EB7AE', '#749A8B', '#497C67', '#1F5E43'],
  },
  semantic: {
    success: '#1F5E43',
    warning: '#874B2A',
    error: '#9F3436',
    info: '#23477A',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#1B1B1F',
    shadow: 'rgba(13, 13, 15, 0.08)',
    textSecondary: '#4C4C54',
  },
  typography: {
    display: {
      family: 'Plus Jakarta Sans',
      fallback: 'Helvetica Neue, Arial, sans-serif',
      weights: '800;900',
    },
    body: {
      family: 'Inter',
      fallback: 'Helvetica Neue, sans-serif',
      weights: '400;500;700',
    },
    mono: {
      family: 'Geist Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * White & Claret - Editorial broadsheet white with Newsreader serif and claret red
 */
export const whiteClaret: ThemeTokens = {
  id: 'white_claret',
  name: 'White & Claret',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#FFFFFF',
    fg: '#19181F',
    accent: '#872745',
    muted: '#545261',
  },
  scales: {
    primary: ['#7E2C50', '#2A5F3E', '#2F4B81', '#5B4278', '#8B4630'],
    sequential: ['#FFFFFF', '#FBF1F3', '#F8E6E9', '#DCB3BB', '#BE828E', '#9F5164', '#7D1D3D', '#501B30', '#19181F'],
    diverging: ['#94283B', '#A75161', '#BA7A86', '#CEA2AC', '#E1CBD1', '#F4F4F7', '#CAD6D4', '#A1B8B1', '#77998D', '#4E7B6A', '#245D47'],
  },
  semantic: {
    success: '#245D47',
    warning: '#824B24',
    error: '#94283B',
    info: '#304878',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#D7D8DF',
    shadow: 'rgba(25, 24, 31, 0.08)',
    textSecondary: '#545261',
  },
  typography: {
    display: {
      family: 'Newsreader',
      fallback: 'Georgia, serif',
      weights: '300;500;600',
    },
    body: {
      family: 'STIX Two Text',
      fallback: 'Georgia, serif',
      weights: '400;500;600',
    },
    mono: {
      family: 'IBM Plex Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Chalk & Mulberry - Crisp editorial white with Fraunces display and deep mulberry plum
 */
export const chalkMulberry: ThemeTokens = {
  id: 'chalk_mulberry',
  name: 'Chalk & Mulberry',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#FFFFFF',
    fg: '#1A1722',
    accent: '#6E2E68',
    muted: '#554E63',
  },
  scales: {
    primary: ['#69346B', '#206055', '#8B303C', '#2D4D83', '#864D28'],
    sequential: ['#F9F9FC', '#F6EFF6', '#F4E7F1', '#D1B5CD', '#AF86A9', '#8D5886', '#6A2A64', '#462146', '#1A1722'],
    diverging: ['#962C3E', '#A85363', '#BA7A88', '#CDA2AC', '#DFC9D1', '#F1F0F6', '#D7C9DA', '#BDA2BD', '#A27CA1', '#885584', '#6E2E68'],
  },
  semantic: {
    success: '#1F6055',
    warning: '#874A22',
    error: '#962C3E',
    info: '#344C7A',
  },
  ui: {
    surface: '#F9F9FC',
    border: '#D5D4E0',
    shadow: 'rgba(26, 23, 34, 0.08)',
    textSecondary: '#554E63',
  },
  typography: {
    display: {
      family: 'Fraunces',
      fallback: 'Georgia, serif',
      weights: '500;650;700',
    },
    body: {
      family: 'Inter',
      fallback: 'system-ui, sans-serif',
      weights: '300;400;500;600',
    },
    mono: {
      family: 'Geist Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Midnight & Bronze - Cool Platinum surface with midnight navy ink and cobalt/bronze palette
 */
export const midnightBronze: ThemeTokens = {
  id: 'midnight_bronze',
  name: 'Midnight & Bronze',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#F3F5F9',
    fg: '#101B30',
    accent: '#1E3F7A',
    muted: '#48546E',
  },
  scales: {
    primary: ['#234588', '#874D23', '#1C6046', '#85303B', '#693C6B'],
    sequential: ['#FFFFFF', '#F0F5FC', '#E4ECF9', '#B0C0DB', '#7F96BD', '#506D9F', '#244581', '#1B325D', '#101B30'],
    diverging: ['#962D3B', '#A65360', '#B67985', '#C7A0AA', '#D7C6CF', '#E7ECF4', '#BFC9DC', '#97A7C3', '#6E84AB', '#466292', '#1E3F7A'],
  },
  semantic: {
    success: '#1F5E4C',
    warning: '#8A5624',
    error: '#962D3B',
    info: '#1E3F7A',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#CBD4E3',
    shadow: 'rgba(16, 27, 48, 0.08)',
    textSecondary: '#48546E',
  },
  typography: {
    display: {
      family: 'Mona Sans',
      fallback: 'system-ui, sans-serif',
      weights: '700;800',
    },
    body: {
      family: 'Instrument Sans',
      fallback: 'Inter, system-ui, sans-serif',
      weights: '400;500;600',
    },
    mono: {
      family: 'IBM Plex Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Civic Spruce - Civic Stone ground with statutory black-slate ink and spruce green
 */
export const civicSpruce: ThemeTokens = {
  id: 'civic_spruce',
  name: 'Civic Spruce',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#F4F5F7',
    fg: '#12161A',
    accent: '#1E5942',
    muted: '#49515A',
  },
  scales: {
    primary: ['#225D3C', '#2A4D81', '#8B2D37', '#594174', '#864D28'],
    sequential: ['#FFFFFF', '#EEF7F2', '#E0F0E8', '#ADC6BA', '#7B9F8E', '#4B7864', '#18543D', '#15382D', '#12161A'],
    diverging: ['#9B3038', '#AB565D', '#BB7B81', '#CAA1A6', '#DAC6CA', '#EAECEF', '#C1CFCC', '#98B1AA', '#709487', '#477665', '#1E5942'],
  },
  semantic: {
    success: '#1E5942',
    warning: '#855128',
    error: '#9B3038',
    info: '#2A4A75',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#C5CBD2',
    shadow: 'rgba(18, 22, 26, 0.08)',
    textSecondary: '#49515A',
  },
  typography: {
    display: {
      family: 'Inter',
      fallback: 'Helvetica Neue, Arial, sans-serif',
      weights: '700;800;900',
    },
    body: {
      family: 'Inter',
      fallback: 'Helvetica Neue, Arial, sans-serif',
      weights: '300;400;600;700',
    },
    mono: {
      family: 'IBM Plex Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Lilac & Cobalt - Studio Lilac risograph sheet with indigo-black ink and cobalt accent
 */
export const lilacCobalt: ThemeTokens = {
  id: 'lilac_cobalt',
  name: 'Lilac & Cobalt',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#F5F3FA',
    fg: '#161426',
    accent: '#34468C',
    muted: '#4E486B',
  },
  scales: {
    primary: ['#38468D', '#25624D', '#923339', '#78365F', '#874F28'],
    sequential: ['#FFFFFF', '#F1F4FC', '#E6EBF9', '#B4BFDD', '#8494C0', '#586AA4', '#304186', '#242D5B', '#161426'],
    diverging: ['#A83C47', '#B55E6A', '#C2808D', '#D0A2AF', '#DDC4D2', '#EAE6F5', '#C6C6E0', '#A1A6CB', '#7D86B6', '#5866A1', '#34468C'],
  },
  semantic: {
    success: '#1E6655',
    warning: '#8A4E21',
    error: '#A83C47',
    info: '#34468C',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#221E33',
    shadow: 'rgba(22, 20, 38, 0.08)',
    textSecondary: '#4E486B',
  },
  typography: {
    display: {
      family: 'Space Grotesk',
      fallback: 'system-ui, sans-serif',
      weights: '300;600;700',
    },
    body: {
      family: 'Space Grotesk',
      fallback: 'Inter, system-ui, sans-serif',
      weights: '400;500;700',
    },
    mono: {
      family: 'Geist Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

/**
 * Glacier & Lagoon - Nordic Glacier Mist paper with fjord slate ink and lagoon teal
 */
export const glacierLagoon: ThemeTokens = {
  id: 'glacier_lagoon',
  name: 'Glacier & Lagoon',
  category: 'editorial',
  mode: 'light',
  core: {
    bg: '#EFF4F9',
    fg: '#112433',
    accent: '#1D5E73',
    muted: '#486073',
  },
  scales: {
    primary: ['#27606C', '#7D3659', '#1D634B', '#374D84', '#894732'],
    sequential: ['#FFFFFF', '#EDF6FA', '#DEEEF5', '#A9C4CF', '#779CAA', '#457587', '#075064', '#0C3C4E', '#112433'],
    diverging: ['#99334B', '#A8586D', '#B77D8F', '#C5A2B1', '#D4C7D3', '#E3ECF5', '#BBD0DB', '#94B3C1', '#6C97A7', '#457A8D', '#1D5E73'],
  },
  semantic: {
    success: '#1D6356',
    warning: '#854F24',
    error: '#99334B',
    info: '#215A82',
  },
  ui: {
    surface: '#FFFFFF',
    border: '#CDDEEC',
    shadow: 'rgba(17, 36, 51, 0.08)',
    textSecondary: '#486073',
  },
  typography: {
    display: {
      family: 'DM Sans',
      fallback: 'system-ui, sans-serif',
      weights: '200;600;700',
    },
    body: {
      family: 'DM Sans',
      fallback: 'system-ui, sans-serif',
      weights: '400;500;600',
    },
    mono: {
      family: 'Geist Mono',
      fallback: 'ui-monospace, monospace',
      weights: '400;600',
    },
    googleFontsUrl: null,
  },
};

export const printMaterialThemes: Record<PrintMaterialThemeName, ThemeTokens> = {
  obsidian_pine: obsidianPine,
  silver_clay: silverClay,
  swiss_carmine: swissCarmine,
  white_claret: whiteClaret,
  chalk_mulberry: chalkMulberry,
  midnight_bronze: midnightBronze,
  civic_spruce: civicSpruce,
  lilac_cobalt: lilacCobalt,
  glacier_lagoon: glacierLagoon,
};
