import React from 'react';
import { colors, spacing, typography, getCSSVariables } from './shared-styles';

export default function Page() {
  const styles = {
    page: {
      background: colors.surface,
      minHeight: '100vh',
      fontFamily: typography.fontFamily,
    },
    header: {
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
      color: colors.white,
      padding: `${spacing.xxl} ${spacing.lg}`,
      textAlign: 'center' as const,
      borderBottom: `4px solid ${colors.accent}`,
    },
    headerTitle: {
      fontSize: '2.5rem',
      fontWeight: 800,
      marginBottom: spacing.md,
      letterSpacing: '-1px',
    },
    headerSubtitle: {
      fontSize: '1.1rem',
      opacity: 0.92,
      maxWidth: '600px',
      margin: '0 auto',
      fontWeight: 300,
      lineHeight: 1.6,
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: `${spacing.xxl} ${spacing.lg}`,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: spacing.lg,
      marginTop: spacing.xxl,
    },
    card: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.lg,
      position: 'relative' as const,
      overflow: 'hidden' as const,
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    cardHover: {
      boxShadow: '0 10px 30px rgba(30, 64, 175, 0.1)',
      transform: 'translateY(-4px)',
    },
    cardIcon: {
      fontSize: '2.5rem',
      marginBottom: spacing.md,
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: colors.primary,
      marginBottom: spacing.sm,
    },
    cardDescription: {
      color: colors.textLight,
      lineHeight: 1.6,
      marginBottom: spacing.md,
    },
    cardLink: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: spacing.sm,
      color: colors.primary,
      fontWeight: 600,
      transition: 'all 0.2s ease',
    },
    cardLinkHover: {
      color: colors.accent,
      transform: 'translateX(4px)',
    },
  };

  const [hoveredCard, setHoveredCard] = React.useState<string | null>(null);

  const navItems = [
    {
      id: 'request',
      icon: '📝',
      title: 'Request Access',
      description: 'Start your journey with APIMJU. Submit a request form and get reviewed within 2 business days.',
      href: '/mju-portal/request',
    },
    {
      id: 'catalog',
      icon: '📚',
      title: 'API Catalog',
      description: 'Browse available endpoints across Student, Academic, and Administrative services.',
      href: '/mju-portal/catalog',
    },
    {
      id: 'getting-started',
      icon: '🚀',
      title: 'Getting Started',
      description: 'Learn how to configure credentials, handle authentication, and make your first API call.',
      href: '/mju-portal/getting-started',
    },
    {
      id: 'status',
      icon: '📊',
      title: 'Request Status',
      description: 'Track the status of your access requests and approvals in real-time.',
      href: '/mju-portal/status',
    },
    {
      id: 'faq',
      icon: '❓',
      title: 'FAQ',
      description: 'Common questions about API access, authentication, rate limits, and compliance.',
      href: '/mju-portal/faq',
    },
    {
      id: 'contact',
      icon: '💬',
      title: 'Contact Support',
      description: 'Reach out to our technical team for help, feedback, or partnership inquiries.',
      href: '/mju-portal/contact',
    },
  ];

  return (
    <>
      <style>{getCSSVariables()}</style>
      <main style={styles.page}>
        <header style={styles.header}>
          <h1 style={styles.headerTitle}>MJU API Service Portal</h1>
          <p style={styles.headerSubtitle}>
            Your gateway to institutional-grade APIs. Manage requests, explore endpoints, and build with confidence.
          </p>
        </header>

        <div style={styles.container}>
          <div style={styles.grid}>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                style={{
                  ...styles.card,
                  ...(hoveredCard === item.id ? styles.cardHover : {}),
                  textDecoration: 'none',
                }}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div style={styles.cardIcon}>{item.icon}</div>
                <h3 style={styles.cardTitle}>{item.title}</h3>
                <p style={styles.cardDescription}>{item.description}</p>
                <span
                  style={{
                    ...styles.cardLink,
                    ...(hoveredCard === item.id ? styles.cardLinkHover : {}),
                  }}
                >
                  Explore → 
                </span>
              </a>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
