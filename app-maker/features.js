/* ═══════════════════════════════════════════════════════════════
   FinSafe Compliance Intel — Additional Features
   AI Chat, Trends, Evidence Tracker, Notifications, PDF Export
   ═══════════════════════════════════════════════════════════════ */

/* ─── SIMULATED TREND DATA ─── */
const TREND_DATA = [
  {date:'Jan 2025',score:28,label:'Initial Upload'},
  {date:'Mar 2025',score:34,label:'Policy Revision 1'},
  {date:'May 2025',score:42,label:'Training Rollout'},
  {date:'Jul 2025',score:51,label:'Q3 Audit'},
  {date:'Sep 2025',score:58,label:'Due Diligence Update'},
  {date:'Nov 2025',score:63,label:'Whistleblower Policy'},
  {date:'Jan 2026',score:67,label:'Current Analysis'}
];

const NOTIFICATIONS = [
  {id:1,type:'critical',icon:'🔴',title:'6 Critical Gaps Detected',desc:'Clauses 6.1, 6.2, 7.2, 8.6, 9.3, 10.2 require immediate attention.',time:'Just now',unread:true},
  {id:2,type:'warning',icon:'⚠️',title:'Annual Management Review Overdue',desc:'ISO 37001 Clause 9.3 requires at least annual board-level review. Last review: 14 months ago.',time:'2h ago',unread:true},
  {id:3,type:'info',icon:'📋',title:'Due Diligence Renewal Approaching',desc:'Third-party due diligence for 12 vendors expires in 30 days. Schedule re-screening.',time:'5h ago',unread:true},
  {id:4,type:'success',icon:'✅',title:'Training Program Completion at 94%',desc:'E-learning anti-bribery module completed by 94% of employees. 47 outstanding.',time:'1d ago',unread:false},
  {id:5,type:'warning',icon:'🔒',title:'Policy Document Version Outdated',desc:'Anti-Bribery Policy v3.2 was last updated 8 months ago. Consider a revision cycle.',time:'2d ago',unread:false},
  {id:6,type:'info',icon:'📊',title:'Quarterly Report Due in 15 Days',desc:'ISO 37001 compliance quarterly report for Q1 2026 submission deadline approaching.',time:'3d ago',unread:false}
];

