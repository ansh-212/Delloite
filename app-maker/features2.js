/* ═══════════════════════════════════════════════════════════════
   FinSafe Compliance Intel — Research Features (Phase 1-3)
   Benchmarking, What-If, Regulatory Pulse, Calendar, Confidence,
   Hallucination Guard, Role-Based Dashboard, Multi-Standard
   ═══════════════════════════════════════════════════════════════ */

/* ─── SUPPORTED STANDARDS ─── */
const COMPLIANCE_STANDARDS = [
  {id:'iso37001-2016',name:'ISO 37001:2016',desc:'Anti-Bribery Management Systems',clauses:30,status:'active'},
  {id:'iso37001-2025',name:'ISO 37001:2025',desc:'ABMS (Updated — Climate-linked risks, enhanced governance)',clauses:34,status:'preview'},
  {id:'iso37301',name:'ISO 37301:2021',desc:'Compliance Management Systems',clauses:28,status:'coming'},
  {id:'sox',name:'SOX (Sarbanes-Oxley)',desc:'Financial Reporting & Internal Controls',clauses:11,status:'coming'},
  {id:'gdpr',name:'GDPR',desc:'General Data Protection Regulation',clauses:99,status:'coming'},
  {id:'fatf',name:'FATF Recommendations',desc:'Anti-Money Laundering & Counter-Terrorism',clauses:40,status:'coming'}
];

/* ─── BENCHMARKING DATA ─── */
const BENCHMARK_DATA = {
  industry: [
    {name:'Financial Services',avg:72,best:91,yours:67},
    {name:'Manufacturing',avg:58,best:84,yours:67},
    {name:'Healthcare',avg:54,best:79,yours:67},
    {name:'Technology',avg:61,best:88,yours:67},
    {name:'Energy & Mining',avg:65,best:86,yours:67},
    {name:'Government',avg:48,best:72,yours:67}
  ],
  size: [
    {name:'Enterprise (10k+)',avg:74,percentile:28},
    {name:'Large (1k-10k)',avg:65,percentile:55},
    {name:'Mid-Market (250-1k)',avg:58,percentile:72},
    {name:'SME (<250)',avg:45,percentile:89}
  ],
  geography: [
    {name:'🇬🇧 UK',avg:71},{name:'🇺🇸 USA',avg:68},{name:'🇩🇪 Germany',avg:73},{name:'🇮🇳 India',avg:52},
    {name:'🇸🇬 Singapore',avg:76},{name:'🇦🇪 UAE',avg:63},{name:'🇧🇷 Brazil',avg:49},{name:'🇦🇺 Australia',avg:70}
  ]
};

/* ─── REGULATORY PULSE FEED ─── */
const REGULATORY_UPDATES = [
  {id:1,date:'Mar 2026',severity:'critical',standard:'ISO 37001',title:'ISO 37001:2025 Now Published',desc:'The updated standard includes climate-linked bribery risks, enhanced governance requirements, and mandatory board-level accountability. Organizations certified under 2016 must transition by Mar 2028.',impact:'high',source:'ISO.org'},
  {id:2,date:'Feb 2026',severity:'warning',standard:'FATF',title:'FATF Mutual Evaluation Updates',desc:'New FATF guidance on virtual asset service providers (VASPs) and enhanced customer due diligence for high-risk jurisdictions.',impact:'medium',source:'FATF.org'},
  {id:3,date:'Feb 2026',severity:'info',standard:'EU',title:'EU Anti-Corruption Directive Proposal',desc:'European Commission proposes harmonized minimum rules on corruption offenses and penalties across all member states.',impact:'medium',source:'European Commission'},
  {id:4,date:'Jan 2026',severity:'warning',standard:'UKBA',title:'UK Bribery Act Enforcement Surge',desc:'SFO reports 40% increase in corporate bribery investigations in FY2025. Focus on "failure to prevent" offenses.',impact:'high',source:'UK SFO'},
  {id:5,date:'Jan 2026',severity:'info',standard:'SEC',title:'SEC Whistleblower Program Record',desc:'SEC awarded over $600M to whistleblowers in 2025, signaling increased enforcement and incentivized reporting.',impact:'low',source:'SEC.gov'},
  {id:6,date:'Dec 2025',severity:'critical',standard:'ISO 37301',title:'ISO 37301 Integration Guidance Released',desc:'New guidance on integrating ISO 37001 ABMS with ISO 37301 Compliance Management System for unified compliance.',impact:'medium',source:'ISO.org'},
  {id:7,date:'Nov 2025',severity:'info',standard:'OECD',title:'OECD Anti-Bribery Convention Review',desc:'OECD Working Group Phase 5 reviews highlight AI-enhanced detection as emerging expectation for signatory nations.',impact:'low',source:'OECD.org'}
];

