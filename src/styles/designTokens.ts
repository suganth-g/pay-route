export const designTokens = {
  colors: {
    primary: {
      main: '#4f46e5',
      hover: '#4338ca',
      light: '#eef2ff',
    },
    secondary: {
      main: '#243b53',
      muted: '#627d98',
    },
    background: {
      canvas: '#f8fafc',
      card: '#ffffff',
      subtle: '#f1f5f9',
      border: '#e2e8f0',
    },
    text: {
      primary: '#102a43',
      secondary: '#486581',
      muted: '#829ab1',
    },
    status: {
      success: '#059669',
      failed: '#dc2626',
      pending: '#d97706',
      unknown: '#d97706',
    },
  },
  radii: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },
  shadows: {
    card: '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
    dropdown: '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
  },
  typography: {
    fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
  },
  spacing: {
    pagePadding: '1.5rem',
    cardPadding: '1.25rem',
    sectionGap: '1.5rem',
  },
} as const