/* ─── AI CHAT KNOWLEDGE BASE ─── */
const CHAT_RESPONSES = {
  'score':{answer:"Your current Readiness Score is **67/100 (Medium Risk)**. This places you at **Maturity Level 3 — Defined**. The score is calculated using weighted gap analysis across all 30 ISO 37001 clauses.",citations:[{doc:'Score Calculator',page:'flowState',section:'Custom JS Node'}]},
  'gap':{answer:"There are **6 critical gaps** in your compliance posture:\n• **6.1** — Risk mitigation actions not documented\n• **6.2** — No formal anti-bribery objectives\n• **7.2** — No competence assessments found\n• **8.6** — No escalation procedures for inadequate controls\n• **9.3** — No management review evidence\n• **10.2** — No continual improvement mechanism\n\nThese account for the largest score reduction.",citations:[{doc:'Gap Analysis',page:'Clause Analysis',section:'Custom JS Node'}]},
  'improve':{answer:"To improve your score most effectively, prioritize these **high-impact actions**:\n1. **Clause 5.1 Leadership** (+8 pts) — Document board-level ABMS endorsement\n2. **Clause 8.7 Whistleblowing** (+6 pts) — Add retaliation tracking mechanism\n3. **Clause 9.2 Internal Audit** (+7 pts) — Complete pending audit cycle\n4. **Clause 7.3 Training** (+5 pts) — Close the 6% training completion gap\n\nAddressing just the top 4 could raise your score to **~85/100 (Low Risk)**.",citations:[{doc:'Score Calculator',page:'Priority Engine',section:'Weighted Impact'}]},
  'whistleblowing':{answer:"Your **Whistleblower / Speak-Up policy** was found on **pages 32-33, Section 7.1** of your uploaded document. The analysis found:\n\n✅ Anonymous reporting hotline exists\n✅ Retaliation protections documented\n⚠️ **Missing**: Retaliation tracking mechanism\n⚠️ **Missing**: Regular effectiveness reporting\n\nCoverage ratio: **70%** — classified as **Partially Met**.",citations:[{doc:'Acme Corp Policy',page:'p.32-33',section:'Section 7.1'}]},
  'training':{answer:"Your anti-bribery **training program** (Clause 7.3) is one of your stronger areas:\n\n✅ E-learning platform deployed\n✅ Annual workshops for high-risk roles\n✅ Induction training included\n\nFound on **pages 18-19, Section 5.3**. Coverage: **85%** — classified as **Met**.\n\nHowever, 6% of employees (47 staff) haven't completed the module yet.",citations:[{doc:'Acme Corp Policy',page:'p.18-19',section:'Section 5.3'}]},
  'due_diligence':{answer:"**Due diligence** (Clause 8.1) is fully documented on **pages 22-25, Section 6.1**:\n\n✅ KYC procedures established\n✅ Background checks for business associates\n✅ Vendor screening process documented\n✅ Supplier risk categorization in place\n\nCoverage: **100%** — classified as **Met**. This is one of your strongest compliance areas.",citations:[{doc:'Acme Corp Policy',page:'p.22-25',section:'Section 6.1'}]},
  'maturity':{answer:"Your organization is at **Maturity Level 3 — Defined** (score 67/100):\n\n| Level | Name | Range | Status |\n|-------|------|-------|--------|\n| 1 | Initial | 0-29% | ✅ Passed |\n| 2 | Developing | 30-49% | ✅ Passed |\n| 3 | **Defined** | **50-69%** | **← Current** |\n| 4 | Managed | 70-84% | Next target |\n| 5 | Optimizing | 85-100% | Long-term goal |\n\nTo reach **Level 4 (Managed)**, you need **+3 points** — achievable by documenting formal anti-bribery objectives (Clause 6.2).",citations:[{doc:'Maturity Model',page:'ISO Framework',section:'Scoring Engine'}]},
  'default':{answer:"I can help you understand your ISO 37001 compliance assessment results. Try asking about:\n\n• **\"What's my score?\"** — Current readiness score breakdown\n• **\"What are my gaps?\"** — Critical gap analysis\n• **\"How can I improve?\"** — Prioritized remediation plan\n• **\"Tell me about whistleblowing\"** — Specific clause details\n• **\"What's my maturity level?\"** — Compliance maturity assessment\n• **\"Training status\"** — Training program analysis\n• **\"Due diligence\"** — Third-party screening status\n\nEvery answer is backed by **source-level citations** from your uploaded document.",citations:[]}
};

function matchChatIntent(msg) {
  const m = msg.toLowerCase();
  if(m.includes('score') || m.includes('readiness') || m.includes('how did i do')) return 'score';
  if(m.includes('gap') || m.includes('missing') || m.includes('critical') || m.includes('fail')) return 'gap';
  if(m.includes('improve') || m.includes('fix') || m.includes('raise') || m.includes('better') || m.includes('recommend')) return 'improve';
  if(m.includes('whistle') || m.includes('speak up') || m.includes('hotline') || m.includes('report')) return 'whistleblowing';
  if(m.includes('train') || m.includes('awareness') || m.includes('e-learn')) return 'training';
  if(m.includes('due diligence') || m.includes('kyc') || m.includes('vendor') || m.includes('third party')) return 'due_diligence';
  if(m.includes('maturity') || m.includes('level') || m.includes('stage')) return 'maturity';
  return 'default';
}

