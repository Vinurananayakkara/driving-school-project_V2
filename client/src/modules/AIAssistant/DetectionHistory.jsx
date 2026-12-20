import React, { useState, useEffect, useCallback, useContext } from 'react';
import axios from 'axios';
import { UserContext } from '../../App';

const SERVER_URL = 'http://localhost:3000';
const ITEMS_PER_PAGE = 10;
const MAX_PAGE_BUTTONS = 5;

const confClass = (c) => (c >= 0.7 ? 'ai-conf-high' : c >= 0.45 ? 'ai-conf-mid' : 'ai-conf-low');
const formatDate = (d) => new Date(d).toLocaleString();

const DetectionHistory = () => {
  const { user } = useContext(UserContext);

  const [records, setRecords] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null); // enlarged snapshot modal
  const [deletingAll, setDeletingAll] = useState(false);

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
  const isNormalUser = user?.role?.name === 'USER';
  const userId = user?._id;

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: ITEMS_PER_PAGE };
      if (debouncedSearch) params.signLabel = debouncedSearch;
      // Non-admin users only see their own
      if (isNormalUser) params.userId = userId;

      const res = await axios.get(`${SERVER_URL}/api/detections`, { params });
      setRecords(res.data.detections || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error('[History] Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, isNormalUser, userId]);

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  // Debounce the search input; fetching is triggered by debouncedSearch changing
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const handleDeleteAll = async () => {
    if (total === 0) return;

    const confirmed = window.confirm(
      `Delete all ${total} detection records?\n\nThis action cannot be undone.`
    );
    if (!confirmed) return;

    setDeletingAll(true);
    try {
      const params = {};
      // Normal users delete only their own records
      if (isNormalUser) params.userId = userId;

      await axios.delete(`${SERVER_URL}/api/detections/all`, { params });

      setRecords([]);
      setTotal(0);
      setPage(1);
    } catch (err) {
      console.error('[Delete All]', err);
      alert('Failed to delete detection records.');
    } finally {
      setDeletingAll(false);
    }
  };

  // Deletes only the logged-in user's own records (works for admins too)
  const handleDeleteMine = async () => {
    if (!userId) return;

    const confirmed = window.confirm(
      'Delete all of your detection records?\n\nThis action cannot be undone.'
    );
    if (!confirmed) return;

    setDeletingAll(true);
    try {
      await axios.delete(`${SERVER_URL}/api/detections/all`, {
        params: { userId },
      });

      setPage(1);
      // Refetch instead of clearing: an admin may still see other users' records
      await fetchRecords();
    } catch (err) {
      console.error('[Delete Mine]', err);
      alert('Failed to delete your detection records.');
    } finally {
      setDeletingAll(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this detection record?')) return;
    try {
      await axios.delete(`${SERVER_URL}/api/detections/${id}`);
      // If that was the last item on a later page, step back one page
      if (records.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchRecords();
      }
    } catch (err) {
      console.error('[Delete]', err);
    }
  };

  // Sliding window of page buttons around the current page
  const windowStart = Math.max(1, Math.min(page - 2, totalPages - MAX_PAGE_BUTTONS + 1));
  const windowEnd = Math.min(totalPages, windowStart + MAX_PAGE_BUTTONS - 1);
  const pageNumbers = [];
  for (let p = windowStart; p <= windowEnd; p++) pageNumbers.push(p);

  return (
    <div className="ai-history">
      {/* Header */}
      <div className="ai-history-header">
        <div>
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Detection Records</span>
          <span style={{ marginLeft: '0.75rem', fontSize: '0.78rem', color: '#64748b' }}>
            {total} total
          </span>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {/* Search */}
          <div className="ai-search-bar">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#64748b" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search by sign label…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Refresh */}
          <button
            className="ai-btn"
            onClick={fetchRecords}
            disabled={loading}
            style={{ padding: '0.4rem 0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>

          {/* Delete All */}
          <button
            className="ai-btn"
            onClick={handleDeleteAll}
            disabled={deletingAll || total === 0}
            style={{
              padding: '0.4rem 0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(239,68,68,0.08)',
              color: '#ef4444',
              border: '1px solid rgba(239,68,68,0.25)',
            }}
          >
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 6V4h8v2" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 6l-1 14H6L5 6" />
            </svg>
            {deletingAll ? 'Deleting...' : 'Delete All'}
          </button>

          {/* Delete only my records (useful for admins; same result as Delete All for normal users) */}
          {!isNormalUser && (
            <button
              className="ai-btn"
              onClick={handleDeleteMine}
              disabled={deletingAll || !userId}
              style={{
                padding: '0.4rem 0.75rem',
                background: 'rgba(239,68,68,0.08)',
                color: '#ef4444',
                border: '1px solid rgba(239,68,68,0.25)',
              }}
            >
              Delete Mine
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="ai-table-wrap">
        {loading ? (
          <div className="ai-empty">
            <div
              style={{
                width: 28,
                height: 28,
                border: '3px solid #334155',
                borderTopColor: '#3b82f6',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite',
                margin: '0 auto 0.5rem',
              }}
            />
            Loading records…
            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          </div>
        ) : records.length === 0 ? (
          <div className="ai-empty">
            <svg
              width="48"
              height="48"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#334155"
              strokeWidth={1.2}
              style={{ display: 'block', margin: '0 auto 0.75rem' }}
            >
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            No detection records yet.
            <br />
            <span style={{ fontSize: '0.78rem' }}>Start the camera and detect some road signs!</span>
          </div>
        ) : (
          <table className="ai-table">
            <thead>
              <tr>
                <th>Snapshot</th>
                <th>Sign Label</th>
                <th>Confidence</th>
                <th>User</th>
                <th>Timestamp</th>
                <th>Session</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r._id}>
                  {/* Snapshot thumbnail */}
                  <td>
                    {r.snapshot ? (
                      <img
                        src={r.snapshot}
                        alt={r.signLabel}
                        className="ai-thumb"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setPreview(r.snapshot)}
                        title="Click to enlarge"
                      />
                    ) : (
                      <div className="ai-no-thumb">No img</div>
                    )}
                  </td>
                  {/* Label */}
                  <td>
                    <span
                      style={{
                        fontWeight: 600,
                        textTransform: 'capitalize',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                      }}
                    >
                      <span>🚦</span> {r.signLabel}
                    </span>
                  </td>
                  {/* Confidence */}
                  <td>
                    <span className={`ai-conf-badge ${confClass(r.confidence)}`}>
                      {(r.confidence * 100).toFixed(1)}%
                    </span>
                  </td>
                  {/* User */}
                  <td style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
                    {r.username || r.userId?.username || '—'}
                  </td>
                  {/* Timestamp */}
                  <td style={{ color: '#94a3b8', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                    {formatDate(r.timestamp)}
                  </td>
                  {/* Session */}
                  <td style={{ color: '#475569', fontSize: '0.72rem', fontFamily: 'JetBrains Mono, monospace' }}>
                    {r.sessionId?.slice(-8) || '—'}
                  </td>
                  {/* Delete */}
                  <td>
                    <button className="ai-delete-btn" onClick={() => handleDelete(r._id)} title="Delete record">
                      <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="ai-pagination">
          <button className="ai-page-btn" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
            ← Prev
          </button>

          {windowStart > 1 && <span style={{ color: '#475569' }}>…</span>}

          {pageNumbers.map((p) => (
            <button
              key={p}
              className={`ai-page-btn ${page === p ? 'active' : ''}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}

          {windowEnd < totalPages && <span style={{ color: '#475569' }}>…</span>}

          <button
            className="ai-page-btn"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next →
          </button>
        </div>
      )}

      {/* Snapshot preview modal */}
      {preview && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={() => setPreview(null)}
        >
          <div style={{ position: 'relative' }} onClick={(e) => e.stopPropagation()}>
            <img
              src={preview}
              alt="Detection snapshot"
              style={{
                maxWidth: '90vw',
                maxHeight: '85vh',
                borderRadius: 12,
                border: '2px solid rgba(255,255,255,0.1)',
              }}
            />
            <button
              onClick={() => setPreview(null)}
              style={{
                position: 'absolute',
                top: -12,
                right: -12,
                background: '#1e293b',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '50%',
                color: '#fff',
                width: 32,
                height: 32,
                cursor: 'pointer',
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DetectionHistory;
