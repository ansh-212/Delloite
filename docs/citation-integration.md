# Source-Level Citation Integration

## Overview

This document describes how source-level citations are wired through the
entire compliance assessment pipeline, from document ingestion through to the
frontend dashboard — ensuring full transparency and traceability.

---

## Citation Flow

```
 Policy Document (PDF)
        │
        ▼
 ┌──────────────────────┐
 │  Knowledge Store      │  ◀── Original document stored with page-level indexing
 │  (RAG-enabled)        │      GenW.AI tracks chunk → page/section mapping
 └──────┬───────────────┘
        │
        ▼
 ┌──────────────────────┐
 │  LLM Summarization   │  ◀── Prompt instructs LLM to include pageRef & sectionRef
 │  Node                 │      for every summarised area
 └──────┬───────────────┘
        │  Output: policySummary with { content, pageRef, sectionRef }
        ▼
 ┌──────────────────────┐
 │  Gap Analysis         │  ◀── Maps each matched keyword back to the section
 │  (Custom Function)    │      that contains it, preserving citation metadata
 └──────┬───────────────┘
        │  Output: gapResults[].citations[]
        ▼
 ┌──────────────────────┐
 │  Score Calculator      │  ◀── Passes citation data through to actionItems
 │  (Custom Function)     │
 └──────┬───────────────┘
        │  Output: actionItems[].citations[]
        ▼
 ┌──────────────────────┐
 │  Compliance Dashboard │  ◀── Renders citation badges with document name,
 │  (App Maker)          │      page, section, and excerpt tooltip
 └──────────────────────┘
```

---

## Citation Data Schema

Each citation object follows this structure:

```json
{
  "keyword":    "due diligence",
  "document":   "Acme Corp Anti-Bribery Policy v3.2.pdf",
  "section":    "Section 6.1",
  "page":       "p.22-25",
  "excerpt":    "...Third-party due diligence procedures including KYC and background checks are documented..."
}
```

---

## Implementation Details

### 1. Knowledge Store Configuration

- Upload policy documents with **page-level chunking** enabled.
- GenW.AI's Knowledge Store automatically indexes chunks with position metadata.
- The ISO 37001 checklist JSON is also stored for RAG retrieval.

### 2. LLM Prompt Engineering (summarise-policy.prompt.md)

The system prompt explicitly requires the LLM to return:
- `pageRef`: Exact page numbers where information was found (e.g., "p.14-15")
- `sectionRef`: Document section identifiers (e.g., "Section 4.2")

This is critical — without these fields, downstream citation tracking fails.

### 3. Gap Analysis Citation Tracking (gap-analysis.js)

```javascript
// For each matched keyword, the code finds the best-matching policy section
// and creates a citation with:
{
  keyword:    keyword,           // The ISO 37001 keyword that matched
  document:   sourceDocName,     // Original document filename
  section:    section.sectionRef,// LLM-extracted section reference
  page:       section.pageRef,   // LLM-extracted page reference
  excerpt:    extractExcerpt()   // Short text excerpt around the keyword
}
```

The `extractExcerpt()` function captures ±60 characters around the keyword match,
providing context for the citation tooltip in the UI.

### 4. Score Calculator Pass-through (score-calculator.js)

The score calculator preserves citation data in each action item:
```javascript
actionItems[].citations = gapResults[].citations
```

### 5. Frontend Display (ComplianceDashboard.jsx)

Citations are rendered as interactive badges:

```jsx
<CitationBadge citation={citation} />
```

Each badge shows:
- 📎 Document name (clickable — links to Knowledge Store viewer)
- Page reference
- Section reference
- Hover tooltip shows the excerpt text

### 6. GenW.AI Security Features

- **Source-level citations** are a built-in GenW.AI security feature
- Enable "Citation Tracking" in Agent Builder settings
- The platform automatically traces LLM responses back to Knowledge Store chunks
- Combined with our manual citation tracking, this provides dual-layer transparency

---

## Audit Trail

For regulatory compliance, all citation data is preserved in:
1. `flowState.gapResults[].citations` — raw analysis citations
2. `flowState.actionItems[].citations` — frontend-ready citations
3. `flowState.analysisMetadata.sourceDocument` — source document reference

This enables auditors to verify any compliance finding back to the original
policy document text.