/* ─── TREND LINE CHART ─── */
function TrendChart({data, width=520, height=200, currentScore}) {
  const ml=50,mr=20,mt=16,mb=40; const cw=width-ml-mr,ch=height-mt-mb;
  const maxS=100,minS=0;
  const [anim,setAnim]=useState(false);
  useEffect(()=>{setTimeout(()=>setAnim(true),300);},[]);
  const pts=data.map((d,i)=>{const x=ml+i*(cw/(data.length-1)); const y=mt+ch-((d.score-minS)/(maxS-minS))*ch; return{x,y,score:d.score,date:d.date,label:d.label};});
  const linePath=pts.map((p,i)=>(i===0?'M':'L')+p.x+','+p.y).join(' ');
  const areaPath=linePath+` L${pts[pts.length-1].x},${mt+ch} L${pts[0].x},${mt+ch} Z`;
  const els=[
    ...[0,25,50,75,100].map(v=>{const y=mt+ch-((v-minS)/(maxS-minS))*ch;return React.createElement('g',{key:'g'+v},
      React.createElement('line',{x1:ml,y1:y,x2:width-mr,y2:y,stroke:'rgba(255,255,255,0.04)',strokeWidth:1}),
      React.createElement('text',{x:ml-8,y:y+4,textAnchor:'end',fontSize:9,fill:'#55556a'},v)
    );}),
    React.createElement('path',{key:'area',d:anim?areaPath:'',fill:'url(#trendGrad)',style:{transition:'all 1s ease',opacity:anim?1:0}}),
    React.createElement('path',{key:'line',d:anim?linePath:'',fill:'none',stroke:'#86bc25',strokeWidth:2.5,strokeLinecap:'round',strokeLinejoin:'round',style:{transition:'all 1s ease',filter:'drop-shadow(0 2px 4px rgba(134,188,37,0.3))'}}),
    ...(anim?pts.map((p,i)=>React.createElement('g',{key:'p'+i},
      React.createElement('circle',{cx:p.x,cy:p.y,r:i===pts.length-1?5:3,fill:i===pts.length-1?'#86bc25':'rgba(134,188,37,0.8)',stroke:'rgba(255,255,255,0.3)',strokeWidth:1.5}),
      i===pts.length-1&&React.createElement('circle',{cx:p.x,cy:p.y,r:9,fill:'none',stroke:'#86bc25',strokeWidth:1.5,opacity:0.4}),
      React.createElement('text',{x:p.x,y:height-mb+14,textAnchor:'middle',fontSize:8,fill:'#55556a',fontWeight:500,transform:`rotate(-25,${p.x},${height-mb+14})`},p.date.split(' ')[0]),
      (i===0||i===pts.length-1||p.label)&&React.createElement('text',{x:p.x,y:p.y-12,textAnchor:'middle',fontSize:8,fill:'#8a8a9a',fontWeight:600},p.score+'%')
    )):[]),
    React.createElement('defs',{key:'defs'},
      React.createElement('linearGradient',{id:'trendGrad',x1:0,y1:0,x2:0,y2:1},
        React.createElement('stop',{offset:'0%',stopColor:'rgba(134,188,37,0.25)'}),
        React.createElement('stop',{offset:'100%',stopColor:'rgba(134,188,37,0)'})
      )
    )
  ];
  return React.createElement('svg',{width:width,height:height,viewBox:`0 0 ${width} ${height}`},...els);
}

