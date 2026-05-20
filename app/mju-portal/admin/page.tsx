'use client';
// app/mju-portal/admin/page.tsx
// DEV-ONLY admin review interface — no real authentication. Do not expose in production.
import React from 'react';
import { colors, spacing, typography } from '../shared-styles';

type RequestStatus = 'submitted' | 'under_review' | 'approved' | 'rejected';

interface AccessRequest {
  id: string;
  name: string;
  email: string;
  organization: string;
  systemName: string;
  url?: string;
  endpoints: string;
  sensitivity: string;
  purpose: string;
  status: RequestStatus;
  reviewerNote?: string;
  createdAt: string;
  updatedAt: string;
}

const VALID_STATUSES: RequestStatus[] = ['submitted', 'under_review', 'approved', 'rejected'];

const STATUS_LABELS: Record<RequestStatus, string> = {
  submitted: 'Submitted',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
};

const STATUS_COLORS: Record<RequestStatus, { bg: string; text: string; border: string }> = {
  submitted: { bg: '#eff6ff', text: '#1d4ed8', border: '#bfdbfe' },
  under_review: { bg: '#fffbeb', text: '#92400e', border: '#fde68a' },
  approved: { bg: '#ecfdf5', text: '#065f46', border: '#a7f3d0' },
  rejected: { bg: '#fef2f2', text: '#991b1b', border: '#fecaca' },
};

const TOKEN_KEY = 'apimju_admin_token';