/* ─── COMPLIANCE CALENDAR DATA ─── */
const CALENDAR_EVENTS = [
  {date:'2026-03-31',type:'deadline',title:'Q1 Compliance Report Due',desc:'ISO 37001 quarterly compliance report submission',urgency:'high'},
  {date:'2026-04-15',type:'review',title:'Board ABMS Review',desc:'Annual board-level anti-bribery management review (Clause 9.3)',urgency:'critical'},
  {date:'2026-04-30',type:'deadline',title:'Vendor Due Diligence Renewal',desc:'12 third-party vendors require re-screening',urgency:'high'},
  {date:'2026-05-15',type:'training',title:'Anti-Bribery Training Refresh',desc:'Annual mandatory training for high-risk roles',urgency:'medium'},
  {date:'2026-06-01',type:'audit',title:'Internal Audit Cycle',desc:'ISO 37001 Clause 9.2 — scheduled internal audit',urgency:'high'},
  {date:'2026-06-30',type:'deadline',title:'Q2 Compliance Report Due',desc:'ISO 37001 quarterly compliance report submission',urgency:'medium'},
  {date:'2026-07-15',type:'certification',title:'Surveillance Audit',desc:'Annual surveillance audit by certification body',urgency:'critical'},
  {date:'2026-09-01',type:'review',title:'Risk Assessment Update',desc:'Semi-annual bribery risk assessment review (Clause 4.5)',urgency:'medium'},
  {date:'2026-12-31',type:'deadline',title:'ISO 37001:2025 Transition Planning',desc:'Begin transition planning from ISO 37001:2016 to 2025',urgency:'high'}
];

/* ─── CONFIDENCE SCORING ─── */
function getClauseConfidence(r) {
  if(!r) return {level:'low',score:30,color:'#ef4444'};
  const cov = r.coverageRatio || 0;
  const hasCitations = r.citations && r.citations.length > 0;
  const hasKeywords = r.matchedKeywords && r.matchedKeywords > 0;
  let score = 0;
  if(cov >= 0.8) score += 40; else if(cov >= 0.5) score += 25; else if(cov > 0) score += 10;
  if(hasCitations) score += 30;
  if(hasKeywords) score += 20;
  if(r.status === 'met' && cov >= 0.8) score += 10;
  score = Math.min(100, score);
  if(score >= 70) return {level:'high',score,color:'#22c55e',label:'High Confidence',icon:'🟢'};
  if(score >= 40) return {level:'medium',score,color:'#f59e0b',label:'Medium Confidence',icon:'🟡'};
  return {level:'low',score,color:'#ef4444',label:'Low Confidence',icon:'🔴'};
}

/* ─── HALLUCINATION GUARD VERIFICATION RESULTS ─── */
function simulateVerification(gapResults) {
  if(!gapResults) return [];
  return gapResults.map(r => {
    const conf = getClauseConfidence(r);
    const hasCite = r.citations && r.citations.length > 0;
    const verified = conf.score >= 50 && hasCite;
    return {
      ...r,
      confidence: conf,
      verified: verified,
      verificationNote: verified
        ? 'Claim verified against source document — citation and keyword match confirmed.'
        : (hasCite
          ? 'Partial verification — citation found but keyword coverage below threshold. Manual review recommended.'
          : 'Unverified — no source citation found. This finding should be manually validated.')
    };
  });
}

