/* ═══════════════════════════════════════════════════════════════
   FinSafe Compliance Intel — Dashboard + Architecture + App
   ═══════════════════════════════════════════════════════════════ */

/* ─── HEATMAP TABLE ─── */
function HeatmapTable() {
  const rows = REGIONS.map(r => {
    const vals = HM_CATS.map(c => r.scores[c]);
    const avg = Math.round(vals.reduce((a,b) => a+b, 0) / vals.length);
    const cells = HM_CATS.map(c =>
      React.createElement('td', {key: c},
        React.createElement('div', {className: 'heatmap-cell', style: {backgroundColor: hmColor(r.scores[c])}}, r.scores[c] + '%')
      )
    );
    return React.createElement('tr', {key: r.name},
      React.createElement('td', {className: 'heatmap-region'},
        React.createElement('span', {className: 'hm-flag'}, r.flag), r.name
      ),
      ...cells,
      React.createElement('td', null,
        React.createElement('div', {className: 'heatmap-cell', style: {backgroundColor: hmColor(avg), fontWeight: 800}}, avg + '%')
      )
    );
  });
  return React.createElement('div', {className: 'heatmap-wrap'},
    React.createElement('table', {className: 'heatmap-table'},
      React.createElement('thead', null,
        React.createElement('tr', null,
          React.createElement('th', null, 'Region'),
          ...HM_CATS.map(c => React.createElement('th', {key: c}, HM_CAT_NAMES[c])),
          React.createElement('th', null, 'Avg')
        )
      ),
      React.createElement('tbody', null, ...rows)
    ),
    React.createElement('div', {className: 'heatmap-legend'},
      [{c:'#dc2626',l:'0-19%'},{c:'#ea580c',l:'20-39%'},{c:'#d97706',l:'40-59%'},{c:'#65a30d',l:'60-79%'},{c:'#16a34a',l:'80-100%'}].map(x =>
        React.createElement('div', {key: x.l, className: 'heatmap-legend-item'},
          React.createElement('div', {className: 'heatmap-legend-swatch', style: {background: x.c}}), x.l
        )
      )
    )
  );
}

/* ─── CATEGORY BAR ─── */
function CatBar({name, score, clauseIds}) {
  const c = score >= 75 ? '#22c55e' : score >= 45 ? '#f59e0b' : '#ef4444';
  const [w, setW] = useState(0);
  useEffect(() => { setTimeout(() => setW(score), 200); }, [score]);
  return React.createElement('div', {className: 'category-bar'},
    React.createElement('div', {className: 'category-header'},
      React.createElement('span', {className: 'category-name'}, name),
      React.createElement('span', {className: 'category-score', style: {color: c}}, score + '%')
    ),
    React.createElement('div', {className: 'category-track'},
      React.createElement('div', {className: 'category-fill', style: {width: w + '%', backgroundColor: c}})
    ),
    React.createElement('span', {className: 'category-clauses'}, 'Clauses: ' + clauseIds.join(', '))
  );
}

/* ─── CITATION ─── */
function Cit({citation: c}) {
  return React.createElement('div', {className: 'citation-badge', title: c.excerpt},
    React.createElement('span', {className: 'citation-icon'}, '📎'),
    React.createElement('span', {className: 'citation-doc'}, c.document),
    c.page && React.createElement('span', {className: 'citation-page'}, c.page),
    c.section && React.createElement('span', {className: 'citation-section'}, c.section)
  );
}

