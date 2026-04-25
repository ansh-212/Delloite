/**
 * ============================================================================
 * GenW.AI Agent Builder — Custom Function Node: Gap Analysis
 * ============================================================================
 *
 * PURPOSE:
 *   Takes an LLM-generated policy summary and compares it against the
 *   ISO 37001 checklist to identify compliance gaps.
 *
 * FLOW STATE INPUTS:
 *   - flowState.policySummary   (Object)  — LLM-structured summary keyed by clause area
 *   - flowState.checklist       (Array)   — ISO 37001 checklist items from Knowledge Store
 *   - flowState.sourceDocName   (String)  — Name of the source policy document
 *
 * FLOW STATE OUTPUTS:
 *   - flowState.gapResults      (Array)   — Per-clause analysis results with citations
 *   - flowState.analysisMetadata (Object) — Timestamps, doc info, summary stats
 *
 * USAGE IN GENW.AI:
 *   Paste this entire file content into a Custom Function Node in the Agent Builder.
 *   Connect it AFTER the LLM summarization node and BEFORE the scoring node.
 * ============================================================================
 */

async function gapAnalysis(flowState) {
  // ── Guard: validate inputs ────────────────────────────────────────────────
  if (!flowState.policySummary || typeof flowState.policySummary !== 'object') {
    throw new Error('[GapAnalysis] flowState.policySummary is missing or not an object.');
  }
  if (!flowState.checklist || !Array.isArray(flowState.checklist)) {
    throw new Error('[GapAnalysis] flowState.checklist is missing or not an array.');
  }

  const policySummary = flowState.policySummary;
  const checklist     = flowState.checklist;
  const sourceDocName = flowState.sourceDocName || 'Unknown Document';

  /**
   * Flattens the policySummary into a single searchable text blob
   * and also keeps per-section references for citation tracking.
   */
  const policySections = buildPolicySections(policySummary);
  const fullPolicyText = policySections.map(s => s.text).join(' ').toLowerCase();

  // ── Analyse each checklist clause ─────────────────────────────────────────
  const gapResults = checklist.map(clauseItem => {
    return analyseClause(clauseItem, policySections, fullPolicyText, sourceDocName);
  });

  // ── Summary statistics ────────────────────────────────────────────────────
  const met     = gapResults.filter(r => r.status === 'met').length;
  const partial = gapResults.filter(r => r.status === 'partial').length;
  const gap     = gapResults.filter(r => r.status === 'gap').length;

  flowState.gapResults = gapResults;
  flowState.analysisMetadata = {
    analyzedAt:       new Date().toISOString(),
    sourceDocument:   sourceDocName,
    totalClauses:     checklist.length,
    metCount:         met,
    partialCount:     partial,
    gapCount:         gap,
    coveragePercent:  Math.round(((met + partial * 0.5) / checklist.length) * 100)
  };

  return flowState;
}

// ════════════════════════════════════════════════════════════════════════════
// HELPER FUNCTIONS
// ════════════════════════════════════════════════════════════════════════════

/**
 * Converts the LLM policy summary object into an array of
 * { sectionKey, text, pageRef } entries for citation tracking.
 *
 * The LLM is expected to return a structure like:
 * {
 *   "anti_bribery_policy": {
 *     "content": "The company maintains a zero-tolerance policy...",
 *     "pageRef": "p.4-5",
 *     "sectionRef": "Section 3.1"
 *   },
 *   ...
 * }
 *
 * It also handles a flat string format as a fallback.
 */
function buildPolicySections(summary) {
  const sections = [];

  for (const [key, value] of Object.entries(summary)) {
    if (typeof value === 'string') {
      sections.push({
        sectionKey: key,
        text: value,
        pageRef: null,
        sectionRef: null
      });
    } else if (typeof value === 'object' && value !== null) {
      sections.push({
        sectionKey: key,
        text: value.content || value.text || JSON.stringify(value),
        pageRef: value.pageRef || value.page || null,
        sectionRef: value.sectionRef || value.section || null
      });
    }
  }

  return sections;
}

