import React from 'react';
import { colors, spacing, typography, getCSSVariables } from '../shared-styles';

const MOCK = [
  { id: 'REQ-001', status: 'Pending', created: '2026-05-19', system: 'Student Portal v2.0', endpoints: 3 },
  { id: 'REQ-002', status: 'Approved', created: '2026-05-12', system: 'Academic System', endpoints: 5 },
  { id: 'REQ-003', status: 'Approved', created: '2026-05-08', system: 'Admin Dashboard', endpoints: 2 },
  { id: 'REQ-004', status: 'Pending Review', created: '2026-05-05', system: 'Research Portal', endpoints: 4 },
];

export default function Page() {
  const [requestId, setRequestId] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [lookupResult, setLookupResult] = React.useState<any>(null);
  const [lookupError, setLookupError] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [showLookup, setShowLookup] = React.useState(false);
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
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: spacing.lg,
      marginBottom: spacing.xxl,
    },
    statCard: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.lg,
      textAlign: 'center' as const,
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 800,
      color: colors.primary,
      marginBottom: spacing.sm,
    },
    statLabel: {
      fontSize: '0.9rem',
      color: colors.textLight,
      fontWeight: 600,
      letterSpacing: '0.5px',
      textTransform: 'uppercase' as const,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
      gap: spacing.lg,
      marginBottom: spacing.xl,
    },
    requestCard: {
      background: colors.white,
      border: `1px solid ${colors.border}`,
      borderRadius: '12px',
      padding: spacing.lg,
      transition: 'all 0.3s ease',
    },
    requestCardHover: {
      boxShadow: '0 8px 24px rgba(30, 64, 175, 0.12)',
      borderColor: colors.primary,
      transform: 'translateY(-2px)',
    },
    requestHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: spacing.md,
    },
    requestId: {
      fontSize: '1.1rem',
      fontWeight: 700,
      color: colors.primary,
    },
    statusBadge: {
      padding: `${spacing.xs} ${spacing.sm}`,
      borderRadius: '8px',
      fontSize: '0.75rem',
      fontWeight: 700,
      letterSpacing: '0.5px',
      textTransform: 'uppercase' as const,
    },
    statusApproved: {
      background: 'rgba(16, 185, 129, 0.1)',
      color: colors.success,
    },
    statusPending: {
      background: 'rgba(245, 158, 11, 0.1)',
      color: colors.warning,
    },
    statusPendingReview: {
      background: 'rgba(59, 130, 246, 0.1)',
      color: colors.primaryLight,
    },
    requestInfo: {
      marginBottom: spacing.md,
    },
    requestInfoRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: spacing.sm,
      fontSize: '0.9rem',
    },
    requestInfoLabel: {
      color: colors.textLight,
      fontWeight: 500,
    },
    requestInfoValue: {
      color: colors.text,
      fontWeight: 600,
    },
    divider: {
      height: '1px',
      background: colors.border,
      margin: `${spacing.md} 0`,
    },
    requestActions: {
      display: 'flex',
      gap: spacing.sm,
      justifyContent: 'flex-end',
    },
    actionButton: {
      padding: `${spacing.xs} ${spacing.md}`,
      borderRadius: '6px',
      border: 'none',
      fontSize: '0.85rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
    },
    viewButton: {
      background: colors.surface,
      color: colors.primary,
      border: `1px solid ${colors.border}`,
    },
    viewButtonHover: {
      background: colors.primary,
      color: colors.white,
      borderColor: colors.primary,
    },
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLookupError('');
    setLookupResult(null);

    try {
      const response = await fetch(
        `/api/mju/access-requests/status?id=${encodeURIComponent(requestId)}&email=${encodeURIComponent(email)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setLookupError(data.error || 'Request not found');
        setIsLoading(false);
        return;
      }

      setLookupResult(data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error looking up request:', error);
      setLookupError('Network error. Please try again.');
      setIsLoading(false);
    }
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case 'Approved':
        return styles.statusApproved;
      case 'Pending Review':
        return styles.statusPendingReview;
      default:
        return styles.statusPending;
    }
  };

  const approvedCount = MOCK.filter((r) => r.status === 'Approved').length;
  const pendingCount = MOCK.filter((r) => r.status !== 'Approved').length;

  return (
    <>
      <style>{getCSSVariables()}</style>
      <main style={styles.page}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Request Status</h1>
          <p style={styles.headerSubtitle}>
            Track all your API access requests and their current approval status in real-time.
          </p>
        </div>

        <div style={styles.container}>
          {/* Lookup Form */}
          <div
            style={{
              background: colors.white,
              border: `1px solid ${colors.border}`,
              borderRadius: '12px',
              padding: spacing.lg,
              marginBottom: spacing.xxl,
            }}
          >
            <button
              onClick={() => setShowLookup(!showLookup)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                color: colors.primary,
                cursor: 'pointer',
                padding: 0,
                marginBottom: showLookup ? spacing.md : 0,
              }}
            >
              {showLookup ? '▼' : '▶'} Look up your submitted request
            </button>

            {showLookup && (
              <form onSubmit={handleLookup}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: spacing.md, marginBottom: spacing.md }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: spacing.sm }}>
                      Request ID
                    </label>
                    <input
                      type="text"
                      value={requestId}
                      onChange={(e) => setRequestId(e.target.value)}
                      placeholder="e.g., MJU-API-20260520-ABCD"
                      style={{
                        width: '100%',
                        padding: `${spacing.sm} ${spacing.md}`,
                        borderRadius: '8px',
                        border: `1px solid ${colors.border}`,
                      }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, marginBottom: spacing.sm }}>
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      style={{
                        width: '100%',
                        padding: `${spacing.sm} ${spacing.md}`,
                        borderRadius: '8px',
                        border: `1px solid ${colors.border}`,
                      }}
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    padding: `${spacing.sm} ${spacing.lg}`,
                    background: colors.primary,
                    color: colors.white,
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: 600,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.7 : 1,
                  }}
                >
                  {isLoading ? 'Searching...' : 'Search Request'}
                </button>

                {lookupError && (
                  <div
                    style={{
                      marginTop: spacing.md,
                      padding: spacing.md,
                      background: '#fee2e2',
                      color: '#dc2626',
                      borderRadius: '8px',
                    }}
                  >
                    {lookupError}
                  </div>
                )}

                {lookupResult && (
                  <div
                    style={{
                      marginTop: spacing.md,
                      padding: spacing.md,
                      background: '#f0fdf4',
                      border: `1px solid ${colors.success}`,
                      borderRadius: '8px',
                    }}
                  >
                    <h3 style={{ marginTop: 0, color: colors.success }}>Request Found</h3>
                    <p>
                      <strong>ID:</strong> {lookupResult.requestId}
                    </p>
                    <p>
                      <strong>System:</strong> {lookupResult.systemName}
                    </p>
                    <p>
                      <strong>Status:</strong> {lookupResult.statusDisplay}
                    </p>
                    <p style={{ color: colors.textLight, fontSize: '0.9rem' }}>
                      {lookupResult.message}
                    </p>
                    <p style={{ fontSize: '0.85rem', color: colors.textLight }}>
                      Created: {new Date(lookupResult.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>

          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>{MOCK.length}</div>
              <div style={styles.statLabel}>Total Requests</div>
            </div>
            <div style={styles.statCard}>
              <div style={{ ...styles.statNumber, color: colors.success }}>{approvedCount}</div>
              <div style={styles.statLabel}>Approved</div>
            </div>
            <div style={styles.statCard}>
              <div style={{ ...styles.statNumber, color: colors.warning }}>{pendingCount}</div>
              <div style={styles.statLabel}>Pending</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statNumber}>3</div>
              <div style={styles.statLabel}>APIs Active</div>
            </div>
          </div>

          {/* Request Cards */}
          <div style={styles.grid}>
            {MOCK.map((request) => (
              <div
                key={request.id}
                style={styles.requestCard}
                onMouseEnter={(e) => {
                  if (window.innerWidth > 768) {
                    Object.assign(e.currentTarget.style, styles.requestCardHover);
                  }
                }}
                onMouseLeave={(e) => {
                  if (window.innerWidth > 768) {
                    Object.assign(e.currentTarget.style, styles.requestCard);
                  }
                }}
              >
                <div style={styles.requestHeader}>
                  <div style={styles.requestId}>{request.id}</div>
                  <span style={{ ...styles.statusBadge, ...getStatusBadgeStyle(request.status) }}>
                    {request.status}
                  </span>
                </div>

                <div style={styles.requestInfo}>
                  <div style={styles.requestInfoRow}>
                    <span style={styles.requestInfoLabel}>System</span>
                    <span style={styles.requestInfoValue}>{request.system}</span>
                  </div>
                  <div style={styles.requestInfoRow}>
                    <span style={styles.requestInfoLabel}>Endpoints</span>
                    <span style={styles.requestInfoValue}>{request.endpoints} APIs</span>
                  </div>
                  <div style={styles.requestInfoRow}>
                    <span style={styles.requestInfoLabel}>Created</span>
                    <span style={styles.requestInfoValue}>{request.created}</span>
                  </div>
                </div>

                <div style={styles.divider}></div>

                <div style={styles.requestActions}>
                  <button
                    style={styles.viewButton}
                    onMouseEnter={(e) => Object.assign(e.currentTarget.style, styles.viewButtonHover)}
                    onMouseLeave={(e) => Object.assign(e.currentTarget.style, styles.viewButton)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State Helper */}
          <div
            style={{
              background: colors.white,
              border: `1px solid ${colors.border}`,
              borderRadius: '12px',
              padding: spacing.xl,
              textAlign: 'center' as const,
            }}
          >
            <p style={{ color: colors.textLight, marginBottom: spacing.md }}>
              Don't see your request? It may take up to 2 business days for us to review and respond.
            </p>
            <a
              href="/mju-portal/request"
              style={{
                display: 'inline-block',
                padding: `${spacing.sm} ${spacing.lg}`,
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 100%)`,
                color: colors.white,
                borderRadius: '8px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              Submit New Request
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