/* ─── ACTION ROW ─── */
function AR({item: it, isExpanded: ex, onToggle: ot}) {
  return React.createElement('div', {className: 'action-item ' + it.severity.toLowerCase()},
    React.createElement('div', {className: 'action-item-header', onClick: ot},
      React.createElement('div', {className: 'action-item-left'},
        React.createElement('span', {className: 'severity-badge ' + it.severity.toLowerCase()}, it.severity),
        React.createElement('span', {className: 'action-clause-id'}, it.clauseId),
        React.createElement('span', {className: 'action-clause-title'}, it.clauseTitle)
      ),
      React.createElement('div', {className: 'action-item-right'},
        React.createElement('span', {className: 'status-badge ' + (it.status === 'Not Addressed' ? 'gap' : 'partial')}, it.status),
        React.createElement('span', {className: 'expand-icon', style: {transform: ex ? 'rotate(0)' : 'rotate(-90deg)'}}, '▼')
      )
    ),
    ex && React.createElement('div', {className: 'action-item-details'},
      React.createElement('div', {className: 'detail-row'},
        React.createElement('strong', null, 'Remediation:'),
        React.createElement('p', null, it.remediation)
      ),
      it.missingAreas.length > 0 && React.createElement('div', {className: 'detail-row'},
        React.createElement('strong', null, 'Missing Areas:'),
        React.createElement('div', {className: 'missing-tags'}, it.missingAreas.map((a,i) => React.createElement('span', {key: i, className: 'missing-tag'}, a)))
      ),
      it.citations.length > 0 && React.createElement('div', {className: 'detail-row'},
        React.createElement('strong', null, 'Source Citations:'),
        React.createElement('div', {className: 'citations-list'}, it.citations.map((ci,i) => React.createElement(Cit, {key: i, citation: ci})))
      ),
      React.createElement('div', {className: 'detail-row'},
        React.createElement('strong', null, 'Coverage:'),
        React.createElement('div', {className: 'coverage-mini-bar'},
          React.createElement('div', {className: 'coverage-mini-track'},
            React.createElement('div', {className: 'coverage-mini-fill', style: {width: ((it.coverageRatio||0)*100) + '%'}})
          ),
          React.createElement('span', null, Math.round((it.coverageRatio||0)*100) + '%')
        )
      )
    )
  );
}

