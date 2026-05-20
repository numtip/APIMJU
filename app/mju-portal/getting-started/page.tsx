import React from 'react';
import { colors, spacing, typography, getCSSVariables } from '../shared-styles';

export default function Page() {
  const styles = {
    page: {
      background: colors.surface,
      minHeight: '100vh',
      fontFamily: typography.fontFamily,
      padding: spacing.lg,
    },
    header: {
      maxWidth: '1200px',
      margin: '0 auto',
      marginBottom: spacing.xxl,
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
      maxWidth: '1200px',
      margin: '0 auto',
    },
    stepsSection: {
      marginBottom: spacing.xxl,
    },
    stepsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: spacing.xl,
      marginTop: spacing.xl,
    },
    stepCard: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.xl,
      position: 'relative' as const,
    },
    stepNumber: {
      position: 'absolute' as const,
      top: spacing.lg,
      right: spacing.lg,
      width: '50px',
      height: '50px',
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`,
      color: colors.white,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
      fontWeight: 700,
    },
    stepTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      marginBottom: spacing.md,
      color: colors.primary,
      paddingRight: '70px',
    },
    stepDescription: {
      color: colors.textLight,
      lineHeight: 1.6,
      marginBottom: spacing.md,
    },
    checklist: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    checklistItem: {
      display: 'flex',
      gap: spacing.sm,
      marginBottom: spacing.sm,
      fontSize: '0.9rem',
      color: colors.text,
    },
    checkmark: {
      color: colors.success,
      fontWeight: 700,
      flexShrink: 0,
    },
    codeSection: {
      marginTop: spacing.xxl,
      marginBottom: spacing.xxl,
    },
    codeSectionTitle: {
      fontSize: '1.5rem',
      fontWeight: 700,
      marginBottom: spacing.lg,
      color: colors.primary,
    },
    codeGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: spacing.lg,
    },
    codeBlock: {
      background: colors.surfaceDark,
      color: '#e2e8f0',
      padding: spacing.lg,
      borderRadius: '12px',
      overflow: 'auto',
      fontFamily: "'Monaco', 'Courier New', monospace",
      fontSize: '0.85rem',
      lineHeight: 1.5,
    },
    codeLabel: {
      fontSize: '0.85rem',
      fontWeight: 600,
      color: colors.textLight,
      marginBottom: spacing.sm,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.5px',
    },
    keyword: {
      color: '#60a5fa',
    },
    string: {
      color: '#34d399',
    },
    comment: {
      color: '#64748b',
    },
    warningBox: {
      background: 'rgba(239, 68, 68, 0.05)',
      border: `2px solid ${colors.error}`,
      borderRadius: '12px',
      padding: spacing.lg,
      marginTop: spacing.xl,
      marginBottom: spacing.xl,
    },
    warningTitle: {
      fontSize: '1rem',
      fontWeight: 700,
      color: colors.error,
      marginBottom: spacing.sm,
    },
    warningText: {
      color: colors.text,
      lineHeight: 1.6,
    },
    resourcesSection: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.xl,
      marginTop: spacing.xxl,
    },
    resourcesTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      marginBottom: spacing.lg,
      color: colors.primary,
    },
    resourcesList: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: spacing.lg,
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    resourceItem: {
      display: 'flex',
      gap: spacing.md,
      alignItems: 'flex-start',
    },
    resourceIcon: {
      fontSize: '1.5rem',
      flexShrink: 0,
    },
    resourceContent: {
      flex: 1,
    },
    resourceTitle: {
      fontSize: '0.95rem',
      fontWeight: 600,
      color: colors.primary,
      marginBottom: spacing.xs,
    },
    resourceDescription: {
      fontSize: '0.85rem',
      color: colors.textLight,
      lineHeight: 1.5,
    },
  };

  return (
    <>
      <style>{getCSSVariables()}</style>
      <main style={styles.page}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Getting Started with APIMJU</h1>
          <p style={styles.headerSubtitle}>
            Follow these steps to set up your API integration and start building with APIMJU.
          </p>
        </div>

        <div style={styles.container}>
          {/* Steps Section */}
          <div style={styles.stepsSection}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: spacing.lg, color: colors.text }}>
              Quick Start in 3 Steps
            </h2>
            <div style={styles.stepsGrid}>
              <div style={styles.stepCard}>
                <div style={styles.stepNumber}>1</div>
                <h3 style={styles.stepTitle}>Request Access</h3>
                <p style={styles.stepDescription}>
                  Fill out our access request form. Tell us about your application, which APIs you need, and your data sensitivity level.
                </p>
                <ul style={styles.checklist}>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Takes 2-3 minutes to complete</span>
                  </li>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>We review within 2 business days</span>
                  </li>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Get approval notification via email</span>
                  </li>
                </ul>
              </div>

              <div style={styles.stepCard}>
                <div style={styles.stepNumber}>2</div>
                <h3 style={styles.stepTitle}>Receive Credentials</h3>
                <p style={styles.stepDescription}>
                  Upon approval, you'll receive API credentials and can access the sandbox environment immediately.
                </p>
                <ul style={styles.checklist}>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>API key and secret token</span>
                  </li>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Base URL and endpoint documentation</span>
                  </li>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Sandbox ready for testing</span>
                  </li>
                </ul>
              </div>

              <div style={styles.stepCard}>
                <div style={styles.stepNumber}>3</div>
                <h3 style={styles.stepTitle}>Integrate & Deploy</h3>
                <p style={styles.stepDescription}>
                  Configure your environment variables and start making API calls from your server-side application.
                </p>
                <ul style={styles.checklist}>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Configure credentials securely</span>
                  </li>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Test in sandbox environment</span>
                  </li>
                  <li style={styles.checklistItem}>
                    <span style={styles.checkmark}>✓</span>
                    <span>Move to production when ready</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Code Examples */}
          <div style={styles.codeSection}>
            <h2 style={styles.codeSectionTitle}>Example Implementation</h2>
            <div style={styles.codeGrid}>
              <div>
                <div style={styles.codeLabel}>Environment Setup</div>
                <pre style={styles.codeBlock}>{`# .env.local
MJU_API_BASE_URL=https://api.mju.ac.th
MJU_API_TOKEN=your_token_here
MJU_API_SECRET=your_secret_here
NODE_ENV=production`}</pre>
              </div>

              <div>
                <div style={styles.codeLabel}>Server-Side Integration</div>
                <pre style={styles.codeBlock}>{`// pages/api/student.ts
import { mjuFetch } from '../../lib/mju-api';

export default async function handler(req, res) {
  const student = await mjuFetch(
    '/app/ict/student/id/12345'
  );
  res.json(student);
}`}</pre>
              </div>
            </div>
          </div>

          {/* Security Warning */}
          <div style={styles.warningBox}>
            <div style={styles.warningTitle}>🔒 Security First</div>
            <p style={styles.warningText}>
              Never expose your <code>MJU_API_TOKEN</code> or <code>MJU_API_SECRET</code> in client-side code. Always call
              the API from your server-side application. Environment variables must be stored securely.
            </p>
          </div>

          {/* Resources */}
          <div style={styles.resourcesSection}>
            <h2 style={styles.resourcesTitle}>Additional Resources</h2>
            <ul style={styles.resourcesList}>
              <li style={styles.resourceItem}>
                <span style={styles.resourceIcon}>📚</span>
                <div style={styles.resourceContent}>
                  <div style={styles.resourceTitle}>
                    <a href="https://apis.mju.ac.th/docs" target="_blank" style={{ color: colors.primary }}>
                      Full API Reference
                    </a>
                  </div>
                  <div style={styles.resourceDescription}>
                    Complete endpoint documentation with request/response schemas.
                  </div>
                </div>
              </li>

              <li style={styles.resourceItem}>
                <span style={styles.resourceIcon}>🔧</span>
                <div style={styles.resourceContent}>
                  <div style={styles.resourceTitle}>
                    <a href="/mju-portal/catalog" style={{ color: colors.primary }}>
                      API Catalog
                    </a>
                  </div>
                  <div style={styles.resourceDescription}>
                    Browse all available endpoints and their capabilities.
                  </div>
                </div>
              </li>

              <li style={styles.resourceItem}>
                <span style={styles.resourceIcon}>❓</span>
                <div style={styles.resourceContent}>
                  <div style={styles.resourceTitle}>
                    <a href="/mju-portal/faq" style={{ color: colors.primary }}>
                      FAQ
                    </a>
                  </div>
                  <div style={styles.resourceDescription}>
                    Common questions about authentication, rate limits, and more.
                  </div>
                </div>
              </li>

              <li style={styles.resourceItem}>
                <span style={styles.resourceIcon}>💬</span>
                <div style={styles.resourceContent}>
                  <div style={styles.resourceTitle}>
                    <a href="/mju-portal/contact" style={{ color: colors.primary }}>
                      Support
                    </a>
                  </div>
                  <div style={styles.resourceDescription}>
                    Contact our technical team for help and guidance.
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
