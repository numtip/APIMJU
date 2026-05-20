import React from 'react';
import { colors, spacing, typography, getCSSVariables } from '../shared-styles';

export default function Page() {
  const [submitted, setSubmitted] = React.useState(false);
  const [requestId, setRequestId] = React.useState<string>('');
  const [submittedEmail, setSubmittedEmail] = React.useState<string>('');
  const [errors, setErrors] = React.useState<string[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const styles = {
    page: {
      background: colors.surface,
      minHeight: '100vh',
      fontFamily: typography.fontFamily,
      padding: spacing.lg,
    },
    header: {
      maxWidth: '700px',
      margin: '0 auto',
      marginBottom: spacing.xxl,
      textAlign: 'center' as const,
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 800,
      marginBottom: spacing.md,
      color: colors.primary,
      letterSpacing: '-1px',
    },
    subtitle: {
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
      maxWidth: '700px',
      margin: '0 auto',
    },
    formCard: {
      background: colors.white,
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      padding: spacing.xl,
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    },
    formGroup: {
      marginBottom: spacing.lg,
    },
    formGroupRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: spacing.md,
      marginBottom: spacing.lg,
    },
    label: {
      display: 'block',
      fontSize: '0.95rem',
      fontWeight: 600,
      marginBottom: spacing.sm,
      color: colors.text,
    },
    labelSmall: {
      fontSize: '0.85rem',
      color: colors.textLight,
      fontWeight: 400,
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
      minHeight: '120px',
      resize: 'vertical' as const,
      transition: 'all 0.2s ease',
    },
    select: {
      width: '100%',
      padding: `${spacing.sm} ${spacing.md}`,
      borderRadius: '8px',
      border: `1px solid ${colors.border}`,
      fontSize: '1rem',
      fontFamily: typography.fontFamily,
      transition: 'all 0.2s ease',
    },
    divider: {
      height: '1px',
      background: colors.border,
      margin: `${spacing.xl} 0`,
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
    buttonSecondary: {
      background: colors.surface,
      color: colors.primary,
      border: `2px solid ${colors.primary}`,
    },
    successMessage: {
      background: colors.surface,
      border: `2px solid ${colors.success}`,
      borderRadius: '12px',
      padding: spacing.xl,
      textAlign: 'center' as const,
      maxWidth: '700px',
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
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors([]);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      organization: formData.get('department'),
      systemName: formData.get('system'),
      url: formData.get('url'),
      endpoints: formData.get('endpoints'),
      sensitivity: formData.get('sensitivity'),
      purpose: formData.get('purpose'),
    };

    try {
      const response = await fetch('/api/mju/access-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors || [data.error || 'Failed to submit request']);
        setIsLoading(false);
        return;
      }

      setRequestId(data.requestId);
      setSubmittedEmail(data.email);
      setSubmitted(true);
      setIsLoading(false);
    } catch (error) {
      console.error('Error submitting request:', error);
      setErrors(['Network error. Please try again.']);
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <style>{getCSSVariables()}</style>
        <main style={styles.page}>
          <div style={styles.successMessage}>
            <div style={styles.successIcon}>✓</div>
            <h2 style={styles.successTitle}>Request Submitted Successfully</h2>
            <p style={styles.successText}>
              We've received your API access request. Our team will review it and contact you within 2 business days.
            </p>
            <div style={{
              background: colors.white,
              border: `1px solid ${colors.border}`,
              borderRadius: '8px',
              padding: spacing.md,
              marginTop: spacing.lg,
              textAlign: 'left' as const,
              fontSize: '0.95rem',
            }}>
              <p style={{ margin: 0, marginBottom: spacing.sm }}>
                <strong>Request ID:</strong> {requestId}
              </p>
              <p style={{ margin: 0 }}>
                <strong>Email:</strong> {submittedEmail}
              </p>
              <p style={{ margin: spacing.sm + ' 0 0 0', fontSize: '0.85rem', color: colors.textLight }}>
                Use this information to track your request status.
              </p>
            </div>
          </div>
        </main>
      </>
    );
  }

  if (errors.length > 0) {
    return (
      <>
        <style>{getCSSVariables()}</style>
        <main style={styles.page}>
          <div style={{
            background: colors.surface,
            border: `2px solid #dc2626`,
            borderRadius: '12px',
            padding: spacing.xl,
            textAlign: 'center' as const,
            maxWidth: '700px',
            margin: '0 auto',
          }}>
            <div style={{ fontSize: '3rem', marginBottom: spacing.md }}>⚠️</div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#dc2626', marginBottom: spacing.sm }}>
              Submission Error
            </h2>
            <ul style={{ textAlign: 'left' as const, color: colors.text, marginBottom: spacing.lg }}>
              {errors.map((error, idx) => (
                <li key={idx} style={{ marginBottom: spacing.sm }}>
                  {error}
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setErrors([]);
                window.location.reload();
              }}
              style={{
                ...styles.button,
                ...styles.buttonPrimary,
              }}
            >
              Try Again
            </button>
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
          <h1 style={styles.title}>Request API Access</h1>
          <p style={styles.subtitle}>
            Complete this form to request access to APIMJU. We'll review your request and respond within 2 business days.
          </p>
          <p style={styles.note}>✓ Form submissions are now persisted and tracked locally.</p>
        </div>

        <div style={styles.container}>
          <form style={styles.formCard} onSubmit={handleSubmit}>
            {/* Personal Information */}
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: spacing.lg, color: colors.text }}>
                Personal Information
              </h3>

              <div style={styles.formGroupRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Requestor Name *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    style={styles.input}
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Organization Email *</label>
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
              </div>

              <div style={styles.formGroupRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Department *</label>
                  <input
                    type="text"
                    name="department"
                    placeholder="e.g., Information Technology"
                    style={styles.input}
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Technical Contact *</label>
                  <input
                    type="text"
                    name="contact"
                    placeholder="Primary technical contact"
                    style={styles.input}
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  />
                </div>
              </div>
            </div>

            <div style={styles.divider}></div>

            {/* System Information */}
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: spacing.lg, color: colors.text }}>
                System Information
              </h3>

              <div style={styles.formGroup}>
                <label style={styles.label}>System / Application Name *</label>
                <input
                  type="text"
                  name="system"
                  placeholder="e.g., Student Information Portal v2.0"
                  style={styles.input}
                  required
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
                <span style={styles.labelSmall}>What system will integrate with our APIs?</span>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Integration URL</label>
                <input
                  type="url"
                  name="url"
                  placeholder="https://your-system.mju.ac.th"
                  style={styles.input}
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>

              <div style={styles.formGroupRow}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Endpoints Needed *</label>
                  <input
                    type="text"
                    name="endpoints"
                    placeholder="e.g., /student/id, /academic/records"
                    style={styles.input}
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  />
                  <span style={styles.labelSmall}>Comma-separated endpoint paths</span>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Data Sensitivity *</label>
                  <select
                    name="sensitivity"
                    style={styles.select}
                    required
                    onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                    onBlur={(e) => (e.target.style.borderColor = colors.border)}
                  >
                    <option value="">Select sensitivity level</option>
                    <option value="Public">Public Data</option>
                    <option value="Internal">Internal Only</option>
                    <option value="Personal">Personal Data</option>
                    <option value="Sensitive">Sensitive/Medical</option>
                  </select>
                </div>
              </div>
            </div>

            <div style={styles.divider}></div>

            {/* Use Case */}
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: spacing.lg, color: colors.text }}>
                Use Case
              </h3>

              <div style={styles.formGroup}>
                <label style={styles.label}>Purpose & Use Case *</label>
                <textarea
                  name="purpose"
                  placeholder="Describe how your organization will use these APIs, any compliance requirements, and expected volume..."
                  style={styles.textarea}
                  required
                  onFocus={(e) => (e.target.style.borderColor = colors.primary)}
                  onBlur={(e) => (e.target.style.borderColor = colors.border)}
                />
              </div>
            </div>

            {/* Actions */}
            <div style={styles.formActions}>
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  ...styles.button,
                  ...styles.buttonPrimary,
                  opacity: isLoading ? 0.7 : 1,
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    Object.assign(e.currentTarget.style, {
                      ...styles.buttonPrimaryHover,
                    });
                  }
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.currentTarget.style, {
                    background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`,
                    opacity: isLoading ? '0.7' : '1',
                  });
                }}
              >
                {isLoading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