/* ─── DASHBOARD SCREEN ─── */
function DashboardScreen({data: d, onNew, gapResults}) {
  const [exp, setExp] = useState(new Set());
  const [fil, setFil] = useState('all');
  const {complianceScore: cs = 0, actionItems: ai = [], scoreSummary: ss = {}, analysisMetadata: m = {}} = d;
  const tog = id => { setExp(p => { const n = new Set(p); if(n.has(id)) n.delete(id); else n.add(id); return n; }); };
  const fa = fil === 'all' ? ai : ai.filter(a => a.severity.toLowerCase() === fil);
  const mat = getMaturity(cs);
  const MLEVELS = [{level:1,name:'Initial',range:'0-29',cls:'mat-initial'},{level:2,name:'Developing',range:'30-49',cls:'mat-developing'},{level:3,name:'Defined',range:'50-69',cls:'mat-defined'},{level:4,name:'Managed',range:'70-84',cls:'mat-managed'},{level:5,name:'Optimizing',range:'85-100',cls:'mat-optimizing'}];

  return React.createElement('div', {className: 'dashboard-screen'},
    React.createElement('div', {className: 'dashboard-container'},
      // Header
      React.createElement('header', {className: 'dash-header'},
        React.createElement('div', {className: 'dash-header-left'},
          React.createElement('div', {className: 'dash-brand'}, '🛡️ GenW.AI × Forensic & Financial Crime'),
          React.createElement('h1', null, 'ISO 37001 Compliance Dashboard'),
          React.createElement('p', {className: 'dash-subtitle'}, 'Anti-Bribery Management System Readiness Assessment'),
          React.createElement('span', {className: 'genw-module-tag playground', style:{marginTop:8}}, React.createElement('span',{className:'tag-dot'}), 'Playground — Live Analytics')
        ),
        React.createElement('div', {className: 'dash-header-right'},
          React.createElement('div', {className: 'dash-meta'},
            m.sourceDocument && React.createElement('span', null, '📄 ' + m.sourceDocument),
            m.analyzedAt && React.createElement('span', null, '🕐 ' + new Date(m.analyzedAt).toLocaleDateString()),
            m.questionnaireApplied && React.createElement('span', null, '✅ ' + m.questionsAnswered + ' questions applied')
          ),
          React.createElement('div', {className: 'dash-header-actions'},
            React.createElement('button', {className: 'btn-ghost btn-sm', onClick: onNew}, '📄 New Analysis'),
            React.createElement('button', {className: 'btn-ghost btn-sm', onClick: () => generatePDFReport(d, gapResults)}, '📥 Export PDF'),
            React.createElement('button', {className: 'btn-ghost btn-sm', onClick: () => window.print()}, '🖨️ Print')
          )
        )
      ),

      // Bento Grid: Score + Stats
      React.createElement('section', {className: 'bento-grid'},
        React.createElement('div', {className: 'bento-card score-card'},
          React.createElement('h3', null, 'Readiness Score'),
          React.createElement(CP, {score: cs})
        ),
        React.createElement('div', {className: 'bento-card'},
          React.createElement('h3', null, 'Clause Analysis'),
          React.createElement('div', {className: 'stats-row'},
            React.createElement('div', {className: 'stat-card total'}, React.createElement('span', {className: 'stat-number'}, React.createElement(AN, {value: m.totalClauses||0, duration: 800})), React.createElement('span', {className: 'stat-label'}, 'Total')),
            React.createElement('div', {className: 'stat-card met'}, React.createElement('span', {className: 'stat-number'}, React.createElement(AN, {value: m.metCount||0, duration: 800})), React.createElement('span', {className: 'stat-label'}, 'Met')),
            React.createElement('div', {className: 'stat-card partial'}, React.createElement('span', {className: 'stat-number'}, React.createElement(AN, {value: m.partialCount||0, duration: 800})), React.createElement('span', {className: 'stat-label'}, 'Partial')),
            React.createElement('div', {className: 'stat-card gap'}, React.createElement('span', {className: 'stat-number'}, React.createElement(AN, {value: m.gapCount||0, duration: 800})), React.createElement('span', {className: 'stat-label'}, 'Gaps'))
          )
        ),
        React.createElement('div', {className: 'bento-card'},
          React.createElement('h3', null, 'Clause Distribution'),
          React.createElement('div', {className: 'chart-center'}, React.createElement(DonutChart, {met: m.metCount||0, partial: m.partialCount||0, gap: m.gapCount||0, size: 170}))
        )
      ),

      // Charts Row
      React.createElement('section', {className: 'charts-row'},
        React.createElement('div', {className: 'chart-card'},
          React.createElement('h3', null, 'Category Radar'),
          React.createElement('div', {className: 'chart-center'}, React.createElement(RadarChart, {data: ss, size: 260}))
        ),
        React.createElement('div', {className: 'chart-card'},
          React.createElement('h3', null, 'Category Scores'),
          React.createElement('div', {className: 'chart-center'}, React.createElement(BarChart, {data: ss, width: 360, height: 230}))
        ),
        React.createElement('div', {className: 'chart-card'},
          React.createElement('h3', null, 'Risk Summary'),
          React.createElement('div', {style: {display:'flex', flexDirection:'column', gap:8, marginTop:8}},
            React.createElement('div', {style: {display:'flex', justifyContent:'space-between', padding:'10px 14px', background:'rgba(239,68,68,0.06)', borderRadius:8, border:'1px solid rgba(239,68,68,0.15)'}},
              React.createElement('span', {style:{fontSize:12,color:'#ef4444',fontWeight:600}}, '🔴 Critical'),
              React.createElement('span', {style:{fontSize:18,fontWeight:800,color:'#ef4444'}}, m.criticalItems || 0)
            ),
            React.createElement('div', {style: {display:'flex', justifyContent:'space-between', padding:'10px 14px', background:'rgba(245,158,11,0.06)', borderRadius:8, border:'1px solid rgba(245,158,11,0.15)'}},
              React.createElement('span', {style:{fontSize:12,color:'#f59e0b',fontWeight:600}}, '🟡 Moderate'),
              React.createElement('span', {style:{fontSize:18,fontWeight:800,color:'#f59e0b'}}, m.moderateItems || 0)
            ),
            React.createElement('div', {style: {display:'flex', justifyContent:'space-between', padding:'10px 14px', background:'rgba(34,197,94,0.06)', borderRadius:8, border:'1px solid rgba(34,197,94,0.15)'}},
              React.createElement('span', {style:{fontSize:12,color:'#22c55e',fontWeight:600}}, '🟢 Compliant'),
              React.createElement('span', {style:{fontSize:18,fontWeight:800,color:'#22c55e'}}, m.metCount || 0)
            )
          )
        )
      ),

      // Maturity
      React.createElement('section', {className: 'maturity-section'},
        React.createElement('h2', null, 'Compliance Maturity Level'),
        React.createElement('div', {className: 'maturity-grid'}, MLEVELS.map(ml =>
          React.createElement('div', {key: ml.level, className: `maturity-level ${ml.cls} ${mat.level===ml.level?'active-level':''}`},
            React.createElement('span', {className: 'mat-num'}, ml.level),
            React.createElement('span', {className: 'mat-name'}, ml.name),
            React.createElement('span', {className: 'mat-range'}, ml.range + '%')
          )
        )),
        React.createElement('div', {className: 'maturity-indicator'}, 'Current: Level ' + mat.level + ' — ' + mat.name + ' (Score: ' + cs + '/100)')
      ),

      // Heatmap
      React.createElement('section', {className: 'heatmap-section'},
        React.createElement('h2', null, 'Regional Compliance Heatmap'),
        React.createElement(HeatmapTable)
      ),

      // Category Bars
      React.createElement('section', {className: 'category-section'},
        React.createElement('h2', null, 'Category Breakdown'),
        React.createElement('div', {className: 'category-grid'}, Object.entries(ss).map(([c,i]) =>
          React.createElement(CatBar, {key: c, name: i.name, score: i.score, clauseIds: i.clauseIds})
        ))
      ),

      // Action Items
      React.createElement('section', {className: 'actions-section'},
        React.createElement('div', {className: 'actions-header'},
          React.createElement('h2', null, 'Action Items — Remediation Plan (' + ai.length + ')'),
          React.createElement('div', {className: 'filter-group'},
            React.createElement('button', {className: fil==='all'?'active':'', onClick:()=>setFil('all')}, 'All'),
            React.createElement('button', {className: fil==='critical'?'active':'', onClick:()=>setFil('critical')}, 'Critical (' + ai.filter(a=>a.severity==='Critical').length + ')'),
            React.createElement('button', {className: fil==='moderate'?'active':'', onClick:()=>setFil('moderate')}, 'Moderate (' + ai.filter(a=>a.severity==='Moderate').length + ')')
          )
        ),
        React.createElement('div', {className: 'actions-list'},
          fa.map(it => React.createElement(AR, {key: it.id, item: it, isExpanded: exp.has(it.id), onToggle: () => tog(it.id)})),
          fa.length === 0 && React.createElement('div', {className: 'empty-state'}, React.createElement('p', null, '✅ No action items match the current filter.'))
        )
      ),

      // Trend Chart
      React.createElement('section', {className: 'trend-section'},
        React.createElement('div', {className: 'trend-card'},
          React.createElement('h3', null, 'Compliance Score Trend — Historical'),
          React.createElement('div', {className: 'chart-center'}, React.createElement(TrendChart, {data: TREND_DATA, width: 680, height: 200, currentScore: cs})),
          React.createElement('div', {className: 'trend-meta'},
            React.createElement('div', {className: 'trend-stat'}, React.createElement('span', {className: 'trend-stat-num', style:{color:'#22c55e'}}, '+' + (cs - TREND_DATA[0].score)), React.createElement('span', {className: 'trend-stat-label'}, 'Total Improvement')),
            React.createElement('div', {className: 'trend-stat'}, React.createElement('span', {className: 'trend-stat-num', style:{color:'var(--accent)'}}, TREND_DATA.length), React.createElement('span', {className: 'trend-stat-label'}, 'Assessments')),
            React.createElement('div', {className: 'trend-stat'}, React.createElement('span', {className: 'trend-stat-num', style:{color:'var(--cyan)'}}, '12mo'), React.createElement('span', {className: 'trend-stat-label'}, 'Track Record'))
          )
        )
      ),

      // Benchmarking
      React.createElement(BenchmarkSection, {score: cs}),

      // What-If Simulator
      React.createElement(WhatIfSimulator, {gapResults, currentScore: cs}),

      // Footer
      React.createElement('footer', {className: 'dash-footer'},
        React.createElement('p', null, 'Powered by GenW.AI Playground | Every score backed by source-text citations | Framework Agnostic — swap Knowledge Base to switch standards')
      )
    )
  );
}

