import React from 'react';
import ComplianceDashboard from './ComplianceDashboard';

/**
 * ============================================================================
 * Demo App Entry — renders the ComplianceDashboard with mock agent data.
 * Use this to preview the dashboard locally or in GenW.AI App Maker.
 * ============================================================================
 */

const MOCK_AGENT_RESPONSE = {
  complianceScore: 62,
  riskLevel: 'MEDIUM',
  analysisMetadata: {
    analyzedAt: '2026-03-11T10:30:00Z',
    sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf',
    totalClauses: 30,
    metCount: 16,
    partialCount: 8,
    gapCount: 6,
    criticalItems: 6,
    moderateItems: 8
  },
  scoreSummary: {
    '4':  { name: 'Context & Scope',         score: 80, clauseIds: ['4.1','4.2','4.3','4.4','4.5'] },
    '5':  { name: 'Leadership',              score: 75, clauseIds: ['5.1','5.2','5.3'] },
    '6':  { name: 'Planning',                score: 25, clauseIds: ['6.1','6.2'] },
    '7':  { name: 'Support',                 score: 65, clauseIds: ['7.1','7.2','7.3','7.4','7.5'] },
    '8':  { name: 'Operations',              score: 68, clauseIds: ['8.1','8.2','8.3','8.4','8.5','8.6','8.7','8.8','8.9'] },
    '9':  { name: 'Performance Evaluation',  score: 55, clauseIds: ['9.1','9.2','9.3','9.4'] },
    '10': { name: 'Improvement',             score: 25, clauseIds: ['10.1','10.2'] }
  },
  actionItems: [
    {
      id: 'AI-001',
      clauseId: '6.1',
      clauseTitle: 'Actions to address risks and opportunities',
      severity: 'Critical',
      priority: 70,
      status: 'Not Addressed',
      coverageRatio: 0,
      missingAreas: ['risk mitigation', 'controls', 'action plan', 'risk treatment', 'preventive measures'],
      remediation: 'Develop and document action plans to mitigate identified bribery risks, including specific controls and timelines.',
      citations: [],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-002',
      clauseId: '6.2',
      clauseTitle: 'Anti-bribery objectives and planning',
      severity: 'Critical',
      priority: 60,
      status: 'Not Addressed',
      coverageRatio: 0,
      missingAreas: ['objectives', 'targets', 'KPIs', 'measurable'],
      remediation: 'Set measurable anti-bribery objectives aligned with the policy, and create plans to achieve them.',
      citations: [],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-003',
      clauseId: '7.2',
      clauseTitle: 'Competence',
      severity: 'Critical',
      priority: 60,
      status: 'Not Addressed',
      coverageRatio: 0,
      missingAreas: ['competence', 'skills', 'qualifications', 'capability'],
      remediation: 'Assess competency requirements for all ABMS-related roles and ensure personnel have appropriate qualifications.',
      citations: [],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-004',
      clauseId: '9.3',
      clauseTitle: 'Management review',
      severity: 'Critical',
      priority: 60,
      status: 'Not Addressed',
      coverageRatio: 0,
      missingAreas: ['management review', 'board review', 'periodic review'],
      remediation: 'Conduct regular management reviews of the ABMS with documented inputs, outputs, and decisions.',
      citations: [],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-005',
      clauseId: '10.2',
      clauseTitle: 'Continual improvement',
      severity: 'Critical',
      priority: 60,
      status: 'Not Addressed',
      coverageRatio: 0,
      missingAreas: ['continual improvement', 'maturity', 'best practices'],
      remediation: 'Establish mechanisms for continual ABMS improvement, including trend analysis and benchmarking.',
      citations: [],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-006',
      clauseId: '8.6',
      clauseTitle: 'Managing inadequacy of anti-bribery controls',
      severity: 'Critical',
      priority: 58,
      status: 'Not Addressed',
      coverageRatio: 0,
      missingAreas: ['inadequacy', 'residual risk', 'compensating controls', 'escalation'],
      remediation: 'Define escalation procedures for situations where adequate anti-bribery controls cannot be implemented.',
      citations: [],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-007',
      clauseId: '5.3',
      clauseTitle: 'Organizational roles, responsibilities and authorities',
      severity: 'Moderate',
      priority: 40,
      status: 'Partially Addressed',
      coverageRatio: 0.5,
      missingAreas: ['authorities', 'accountability'],
      remediation: 'Strengthen accountability chains and formally document authority levels for ABMS implementation.',
      citations: [
        {
          keyword: 'compliance officer',
          document: 'Acme Corp Anti-Bribery Policy v3.2.pdf',
          section: 'Section 4.3',
          page: 'p.16',
          excerpt: '...A compliance officer has been appointed. Roles and responsibilities for the compliance function are documented...'
        }
      ],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-008',
      clauseId: '7.1',
      clauseTitle: 'Resources',
      severity: 'Moderate',
      priority: 38,
      status: 'Partially Addressed',
      coverageRatio: 0.33,
      missingAreas: ['funding', 'infrastructure', 'personnel'],
      remediation: 'Allocate adequate financial, human, and technological resources to implement and maintain the ABMS.',
      citations: [
        {
          keyword: 'budget',
          document: 'Acme Corp Anti-Bribery Policy v3.2.pdf',
          section: 'Section 5.1',
          page: 'p.17',
          excerpt: '...Budget and staffing for the compliance function are mentioned but specific resource allocation is not detailed...'
        }
      ],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-009',
      clauseId: '8.3',
      clauseTitle: 'Non-financial controls',
      severity: 'Moderate',
      priority: 35,
      status: 'Partially Addressed',
      coverageRatio: 0.5,
      missingAreas: ['facilitation payments', 'political contributions'],
      remediation: 'Develop clear policies for facilitation payments and political contributions to complement existing gift controls.',
      citations: [
        {
          keyword: 'gifts',
          document: 'Acme Corp Anti-Bribery Policy v3.2.pdf',
          section: 'Section 6.3',
          page: 'p.29',
          excerpt: '...Policies on gifts, hospitality, and donations exist but facilitation payments guidance is unclear...'
        }
      ],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-010',
      clauseId: '9.1',
      clauseTitle: 'Monitoring, measurement, analysis and evaluation',
      severity: 'Moderate',
      priority: 35,
      status: 'Partially Addressed',
      coverageRatio: 0.5,
      missingAreas: ['performance indicators', 'evaluation'],
      remediation: 'Complete the evaluation framework with formal performance indicators and regular effectiveness assessments.',
      citations: [
        {
          keyword: 'KPIs',
          document: 'Acme Corp Anti-Bribery Policy v3.2.pdf',
          section: 'Section 8.1',
          page: 'p.37',
          excerpt: '...Some KPIs and metrics for monitoring ABMS effectiveness are defined but the evaluation framework is incomplete...'
        }
      ],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    },
    {
      id: 'AI-011',
      clauseId: '10.1',
      clauseTitle: 'Nonconformity and corrective action',
      severity: 'Moderate',
      priority: 35,
      status: 'Partially Addressed',
      coverageRatio: 0.5,
      missingAreas: ['root cause', 'lessons learned'],
      remediation: 'Formalise root cause analysis processes and establish a structured lessons-learned program.',
      citations: [
        {
          keyword: 'corrective action',
          document: 'Acme Corp Anti-Bribery Policy v3.2.pdf',
          section: 'Section 9.1',
          page: 'p.41',
          excerpt: '...Corrective action procedures exist but root cause analysis processes are not formalised...'
        }
      ],
      sourceDocument: 'Acme Corp Anti-Bribery Policy v3.2.pdf'
    }
  ]
};

export default function DemoApp() {
  return (
    <div>
      <ComplianceDashboard data={MOCK_AGENT_RESPONSE} />
    </div>
  );
}