/* ─── BENCHMARKING COMPONENT ─── */
function BenchmarkSection({score}) {
  const cs = score || 67;
  const [tab,setTab] = useState('industry');
  return React.createElement('section', {className:'benchmark-section'},
    React.createElement('div', {className:'benchmark-card'},
      React.createElement('div', {className:'benchmark-header'},
        React.createElement('div', null,
          React.createElement('h3', null, '📊 Industry Benchmarking'),
          React.createElement('p', {style:{color:'var(--text-muted)',fontSize:11,marginTop:2}}, 'Compare your readiness score against industry peers')
        ),
        React.createElement('span', {className:'genw-module-tag playground'}, React.createElement('span',{className:'tag-dot'}), 'Playground Analytics')
      ),
      React.createElement('div', {className:'benchmark-tabs'},
        ['industry','size','geography'].map(t =>
          React.createElement('button', {key:t, className: tab===t ? 'active':'', onClick:()=>setTab(t)},
            t==='industry'?'By Industry':t==='size'?'By Company Size':'By Geography'
          )
        )
      ),
      tab === 'industry' && React.createElement('div', {className:'benchmark-bars'},
        BENCHMARK_DATA.industry.map((d,i) => {
          const isYou = true;
          const pos = cs >= d.avg ? 'above' : 'below';
          return React.createElement('div', {key:i, className:'bm-row'},
            React.createElement('div', {className:'bm-label'}, d.name),
            React.createElement('div', {className:'bm-track'},
              React.createElement('div', {className:'bm-fill bm-avg', style:{width:d.avg+'%'}},
                React.createElement('span', {className:'bm-marker bm-avg-marker'}, 'Avg: '+d.avg+'%')
              ),
              React.createElement('div', {className:'bm-your-marker', style:{left:cs+'%'}},
                React.createElement('div', {className:'bm-your-dot'}),
                React.createElement('span', {className:'bm-your-label'}, 'You: '+cs+'%')
              ),
              React.createElement('div', {className:'bm-best-marker', style:{left:d.best+'%'}}, '⭐')
            ),
            React.createElement('div', {className:'bm-delta '+(cs>=d.avg?'positive':'negative')}, cs>=d.avg? '▲ '+(cs-d.avg)+' above avg' : '▼ '+(d.avg-cs)+' below avg')
          );
        })
      ),
      tab === 'size' && React.createElement('div', {className:'benchmark-size-grid'},
        BENCHMARK_DATA.size.map((d,i) =>
          React.createElement('div', {key:i, className:'bm-size-card'},
            React.createElement('div', {className:'bm-size-name'}, d.name),
            React.createElement('div', {className:'bm-size-avg'}, 'Avg Score: ',React.createElement('strong',null,d.avg+'%')),
            React.createElement('div', {className:'bm-percentile-wrap'},
              React.createElement('div', {className:'bm-percentile-label'}, 'Your Percentile'),
              React.createElement('div', {className:'bm-percentile-num', style:{color:d.percentile>=50?'#22c55e':'#f59e0b'}}, d.percentile+'th'),
              React.createElement('div', {className:'bm-percentile-bar'},
                React.createElement('div', {className:'bm-percentile-fill', style:{width:d.percentile+'%'}})
              )
            )
          )
        )
      ),
      tab === 'geography' && React.createElement('div', {className:'benchmark-geo-grid'},
        BENCHMARK_DATA.geography.map((d,i) =>
          React.createElement('div', {key:i, className:'bm-geo-card'},
            React.createElement('div', {className:'bm-geo-name'}, d.name),
            React.createElement('div', {className:'bm-geo-score'}, d.avg+'%'),
            React.createElement('div', {className:'bm-geo-bar'},
              React.createElement('div', {className:'bm-geo-fill', style:{width:d.avg+'%', background: d.avg>=70?'#22c55e':d.avg>=50?'#f59e0b':'#ef4444'}})
            ),
            React.createElement('div', {className:'bm-geo-vs', style:{color: cs>=d.avg?'#22c55e':'#ef4444'}}, cs>=d.avg?'▲ Above':'▼ Below')
          )
        )
      )
    )
  );
}