/**
 * Analyses a single ISO 37001 clause against the policy sections.
 * Uses keyword matching with a coverage threshold to classify status.
 *
 * @param {Object} clauseItem  — One checklist entry
 * @param {Array}  sections    — Parsed policy sections
 * @param {string} fullText    — Lowercase concatenation of all sections
 * @param {string} docName     — Source document name for citation
 * @returns {Object} analysis result
 */
function analyseClause(clauseItem, sections, fullText, docName) {
  const keywords        = clauseItem.keywords || [];
  const totalKeywords   = keywords.length;

  if (totalKeywords === 0) {
    return buildResult(clauseItem, 'gap', 0, [], [], docName);
  }

  // Track which keywords were found and where
  const matchedKeywords   = [];
  const unmatchedKeywords = [];
  const citations         = [];

  for (const keyword of keywords) {
    const kw      = keyword.toLowerCase();
    const found   = fullText.includes(kw);

    if (found) {
      matchedKeywords.push(keyword);

      // Find the best-matching section for citation
      const citingSection = findBestSection(kw, sections);
      if (citingSection) {
        citations.push({
          keyword:    keyword,
          document:   docName,
          section:    citingSection.sectionRef,
          page:       citingSection.pageRef,
          excerpt:    extractExcerpt(citingSection.text, kw, 120)
        });
      }
    } else {
      unmatchedKeywords.push(keyword);
    }
  }

  // Determine status based on coverage ratio
  const coverageRatio = matchedKeywords.length / totalKeywords;
  let status;

  if (coverageRatio >= 0.7) {
    status = 'met';
  } else if (coverageRatio >= 0.3) {
    status = 'partial';
  } else {
    status = 'gap';
  }

  return buildResult(clauseItem, status, coverageRatio, unmatchedKeywords, citations, docName);
}

/**
 * Finds the policy section with the highest density of the keyword.
 */
function findBestSection(keyword, sections) {
  let best      = null;
  let bestCount = 0;

  for (const section of sections) {
    const text  = section.text.toLowerCase();
    const count = countOccurrences(text, keyword);
    if (count > bestCount) {
      bestCount = count;
      best      = section;
    }
  }

  return best;
}

/**
 * Counts non-overlapping occurrences of a substring.
 */
function countOccurrences(text, sub) {
  let count = 0;
  let pos   = 0;
  while ((pos = text.indexOf(sub, pos)) !== -1) {
    count++;
    pos += sub.length;
  }
  return count;
}

/**
 * Extracts a short excerpt around the first occurrence of a keyword.
 */
function extractExcerpt(text, keyword, maxLength) {
  const lower = text.toLowerCase();
  const idx   = lower.indexOf(keyword);
  if (idx === -1) return '';

  const start = Math.max(0, idx - Math.floor(maxLength / 2));
  const end   = Math.min(text.length, start + maxLength);
  let excerpt = text.slice(start, end).trim();

  if (start > 0)           excerpt = '...' + excerpt;
  if (end < text.length)   excerpt = excerpt + '...';

  return excerpt;
}

/**
 * Builds a standardized result object for one clause.
 */
function buildResult(clauseItem, status, coverageRatio, gaps, citations, docName) {
  return {
    id:                clauseItem.id,
    clause:            clauseItem.clause,
    description:       clauseItem.description,
    required:          clauseItem.required,
    weight:            clauseItem.weight || 1,
    status:            status,                        // 'met' | 'partial' | 'gap'
    coverageRatio:     Math.round(coverageRatio * 100) / 100,
    missingKeywords:   gaps,
    citations:         citations,
    remediationNeeded: status !== 'met',
    remediation:       status !== 'met' ? clauseItem.remediationGuidance : null,
    sourceDocument:    docName
  };
}

// ── Export for GenW.AI Custom Function Node ──────────────────────────────────
// In GenW.AI, the platform calls the default export with (flowState).
// For local testing, we also export helpers.
module.exports          = gapAnalysis;
module.exports.analyseClause       = analyseClause;
module.exports.buildPolicySections = buildPolicySections;


