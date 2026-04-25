/**
 * ============================================================================
 * GenW.AI Agent Builder — Custom Function Node: Score Calculator
 * ============================================================================
 *
 * PURPOSE:
 *   Reads the gap analysis results and computes a weighted Readiness Score
 *   (0-100). Outputs the score as flowState.complianceScore and assembles
 *   prioritised Action Items for the frontend dashboard.
 *
 * FLOW STATE INPUTS:
 *   - flowState.gapResults        (Array)  — Output from gap-analysis.js
 *   - flowState.analysisMetadata  (Object) — Metadata from gap-analysis.js
 *
 * FLOW STATE OUTPUTS:
 *   - flowState.complianceScore   (Number) — 0-100 readiness score
 *   - flowState.riskLevel         (String) — 'HIGH' | 'MEDIUM' | 'LOW'
 *   - flowState.actionItems       (Array)  — Prioritised remediation items
 *   - flowState.scoreSummary      (Object) — Breakdown by category
 *
 * USAGE IN GENW.AI:
 *   Paste this into a Custom Function Node placed AFTER the gap-analysis node.
 *   The output flowState.complianceScore becomes accessible to App Maker.
 * ============================================================================
 */

async function scoreCalculator(flowState) {
  // ── Guard ────────────────────────────────────────────────────────────────
  if (!flowState.gapResults || !Array.isArray(flowState.gapResults)) {
    throw new Error('[ScoreCalculator] flowState.gapResults is missing or not an array.');
  }

  const gapResults = flowState.gapResults;

  // ── Weighted score computation ────────────────────────────────────────────
  const STATUS_MULTIPLIER = {
    met:     1.0,
    partial: 0.5,
    gap:     0.0
  };

  let totalWeightedScore  = 0;
  let totalPossibleWeight = 0;

  const categoryScores = {};   // e.g. { "4": { earned, possible, clauses }, "5": ... }

  for (const result of gapResults) {
    const weight     = result.weight || 1;
    const multiplier = STATUS_MULTIPLIER[result.status] ?? 0;
    const earned     = weight * multiplier;

    totalWeightedScore  += earned;
    totalPossibleWeight += weight;

    // Group by ISO clause category (first digit before the dot)
    const category = result.id.split('.')[0];
    if (!categoryScores[category]) {
      categoryScores[category] = { earned: 0, possible: 0, clauses: [] };
    }
    categoryScores[category].earned   += earned;
    categoryScores[category].possible += weight;
    categoryScores[category].clauses.push(result.id);
  }

  // ── Final score ──────────────────────────────────────────────────────────
  const complianceScore = totalPossibleWeight > 0
    ? Math.round((totalWeightedScore / totalPossibleWeight) * 100)
    : 0;

  // ── Risk level classification ────────────────────────────────────────────
  let riskLevel;
  if (complianceScore >= 75) {
    riskLevel = 'LOW';
  } else if (complianceScore >= 45) {
    riskLevel = 'MEDIUM';
  } else {
    riskLevel = 'HIGH';
  }

  // ── Build category summary ───────────────────────────────────────────────
  const CATEGORY_NAMES = {
    '4':  'Context & Scope',
    '5':  'Leadership',
    '6':  'Planning',
    '7':  'Support',
    '8':  'Operations',
    '9':  'Performance Evaluation',
    '10': 'Improvement'
  };

  const scoreSummary = {};
  for (const [cat, data] of Object.entries(categoryScores)) {
    scoreSummary[cat] = {
      name:       CATEGORY_NAMES[cat] || `Category ${cat}`,
      score:      data.possible > 0 ? Math.round((data.earned / data.possible) * 100) : 0,
      earned:     data.earned,
      possible:   data.possible,
      clauseIds:  data.clauses
    };
  }

  // ── Build prioritised action items ───────────────────────────────────────
  const actionItems = gapResults
    .filter(r => r.status !== 'met')
    .map((r, index) => ({
      id:            `AI-${String(index + 1).padStart(3, '0')}`,
      clauseId:      r.id,
      clauseTitle:   r.clause,
      severity:      r.status === 'gap' ? 'Critical' : 'Moderate',
      priority:      computePriority(r),
      status:        r.status === 'gap' ? 'Not Addressed' : 'Partially Addressed',
      coverageRatio: r.coverageRatio,
      missingAreas:  r.missingKeywords || [],
      remediation:   r.remediation || 'Review and address this clause.',
      citations:     r.citations || [],
      sourceDocument: r.sourceDocument
    }))
    .sort((a, b) => b.priority - a.priority);   // Highest priority first

  // ── Write to Flow State ──────────────────────────────────────────────────
  flowState.complianceScore = complianceScore;
  flowState.riskLevel       = riskLevel;
  flowState.actionItems     = actionItems;
  flowState.scoreSummary    = scoreSummary;

  // Enrich existing metadata
  flowState.analysisMetadata = {
    ...flowState.analysisMetadata,
    scoredAt:           new Date().toISOString(),
    complianceScore,
    riskLevel,
    totalActionItems:   actionItems.length,
    criticalItems:      actionItems.filter(a => a.severity === 'Critical').length,
    moderateItems:      actionItems.filter(a => a.severity === 'Moderate').length
  };

  return flowState;
}

// ════════════════════════════════════════════════════════════════════════════
// HELPERS
// ════════════════════════════════════════════════════════════════════════════

/**
 * Computes a numeric priority (higher = more urgent) considering:
 *   - clause weight
 *   - whether it's a gap vs partial
 *   - whether the clause is required
 */
function computePriority(result) {
  let score = 0;

  // Base: weight of the clause (1-3)
  score += (result.weight || 1) * 10;

  // Gap = higher priority than partial
  if (result.status === 'gap')     score += 30;
  if (result.status === 'partial') score += 15;

  // Required clauses are more urgent
  if (result.required) score += 20;

  // Lower coverage = higher priority
  score += Math.round((1 - (result.coverageRatio || 0)) * 10);

  return score;
}

// ── Export ──────────────────────────────────────────────────────────────────
module.exports = scoreCalculator;
module.exports.computePriority = computePriority;