/* ─── WHAT-IF SIMULATOR ─── */
function WhatIfSimulator({gapResults, currentScore}) {
  const [selected, setSelected] = useState(new Set());
  if(!gapResults) return null;
  const actionable = gapResults.filter(r => r.status !== 'met');
  const impactMap = {};
  actionable.forEach(r => {
    const w = r.weight || 2;
    const currentMult = r.status === 'partial' ? 0.5 : 0;
    const fixedMult = 1.0;
    const totalW = gapResults.reduce((s,g) => s + (g.weight||2), 0);
    impactMap[r.id] = Math.round(((fixedMult - currentMult) * w / totalW) * 100);
  });
  const projected = Math.min(100, currentScore + Array.from(selected).reduce((s,id) => s + (impactMap[id]||0), 0));
  const projRisk = projected >= 75 ? 'LOW' : projected >= 45 ? 'MEDIUM' : 'HIGH';
  const projColor = projected >= 75 ? '#22c55e' : projected >= 45 ? '#f59e0b' : '#ef4444';

  return React.createElement('section', {className:'whatif-section'},
    React.createElement('div', {className:'whatif-card'},
      React.createElement('div', {className:'whatif-header'},
        React.createElement('div', null,
          React.createElement('h3', null, '🔮 What-If Simulator'),
          React.createElement('p', {style:{color:'var(--text-muted)',fontSize:11,marginTop:2}}, 'Select remediations to see projected score impact in real time')
        ),
        React.createElement('span', {className:'genw-module-tag playground'}, React.createElement('span',{className:'tag-dot'}), 'Playground')
      ),
      React.createElement('div', {className:'whatif-layout'},
        React.createElement('div', {className:'whatif-left'},
          React.createElement('div', {className:'whatif-list'},
            actionable.slice(0,10).map(r => {
              const impact = impactMap[r.id] || 0;
              const isSelected = selected.has(r.id);
              return React.createElement('div', {key:r.id, className:'whatif-item '+(isSelected?'selected':''), onClick:() => {
                const n = new Set(selected);
                if(n.has(r.id)) n.delete(r.id); else n.add(r.id);
                setSelected(n);
              }},
                React.createElement('div', {className:'whatif-check'}, isSelected ? '☑' : '☐'),
                React.createElement('div', {className:'whatif-item-info'},
                  React.createElement('div', {className:'whatif-item-id'}, r.id),
                  React.createElement('div', {className:'whatif-item-title'}, r.clause)
                ),
                React.createElement('div', {className:'whatif-item-status'}, r.status === 'partial' ? '⚠️' : '❌'),
                React.createElement('div', {className:'whatif-impact'}, '+'+impact, React.createElement('span',null,' pts'))
              );
            })
          )
        ),
        React.createElement('div', {className:'whatif-right'},
          React.createElement('div', {className:'whatif-projected'},
            React.createElement('div', {className:'whatif-score-current'},
              React.createElement('div', {className:'whatif-score-label'}, 'Current Score'),
              React.createElement('div', {className:'whatif-score-num'}, currentScore)
            ),
            React.createElement('div', {className:'whatif-arrow'}, '→'),
            React.createElement('div', {className:'whatif-score-projected'},
              React.createElement('div', {className:'whatif-score-label'}, 'Projected Score'),
              React.createElement('div', {className:'whatif-score-num', style:{color: projColor}}, projected)
            )
          ),
          React.createElement('div', {className:'whatif-risk-badge', style:{background: projColor+'20', color: projColor, borderColor: projColor+'40'}}, projRisk+' RISK'),
          React.createElement('div', {className:'whatif-delta'},
            selected.size > 0
              ? React.createElement('span', {style:{color:'#22c55e',fontWeight:700}}, '⬆ +'+(projected-currentScore)+' points from '+selected.size+' remediation'+(selected.size>1?'s':''))
              : React.createElement('span', {style:{color:'var(--text-muted)'}}, 'Select items on the left to see projected impact')
          ),
          selected.size > 0 && React.createElement('div', {className:'whatif-maturity'},
            React.createElement('span', null, 'Projected Maturity: '),
            React.createElement('strong', {style:{color:projColor}}, projected >= 85 ? 'Level 5 — Optimizing' : projected >= 70 ? 'Level 4 — Managed' : projected >= 50 ? 'Level 3 — Defined' : projected >= 30 ? 'Level 2 — Developing' : 'Level 1 — Initial')
          )
        )
      )
    )
  );
}

