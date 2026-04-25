import React, { useState, useEffect, useCallback } from 'react';
import './ComplianceDashboard.css';

/**
 * ============================================================================
 * GenW.AI App Maker — Compliance Dashboard Component
 * ============================================================================
 *
 * Displays the ISO 37001 Readiness Score as a circular progress bar,
 * category breakdown, and prioritised Action Items with source citations.
 *
 * USAGE IN APP MAKER:
 *   Import this component and pass the Agent endpoint URL or mock data.
 *
 *   <ComplianceDashboard agentEndpoint="/api/agent/compliance" />
 *   — or —
 *   <ComplianceDashboard data={flowStateFromAgent} />
 * ============================================================================
 */

// ── Circular Progress Bar ───────────────────────────────────────────────────
function CircularProgressBar({ score, size = 200, strokeWidth = 14 }) {
  const radius       = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset        = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 75) return '#22c55e';   // green
    if (s >= 45) return '#f59e0b';   // amber
    return '#ef4444';                // red
  };

  const getRiskLabel = (s) => {
    if (s >= 75) return 'LOW RISK';
    if (s >= 45) return 'MEDIUM RISK';
    return 'HIGH RISK';
  };

  const color = getColor(score);

  return (
    <div className="circular-progress-container">
      <svg width={size} height={size} className="circular-progress-svg">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="progress-ring"
          style={{
            transition: 'stroke-dashoffset 1.5s ease-in-out, stroke 0.5s ease',
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%'
          }}
        />
      </svg>
      <div className="progress-text">
        <span className="score-value" style={{ color }}>{score}</span>
        <span className="score-label">/ 100</span>
        <span className="risk-badge" style={{ backgroundColor: color }}>
          {getRiskLabel(score)}
        </span>
      </div>
    </div>
  );
}

// ── Category Score Bar ──────────────────────────────────────────────────────
function CategoryBar({ name, score, clauseIds }) {
  const getBarColor = (s) => {
    if (s >= 75) return '#22c55e';
    if (s >= 45) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="category-bar">
      <div className="category-header">
        <span className="category-name">{name}</span>
        <span className="category-score" style={{ color: getBarColor(score) }}>
          {score}%
        </span>
      </div>
      <div className="category-track">
        <div
          className="category-fill"
          style={{
            width: `${score}%`,
            backgroundColor: getBarColor(score),
            transition: 'width 1s ease-in-out'
          }}
        />
      </div>
      <span className="category-clauses">Clauses: {clauseIds.join(', ')}</span>
    </div>
  );
}

// ── Citation Badge ──────────────────────────────────────────────────────────
function CitationBadge({ citation }) {
  return (
    <div className="citation-badge" title={citation.excerpt}>
      <span className="citation-icon">📎</span>
      <span className="citation-doc">{citation.document}</span>
      {citation.page && <span className="citation-page">{citation.page}</span>}
      {citation.section && <span className="citation-section">{citation.section}</span>}
    </div>
  );
}

