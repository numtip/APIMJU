import React from 'react';
import { colors, spacing, typography, getCSSVariables } from '../shared-styles';

const EXAMPLES = [
  {
    group: 'Student Services',
    path: '/app/ict/student/id/{stdID}',
    desc: 'Get student profile by ID',
    sensitivity: 'Personal',
    method: 'GET',
  },
  {
    group: 'Student Services',
    path: '/app/ict/student/auth/{stdCode}/{citizenId}',
    desc: 'Authenticate and verify student',
    sensitivity: 'Personal',
    method: 'POST',
  },
  {
    group: 'Academic Records',
    path: '/app/academic/records/{stdID}',
    desc: 'Retrieve academic history and transcripts',
    sensitivity: 'Personal',
    method: 'GET',
  },
  {
    group: 'Academic Records',
    path: '/app/academic/gpa/{stdID}',
    desc: 'Get cumulative GPA and academic standing',
    sensitivity: 'Personal',
    method: 'GET',
  },
  {
    group: 'Administrative',
    path: '/app/admin/departments',
    desc: 'List all departments and faculty information',
    sensitivity: 'Internal',
    method: 'GET',
  },
];

export default function Page() {
  const [expandedCard, setExpandedCard] = React.useState<string | null>(null);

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
      marginBottom: spacing.md,
    },
    note: {
      fontSize: '0.9rem',
      color: colors.accent,
      fontStyle: 'italic',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    groupSection: {
      marginBottom: spacing.xxl,
    },
    groupTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      color: colors.primary,
      marginBottom: spacing.lg,
      paddingBottom: spacing.md,
      borderBottom: `2px solid ${colors.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: spacing.md,
    },
    groupIcon: {
      fontSize: '1.5rem',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: spacing.lg,
    },
    card: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.lg,
      cursor: 'pointer',
      transition: 'all 0.3s ease',
    },
    cardHover: {
      boxShadow: '0 8px 24px rgba(30, 64, 175, 0.12)',
      borderColor: colors.primary,
      transform: 'translateY(-2px)',
    },
    cardHeader: {
      marginBottom: spacing.md,
    },
    methodBadge: {
      display: 'inline-block',
      padding: `${spacing.xs} ${spacing.sm}`,
      borderRadius: '4px',
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.5px',
      marginRight: spacing.sm,
    },
    methodGet: {
      background: 'rgba(16, 185, 129, 0.1)',
      color: colors.success,
    },
    methodPost: {
      background: 'rgba(59, 130, 246, 0.1)',
      color: colors.primaryLight,
    },
    sensitivityBadge: {
      display: 'inline-block',
      padding: `${spacing.xs} ${spacing.sm}`,
      borderRadius: '4px',
      fontSize: '0.75rem',
      fontWeight: 600,
    },
    sensitivityPersonal: {
      background: 'rgba(239, 68, 68, 0.1)',
      color: colors.error,
    },
    sensitivityInternal: {
      background: 'rgba(245, 158, 11, 0.1)',
      color: colors.warning,
    },
    endpoint: {
      fontFamily: "'Monaco', 'Courier New', monospace",
      fontSize: '0.9rem',
      background: colors.surface,
      padding: spacing.md,
      borderRadius: '8px',
      marginBottom: spacing.md,
      color: colors.text,
      wordBreak: 'break-all' as const,
      border: `1px solid ${colors.border}`,
    },
    description: {
      color: colors.text,
      fontSize: '0.95rem',
      marginBottom: spacing.md,
      lineHeight: 1.6,
    },
    expandButton: {
      background: 'transparent',
      border: 'none',
      color: colors.primary,
      cursor: 'pointer',
      fontSize: '0.9rem',
      fontWeight: 600,
      padding: 0,
      transition: 'all 0.2s ease',
      display: 'inline-flex',
      alignItems: 'center',
      gap: spacing.xs,
    },
  };

  const groupedEndpoints = EXAMPLES.reduce(
    (acc, endpoint) => {
      if (!acc[endpoint.group]) {
        acc[endpoint.group] = [];
      }
      acc[endpoint.group].push(endpoint);
      return acc;
    },
    {} as Record<string, typeof EXAMPLES>
  );

  const groupIcons: Record<string, string> = {
    'Student Services': '👥',
    'Academic Records': '📚',
    'Administrative': '⚙️',
  };

  return (
    <>
      <style>{getCSSVariables()}</style>
      <main style={styles.page}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>API Catalog</h1>
          <p style={styles.headerSubtitle}>
            Explore available endpoints across the APIMJU platform. All endpoints are documented with required parameters and response schemas.
          </p>
          <p style={styles.note}>
            Note: This is a preview of the API Catalog. The full reference and sandbox environment are available in the Documentation.
          </p>
        </div>

        <div style={styles.container}>
          {Object.entries(groupedEndpoints).map(([group, endpoints]) => (
            <div key={group} style={styles.groupSection}>
              <h2 style={styles.groupTitle}>
                <span style={styles.groupIcon}>{groupIcons[group] || '📡'}</span>
                {group}
              </h2>
              <div style={styles.grid}>
                {endpoints.map((endpoint, idx) => {
                  const cardId = `${group}-${idx}`;
                  const isExpanded = expandedCard === cardId;

                  return (
                    <div
                      key={cardId}
                      style={{
                        ...styles.card,
                        ...(isExpanded ? styles.cardHover : {}),
                      }}
                      onMouseEnter={(e) => {
                        if (window.innerWidth > 768) {
                          Object.assign(e.currentTarget.style, styles.cardHover);
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (window.innerWidth > 768) {
                          Object.assign(e.currentTarget.style, styles.card);
                        }
                      }}
                    >
                      <div style={styles.cardHeader}>
                        <div style={{ marginBottom: spacing.sm }}>
                          <span
                            style={{
                              ...styles.methodBadge,
                              ...(endpoint.method === 'GET' ? styles.methodGet : styles.methodPost),
                            }}
                          >
                            {endpoint.method}
                          </span>
                          <span
                            style={{
                              ...styles.sensitivityBadge,
                              ...(endpoint.sensitivity === 'Personal'
                                ? styles.sensitivityPersonal
                                : styles.sensitivityInternal),
                            }}
                          >
                            {endpoint.sensitivity}
                          </span>
                        </div>
                      </div>

                      <div style={styles.endpoint}>{endpoint.path}</div>

                      <p style={styles.description}>{endpoint.desc}</p>

                      <button
                        style={styles.expandButton}
                        onClick={() => setExpandedCard(isExpanded ? null : cardId)}
                        onMouseEnter={(e) => (e.currentTarget.style.color = colors.accent)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = colors.primary)}
                      >
                        {isExpanded ? '▼ Collapse' : '▶ View Details'}
                      </button>

                      {isExpanded && (
                        <div style={{ marginTop: spacing.lg, paddingTop: spacing.lg, borderTop: `1px solid ${colors.border}` }}>
                          <p style={{ ...styles.description, fontSize: '0.9rem' }}>
                            <strong>Documentation:</strong> Full details available in the API Reference.
                          </p>
                          <p style={{ ...styles.description, fontSize: '0.9rem' }}>
                            <strong>Rate Limit:</strong> 100 requests/minute for approved applications.
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