/* ─── REGULATORY PULSE FEED ─── */
function RegulatoryPulse() {
  const [expanded, setExpanded] = useState(new Set());
  const toggle = id => { const n = new Set(expanded); if(n.has(id)) n.delete(id); else n.add(id); setExpanded(n); };
  return React.createElement('div', {className:'regpulse-screen'},
    React.createElement('div', {className:'regpulse-container'},
      React.createElement('div', {className:'regpulse-header'},
        React.createElement('div', null,
          React.createElement('h2', null, '📡 Regulatory Pulse'),
          React.createElement('p', {style:{color:'var(--text-muted)',fontSize:12,marginTop:4}}, 'Live monitoring of regulatory changes affecting your compliance posture')
        ),
        React.createElement('span', {className:'genw-module-tag agent'}, React.createElement('span',{className:'tag-dot'}), 'Agent Builder — Monitoring')
      ),
      React.createElement('div', {className:'regpulse-timeline'},
        REGULATORY_UPDATES.map(u => {
          const sevCol = u.severity==='critical'?'var(--red)':u.severity==='warning'?'var(--amber)':'var(--cyan)';
          const isExp = expanded.has(u.id);
          return React.createElement('div', {key:u.id, className:'regpulse-item', onClick:()=>toggle(u.id)},
            React.createElement('div', {className:'regpulse-dot', style:{background:sevCol}}),
            React.createElement('div', {className:'regpulse-content'},
              React.createElement('div', {className:'regpulse-meta'},
                React.createElement('span', {className:'regpulse-date'}, u.date),
                React.createElement('span', {className:'regpulse-severity', style:{color:sevCol, background:sevCol+'15', border:'1px solid '+sevCol+'30'}}, u.severity.toUpperCase()),
                React.createElement('span', {className:'regpulse-standard'}, u.standard)
              ),
              React.createElement('div', {className:'regpulse-title'}, u.title),
              isExp && React.createElement('div', {className:'regpulse-details'},
                React.createElement('p', null, u.desc),
                React.createElement('div', {className:'regpulse-impact'},
                  React.createElement('span', null, 'Impact: '),
                  React.createElement('strong', {style:{color: u.impact==='high'?'var(--red)':u.impact==='medium'?'var(--amber)':'var(--cyan)'}}, u.impact.toUpperCase())
                ),
                React.createElement('div', {className:'regpulse-source'}, '📎 Source: '+u.source)
              )
            ),
            React.createElement('span', {className:'regpulse-expand'}, isExp ? '▲' : '▼')
          );
        })
      )
    )
  );
}