// ── Action Item Row ─────────────────────────────────────────────────────────
function ActionItemRow({ item, isExpanded, onToggle }) {
  return (
    <div className={`action-item ${item.severity.toLowerCase()}`}>
      <div className="action-item-header" onClick={onToggle}>
        <div className="action-item-left">
          <span className={`severity-badge ${item.severity.toLowerCase()}`}>
            {item.severity}
          </span>
          <span className="action-clause-id">{item.clauseId}</span>
          <span className="action-clause-title">{item.clauseTitle}</span>
        </div>
        <div className="action-item-right">
          <span className={`status-badge ${item.status === 'Not Addressed' ? 'gap' : 'partial'}`}>
            {item.status}
          </span>
          <span className="expand-icon">{isExpanded ? '▼' : '▶'}</span>
        </div>
      </div>

      {isExpanded && (
        <div className="action-item-details">
          <div className="detail-row">
            <strong>Remediation:</strong>
            <p>{item.remediation}</p>
          </div>

          {item.missingAreas.length > 0 && (
            <div className="detail-row">
              <strong>Missing Areas:</strong>
              <div className="missing-tags">
                {item.missingAreas.map((area, i) => (
                  <span key={i} className="missing-tag">{area}</span>
                ))}
              </div>
            </div>
          )}

          {item.citations.length > 0 && (
            <div className="detail-row">
              <strong>Source Citations:</strong>
              <div className="citations-list">
                {item.citations.map((cit, i) => (
                  <CitationBadge key={i} citation={cit} />
                ))}
              </div>
            </div>
          )}

          <div className="detail-row">
            <strong>Coverage:</strong>
            <div className="coverage-mini-bar">
              <div
                className="coverage-mini-fill"
                style={{ width: `${(item.coverageRatio || 0) * 100}%` }}
              />
              <span>{Math.round((item.coverageRatio || 0) * 100)}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Main Dashboard Component ────────────────────────────────────────────────
export default function ComplianceDashboard({ agentEndpoint, data: propData }) {
  const [data, setData]             = useState(propData || null);
  const [loading, setLoading]       = useState(!propData);
  const [error, setError]           = useState(null);
  const [expandedItems, setExpandedItems] = useState(new Set());
  const [filterSeverity, setFilterSeverity] = useState('all');

  // Fetch data from Agent endpoint if no prop data provided
  const fetchData = useCallback(async () => {
    if (propData) { setData(propData); setLoading(false); return; }
    if (!agentEndpoint) { setError('No agent endpoint or data provided.'); setLoading(false); return; }

    try {
      setLoading(true);
      const response = await fetch(agentEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'getComplianceResults' })
      });

      if (!response.ok) throw new Error(`Agent returned ${response.status}`);

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [agentEndpoint, propData]);

  useEffect(() => { fetchData(); }, [fetchData]);

  // Update if propData changes
  useEffect(() => {
    if (propData) setData(propData);
  }, [propData]);

  const toggleItem = (id) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // ── Render states ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-state">
          <div className="spinner" />
          <p>Analysing compliance posture...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-state">
          <h3>⚠ Analysis Error</h3>
          <p>{error}</p>
          <button onClick={fetchData}>Retry</button>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const {
    complianceScore = 0,
    riskLevel       = 'UNKNOWN',
    actionItems     = [],
    scoreSummary    = {},
    analysisMetadata = {}
  } = data;

  const filteredActions = filterSeverity === 'all'
    ? actionItems
    : actionItems.filter(a => a.severity.toLowerCase() === filterSeverity);

  // ── Main render ────────────────────────────────────────────────────────
  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div>
          <h1>ISO 37001 Compliance Dashboard</h1>
          <p className="subtitle">Anti-Bribery Management System Readiness Assessment</p>
        </div>
        <div className="header-meta">
          {analysisMetadata.sourceDocument && (
            <span className="meta-doc">📄 {analysisMetadata.sourceDocument}</span>
          )}
          {analysisMetadata.analyzedAt && (
            <span className="meta-date">
              🕐 {new Date(analysisMetadata.analyzedAt).toLocaleDateString()}
            </span>
          )}
        </div>
      </header>

      {/* Score Section */}
      <section className="score-section">
        <div className="score-card">
          <h2>Readiness Score</h2>
          <CircularProgressBar score={complianceScore} size={220} />
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-number">{analysisMetadata.totalClauses || 0}</span>
            <span className="stat-label">Total Clauses</span>
          </div>
          <div className="stat-card met">
            <span className="stat-number">{analysisMetadata.metCount || 0}</span>
            <span className="stat-label">Met</span>
          </div>
          <div className="stat-card partial">
            <span className="stat-number">{analysisMetadata.partialCount || 0}</span>
            <span className="stat-label">Partial</span>
          </div>
          <div className="stat-card gap">
            <span className="stat-number">{analysisMetadata.gapCount || 0}</span>
            <span className="stat-label">Gaps</span>
          </div>
        </div>
      </section>

      {/* Category Breakdown */}
      <section className="category-section">
        <h2>Category Breakdown</h2>
        <div className="category-grid">
          {Object.entries(scoreSummary).map(([cat, info]) => (
            <CategoryBar
              key={cat}
              name={info.name}
              score={info.score}
              clauseIds={info.clauseIds}
            />
          ))}
        </div>
      </section>

      {/* Action Items */}
      <section className="actions-section">
        <div className="actions-header">
          <h2>Action Items ({actionItems.length})</h2>
          <div className="filter-group">
            <button
              className={filterSeverity === 'all' ? 'active' : ''}
              onClick={() => setFilterSeverity('all')}
            >
              All
            </button>
            <button
              className={filterSeverity === 'critical' ? 'active' : ''}
              onClick={() => setFilterSeverity('critical')}
            >
              Critical ({actionItems.filter(a => a.severity === 'Critical').length})
            </button>
            <button
              className={filterSeverity === 'moderate' ? 'active' : ''}
              onClick={() => setFilterSeverity('moderate')}
            >
              Moderate ({actionItems.filter(a => a.severity === 'Moderate').length})
            </button>
          </div>
        </div>

        <div className="actions-list">
          {filteredActions.map(item => (
            <ActionItemRow
              key={item.id}
              item={item}
              isExpanded={expandedItems.has(item.id)}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
          {filteredActions.length === 0 && (
            <div className="empty-state">
              <p>✅ No action items match the current filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <p>
          Powered by <strong>GenW.AI</strong> | Source citations enabled for transparency |
          {' '}{analysisMetadata.criticalItems || 0} critical items require immediate attention
        </p>
      </footer>
    </div>
  );
}

