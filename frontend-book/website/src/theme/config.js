// ./src/theme/config.js - Theme configuration for Physical AI & Humanoid Robotics Textbook

export const themeConfig = {
  // Color configurations
  colors: {
    primary: {
      main: '#1a73e8',
      light: '#4d96ff',
      dark: '#1967d2',
      contrastText: '#fff',
    },
    secondary: {
      main: '#34a853',
      light: '#6bc986',
      dark: '#137333',
      contrastText: '#fff',
    },
    accent: {
      main: '#fbbc04',
      light: '#fdd65c',
      dark: '#f29902',
      contrastText: '#000',
    },
  },

  // Typography configurations
  typography: {
    fontFamily: [
      'Inter',
      'system-ui',
      '-apple-system',
      'Segoe UI',
      'Roboto',
      'Ubuntu',
      'Cantarell',
      'Noto Sans',
      'sans-serif',
    ].join(','),
    fontFamilyMonospace: [
      'Fira Code',
      'Consolas',
      'Monaco',
      'Andale Mono',
      'Ubuntu Mono',
      'monospace',
    ].join(','),
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
    },
    lineHeight: {
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
    },
  },

  // Spacing configurations
  spacing: {
    unit: 4, // 4px base unit
    xs: '0.25rem', // 4px
    sm: '0.5rem',  // 8px
    md: '1rem',    // 16px
    lg: '1.5rem',  // 24px
    xl: '2rem',    // 32px
    '2xl': '3rem', // 48px
  },

  // Breakpoint configurations
  breakpoints: {
    xs: '0px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },

  // Component configurations
  components: {
    ModuleCard: {
      colorSchemes: {
        primary: 'var(--module-color-1)',
        secondary: 'var(--module-color-2)',
        accent: 'var(--module-color-3)',
      },
    },
    ChapterCard: {
      difficultyColors: {
        beginner: 'var(--ifm-color-success)',
        intermediate: 'var(--ifm-color-warning)',
        advanced: 'var(--ifm-color-danger)',
      },
    },
  },

  // Responsive configurations
  responsive: {
    mobileFirst: true,
    touchTargetSize: '44px', // Minimum touch target size for accessibility
  },

  // Accessibility configurations
  accessibility: {
    highContrast: true,
    reducedMotion: true,
    screenReaderSupport: true,
  },
};

export default themeConfig;