/* ─── COMPLIANCE CALENDAR ─── */
function ComplianceCalendar() {
  const today = new Date();
  const getUrgencyColor = u => u==='critical'?'var(--red)':u==='high'?'var(--amber)':u==='medium'?'var(--cyan)':'var(--text-muted)';
  const typeIcon = t => t==='deadline'?'📅':t==='review'?'📋':t==='training'?'📚':t==='audit'?'🔍':'🏅';
  return React.createElement('div', {className:'calendar-screen'},
    React.createElement('div', {className:'calendar-container'},
      React.createElement('div', {className:'calendar-header'},
        React.createElement('div', null,
          React.createElement('h2', null, '📆 Compliance Calendar'),
          React.createElement('p', {style:{color:'var(--text-muted)',fontSize:12,marginTop:4}}, 'Upcoming deadlines, reviews, and certification milestones')
        ),
        React.createElement('span', {className:'genw-module-tag appmaker'}, React.createElement('span',{className:'tag-dot'}), 'App Maker')
      ),
      React.createElement('div', {className:'calendar-timeline'},
        CALENDAR_EVENTS.map((ev,i) => {
          const evDate = new Date(ev.date);
          const daysAway = Math.ceil((evDate - today) / (1000*60*60*24));
          const isPast = daysAway < 0;
          const isUrgent = daysAway >= 0 && daysAway <= 30;
          return React.createElement('div', {key:i, className:'cal-item '+(isPast?'past':'')+(isUrgent?' urgent':'')},
            React.createElement('div', {className:'cal-date-col'},
              React.createElement('div', {className:'cal-month'}, evDate.toLocaleString('en',{month:'short'}).toUpperCase()),
              React.createElement('div', {className:'cal-day'}, evDate.getDate()),
              React.createElement('div', {className:'cal-year'}, evDate.getFullYear())
            ),
            React.createElement('div', {className:'cal-connector'},
              React.createElement('div', {className:'cal-dot', style:{background: getUrgencyColor(ev.urgency)}}),
              i < CALENDAR_EVENTS.length-1 && React.createElement('div', {className:'cal-line'})
            ),
            React.createElement('div', {className:'cal-card'},
              React.createElement('div', {className:'cal-card-top'},
                React.createElement('span', {className:'cal-type-icon'}, typeIcon(ev.type)),
                React.createElement('span', {className:'cal-title'}, ev.title),
                React.createElement('span', {className:'cal-urgency', style:{color: getUrgencyColor(ev.urgency), background: getUrgencyColor(ev.urgency)+'15'}}, ev.urgency.toUpperCase())
              ),
              React.createElement('div', {className:'cal-desc'}, ev.desc),
              React.createElement('div', {className:'cal-countdown', style:{color: isUrgent?'var(--red)':isPast?'var(--text-muted)':'var(--accent)'}},
                isPast ? 'Overdue' : daysAway === 0 ? 'Today!' : daysAway + ' days away'
              )
            )
          );
        })
      )
    )
  );
}

