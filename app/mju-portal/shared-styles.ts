// Shared portal styling for institutional consistency
export const colors = {
  primary: '#1e40af',
  primaryDark: '#1e3a8a',
  primaryLight: '#3b82f6',
  accent: '#059669',
  surface: '#f8fafc',
  surfaceDark: '#0a0e27',
  text: '#1f2937',
  textLight: '#6b7280',
  border: '#e5e7eb',
  borderDark: '#374151',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  white: '#ffffff',
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
};

export const typography = {
  fontFamily: "'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', sans-serif",
  h1: {
    fontSize: '2.5rem',
    fontWeight: 800,
    letterSpacing: '-1px',
    marginBottom: '1.5rem',
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 700,
    marginBottom: '1rem',
  },
  h3: {
    fontSize: '1.25rem',
    fontWeight: 600,
    marginBottom: '0.75rem',
  },
  body: {
    fontSize: '1rem',
    fontWeight: 400,
    lineHeight: 1.6,
  },
  small: {
    fontSize: '0.875rem',
    fontWeight: 400,
  },
};

export const components = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${spacing.lg} ${spacing.md}`,
  },
  card: {
    background: colors.white,
    border: `1px solid ${colors.border}`,
    borderRadius: '12px',
    padding: spacing.lg,
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  },
  button: {
    padding: `${spacing.sm} ${spacing.md}`,
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: 600,
    transition: 'all 0.2s ease',
  },
  input: {
    padding: `${spacing.sm} ${spacing.md}`,
    borderRadius: '8px',
    border: `1px solid ${colors.border}`,
    fontSize: '1rem',
    fontFamily: typography.fontFamily,
    transition: 'all 0.2s ease',
  },
};

export const getCSSVariables = () => `
  :root {
    --primary: ${colors.primary};
    --primary-dark: ${colors.primaryDark};
    --primary-light: ${colors.primaryLight};
    --accent: ${colors.accent};
    --surface: ${colors.surface};
    --surface-dark: ${colors.surfaceDark};
    --text: ${colors.text};
    --text-light: ${colors.textLight};
    --border: ${colors.border};
    --border-dark: ${colors.borderDark};
    --success: ${colors.success};
    --white: ${colors.white};
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    font-family: ${typography.fontFamily};
    color: ${colors.text};
    background: ${colors.white};
  }

  a {
    color: ${colors.primary};
    text-decoration: none;
    transition: color 0.2s ease;
  }

  a:hover {
    color: ${colors.accent};
  }

  .btn {
    ${Object.entries(components.button)
      .map(([key, val]) => {
        if (typeof val === 'string') return `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${val};`;
        return '';
      })
      .join('\n')}
  }

  .btn-primary {
    background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%);
    color: ${colors.white};
  }

  .btn-primary:hover {
    background: linear-gradient(135deg, ${colors.primaryDark} 0%, ${colors.primary} 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
  }

  .btn-secondary {
    background: ${colors.surface};
    color: ${colors.primary};
    border: 2px solid ${colors.primary};
  }

  .btn-secondary:hover {
    background: ${colors.primary};
    color: ${colors.white};
  }

  .input, input, textarea, select {
    width: 100%;
    padding: ${spacing.sm} ${spacing.md};
    border: 1px solid ${colors.border};
    border-radius: 8px;
    font-family: ${typography.fontFamily};
    font-size: 1rem;
    transition: all 0.2s ease;
  }

  .input:focus, input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: ${colors.primary};
    box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.1);
  }

  .card {
    background: ${colors.white};
    border: 1px solid ${colors.border};
    border-radius: 12px;
    padding: ${spacing.lg};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }
`;
