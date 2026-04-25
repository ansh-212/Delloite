# Architecture Overview

## Forensic & Financial Crime Compliance Tool — GenW.AI POC

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          GenW.AI Platform                                    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                        KNOWLEDGE STORE                              │    │
│  │                                                                     │    │
│  │   📄 Client Policy Documents (PDF)     📋 iso37001-checklist.json  │    │
│  │   ├── Page-level chunking enabled      ├── 30 ISO clauses          │    │
│  │   ├── RAG indexing                     ├── Keywords per clause     │    │
│  │   └── Citation metadata tracked        └── Weighted scoring        │    │
│  │                                                                     │    │
│  └──────────────────────────────┬──────────────────────────────────────┘    │
│                                 │                                           │
│  ┌──────────────────────────────▼──────────────────────────────────────┐    │
│  │                        AGENT BUILDER                                │    │
│  │                                                                     │    │
│  │   ┌──────────┐   ┌──────────────┐   ┌─────────────┐   ┌────────┐  │    │
│  │   │Knowledge │──▶│     LLM      │──▶│    Gap      │──▶│ Score  │  │    │
│  │   │Store     │   │Summarization │   │  Analysis   │   │Calc.   │  │    │
│  │   │Retrieval │   │   Node       │   │(Custom Fn)  │   │(Custom │  │    │
│  │   │  Node    │   │              │   │             │   │  Fn)   │  │    │
│  │   └──────────┘   └──────────────┘   └─────────────┘   └────────┘  │    │
│  │                                                                     │    │
│  │   Flow State Variables:                                             │    │
│  │   policySummary → gapResults → complianceScore + actionItems       │    │
│  │                                                                     │    │
│  └──────────────────────────────┬──────────────────────────────────────┘    │
│                                 │                                           │
│  ┌──────────────────────────────▼──────────────────────────────────────┐    │
│  │                         APP MAKER                                   │    │
│  │                                                                     │    │
│  │   ┌───────────────────────────────────────────────────────────┐     │    │
│  │   │           COMPLIANCE DASHBOARD (React)                    │     │    │
│  │   │                                                           │     │    │
│  │   │   ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │     │    │
│  │   │   │  Circular   │  │  Category    │  │  Action Items │  │     │    │
│  │   │   │  Progress   │  │  Breakdown   │  │  + Citations  │  │     │    │
│  │   │   │  Bar (62%)  │  │  Bars        │  │  List         │  │     │    │
│  │   │   └─────────────┘  └──────────────┘  └───────────────┘  │     │    │
│  │   │                                                           │     │    │
│  │   └───────────────────────────────────────────────────────────┘     │    │
│  │                                                                     │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                       SECURITY LAYER                                │    │
│  │                                                                     │    │
│  │   ✔ Source-level citations (document → page → section → excerpt)   │    │
│  │   ✔ Dual-layer tracking (platform citations + custom citations)    │    │
│  │   ✔ Audit trail in flowState metadata                              │    │
│  │   ✔ Document provenance for every compliance finding               │    │
│  │                                                                     │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Component Summary

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Knowledge Store | GenW.AI built-in | Store & retrieve policy docs + checklist via RAG |
| LLM Summarization | GenW.AI LLM Node (GPT-4) | Extract structured policy summary with citations |
| Gap Analysis | JavaScript (Custom Function Node) | Compare summary against ISO 37001 checklist |
| Score Calculator | JavaScript (Custom Function Node) | Compute weighted readiness score (0-100) |
| Dashboard | React (App Maker) | Visualise score, categories, and action items |
| Citation Layer | End-to-end pipeline | Track findings back to source document text |

---

## Data Flow

1. **Input**: Client uploads anti-bribery policy document to Knowledge Store
2. **Retrieval**: Knowledge Store Node fetches document + ISO 37001 checklist
3. **Summarization**: LLM analyses policy and produces structured JSON with citations
4. **Gap Analysis**: Custom Function compares summary against 30 ISO clauses
5. **Scoring**: Custom Function computes weighted score and prioritises action items
6. **Display**: App Maker dashboard renders score, breakdown, and actionable remediation steps

---

## Scoring Model

```
Readiness Score = (Σ clause_weight × status_multiplier) / (Σ clause_weight) × 100

Where:
  status_multiplier:  met = 1.0  |  partial = 0.5  |  gap = 0.0
  clause_weight:      1 (optional)  |  2 (standard required)  |  3 (critical required)

Risk Classification:
  Score ≥ 75  →  LOW RISK    (green)
  Score ≥ 45  →  MEDIUM RISK (amber)
  Score < 45  →  HIGH RISK   (red)
```

---

## File Structure

```
compliance-tool/
├── knowledge-store/
│   └── iso37001-checklist.json          # 30-clause ISO 37001 checklist
├── agent-builder/
│   ├── flow-config.md                   # Visual flow documentation
│   ├── summarise-policy.prompt.md       # LLM system prompt
│   ├── gap-analysis.js                  # Custom Function: compare summary ↔ checklist
│   ├── score-calculator.js              # Custom Function: compute complianceScore
│   └── test-flow.js                     # Local integration test
├── app-maker/
│   ├── ComplianceDashboard.jsx          # React dashboard component
│   ├── ComplianceDashboard.css          # Dashboard styling
│   └── DemoApp.jsx                      # Demo with mock data
└── docs/
    ├── architecture.md                  # This file
    └── citation-integration.md          # Citation wiring documentation
```