export default function AdminPage() {
  const [requests, setRequests] = React.useState<AccessRequest[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [filterStatus, setFilterStatus] = React.useState<RequestStatus | 'all'>('all');
  const [search, setSearch] = React.useState('');
  const [selected, setSelected] = React.useState<AccessRequest | null>(null);
  const [patchStatus, setPatchStatus] = React.useState<RequestStatus | ''>('');
  const [patchNote, setPatchNote] = React.useState('');
  const [patching, setPatching] = React.useState(false);
  const [patchError, setPatchError] = React.useState('');
  const [patchSuccess, setPatchSuccess] = React.useState('');

  // Token management
  const [adminToken, setAdminToken] = React.useState('');
  const [tokenInput, setTokenInput] = React.useState('');
  const [tokenReady, setTokenReady] = React.useState(false);

  // Load token from localStorage on mount (client-only)
  React.useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY) ?? '';
    setAdminToken(stored);
    setTokenInput(stored);
    setTokenReady(true);
  }, []);

  const saveToken = () => {
    const trimmed = tokenInput.trim();
    localStorage.setItem(TOKEN_KEY, trimmed);
    setAdminToken(trimmed);
  };

  const clearToken = () => {
    localStorage.removeItem(TOKEN_KEY);
    setAdminToken('');
    setTokenInput('');
    setRequests([]);
  };

  const fetchRequests = React.useCallback(async (token: string) => {
    if (!token) {
      setError('Enter your admin token above to load requests.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/mju/admin/access-requests', {
        headers: { 'x-admin-token': token },
      });
      const data = await res.json();
      if (res.status === 401 || res.status === 503) {
        setError(`Access denied: ${data.error ?? 'Invalid token'}`);
      } else if (!data.success) {
        setError(data.error || 'Failed to load requests');
      } else {
        setRequests(data.requests);
      }
    } catch {
      setError('Network error — could not reach admin API');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    if (tokenReady && adminToken) fetchRequests(adminToken);
  }, [tokenReady, adminToken, fetchRequests]);

  const filtered = requests.filter((r) => {
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.systemName.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const openDetail = (r: AccessRequest) => {
    setSelected(r);
    setPatchStatus(r.status);
    setPatchNote(r.reviewerNote || '');
    setPatchError('');
    setPatchSuccess('');
  };

  const closeDetail = () => {
    setSelected(null);
    setPatchStatus('');
    setPatchNote('');
    setPatchError('');
    setPatchSuccess('');
  };

  const handlePatch = async () => {
    if (!selected) return;
    setPatching(true);
    setPatchError('');
    setPatchSuccess('');
    try {
      const body: { status?: string; reviewerNote?: string } = {};
      if (patchStatus && patchStatus !== selected.status) body.status = patchStatus;
      if (patchNote !== (selected.reviewerNote || '')) body.reviewerNote = patchNote;

      if (Object.keys(body).length === 0) {
        setPatchError('No changes to save.');
        setPatching(false);
        return;
      }

      const res = await fetch(`/api/mju/admin/access-requests/${selected.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': adminToken },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.status === 401 || res.status === 503) {
        setPatchError(`Access denied: ${data.error ?? 'Invalid token'}`);
      } else if (!data.success) {
        setPatchError(data.error || 'Update failed');
      } else {
        setPatchSuccess('Saved successfully.');
        const updated: AccessRequest = data.request;
        setRequests((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
        setSelected(updated);
        setPatchStatus(updated.status);
        setPatchNote(updated.reviewerNote || '');
      }
    } catch {
      setPatchError('Network error — could not save changes');
    } finally {
      setPatching(false);
    }
  };

  // ── Styles ────────────────────────────────────────────────────────────────
  const s = {
    page: {
      background: colors.surface,
      minHeight: '100vh',
      fontFamily: typography.fontFamily,
    } as React.CSSProperties,

    devBanner: {
      background: '#7c2d12',
      color: '#fff',
      textAlign: 'center' as const,
      padding: `${spacing.sm} ${spacing.md}`,
      fontSize: '0.85rem',
      fontWeight: 600,
      letterSpacing: '0.02em',
    } as React.CSSProperties,

    tokenPanel: {
      background: '#1e1b4b',
      color: '#e0e7ff',
      padding: spacing.lg,
      borderBottom: '4px solid #6366f1',
    } as React.CSSProperties,

    tokenPanelInner: {
      maxWidth: '1200px',
      margin: '0 auto',
    } as React.CSSProperties,

    tokenRow: {
      display: 'flex',
      gap: spacing.md,
      alignItems: 'center',
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,

    tokenLabel: {
      fontSize: '0.88rem',
      fontWeight: 600,
      color: '#c7d2fe',
      flexShrink: 0,
    } as React.CSSProperties,

    tokenInput: {
      padding: '7px 12px',
      borderRadius: '6px',
      border: '1px solid #4f46e5',
      background: '#312e81',
      color: '#e0e7ff',
      fontFamily: 'monospace',
      fontSize: '0.9rem',
      flexGrow: 1,
      minWidth: '200px',
    } as React.CSSProperties,

    tokenBtn: {
      padding: '7px 14px',
      borderRadius: '6px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.85rem',
      fontWeight: 600,
      background: '#6366f1',
      color: '#fff',
      fontFamily: typography.fontFamily,
    } as React.CSSProperties,

    tokenHint: {
      fontSize: '0.8rem',
      color: '#a5b4fc',
      marginTop: '6px',
    } as React.CSSProperties,

    header: {
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
      color: colors.white,
      padding: `${spacing.xl} ${spacing.lg}`,
      borderBottom: `4px solid ${colors.accent}`,
    } as React.CSSProperties,

    headerInner: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,

    headerTitle: {
      fontSize: '1.75rem',
      fontWeight: 800,
      letterSpacing: '-0.5px',
    } as React.CSSProperties,

    headerSub: {
      fontSize: '0.9rem',
      opacity: 0.85,
      marginTop: '4px',
    } as React.CSSProperties,

    backLink: {
      color: colors.white,
      textDecoration: 'none',
      fontSize: '0.9rem',
      opacity: 0.85,
      border: `1px solid rgba(255,255,255,0.3)`,
      borderRadius: '6px',
      padding: '6px 14px',
    } as React.CSSProperties,

    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: `${spacing.xl} ${spacing.lg}`,
    } as React.CSSProperties,

    toolbar: {
      display: 'flex',
      gap: spacing.md,
      marginBottom: spacing.lg,
      flexWrap: 'wrap' as const,
      alignItems: 'center',
    } as React.CSSProperties,

    input: {
      padding: '8px 12px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '0.9rem',
      fontFamily: typography.fontFamily,
      flexGrow: 1,
      minWidth: '220px',
    } as React.CSSProperties,

    select: {
      padding: '8px 12px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '0.9rem',
      fontFamily: typography.fontFamily,
      background: colors.white,
    } as React.CSSProperties,

    refreshBtn: {
      padding: '8px 14px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      background: colors.white,
      cursor: 'pointer',
      fontSize: '0.9rem',
      fontFamily: typography.fontFamily,
      fontWeight: 500,
    } as React.CSSProperties,

    statsBar: {
      display: 'flex',
      gap: spacing.md,
      marginBottom: spacing.xl,
      flexWrap: 'wrap' as const,
    } as React.CSSProperties,

    statChip: (status: RequestStatus | 'all') => ({
      padding: '6px 14px',
      borderRadius: '20px',
      fontSize: '0.82rem',
      fontWeight: 600,
      cursor: 'pointer',
      border: '1px solid transparent',
      background: filterStatus === status ? colors.primary : colors.white,
      color: filterStatus === status ? colors.white : colors.text,
      borderColor: filterStatus === status ? colors.primary : colors.border,
      transition: 'all 0.15s ease',
    }) as React.CSSProperties,

    table: {
      width: '100%',
      borderCollapse: 'collapse' as const,
      background: colors.white,
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    } as React.CSSProperties,

    th: {
      padding: '12px 16px',
      textAlign: 'left' as const,
      fontSize: '0.8rem',
      fontWeight: 600,
      color: colors.textLight,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
      background: colors.surface,
      borderBottom: `1px solid ${colors.border}`,
    } as React.CSSProperties,

    td: {
      padding: '12px 16px',
      fontSize: '0.9rem',
      borderBottom: `1px solid ${colors.border}`,
      color: colors.text,
      verticalAlign: 'middle' as const,
    } as React.CSSProperties,

    trHover: {
      cursor: 'pointer',
      transition: 'background 0.1s',
    } as React.CSSProperties,

    badge: (status: RequestStatus) => ({
      display: 'inline-block',
      padding: '3px 10px',
      borderRadius: '12px',
      fontSize: '0.78rem',
      fontWeight: 600,
      background: STATUS_COLORS[status].bg,
      color: STATUS_COLORS[status].text,
      border: `1px solid ${STATUS_COLORS[status].border}`,
    }) as React.CSSProperties,

    emptyState: {
      padding: spacing.xxl,
      textAlign: 'center' as const,
      color: colors.textLight,
      background: colors.white,
      borderRadius: '12px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    } as React.CSSProperties,

    // Detail panel overlay
    overlay: {
      position: 'fixed' as const,
      inset: 0,
      background: 'rgba(0,0,0,0.4)',
      zIndex: 50,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'flex-end',
    } as React.CSSProperties,

    panel: {
      background: colors.white,
      width: '480px',
      maxWidth: '100vw',
      height: '100vh',
      overflowY: 'auto' as const,
      padding: spacing.xl,
      boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
    } as React.CSSProperties,

    panelHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: spacing.lg,
    } as React.CSSProperties,

    panelTitle: {
      fontSize: '1.1rem',
      fontWeight: 700,
      color: colors.text,
    } as React.CSSProperties,

    closeBtn: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.4rem',
      color: colors.textLight,
      lineHeight: 1,
      padding: '4px 8px',
      borderRadius: '6px',
    } as React.CSSProperties,

    fieldLabel: {
      fontSize: '0.78rem',
      fontWeight: 600,
      color: colors.textLight,
      textTransform: 'uppercase' as const,
      letterSpacing: '0.05em',
      marginBottom: '4px',
    } as React.CSSProperties,

    fieldValue: {
      fontSize: '0.95rem',
      color: colors.text,
      marginBottom: spacing.md,
      wordBreak: 'break-word' as const,
    } as React.CSSProperties,

    divider: {
      border: 'none',
      borderTop: `1px solid ${colors.border}`,
      margin: `${spacing.lg} 0`,
    } as React.CSSProperties,

    patchLabel: {
      fontSize: '0.85rem',
      fontWeight: 600,
      color: colors.text,
      marginBottom: '6px',
      display: 'block',
    } as React.CSSProperties,

    patchSelect: {
      width: '100%',
      padding: '8px 12px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '0.9rem',
      fontFamily: typography.fontFamily,
      marginBottom: spacing.md,
      background: colors.white,
    } as React.CSSProperties,

    patchTextarea: {
      width: '100%',
      padding: '8px 12px',
      border: `1px solid ${colors.border}`,
      borderRadius: '8px',
      fontSize: '0.9rem',
      fontFamily: typography.fontFamily,
      resize: 'vertical' as const,
      minHeight: '80px',
      marginBottom: spacing.md,
      boxSizing: 'border-box' as const,
    } as React.CSSProperties,

    saveBtn: {
      background: colors.primary,
      color: colors.white,
      border: 'none',
      borderRadius: '8px',
      padding: '10px 22px',
      fontSize: '0.9rem',
      fontWeight: 600,
      cursor: 'pointer',
      fontFamily: typography.fontFamily,
      opacity: patching ? 0.7 : 1,
    } as React.CSSProperties,

    errorMsg: {
      color: colors.error,
      fontSize: '0.85rem',
      marginTop: '8px',
    } as React.CSSProperties,

    successMsg: {
      color: colors.success,
      fontSize: '0.85rem',
      marginTop: '8px',
    } as React.CSSProperties,
  };

  const counts = {
    all: requests.length,
    submitted: requests.filter((r) => r.status === 'submitted').length,
    under_review: requests.filter((r) => r.status === 'under_review').length,
    approved: requests.filter((r) => r.status === 'approved').length,
    rejected: requests.filter((r) => r.status === 'rejected').length,
  };

  return (
    <div style={s.page}>
      {/* DEV-ONLY warning banner */}
      <div style={s.devBanner}>
        ⚠ DEV-ONLY — Admin Review Interface — Prototype Token Auth — Do Not Use in Production
      </div>

      {/* Admin token config panel */}
      <div style={s.tokenPanel}>
        <div style={s.tokenPanelInner}>
          <div style={s.tokenRow}>
            <span style={s.tokenLabel}>Admin Token:</span>
            <input
              style={s.tokenInput}
              type="password"
              placeholder="Paste APIMJU_ADMIN_DEV_TOKEN value…"
              value={tokenInput}
              onChange={(e) => setTokenInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && saveToken()}
              autoComplete="off"
            />
            <button style={s.tokenBtn} onClick={saveToken}>
              {adminToken ? 'Update' : 'Set Token'}
            </button>
            {adminToken && (
              <button
                style={{ ...s.tokenBtn, background: '#7f1d1d' }}
                onClick={clearToken}
              >
                Clear
              </button>
            )}
          </div>
          <div style={s.tokenHint}>
            {adminToken
              ? '✓ Token set (stored in localStorage). Never share or commit this value.'
              : '⚠ No token set — set APIMJU_ADMIN_DEV_TOKEN in .env.local and paste its value here.'}
          </div>
        </div>
      </div>

      {/* Header */}
      <header style={s.header}>
        <div style={s.headerInner}>
          <div>
            <div style={s.headerTitle}>Admin Review — Access Requests</div>
            <div style={s.headerSub}>MJU API Platform · Internal Staff Tool</div>
          </div>
          <a href="/mju-portal" style={s.backLink}>
            ← Portal Home
          </a>
        </div>
      </header>

      <div style={s.container}>
        {/* Stats filter chips */}
        <div style={s.statsBar}>
          {(['all', ...VALID_STATUSES] as const).map((st) => (
            <button
              key={st}
              style={s.statChip(st)}
              onClick={() => setFilterStatus(st)}
            >
              {st === 'all' ? 'All' : STATUS_LABELS[st]} ({counts[st]})
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div style={s.toolbar}>
          <input
            style={s.input}
            type="search"
            placeholder="Search by ID, email, or system name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            style={s.select}
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as RequestStatus | 'all')}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            {VALID_STATUSES.map((st) => (
              <option key={st} value={st}>
                {STATUS_LABELS[st]}
              </option>
            ))}
          </select>
          <button style={s.refreshBtn} onClick={() => fetchRequests(adminToken)} disabled={loading}>
            {loading ? 'Loading…' : '↺ Refresh'}
          </button>
        </div>

        {/* Error state */}
        {error && <p style={{ color: colors.error, marginBottom: spacing.lg }}>{error}</p>}

        {/* Table */}
        {!loading && filtered.length === 0 ? (
          <div style={s.emptyState}>
            <p style={{ fontSize: '1rem', fontWeight: 500 }}>No requests found.</p>
            <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>
              Try changing the filter or submitting a request via /mju-portal/request.
            </p>
          </div>
        ) : (
          <table style={s.table}>
            <thead>
              <tr>
                <th style={s.th}>Request ID</th>
                <th style={s.th}>System Name</th>
                <th style={s.th}>Email</th>
                <th style={s.th}>Sensitivity</th>
                <th style={s.th}>Status</th>
                <th style={s.th}>Submitted</th>
                <th style={s.th}>Updated</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  style={s.trHover}
                  onClick={() => openDetail(r)}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.background = colors.surface;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.background = '';
                  }}
                >
                  <td style={{ ...s.td, fontFamily: 'monospace', fontSize: '0.82rem' }}>{r.id}</td>
                  <td style={s.td}>{r.systemName}</td>
                  <td style={{ ...s.td, color: colors.textLight }}>{r.email}</td>
                  <td style={s.td}>{r.sensitivity}</td>
                  <td style={s.td}>
                    <span style={s.badge(r.status)}>{STATUS_LABELS[r.status]}</span>
                  </td>
                  <td style={{ ...s.td, color: colors.textLight, fontSize: '0.82rem' }}>
                    {new Date(r.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ ...s.td, color: colors.textLight, fontSize: '0.82rem' }}>
                    {new Date(r.updatedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Detail / Edit panel */}
      {selected && (
        <div style={s.overlay} onClick={(e) => e.target === e.currentTarget && closeDetail()}>
          <div style={s.panel}>
            <div style={s.panelHeader}>
              <span style={s.panelTitle}>Request Detail</span>
              <button style={s.closeBtn} onClick={closeDetail} aria-label="Close">
                ×
              </button>
            </div>

            {/* Read-only fields */}
            <div>
              <div style={s.fieldLabel}>Request ID</div>
              <div style={{ ...s.fieldValue, fontFamily: 'monospace' }}>{selected.id}</div>

              <div style={s.fieldLabel}>Applicant</div>
              <div style={s.fieldValue}>{selected.name} · {selected.email}</div>

              <div style={s.fieldLabel}>Organization</div>
              <div style={s.fieldValue}>{selected.organization}</div>

              <div style={s.fieldLabel}>System Name</div>
              <div style={s.fieldValue}>{selected.systemName}</div>

              {selected.url && (
                <>
                  <div style={s.fieldLabel}>URL</div>
                  <div style={s.fieldValue}>{selected.url}</div>
                </>
              )}

              <div style={s.fieldLabel}>Endpoints Requested</div>
              <div style={s.fieldValue}>{selected.endpoints}</div>

              <div style={s.fieldLabel}>Sensitivity</div>
              <div style={s.fieldValue}>{selected.sensitivity}</div>

              <div style={s.fieldLabel}>Purpose</div>
              <div style={s.fieldValue}>{selected.purpose}</div>

              <div style={s.fieldLabel}>Submitted</div>
              <div style={s.fieldValue}>{new Date(selected.createdAt).toLocaleString()}</div>

              <div style={s.fieldLabel}>Last Updated</div>
              <div style={s.fieldValue}>{new Date(selected.updatedAt).toLocaleString()}</div>
            </div>

            <hr style={s.divider} />

            {/* Editable fields */}
            <div>
              <label style={s.patchLabel} htmlFor="patch-status">Update Status</label>
              <select
                id="patch-status"
                style={s.patchSelect}
                value={patchStatus}
                onChange={(e) => setPatchStatus(e.target.value as RequestStatus)}
              >
                {VALID_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {STATUS_LABELS[st]}
                  </option>
                ))}
              </select>

              <label style={s.patchLabel} htmlFor="patch-note">Reviewer Note</label>
              <textarea
                id="patch-note"
                style={s.patchTextarea}
                value={patchNote}
                maxLength={2000}
                placeholder="Optional reviewer note…"
                onChange={(e) => setPatchNote(e.target.value)}
              />

              <button
                style={s.saveBtn}
                onClick={handlePatch}
                disabled={patching}
              >
                {patching ? 'Saving…' : 'Save Changes'}
              </button>

              {patchError && <p style={s.errorMsg}>{patchError}</p>}
              {patchSuccess && <p style={s.successMsg}>{patchSuccess}</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
