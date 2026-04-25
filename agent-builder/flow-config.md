# Agent Builder Flow Configuration

## Overview

This document describes the GenW.AI Agent Builder visual flow for the
ISO 37001 Compliance Assessment Agent.

---

## Flow Diagram

```
┌─────────────────┐     ┌──────────────────────┐     ┌───────────────────┐     ┌──────────────────┐
│  Knowledge Store │────▶│   LLM Summarization  │────▶│   Gap Analysis    │────▶│  Score Calculator │
│  Retrieval Node  │     │       Node           │     │ (Custom Function) │     │ (Custom Function) │
└─────────────────┘     └──────────────────────┘     └───────────────────┘     └──────────────────┘
        │                         │                          │                          │
  Fetches policy           Uses prompt from            Reads:                    Reads:
  doc + ISO 37001        summarise-policy.prompt.md    • flowState.policySummary  • flowState.gapResults
  checklist from         to produce structured         • flowState.checklist
  Knowledge Store        JSON summary                  Writes:                   Writes:
                                                       • flowState.gapResults    • flowState.complianceScore
  Writes:                Writes:                       • flowState.analysis      • flowState.riskLevel
  • flowState.checklist  • flowState.policySummary       Metadata                • flowState.actionItems
  • flowState.           • flowState.sourceDocName                               • flowState.scoreSummary
    sourceDocName
```

---

## Node-by-Node Configuration

### Node 1: Knowledge Store Retrieval

| Setting           | Value                                           |
|-------------------|-------------------------------------------------|
| **Type**          | Knowledge Store Node                            |
| **Store**         | `compliance-docs`                               |
| **Documents**     | Client policy PDF + `iso37001-checklist.json`   |
| **RAG Mode**      | Enabled                                         |
| **Query**         | `"Retrieve the full anti-bribery policy content and the ISO 37001 checklist"` |
| **Output Vars**   | `flowState.policyDocument`, `flowState.checklist`, `flowState.sourceDocName` |

### Node 2: LLM Summarization

| Setting           | Value                                           |
|-------------------|-------------------------------------------------|
| **Type**          | LLM Node                                        |
| **Model**         | GPT-4 / GenW.AI default                        |
| **System Prompt** | Contents of `summarise-policy.prompt.md`        |
| **User Input**    | `flowState.policyDocument`                      |
| **Output Var**    | `flowState.policySummary` (parsed JSON)         |
| **Temperature**   | 0.1 (low for factual extraction)                |
| **Citations**     | Enabled — tracks source pages                   |

### Node 3: Gap Analysis (Custom Function)

| Setting           | Value                                           |
|-------------------|-------------------------------------------------|
| **Type**          | Custom Function Node                            |
| **Code**          | Contents of `gap-analysis.js`                   |
| **Inputs**        | `flowState.policySummary`, `flowState.checklist`, `flowState.sourceDocName` |
| **Outputs**       | `flowState.gapResults`, `flowState.analysisMetadata` |

### Node 4: Score Calculator (Custom Function)

| Setting           | Value                                           |
|-------------------|-------------------------------------------------|
| **Type**          | Custom Function Node                            |
| **Code**          | Contents of `score-calculator.js`               |
| **Inputs**        | `flowState.gapResults`, `flowState.analysisMetadata` |
| **Outputs**       | `flowState.complianceScore`, `flowState.riskLevel`, `flowState.actionItems`, `flowState.scoreSummary` |

---

## Flow State Variables (Complete Reference)

| Variable                      | Type     | Set By          | Used By               |
|-------------------------------|----------|-----------------|------------------------|
| `flowState.policyDocument`    | String   | Node 1          | Node 2                 |
| `flowState.checklist`         | Array    | Node 1          | Node 3                 |
| `flowState.sourceDocName`     | String   | Node 1          | Node 3, Node 4         |
| `flowState.policySummary`     | Object   | Node 2          | Node 3                 |
| `flowState.gapResults`        | Array    | Node 3          | Node 4                 |
| `flowState.analysisMetadata`  | Object   | Node 3, Node 4  | App Maker              |
| `flowState.complianceScore`   | Number   | Node 4          | App Maker              |
| `flowState.riskLevel`         | String   | Node 4          | App Maker              |
| `flowState.actionItems`       | Array    | Node 4          | App Maker              |
| `flowState.scoreSummary`      | Object   | Node 4          | App Maker              |

---

## Testing

Run `node agent-builder/test-flow.js` to simulate the complete flow locally.