/* ─── AI CHAT FLOATING WIDGET ─── */
function AIChatWidget({dashData}) {
  const [open,setOpen]=useState(false);
  const [messages,setMessages]=useState([{role:'ai',text:'Hello! I\'m your FCI Compliance Assistant. Ask me anything about your ISO 37001 analysis — every answer includes source-level citations.\n\nTry: *"What are my gaps?"* or *"How can I improve?"*',citations:[]}]);
  const [input,setInput]=useState('');
  const [typing,setTyping]=useState(false);
  const chatRef=useRef(null);
  useEffect(()=>{if(chatRef.current)chatRef.current.scrollTop=chatRef.current.scrollHeight;},[messages,typing]);

  const send=async()=>{
    if(!input.trim()||typing) return;
    const userMsg=input.trim(); setInput('');
    setMessages(p=>[...p,{role:'user',text:userMsg,citations:[]}]);
    setTyping(true);
    await delay(800+Math.random()*1200);
    const intent=matchChatIntent(userMsg);
    const resp=CHAT_RESPONSES[intent];
    let answer=resp.answer;
    if(intent==='score'&&dashData){answer=answer.replace('67/100',dashData.complianceScore+'/100');}
    setMessages(p=>[...p,{role:'ai',text:answer,citations:resp.citations}]);
    setTyping(false);
  };

  const bubble=React.createElement('button',{className:'chat-fab',onClick:()=>setOpen(!open),title:'AI Compliance Assistant'},
    open?'✕':'🤖'
  );

  if(!open) return bubble;

  return React.createElement(React.Fragment,null,
    bubble,
    React.createElement('div',{className:'chat-window'},
      React.createElement('div',{className:'chat-header'},
        React.createElement('div',{className:'chat-header-left'},
          React.createElement('div',{className:'chat-avatar'},'🤖'),
          React.createElement('div',null,
            React.createElement('div',{className:'chat-header-title'},'FCI Compliance Assistant'),
            React.createElement('div',{className:'chat-header-sub'},'Powered by Agent Builder — LLM Node')
          )
        ),
        React.createElement('span',{className:'sidebar-genw-badge badge-agent',style:{fontSize:8}},'Agent Builder')
      ),
      React.createElement('div',{className:'chat-messages',ref:chatRef},
        messages.map((m,i)=>React.createElement('div',{key:i,className:'chat-msg '+m.role},
          React.createElement('div',{className:'chat-msg-bubble'},
            m.text.split('\n').map((line,li)=>{
              if(line.startsWith('|'))return React.createElement('div',{key:li,style:{fontFamily:'var(--mono)',fontSize:10,color:'#8a8a9a'}},line);
              if(line.startsWith('•')||line.startsWith('1.')||line.startsWith('2.')||line.startsWith('3.')||line.startsWith('4.'))return React.createElement('div',{key:li,style:{paddingLeft:8,fontSize:12}},line);
              const parts=line.split(/\*\*(.*?)\*\*/g);
              return React.createElement('div',{key:li},parts.map((p,pi)=>pi%2===1?React.createElement('strong',{key:pi,style:{color:'#86bc25'}},p):React.createElement('span',{key:pi},p)));
            }),
            m.citations&&m.citations.length>0&&React.createElement('div',{className:'chat-citations'},
              m.citations.map((c,ci)=>React.createElement('div',{key:ci,className:'chat-citation-badge'},'📎 ',c.doc,c.page?' · '+c.page:'',c.section?' · '+c.section:''))
            )
          )
        )),
        typing&&React.createElement('div',{className:'chat-msg ai'},
          React.createElement('div',{className:'chat-msg-bubble chat-typing'},
            React.createElement('span',{className:'typing-dot'}),React.createElement('span',{className:'typing-dot'}),React.createElement('span',{className:'typing-dot'})
          )
        )
      ),
      React.createElement('div',{className:'chat-input-area'},
        React.createElement('div',{className:'chat-input-row'},
          React.createElement('input',{className:'chat-input',placeholder:'Ask about your compliance results...',value:input,onChange:e=>setInput(e.target.value),onKeyDown:e=>{if(e.key==='Enter')send();}}),
          React.createElement('button',{className:'chat-send',onClick:send,disabled:!input.trim()||typing},'→')
        ),
        React.createElement('div',{className:'chat-suggestions'},
          ['What are my gaps?','How can I improve?','Maturity level?'].map(s=>
            React.createElement('button',{key:s,className:'chat-suggestion',onClick:()=>{setInput(s);setTimeout(()=>{const el=document.querySelector('.chat-send');if(el)el.click();},50);}},s)
          )
        )
      )
    )
  );
}