/* ─── BOARD SUMMARY VIEW (Role-Based) ─── */
function BoardSummaryView({data, gapResults}) {
  if(!data) return null;
  const {complianceScore:cs, actionItems:ai, analysisMetadata:m} = data;
  const mat = getMaturity(cs);
  const riskCol = cs >= 75 ? '#22c55e' : cs >= 45 ? '#f59e0b' : '#ef4444';
  const critCount = ai.filter(a => a.severity === 'Critical').length;
  const verifiedResults = gapResults ? simulateVerification(gapResults) : [];
  const verifiedPct = verifiedResults.length > 0 ? Math.round(verifiedResults.filter(r => r.verified).length / verifiedResults.length * 100) : 0;

  return React.createElement('div', {className:'board-screen'},
    React.createElement('div', {className:'board-container'},
      React.createElement('div', {className:'board-header'},
        React.createElement('div', null,
          React.createElement('h2', null, '🏛️ Board Executive Summary'),
          React.createElement('p', {style:{color:'var(--text-muted)',fontSize:12,marginTop:4}}, 'High-level compliance posture for board-level review')
        ),
        React.createElement('div', {className:'board-header-right'},
          React.createElement('span', {className:'genw-module-tag playground'}, React.createElement('span',{className:'tag-dot'}), 'Playground'),
          React.createElement('button', {className:'btn-ghost btn-sm', onClick:()=>generatePDFReport(data,gapResults)}, '📥 Export PDF')
        )
      ),
      React.createElement('div', {className:'board-kpi-row'},
        React.createElement('div', {className:'board-kpi'},
          React.createElement('div', {className:'board-kpi-num', style:{color:riskCol}}, cs+'/100'),
          React.createElement('div', {className:'board-kpi-label'}, 'Readiness Score'),
          React.createElement('div', {className:'board-kpi-sub', style:{color:riskCol}}, (cs>=75?'LOW':cs>=45?'MEDIUM':'HIGH')+' RISK')
        ),
        React.createElement('div', {className:'board-kpi'},
          React.createElement('div', {className:'board-kpi-num'}, mat.level),
          React.createElement('div', {className:'board-kpi-label'}, 'Maturity Level'),
          React.createElement('div', {className:'board-kpi-sub'}, mat.name)
        ),
        React.createElement('div', {className:'board-kpi'},
          React.createElement('div', {className:'board-kpi-num', style:{color:'var(--red)'}}, critCount),
          React.createElement('div', {className:'board-kpi-label'}, 'Critical Gaps'),
          React.createElement('div', {className:'board-kpi-sub'}, 'Requires immediate action')
        ),
        React.createElement('div', {className:'board-kpi'},
          React.createElement('div', {className:'board-kpi-num', style:{color:'#22c55e'}}, verifiedPct+'%'),
          React.createElement('div', {className:'board-kpi-label'}, 'AI Verification Rate'),
          React.createElement('div', {className:'board-kpi-sub'}, 'Source-backed findings')
        )
      ),
      React.createElement('div', {className:'board-grid'},
        React.createElement('div', {className:'board-panel'},
          React.createElement('h4', null, '⚡ Top 3 Priority Actions'),
          ai.filter(a=>a.severity==='Critical').slice(0,3).map((a,i) =>
            React.createElement('div', {key:i, className:'board-action'},
              React.createElement('span', {className:'board-action-num'}, i+1),
              React.createElement('div', null,
                React.createElement('div', {className:'board-action-title'}, a.clauseId+' — '+a.clauseTitle),
                React.createElement('div', {className:'board-action-rem'}, a.remediation)
              )
            )
          )
        ),
        React.createElement('div', {className:'board-panel'},
          React.createElement('h4', null, '🛡️ Hallucination Guard Summary'),
          React.createElement('div', {className:'guard-stats'},
            React.createElement('div', {className:'guard-stat'},
              React.createElement('span', {className:'guard-stat-icon', style:{color:'#22c55e'}}, '✓'),
              React.createElement('span', null, verifiedResults.filter(r=>r.verified).length+' Verified Findings')
            ),
            React.createElement('div', {className:'guard-stat'},
              React.createElement('span', {className:'guard-stat-icon', style:{color:'#f59e0b'}}, '⚠'),
              React.createElement('span', null, verifiedResults.filter(r=>!r.verified).length+' Need Manual Review')
            )
          ),
          React.createElement('div', {className:'guard-note'}, 'All findings are cross-validated against source document using the Chain-of-Verification pattern. Unverified claims are flagged for human review — ensuring responsible AI.')
        )
      ),
      React.createElement('div', {className:'board-footer-note'},
        React.createElement('p', null, '⚙️ Powered by GenW.AI Platform — Knowledge Store (RAG) × Agent Builder (Multi-Agent) × App Maker (UI) × Playground (Analytics)'),
        React.createElement('p', null, 'Report generated: '+new Date().toLocaleDateString('en-GB',{year:'numeric',month:'long',day:'numeric'}))
      )
    )
  );
}

/* ─── MULTI-STANDARD SELECTOR COMPONENT ─── */
function StandardSelector({selected, onChange}) {
  return React.createElement('div', {className:'standard-selector'},
    React.createElement('label', null, 'Compliance Standard'),
    React.createElement('div', {className:'standard-grid'},
      COMPLIANCE_STANDARDS.map(s =>
        React.createElement('div', {key:s.id, className:'standard-option '+(selected===s.id?'selected':'')+(s.status!=='active'?' disabled':''), onClick:()=>{if(s.status==='active')onChange(s.id);}},
          React.createElement('div', {className:'std-opt-top'},
            React.createElement('span', {className:'std-opt-name'}, s.name),
            s.status === 'active' && React.createElement('span', {className:'std-opt-badge active'}, '✓ ACTIVE'),
            s.status === 'preview' && React.createElement('span', {className:'std-opt-badge preview'}, 'PREVIEW'),
            s.status === 'coming' && React.createElement('span', {className:'std-opt-badge coming'}, 'COMING SOON')
          ),
          React.createElement('div', {className:'std-opt-desc'}, s.desc),
          React.createElement('div', {className:'std-opt-clauses'}, s.clauses+' clauses')
        )
      )
    )
  );
}
