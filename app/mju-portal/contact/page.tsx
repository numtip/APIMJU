import React from 'react';
import { colors, spacing, typography, getCSSVariables } from '../shared-styles';

export default function Page() {
  const [submitted, setSubmitted] = React.useState(false);

  const styles = {
    page: {
      background: colors.surface,
      minHeight: '100vh',
      fontFamily: typography.fontFamily,
      padding: spacing.lg,
    },
    header: {
      maxWidth: '800px',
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
      marginBottom: spacing.md,
    },
    note: {
      fontSize: '0.9rem',
      color: colors.accent,
      fontStyle: 'italic',
    },
    container: {
      maxWidth: '800px',
      margin: '0 auto',
    },
    formCard: {
      background: colors.white,
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      padding: spacing.xl,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      marginBottom: spacing.xl,
    },
    formGroup: {
      marginBottom: spacing.lg,
    },
    label: {
      display: 'block',
      fontSize: '0.95rem',
      fontWeight: 600,
      marginBottom: spacing.sm,
      color: colors.text,
    },
    input: {
      width: '100%',
      padding: `${spacing.sm} ${spacing.md}`,
      borderRadius: '8px',
      border: `1px solid ${colors.border}`,
      fontSize: '1rem',
      fontFamily: typography.fontFamily,
      transition: 'all 0.2s ease',
    },
    textarea: {
      width: '100%',
      padding: `${spacing.md} ${spacing.md}`,
      borderRadius: '8px',
      border: `1px solid ${colors.border}`,
      fontSize: '1rem',
      fontFamily: typography.fontFamily,
      minHeight: '150px',
      resize: 'vertical' as const,
      transition: 'all 0.2s ease',
    },
    formActions: {
      display: 'flex',
      gap: spacing.md,
      justifyContent: 'center',
      marginTop: spacing.xl,
    },
    button: {
      padding: `${spacing.md} ${spacing.xl}`,
      borderRadius: '8px',
      border: 'none',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    buttonPrimary: {
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`,
      color: colors.white,
    },
    buttonPrimaryHover: {
      background: `linear-gradient(135deg, ${colors.primaryDark} 0%, ${colors.primary} 100%)`,
      boxShadow: '0 4px 12px rgba(30, 64, 175, 0.3)',
      transform: 'translateY(-2px)',
    },
    successMessage: {
      background: colors.surface,
      border: `2px solid ${colors.success}`,
      borderRadius: '12px',
      padding: spacing.xl,
      textAlign: 'center' as const,
      maxWidth: '800px',
      margin: '0 auto',
    },
    successIcon: {
      fontSize: '3rem',
      marginBottom: spacing.md,
    },
    successTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      color: colors.success,
      marginBottom: spacing.sm,
    },
    successText: {
      color: colors.textLight,
      lineHeight: 1.6,
    },
    infoCards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: spacing.lg,
      marginTop: spacing.xxl,
    },
    infoCard: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.lg,
      textAlign: 'center' as const,
    },
    infoIcon: {
      fontSize: '2rem',
      marginBottom: spacing.sm,
    },
    infoTitle: {
      fontSize: '0.95rem',
      fontWeight: 600,
      color: colors.text,
      marginBottom: spacing.xs,
    },
    infoText: {
      fontSize: '0.85rem',
      color: colors.textLight,
      lineHeight: 1.5,
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  if (submitted) {
    return (
      <>
        <style>{getCSSVariables()}</style>
        <main style={styles.page}>
          <div style={styles.header}></div>
          <div style={styles.container}>
            <div style={styles.successMessage}>
              <div style={styles.successIcon}>✓</div>
              <h2 style={styles.successTitle}>Message Sent Successfully</h2>
              <p style={styles.successText}>
                Thank you for contacting us. We'll review your message and respond as soon as possible, typically within 24 business hours.
              </p>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <style>{getCSSVariables()}</style>
      <main style={styles.page}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Contact Support</h1>
          <p style={styles.headerSubtitle}>
            Have questions or need assistance? Our technical support team is here to help.
          </p>
          <p style={styles.note}>Note: This is a preview form. Messages are not persisted yet.</p>
        </div>

        <div style={styles.container}>
          <form style={styles.formCard} onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Your Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                style={styles.input}
                required
                onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                onBlur={(e) => (e.target.style.borderColor = colors.border)}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Your Email *</label>
              <input
                type="email"
                name="email"
                placeholder="you@organization.ac.th"
                style={styles.input}
                required
                onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                onBlur={(e) => (e.target.style.borderColor = colors.border)}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Subject *</label>
              <input
                type="text"
                name="subject"
                placeholder="What is this about?"
                style={styles.input}
                required
                onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                onBlur={(e) => (e.target.style.borderColor = colors.border)}
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Message *</label>
              <textarea
                name="message"
                placeholder="Please describe your issue or question in detail..."
                style={styles.textarea}
                required
                onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                onBlur={(e) => (e.target.style.borderColor = colors.border)}
              ></textarea>
            </div>

            <div style={styles.formActions}>
              <button
                type="submit"
                style={styles.button}
                onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.buttonPrimaryHover)}
                onMouseLeave={(e) => Object.assign(e.currentTarget.style, styles.buttonPrimary)}
              >
                <span style={{ ...styles.button, ...styles.buttonPrimary }}>Send Message</span>
              </button>
            </div>
          </form>

          {/* Contact Info */}
          <div style={styles.infoCards}>
            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>📧</div>
              <div style={styles.infoTitle}>Email Support</div>
              <div style={styles.infoText}>
                <a href="mailto:api-support@mju.ac.th" style={{ color: colors.primary }}>
                  api-support@mju.ac.th
                </a>
              </div>
            </div>

            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>⏱️</div>
              <div style={styles.infoTitle}>Response Time</div>
              <div style={styles.infoText}>Within 24 business hours</div>
            </div>

            <div style={styles.infoCard}>
              <div style={styles.infoIcon}>🌍</div>
              <div style={styles.infoTitle}>Office Hours</div>
              <div style={styles.infoText}>Mon–Fri, 9 AM – 5 PM (ICT)</div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
