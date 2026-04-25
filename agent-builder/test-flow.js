/**
 * ============================================================================
 * GenW.AI Agent Builder — Complete Flow Integration Test
 * ============================================================================
 *
 * This file simulates the full Agent Builder flow locally so you can test
 * the gap-analysis and score-calculator nodes without deploying to GenW.AI.
 *
 * Run:  node test-flow.js
 * ============================================================================
 */

const gapAnalysis    = require('./gap-analysis');
const scoreCalculator = require('./score-calculator');
const checklist       = require('../knowledge-store/iso37001-checklist.json');

// ── Simulated LLM output (policySummary) ────────────────────────────────────
// This mimics what the LLM Summarization Node would produce from a policy doc.
const mockPolicySummary = {
  organization_context: {
    content: "The organization has documented its context including the regulatory environment and industry-specific external issues. Internal issues such as organizational culture and governance structure are addressed.",
    pageRef: "p.2-3",
    sectionRef: "Section 1.1"
  },
  stakeholder_management: {
    content: "Key stakeholders including regulators, employees, and shareholders have been identified. Their anti-bribery expectations and requirements are documented in the stakeholder register.",
    pageRef: "p.4",
    sectionRef: "Section 1.2"
  },
  abms_scope: {
    content: "The scope of the anti-bribery management system covers all business units and subsidiaries. Boundaries and applicability are defined.",
    pageRef: "p.5",
    sectionRef: "Section 2.1"
  },
  management_system: {
    content: "A formal anti-bribery management system (ABMS) has been established and is maintained with documented processes for continual improvement.",
    pageRef: "p.6-8",
    sectionRef: "Section 2.2"
  },
  risk_assessment: {
    content: "Regular bribery risk assessments are conducted. The risk register identifies and evaluates bribery risks across business activities and geographies.",
    pageRef: "p.9-12",
    sectionRef: "Section 3"
  },
  leadership_commitment: {
    content: "The board and senior management demonstrate commitment through tone from the top communications and governance oversight.",
    pageRef: "p.13",
    sectionRef: "Section 4.1"
  },
  anti_bribery_policy: {
    content: "A formal anti-bribery policy with zero tolerance for bribery has been established. The code of conduct prohibits all forms of bribery.",
    pageRef: "p.14-15",
    sectionRef: "Section 4.2"
  },
  roles_responsibilities: {
    content: "A compliance officer has been appointed. Roles and responsibilities for the compliance function are documented but accountability chains need strengthening.",
    pageRef: "p.16",
    sectionRef: "Section 4.3"
  },
  risk_mitigation_actions: {
    content: "Not addressed in the reviewed document.",
    pageRef: null,
    sectionRef: null
  },
  objectives_planning: {
    content: "Not addressed in the reviewed document.",
    pageRef: null,
    sectionRef: null
  },
  resources: {
    content: "Budget and staffing for the compliance function are mentioned but specific resource allocation for the ABMS is not detailed.",
    pageRef: "p.17",
    sectionRef: "Section 5.1"
  },
  competence: {
    content: "Not addressed in the reviewed document.",
    pageRef: null,
    sectionRef: null
  },
  training_awareness: {
    content: "An e-learning training program exists for anti-bribery awareness. Annual workshops are conducted for high-risk roles.",
    pageRef: "p.18-19",
    sectionRef: "Section 5.3"
  },
  communication: {
    content: "Internal communication channels for reporting compliance matters exist.",
    pageRef: "p.20",
    sectionRef: "Section 5.4"
  },
  documentation: {
    content: "Document control procedures are in place. Records of policies and risk assessments are maintained with version control.",
    pageRef: "p.21",
    sectionRef: "Section 5.5"
  },
  due_diligence: {
    content: "Third-party due diligence procedures including KYC and background checks are documented for business associates, vendors, and suppliers.",
    pageRef: "p.22-25",
    sectionRef: "Section 6.1"
  },
  financial_controls: {
    content: "Financial controls including segregation of duties, approval thresholds, and audit trail requirements for payments and accounting are established.",
    pageRef: "p.26-28",
    sectionRef: "Section 6.2"
  },
  non_financial_controls: {
    content: "Policies on gifts, hospitality, and donations exist but facilitation payments guidance is unclear.",
    pageRef: "p.29",
    sectionRef: "Section 6.3"
  },
  business_associate_controls: {
    content: "Anti-bribery clauses are included in contracts with business associates. Subsidiaries are expected to implement equivalent controls.",
    pageRef: "p.30",
    sectionRef: "Section 6.4"
  },
  gifts_hospitality: {
    content: "Gift and hospitality thresholds and approval processes are defined. A gifts register is maintained.",
    pageRef: "p.31",
    sectionRef: "Section 6.5"
  },
  inadequacy_management: {
    content: "Not addressed in the reviewed document.",
    pageRef: null,
    sectionRef: null
  },
  whistleblowing: {
    content: "A whistleblower hotline is available for anonymous reporting. Retaliation protections are documented in the speak-up policy.",
    pageRef: "p.32-33",
    sectionRef: "Section 7.1"
  },
  investigation_procedures: {
    content: "Investigation procedures for bribery incidents exist including case management and disciplinary sanctions.",
    pageRef: "p.34-35",
    sectionRef: "Section 7.2"
  },
  hr_controls: {
    content: "Pre-employment screening and recruitment procedures are in place. Performance evaluation and disciplinary processes reference anti-bribery requirements.",
    pageRef: "p.36",
    sectionRef: "Section 7.3"
  },
  monitoring_measurement: {
    content: "Some KPIs and metrics for monitoring ABMS effectiveness are defined but the evaluation framework is incomplete.",
    pageRef: "p.37",
    sectionRef: "Section 8.1"
  },
  internal_audit: {
    content: "An internal audit program with a regular audit schedule exists. Independent review and assurance activities are conducted.",
    pageRef: "p.38-39",
    sectionRef: "Section 8.2"
  },
  management_review: {
    content: "Not addressed in the reviewed document.",
    pageRef: null,
    sectionRef: null
  },
  compliance_function: {
    content: "The compliance officer conducts ongoing compliance monitoring and reviews. Reports are submitted to the governance body.",
    pageRef: "p.40",
    sectionRef: "Section 8.4"
  },
  corrective_action: {
    content: "Corrective action procedures exist but root cause analysis processes are not formalised. Lessons learned are tracked informally.",
    pageRef: "p.41",
    sectionRef: "Section 9.1"
  },
  continual_improvement: {
    content: "Not addressed in the reviewed document.",
    pageRef: null,
    sectionRef: null
  }
};