/* ─── NOTIFICATION CENTER ─── */
function NotificationCenter() {
  const [open,setOpen]=useState(false);
  const [notifs,setNotifs]=useState(NOTIFICATIONS);
  const unreadCount=notifs.filter(n=>n.unread).length;
  const markRead=id=>setNotifs(p=>p.map(n=>n.id===id?{...n,unread:false}:n));
  const markAllRead=()=>setNotifs(p=>p.map(n=>({...n,unread:false})));

  return React.createElement('div',{className:'notif-container'},
    React.createElement('button',{className:'notif-bell',onClick:()=>setOpen(!open)},
      '🔔',
      unreadCount>0&&React.createElement('span',{className:'notif-badge-count'},unreadCount)
    ),
    open&&React.createElement('div',{className:'notif-dropdown'},
      React.createElement('div',{className:'notif-dropdown-header'},
        React.createElement('span',{className:'notif-dropdown-title'},'Notifications'),
        unreadCount>0&&React.createElement('button',{className:'notif-mark-all',onClick:markAllRead},'Mark all read')
      ),
      React.createElement('div',{className:'notif-list'},
        notifs.map(n=>React.createElement('div',{key:n.id,className:`notif-item ${n.unread?'unread':''}`,onClick:()=>markRead(n.id)},
          React.createElement('span',{className:'notif-icon'},n.icon),
          React.createElement('div',{className:'notif-body'},
            React.createElement('div',{className:'notif-title'},n.title),
            React.createElement('div',{className:'notif-desc'},n.desc),
            React.createElement('div',{className:'notif-time'},n.time)
          ),
          n.unread&&React.createElement('span',{className:'notif-unread-dot'})
        ))
      )
    )
  );
}

/* ─── EVIDENCE TRACKER ─── */
function EvidenceTracker({gapResults}) {
  const [filterSt,setFilterSt]=useState('all');
  const [searchTerm,setSearchTerm]=useState('');
  if(!gapResults) return null;
  let filtered=gapResults;
  if(filterSt!=='all') filtered=filtered.filter(r=>r.status===filterSt);
  if(searchTerm) filtered=filtered.filter(r=>(r.id+' '+r.clause).toLowerCase().includes(searchTerm.toLowerCase()));

  return React.createElement('div',{className:'evidence-screen'},
    React.createElement('div',{className:'evidence-container'},
      React.createElement('div',{className:'evidence-header'},
        React.createElement('div',null,
          React.createElement('h2',null,'📋 Evidence Tracker'),
          React.createElement('p',{style:{color:'var(--text-muted)',fontSize:12,marginTop:4}},'Clause-by-clause evidence mapping with source-level citations. '+gapResults.length+' ISO 37001 clauses tracked.')
        ),
        React.createElement('span',{className:'genw-module-tag appmaker'},React.createElement('span',{className:'tag-dot'}),'Knowledge Base × App Maker')
      ),
      React.createElement('div',{className:'evidence-controls'},
        React.createElement('input',{className:'evidence-search',placeholder:'🔍 Search clauses...',value:searchTerm,onChange:e=>setSearchTerm(e.target.value)}),
        React.createElement('div',{className:'filter-group'},
          ['all','met','partial','gap'].map(f=>
            React.createElement('button',{key:f,className:filterSt===f?'active':'',onClick:()=>setFilterSt(f)},
              f==='all'?'All ('+gapResults.length+')':f==='met'?'✅ Met':f==='partial'?'⚠️ Partial':'❌ Gap'
            )
          )
        )
      ),
      React.createElement('div',{className:'evidence-table-wrap'},
        React.createElement('table',{className:'evidence-table'},
          React.createElement('thead',null,
            React.createElement('tr',null,
              React.createElement('th',null,'Clause'),
              React.createElement('th',null,'Title'),
              React.createElement('th',null,'Status'),
              React.createElement('th',null,'Coverage'),
              React.createElement('th',null,'AI Confidence'),
              React.createElement('th',null,'Verified'),
              React.createElement('th',null,'Source'),
              React.createElement('th',null,'Missing Keywords')
            )
          ),
          React.createElement('tbody',null,
            filtered.map(r=>{
              const stCol=r.status==='met'?'#22c55e':r.status==='partial'?'#f59e0b':'#ef4444';
              const stIcon=r.status==='met'?'✅':r.status==='partial'?'⚠️':'❌';
              const cov=Math.round((r.coverageRatio||0)*100);
              const cite=r.citations&&r.citations.length>0?r.citations[0]:null;
              const conf=typeof getClauseConfidence==='function'?getClauseConfidence(r):{level:'medium',score:50,color:'#f59e0b',label:'Medium',icon:'🟡'};
              const hasCite=r.citations&&r.citations.length>0;
              const verified=conf.score>=50&&hasCite;
              return React.createElement('tr',{key:r.id},
                React.createElement('td',{className:'ev-clause-id'},r.id),
                React.createElement('td',{className:'ev-clause-title'},r.clause),
                React.createElement('td',null,React.createElement('span',{className:'ev-status',style:{color:stCol,background:stCol+'15',border:'1px solid '+stCol+'30'}},stIcon,' ',r.status.charAt(0).toUpperCase()+r.status.slice(1))),
                React.createElement('td',null,
                  React.createElement('div',{className:'ev-coverage-wrap'},
                    React.createElement('div',{className:'ev-coverage-bar'},React.createElement('div',{className:'ev-coverage-fill',style:{width:cov+'%',background:stCol}})),
                    React.createElement('span',{className:'ev-coverage-text',style:{color:stCol}},cov+'%')
                  )
                ),
                React.createElement('td',null,React.createElement('span',{className:'confidence-badge',style:{color:conf.color,background:conf.color+'15'}},conf.icon,' ',conf.level.charAt(0).toUpperCase()+conf.level.slice(1))),
                React.createElement('td',null,React.createElement('span',{className:'verify-badge '+(verified?'verified':'unverified')},verified?'✓ Verified':'⚠ Review')),
                React.createElement('td',null,cite?React.createElement('div',{className:'ev-source'},
                  React.createElement('span',{style:{fontSize:11,color:'var(--cyan)',fontWeight:600}},cite.page||'—'),
                  cite.section&&React.createElement('span',{style:{fontSize:10,color:'var(--text-muted)',display:'block'}},cite.section)
                ):React.createElement('span',{style:{color:'var(--text-muted)',fontSize:11}},'No evidence')),
                React.createElement('td',null,r.missingKeywords&&r.missingKeywords.length>0?
                  React.createElement('div',{className:'ev-missing-tags'},r.missingKeywords.slice(0,3).map((kw,i)=>React.createElement('span',{key:i,className:'ev-missing-tag'},kw)),r.missingKeywords.length>3&&React.createElement('span',{className:'ev-missing-tag ev-more'},'+' + (r.missingKeywords.length-3)))
                  :React.createElement('span',{style:{color:'#22c55e',fontSize:11}},'✓ All covered'))
              );
            })
          )
        ),
        filtered.length===0&&React.createElement('div',{className:'empty-state'},React.createElement('p',null,'No clauses match the current filter.'))
      )
    )
  );
}