/* ─── ARCHITECTURE MODAL ─── */
function ArchModal({onClose}) {
  const nodes = [
    {icon:'📚',title:'Knowledge Store',desc:'ISO checklist + Policy docs',badge:'badge-knowledge'},
    {icon:'🧠',title:'Agent Builder',desc:'Multi-agent pipeline',badge:'badge-agent'},
    {icon:'🖥️',title:'App Maker',desc:'React portal + Upload',badge:'badge-appmaker'},
    {icon:'📊',title:'Playground',desc:'Live dashboards',badge:'badge-playground'}
  ];
  const rows = [
    ['Knowledge Store','GenW.AI built-in RAG','Store & retrieve policy docs via RAG indexing'],
    ['LLM Summarization','GenW.AI LLM Node (GPT-4)','Extract structured policy summary with citations'],
    ['Gap Analysis','Custom Function Node (JS)','Compare summary against ISO 37001 checklist'],
    ['Score Calculator','Custom Function Node (JS)','Compute weighted readiness score (0-100)'],
    ['Dynamic Questions','Custom Function Node (JS)','Generate targeted questions for gap clauses'],
    ['Dashboard','React via App Maker','Visualize score, categories, and action items'],
    ['Citation Layer','End-to-end pipeline','Track findings to source document text']
  ];
  return React.createElement('div', {className: 'arch-overlay', onClick: e => e.target === e.currentTarget && onClose()},
    React.createElement('div', {className: 'arch-modal'},
      React.createElement('h2', null, '🏗️ How We Built This'),
      React.createElement('p', {className: 'arch-sub'}, 'FinSafe Compliance Intel — GenW.AI Technical Architecture'),
      React.createElement('div', {className: 'arch-flow'},
        ...nodes.flatMap((n, i) => {
          const els = [React.createElement('div', {key: 'n'+i, className: 'arch-node'},
            React.createElement('div', {className: 'an-icon'}, n.icon),
            React.createElement('div', {className: 'an-title'}, n.title),
            React.createElement('div', {className: 'an-desc'}, n.desc),
            React.createElement('span', {className: 'sidebar-genw-badge ' + n.badge, style:{marginTop:6,display:'inline-block'}}, n.title.split(' ').pop())
          )];
          if(i < nodes.length - 1) els.push(React.createElement('span', {key: 'a'+i, className: 'arch-arrow'}, '→'));
          return els;
        })
      ),
      React.createElement('h3', {style:{fontSize:14,fontWeight:700,color:'#f0f0f5',marginBottom:12}}, 'Component Summary'),
      React.createElement('table', {className: 'arch-table'},
        React.createElement('thead', null, React.createElement('tr', null,
          React.createElement('th', null, 'Component'),
          React.createElement('th', null, 'Technology'),
          React.createElement('th', null, 'Purpose')
        )),
        React.createElement('tbody', null, rows.map((r, i) =>
          React.createElement('tr', {key: i},
            React.createElement('td', null, r[0]),
            React.createElement('td', null, r[1]),
            React.createElement('td', null, r[2])
          )
        ))
      ),
      React.createElement('div', {className: 'arch-security'},
        React.createElement('h4', null, '🔒 Security & Audit Layer'),
        React.createElement('ul', null,
          React.createElement('li', null, 'Source-level citations (document → page → section → excerpt)'),
          React.createElement('li', null, 'Dual-layer tracking (platform + custom citations)'),
          React.createElement('li', null, 'Audit trail in flowState metadata'),
          React.createElement('li', null, '100% on-prem deployment — no outbound traffic'),
          React.createElement('li', null, 'Enterprise-Grade GenW.AI Platform')
        )
      ),
      React.createElement('div', {style:{textAlign:'center',marginTop:20}},
        React.createElement('button', {className: 'btn-glow', onClick: onClose}, 'Close')
      )
    )
  );
}