// ════════════════════════════════════════════════════════════════════════════
// RUN THE FLOW
// ════════════════════════════════════════════════════════════════════════════

async function runTest() {
  console.log('╔══════════════════════════════════════════════════════════════╗');
  console.log('║   GenW.AI Compliance Agent — Flow Integration Test          ║');
  console.log('╚══════════════════════════════════════════════════════════════╝\n');

  // Step 1: Initialize flow state (simulates what GenW.AI provides)
  let flowState = {
    policySummary: mockPolicySummary,
    checklist:     checklist.clauses,
    sourceDocName: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
  };

  // Step 2: Run Gap Analysis
  console.log('▶ Running Gap Analysis...');
  flowState = await gapAnalysis(flowState);
  console.log(`  ✔ Analysed ${flowState.analysisMetadata.totalClauses} clauses`);
  console.log(`    Met: ${flowState.analysisMetadata.metCount} | Partial: ${flowState.analysisMetadata.partialCount} | Gap: ${flowState.analysisMetadata.gapCount}\n`);

  // Step 3: Run Score Calculator
  console.log('▶ Running Score Calculator...');
  flowState = await scoreCalculator(flowState);
  console.log(`  ✔ Compliance Score: ${flowState.complianceScore}/100`);
  console.log(`  ✔ Risk Level: ${flowState.riskLevel}`);
  console.log(`  ✔ Action Items: ${flowState.actionItems.length}\n`);

  // Step 4: Display results
  console.log('─────────────────────────────────────────────────────────');
  console.log('  COMPLIANCE READINESS SCORE');
  console.log('─────────────────────────────────────────────────────────');
  console.log(`  Score: ${flowState.complianceScore}/100    Risk: ${flowState.riskLevel}`);
  console.log('─────────────────────────────────────────────────────────\n');

  console.log('  CATEGORY BREAKDOWN:');
  for (const [cat, data] of Object.entries(flowState.scoreSummary)) {
    const bar = '█'.repeat(Math.floor(data.score / 5)) + '░'.repeat(20 - Math.floor(data.score / 5));
    console.log(`    ${cat.padEnd(4)} ${data.name.padEnd(25)} ${bar} ${data.score}%`);
  }

  console.log('\n  TOP ACTION ITEMS (Critical):');
  const criticalItems = flowState.actionItems.filter(a => a.severity === 'Critical').slice(0, 5);
  for (const item of criticalItems) {
    console.log(`    [${item.id}] Clause ${item.clauseId}: ${item.clauseTitle}`);
    console.log(`           → ${item.remediation.substring(0, 80)}...`);
    if (item.citations.length > 0) {
      console.log(`           📎 Source: ${item.citations[0].document} (${item.citations[0].page || 'N/A'})`);
    }
  }

  console.log('\n  PARTIAL ITEMS (Moderate):');
  const moderateItems = flowState.actionItems.filter(a => a.severity === 'Moderate').slice(0, 5);
  for (const item of moderateItems) {
    console.log(`    [${item.id}] Clause ${item.clauseId}: ${item.clauseTitle}`);
    console.log(`           Missing: ${item.missingAreas.join(', ')}`);
  }

  // Output the full flowState for inspection
  console.log('\n\n═══ Full flowState.complianceScore ═══');
  console.log(flowState.complianceScore);

  console.log('\n═══ Full flowState.actionItems (JSON) ═══');
  console.log(JSON.stringify(flowState.actionItems, null, 2));
}

runTest().catch(console.error);

