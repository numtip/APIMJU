import React from 'react';
import { colors, spacing, typography, getCSSVariables } from '../shared-styles';

const QA = [
  {
    q: 'How do I request API access?',
    a: 'Use the Request Access page to submit a form with details about your application, required endpoints, and data sensitivity. We review requests within 2 business days.',
  },
  {
    q: 'How do I authenticate with the APIMJU API?',
    a: 'Authentication uses OAuth 2.0 with JWT tokens. Store your credentials in environment variables and include the token in the Authorization header of your requests.',
  },
  {
    q: 'Can I call the API from my browser?',
    a: 'No — all API calls must originate from your server-side application. Never expose your API credentials in client-side code.',
  },
  {
    q: 'What rate limits apply to my API key?',
    a: 'Standard applications get 100 requests/minute. Enterprise applications may request higher limits. Contact support for custom rate limit negotiations.',
  },
  {
    q: 'How long does access approval take?',
    a: 'We typically review requests within 2 business days. You\'ll receive an email notification with your credentials upon approval.',
  },
  {
    q: 'Is there a sandbox environment?',
    a: 'Yes. Upon approval, you\'ll receive immediate access to the sandbox environment for testing before moving to production.',
  },
  {
    q: 'What data sensitivity levels are supported?',
    a: 'We support Public, Internal, Personal, and Sensitive/Medical data classifications. Your request must specify the highest sensitivity level you need.',
  },
  {
    q: 'How do I report a security issue?',
    a: 'Please contact our security team directly via the Contact Support page. Do not disclose security vulnerabilities publicly.',
  },
  {
    q: 'Can I integrate multiple systems?',
    a: 'Yes. Each system should have its own API credentials. Submit separate requests for each application that needs API access.',
  },
  {
    q: 'How is my data protected?',
    a: 'All data is encrypted in transit (TLS 1.3) and at rest. We maintain strict access logs and perform regular security audits.',
  },
];

export default function Page() {
  const [expandedId, setExpandedId] = React.useState<number | null>(null);

  const styles = {
    page: {
      background: colors.surface,
      minHeight: '100vh',
      fontFamily: typography.fontFamily,
      padding: spacing.lg,
    },
    header: {
      maxWidth: '900px',
      margin: '0 auto',
      marginBottom: spacing.xxl,
      textAlign: 'center' as const,
    },
    headerTitle: {
      fontSize: '2.5rem',
      fontWeight: 800,
      marginBottom: spacing.md,
      color: colors.primary,
      letterSpacing: '-1px',
    },
    headerSubtitle: {
      fontSize: '1.1rem',
      color: colors.textLight,
      lineHeight: 1.6,
    },
    container: {
      maxWidth: '900px',
      margin: '0 auto',
    },
    faqItem: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      marginBottom: spacing.lg,
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      cursor: 'pointer',
    },
    faqItemHover: {
      boxShadow: '0 8px 24px rgba(30, 64, 175, 0.12)',
      borderColor: colors.primary,
    },
    faqHeader: {
      padding: spacing.lg,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.md,
      userSelect: 'none' as const,
    },
    faqQuestion: {
      fontSize: '1rem',
      fontWeight: 600,
      color: colors.text,
      margin: 0,
      flex: 1,
    },
    faqToggleIcon: {
      fontSize: '1.25rem',
      color: colors.primary,
      transition: 'transform 0.3s ease',
      flexShrink: 0,
    },
    faqBody: {
      padding: `0 ${spacing.lg} ${spacing.lg}`,
      borderTop: `1px solid ${colors.border}`,
      color: colors.textLight,
      lineHeight: 1.8,
      fontSize: '0.95rem',
    },
    faqCode: {
      background: colors.surface,
      padding: spacing.sm,
      borderRadius: '4px',
      fontFamily: "'Monaco', 'Courier New', monospace",
      fontSize: '0.85rem',
      display: 'inline-block',
    },
  };

  return (
    <>
      <style>{getCSSVariables()}</style>
      <main style={styles.page}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Frequently Asked Questions</h1>
          <p style={styles.headerSubtitle}>
            Find answers to common questions about APIMJU API access, authentication, and integration.
          </p>
        </div>

        <div style={styles.container}>
          {QA.map((item, idx) => (
            <div
              key={idx}
              style={{
                ...styles.faqItem,
                ...(expandedId === idx ? styles.faqItemHover : {}),
              }}
              onClick={() => setExpandedId(expandedId === idx ? null : idx)}
              onMouseEnter={(e) => {
                if (window.innerWidth > 768) {
                  Object.assign(e.currentTarget.style, styles.faqItemHover);
                }
              }}
              onMouseLeave={(e) => {
                if (window.innerWidth > 768) {
                  Object.assign(e.currentTarget.style, styles.faqItem);
                }
              }}
            >
              <div style={styles.faqHeader}>
                <p style={styles.faqQuestion}>{item.q}</p>
                <span
                  style={{
                    ...styles.faqToggleIcon,
                    transform: expandedId === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                >
                  ▼
                </span>
              </div>

              {expandedId === idx && (
                <div style={styles.faqBody}>
                  {item.a}
                </div>
              )}
            </div>
          ))}

          {/* Help CTA */}
          <div
            style={{
              background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`,
              color: colors.white,
              borderRadius: '12px',
              padding: spacing.xl,
              textAlign: 'center' as const,
              marginTop: spacing.xxl,
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: spacing.sm }}>
              Didn't find what you're looking for?
            </h3>
            <p style={{ marginBottom: spacing.lg, opacity: 0.95 }}>
              Our technical support team is here to help. Reach out anytime.
            </p>
            <a
              href="/mju-portal/contact"
              style={{
                display: 'inline-block',
                padding: `${spacing.sm} ${spacing.lg}`,
                background: colors.white,
                color: colors.primary,
                borderRadius: '8px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Contact Support →
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