/* ─── MAIN APP ─── */
function App() {
  const [screen, setScreen] = useState('hero');
  const [fn, setFn] = useState('');
  const [fs, setFs] = useState('');
  const [dd, setDd] = useState(null);
  const [gapResults, setGapResults] = useState(null);
  const [showArch, setShowArch] = useState(false);

  const onFile = e => { const f = e.target.files?.[0]; if(f) { setFn(f.name); setFs((f.size/1024).toFixed(0) + ' KB'); } };
  const onDrop = e => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if(f) { setFn(f.name); setFs((f.size/1024).toFixed(0) + ' KB'); } };
  const sample = () => { setFn('Acme Corp Anti-Bribery Policy v3.2.pdf'); setFs('2,400 KB'); };
  const reset = () => { setScreen('hero'); setFn(''); setFs(''); setDd(null); setGapResults(null); };
  const onProcessingDone = (d, gr) => { setDd(d); setGapResults(gr); setScreen('questionnaire'); };
  const onQuestionnaireDone = (answers) => { const updated = applyAnswers(gapResults, answers, fn); setDd(updated); setScreen('dashboard'); };

  const onNav = s => {
    if(s === 'hero') reset();
    else if(s === 'upload') { setScreen('upload'); }
    else if(s === 'evidence' && gapResults) setScreen('evidence');
    else if(s === 'questionnaire' && gapResults) setScreen('questionnaire');
    else if(s === 'dashboard' && dd) setScreen('dashboard');
    else if(s === 'regpulse') setScreen('regpulse');
    else if(s === 'calendar') setScreen('calendar');
    else if(s === 'board' && dd) setScreen('board');
  };

  return React.createElement('div', {className: 'app-layout'},
    React.createElement(Sidebar, {screen: screen, onNav: onNav}),
    React.createElement('div', {className: 'content-area'},
      React.createElement(Topbar, {screen: screen, onArch: () => setShowArch(true)}),
      React.createElement('main', {className: 'main-content'},
        screen === 'hero' && React.createElement(HeroScreen, {onStart: () => setScreen('upload'), onArch: () => setShowArch(true)}),
        screen === 'upload' && React.createElement(UploadScreen, {fn, fs, onFile, onDrop, onSample: sample, onRm: () => { setFn(''); setFs(''); }, onStart: () => setScreen('processing')}),
        screen === 'processing' && React.createElement(ProcessingScreen, {fn, onDone: onProcessingDone}),
        screen === 'questionnaire' && gapResults && React.createElement(QuestionnaireScreen, {gapResults, initialData: dd, fn, onDone: onQuestionnaireDone, onSkip: () => setScreen('dashboard')}),
        screen === 'evidence' && gapResults && React.createElement(EvidenceTracker, {gapResults}),
        screen === 'dashboard' && dd && React.createElement(DashboardScreen, {data: dd, onNew: reset, gapResults}),
        screen === 'regpulse' && React.createElement(RegulatoryPulse, null),
        screen === 'calendar' && React.createElement(ComplianceCalendar, null),
        screen === 'board' && dd && React.createElement(BoardSummaryView, {data: dd, gapResults})
      )
    ),
    showArch && React.createElement(ArchModal, {onClose: () => setShowArch(false)}),
    dd && React.createElement(AIChatWidget, {dashData: dd})
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