/* ─── PDF REPORT GENERATOR ─── */
function generatePDFReport(data, gapResults) {
  if(!data) return;
  const {complianceScore:cs,actionItems:ai,scoreSummary:ss,analysisMetadata:m}=data;
  const mat=getMaturity(cs);
  const now=new Date().toLocaleDateString('en-GB',{year:'numeric',month:'long',day:'numeric'});
  let html=`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>FCI Compliance Report — ISO 37001</title>
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:12px;color:#222;padding:40px;line-height:1.6}
.header{border-bottom:3px solid #86bc25;padding-bottom:16px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:flex-end}
.logo{font-size:22px;font-weight:bold;color:#86bc25}.subtitle{font-size:14px;color:#666}
.meta{text-align:right;font-size:11px;color:#888}h2{font-size:16px;color:#333;margin:20px 0 8px;border-bottom:1px solid #eee;padding-bottom:4px}
h3{font-size:13px;color:#555;margin:14px 0 6px}table{width:100%;border-collapse:collapse;margin:8px 0 16px}
th{background:#f5f5f5;text-align:left;padding:6px 8px;font-size:11px;border:1px solid #ddd;color:#555}
td{padding:6px 8px;border:1px solid #ddd;font-size:11px}tr:nth-child(even){background:#fafafa}
.pill{display:inline-block;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:bold;color:#fff}
.met{background:#22c55e}.partial{background:#f59e0b}.gap{background:#ef4444}
.score-box{text-align:center;padding:20px;background:#f8fdf0;border:2px solid #86bc25;border-radius:8px;margin:16px 0}
.score-num{font-size:48px;font-weight:bold;color:#86bc25}.risk-tag{display:inline-block;padding:4px 12px;border-radius:12px;color:#fff;font-weight:bold;margin-top:4px}
.footer{margin-top:32px;border-top:2px solid #86bc25;padding-top:12px;text-align:center;font-size:10px;color:#999}
@media print{body{padding:20px}}</style></head><body>`;
  html+=`<div class="header"><div><div class="logo">🛡️ FinSafe Compliance Intel</div><div class="subtitle">ISO 37001:2016 — Anti-Bribery Management System Assessment</div></div>
<div class="meta">Report Generated: ${now}<br/>Document: ${m.sourceDocument||'—'}<br/>Platform: GenW.AI</div></div>`;
  const riskCol=cs>=75?'#22c55e':cs>=45?'#f59e0b':'#ef4444';
  html+=`<div class="score-box"><div class="score-num">${cs}/100</div><div class="risk-tag" style="background:${riskCol}">${cs>=75?'LOW':cs>=45?'MEDIUM':'HIGH'} RISK</div>
<div style="margin-top:8px;font-size:13px;color:#555">Maturity Level ${mat.level} — ${mat.name}</div></div>`;
  html+=`<h2>Executive Summary</h2><table><tr><th>Metric</th><th>Value</th></tr>
<tr><td>Total Clauses Analyzed</td><td>${m.totalClauses}</td></tr><tr><td>Clauses Met</td><td>${m.metCount} (${Math.round(m.metCount/m.totalClauses*100)}%)</td></tr>
<tr><td>Partially Met</td><td>${m.partialCount} (${Math.round(m.partialCount/m.totalClauses*100)}%)</td></tr><tr><td>Gaps</td><td>${m.gapCount} (${Math.round(m.gapCount/m.totalClauses*100)}%)</td></tr>
<tr><td>Critical Action Items</td><td>${m.criticalItems}</td></tr><tr><td>Moderate Action Items</td><td>${m.moderateItems}</td></tr></table>`;
  html+=`<h2>Category Scores</h2><table><tr><th>Category</th><th>Score</th><th>Clauses</th></tr>`;
  Object.entries(ss).forEach(([,info])=>{html+=`<tr><td>${info.name}</td><td style="font-weight:bold;color:${info.score>=75?'#22c55e':info.score>=45?'#f59e0b':'#ef4444'}">${info.score}%</td><td>${info.clauseIds.join(', ')}</td></tr>`;});
  html+=`</table>`;
  if(gapResults){
    html+=`<h2>Clause-Level Analysis</h2><table><tr><th>Clause</th><th>Title</th><th>Status</th><th>Coverage</th><th>Source</th></tr>`;
    gapResults.forEach(r=>{
      const cite=r.citations&&r.citations.length>0?r.citations[0]:null;
      html+=`<tr><td><strong>${r.id}</strong></td><td>${r.clause}</td><td><span class="pill ${r.status}">${r.status.toUpperCase()}</span></td>
<td>${Math.round((r.coverageRatio||0)*100)}%</td><td>${cite?(cite.page||'')+(cite.section?' · '+cite.section:''):'—'}</td></tr>`;
    });
    html+=`</table>`;
  }
  html+=`<h2>Prioritized Action Items</h2><table><tr><th>ID</th><th>Clause</th><th>Severity</th><th>Remediation</th></tr>`;
  ai.forEach(a=>{html+=`<tr><td>${a.id}</td><td>${a.clauseId} — ${a.clauseTitle}</td><td><span class="pill ${a.severity.toLowerCase()}">${a.severity}</span></td><td>${a.remediation}</td></tr>`;});
  html+=`</table>`;
  html+=`<div class="footer"><p>This report was generated by <strong>FinSafe Compliance Intel</strong> — powered by GenW.AI Platform</p>
<p>Knowledge Store (RAG) × Agent Builder (Custom JS Nodes) × App Maker (React) × Playground (Analytics)</p>
<p>All findings are backed by source-level citations traceable to the original document.</p></div></body></html>`;
  const blob=new Blob([html],{type:'text/html'});
  const blobUrl=URL.createObjectURL(blob);
  const win=window.open(blobUrl,'_blank');
  if(win){win.onload=()=>{setTimeout(()=>win.print(),500);};} 
  else{const a=document.createElement('a');a.href=blobUrl;a.download='FCI-Compliance-Report-ISO37001.html';a.click();}
}
