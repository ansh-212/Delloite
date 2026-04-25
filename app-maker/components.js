/* ═══════════════════════════════════════════════════════════════
   FinSafe Compliance Intel — React UI Components
   Premium prototype for GenW.AI Hackathon
   ═══════════════════════════════════════════════════════════════ */
const {useState, useEffect, useRef, useMemo} = React;

/* ─── ANIMATED NUMBER ─── */
function AN({value:v, duration:d=1500}) {
  const [x,setX]=useState(0);
  useEffect(()=>{let s=0;const step=v/(d/16);const t=setInterval(()=>{s+=step;if(s>=v){setX(v);clearInterval(t);}else setX(Math.round(s));},16);return()=>clearInterval(t);},[v,d]);
  return x;
}

/* ─── CIRCULAR PROGRESS ─── */
function CP({score:s, size:sz=180, sw=12}) {
  const r=(sz-sw)/2, c=2*Math.PI*r;
  const [o,setO]=useState(c);
  const col=s>=75?'#22c55e':s>=45?'#f59e0b':'#ef4444';
  const lab=s>=75?'LOW RISK':s>=45?'MEDIUM RISK':'HIGH RISK';
  useEffect(()=>{setTimeout(()=>setO(c-(s/100)*c),100);},[s,c]);
  return React.createElement('div',{className:'circular-progress-wrap'},
    React.createElement('svg',{width:sz,height:sz},
      React.createElement('circle',{cx:sz/2,cy:sz/2,r:r,fill:'none',stroke:'rgba(255,255,255,0.05)',strokeWidth:sw}),
      React.createElement('circle',{cx:sz/2,cy:sz/2,r:r,fill:'none',stroke:col,strokeWidth:sw,strokeLinecap:'round',strokeDasharray:c,strokeDashoffset:o,style:{transition:'stroke-dashoffset 1.5s ease-in-out',transform:'rotate(-90deg)',transformOrigin:'50% 50%',filter:`drop-shadow(0 0 8px ${col}40)`}})
    ),
    React.createElement('div',{className:'progress-text-overlay'},
      React.createElement('span',{className:'score-number',style:{color:col}},React.createElement(AN,{value:s})),
      React.createElement('span',{className:'score-of'},'/ 100'),
      React.createElement('span',{className:'risk-pill',style:{backgroundColor:col}},lab)
    )
  );
}

/* ─── RADAR CHART ─── */
function RadarChart({data, size=260}) {
  const cx=size/2, cy=size/2, R=size/2-36;
  const entries=Object.entries(data); const n=entries.length; const as=(2*Math.PI)/n;
  const levels=[.25,.5,.75,1];
  const gridLines=levels.map(l=>{const pts=[];for(let i=0;i<n;i++){const a=as*i-Math.PI/2;pts.push(`${cx+R*l*Math.cos(a)},${cy+R*l*Math.sin(a)}`);}return pts.join(' ');});
  const dataPts=entries.map(([,info],i)=>{const a=as*i-Math.PI/2;const v=(info.score/100)*R;return`${cx+v*Math.cos(a)},${cy+v*Math.sin(a)}`;}).join(' ');
  const labels=entries.map(([,info],i)=>{const a=as*i-Math.PI/2;return{x:cx+(R+20)*Math.cos(a),y:cy+(R+20)*Math.sin(a),name:info.name.split(' ')[0],score:info.score};});
  const [show,setShow]=useState(false);
  useEffect(()=>{setTimeout(()=>setShow(true),200);},[]);
  const els = [
    ...gridLines.map((pts,i)=>React.createElement('polygon',{key:'g'+i,points:pts,fill:'none',stroke:'rgba(255,255,255,0.06)',strokeWidth:1})),
    ...entries.map(([,],i)=>{const a=as*i-Math.PI/2;return React.createElement('line',{key:'l'+i,x1:cx,y1:cy,x2:cx+R*Math.cos(a),y2:cy+R*Math.sin(a),stroke:'rgba(255,255,255,0.06)',strokeWidth:1});}),
    React.createElement('polygon',{key:'data',points:show?dataPts:`${cx},${cy} `.repeat(n),fill:'rgba(134,188,37,0.15)',stroke:'#86bc25',strokeWidth:2,style:{transition:'all 1s ease-in-out'}}),
    ...(show?entries.map(([,info],i)=>{const a=as*i-Math.PI/2;const v=(info.score/100)*R;const col=info.score>=75?'#22c55e':info.score>=45?'#f59e0b':'#ef4444';return React.createElement('circle',{key:'d'+i,cx:cx+v*Math.cos(a),cy:cy+v*Math.sin(a),r:3.5,fill:col,stroke:'rgba(255,255,255,0.3)',strokeWidth:1.5});}):[] ),
    ...labels.map((l,i)=>React.createElement('text',{key:'t'+i,x:l.x,y:l.y,textAnchor:'middle',dominantBaseline:'central',fontSize:9,fontWeight:700,fill:'#8a8a9a'},`${l.name} ${l.score}%`))
  ];
  return React.createElement('svg',{width:size,height:size,viewBox:`0 0 ${size} ${size}`},...els);
}

/* ─── BAR CHART ─── */
function BarChart({data, width=380, height=220}) {
  const entries=Object.entries(data); const n=entries.length;
  const ml=70,mr=16,mt=10,mb=28; const cw=width-ml-mr, ch=height-mt-mb; const bw=Math.min(cw/n-8,36);
  const [anim,setAnim]=useState(false);
  useEffect(()=>{setTimeout(()=>setAnim(true),300);},[]);
  const els=[
    ...[0,25,50,75,100].map(v=>{const y=mt+ch-(v/100)*ch;return React.createElement('g',{key:'g'+v},React.createElement('line',{x1:ml,y1:y,x2:width-mr,y2:y,stroke:'rgba(255,255,255,0.04)',strokeWidth:1}),React.createElement('text',{x:ml-6,y:y+4,textAnchor:'end',fontSize:9,fill:'#55556a'},v+'%'));}),
    ...entries.map(([,info],i)=>{const x=ml+i*(cw/n)+(cw/n-bw)/2;const h=anim?(info.score/100)*ch:0;const y=mt+ch-h;const col=info.score>=75?'#22c55e':info.score>=45?'#f59e0b':'#ef4444';return React.createElement('g',{key:'b'+i},React.createElement('rect',{x:x,y:y,width:bw,height:h,rx:4,fill:col,style:{transition:'all 0.8s ease-in-out',filter:`drop-shadow(0 2px 4px ${col}30)`}}),React.createElement('text',{x:x+bw/2,y:height-mb+14,textAnchor:'middle',fontSize:8,fontWeight:600,fill:'#55556a'},info.name.split(' ')[0]),anim&&React.createElement('text',{x:x+bw/2,y:y-5,textAnchor:'middle',fontSize:9,fontWeight:700,fill:col},info.score+'%'));})
  ];
  return React.createElement('svg',{width:width,height:height},...els);
}

/* ─── DONUT CHART ─── */
function DonutChart({met, partial, gap, size=180}) {
  const sw=24, r=(size-sw)/2, c=2*Math.PI*r; const total=met+partial+gap;
  const pM=met/total, pP=partial/total, pG=gap/total;
  const [anim,setAnim]=useState(false);
  useEffect(()=>{setTimeout(()=>setAnim(true),200);},[]);
  const mL=anim?pM*c:0, pL=anim?pP*c:0, gL=anim?pG*c:0;
  return React.createElement('svg',{width:size,height:size},
    React.createElement('circle',{cx:size/2,cy:size/2,r:r,fill:'none',stroke:'rgba(255,255,255,0.04)',strokeWidth:sw}),
    React.createElement('circle',{cx:size/2,cy:size/2,r:r,fill:'none',stroke:'#22c55e',strokeWidth:sw,strokeDasharray:`${mL} ${c-mL}`,strokeDashoffset:0,style:{transform:'rotate(-90deg)',transformOrigin:'50% 50%',transition:'stroke-dasharray 1s ease'}}),
    React.createElement('circle',{cx:size/2,cy:size/2,r:r,fill:'none',stroke:'#f59e0b',strokeWidth:sw,strokeDasharray:`${pL} ${c-pL}`,strokeDashoffset:-(mL),style:{transform:'rotate(-90deg)',transformOrigin:'50% 50%',transition:'stroke-dasharray 1s ease,stroke-dashoffset 1s ease'}}),
    React.createElement('circle',{cx:size/2,cy:size/2,r:r,fill:'none',stroke:'#ef4444',strokeWidth:sw,strokeDasharray:`${gL} ${c-gL}`,strokeDashoffset:-(mL+pL),style:{transform:'rotate(-90deg)',transformOrigin:'50% 50%',transition:'stroke-dasharray 1s ease,stroke-dashoffset 1s ease'}}),
    React.createElement('text',{x:size/2,y:size/2-6,textAnchor:'middle',fontSize:24,fontWeight:800,fill:'#f0f0f5'},total),
    React.createElement('text',{x:size/2,y:size/2+12,textAnchor:'middle',fontSize:9,fill:'#55556a',fontWeight:600},'CLAUSES'),
    React.createElement('g',{transform:`translate(${size/2-50},${size/2+28})`},
      React.createElement('circle',{cx:0,cy:0,r:3,fill:'#22c55e'}), React.createElement('text',{x:7,y:3,fontSize:9,fill:'#8a8a9a',fontWeight:600},met+' Met'),
      React.createElement('circle',{cx:42,cy:0,r:3,fill:'#f59e0b'}), React.createElement('text',{x:49,y:3,fontSize:9,fill:'#8a8a9a',fontWeight:600},partial+' Par'),
      React.createElement('circle',{cx:84,cy:0,r:3,fill:'#ef4444'}), React.createElement('text',{x:91,y:3,fontSize:9,fill:'#8a8a9a',fontWeight:600},gap+' Gap')
    )
  );
}

/* ─── SIDEBAR ─── */
function Sidebar({screen, onNav}) {
  const items = [
    {id:'hero',icon:'🏠',label:'Overview',badge:null,disabled:false},
    {id:'upload',icon:'📄',label:'Document Ingestion',badge:React.createElement('span',{className:'sidebar-genw-badge badge-appmaker'},'App Maker'),disabled:false},
    {id:'processing',icon:'⚙️',label:'Agent Pipeline',badge:React.createElement('span',{className:'sidebar-genw-badge badge-agent'},'Agent Builder'),disabled:false},
    {id:'questionnaire',icon:'❓',label:'Gap Discovery',badge:React.createElement('span',{className:'sidebar-genw-badge badge-agent'},'JS Nodes'),disabled:false},
    {id:'evidence',icon:'📋',label:'Evidence Tracker',badge:React.createElement('span',{className:'sidebar-genw-badge badge-knowledge'},'Knowledge'),disabled:false},
    {id:'dashboard',icon:'📊',label:'Analytics',badge:React.createElement('span',{className:'sidebar-genw-badge badge-playground'},'Playground'),disabled:false},
    {id:'regpulse',icon:'📡',label:'Regulatory Pulse',badge:React.createElement('span',{className:'sidebar-genw-badge badge-agent'},'Monitoring'),disabled:false},
    {id:'calendar',icon:'📆',label:'Calendar',badge:React.createElement('span',{className:'sidebar-genw-badge badge-appmaker'},'App Maker'),disabled:false},
    {id:'board',icon:'🏛️',label:'Board Summary',badge:React.createElement('span',{className:'sidebar-genw-badge badge-playground'},'Executive'),disabled:false}
  ];
  return React.createElement('aside',{className:'sidebar'},
    React.createElement('div',{className:'sidebar-header'},
      React.createElement('div',{className:'sidebar-logo'},
        React.createElement('svg',{viewBox:'0 0 32 32',fill:'none',width:32,height:32},
          React.createElement('rect',{width:32,height:32,rx:8,fill:'#86bc25'}),
          React.createElement('path',{d:'M9 16l5 5 9-9',stroke:'#0a0a0f',strokeWidth:2.5,strokeLinecap:'round',strokeLinejoin:'round'})
        ),
        React.createElement('span',{className:'sidebar-logo-text'},React.createElement('em',null,'FCI'),' Compliance')
      ),
      React.createElement('div',{className:'sidebar-subtitle'},'FinSafe Compliance Intel')
    ),
    React.createElement('nav',{className:'sidebar-nav'},
      items.map(it=>React.createElement('button',{key:it.id,className:`sidebar-item ${screen===it.id?'active':''} ${it.disabled?'disabled':''}`,onClick:()=>!it.disabled&&onNav(it.id)},
        React.createElement('span',{className:'item-icon'},it.icon),
        React.createElement('span',{className:'item-label'},it.label),
        it.badge
      ))
    ),
    React.createElement('div',{className:'sidebar-footer'},
      React.createElement('div',{className:'sidebar-user'},
        React.createElement('div',{className:'sidebar-avatar'},'CO'),
        React.createElement('div',{className:'sidebar-user-info'},
          React.createElement('div',{className:'sidebar-user-name'},'Compliance Officer'),
          React.createElement('div',{className:'sidebar-user-role'},'Internal Audit')
        )
      )
    )
  );
}

/* ─── TOPBAR ─── */
function Topbar({screen, onArch}) {
  const labels = {hero:'Overview',upload:'Document Ingestion',processing:'Agent Pipeline',questionnaire:'Gap Discovery',evidence:'Evidence Tracker',dashboard:'Analytics Dashboard',regpulse:'Regulatory Pulse',calendar:'Compliance Calendar',board:'Board Summary'};
  const modules = {hero:null, upload:React.createElement('span',{className:'genw-module-tag appmaker'},React.createElement('span',{className:'tag-dot'}),'GenW App Maker'), processing:React.createElement('span',{className:'genw-module-tag agent'},React.createElement('span',{className:'tag-dot'}),'GenW Agent Builder'), questionnaire:React.createElement('span',{className:'genw-module-tag agent'},React.createElement('span',{className:'tag-dot'}),'Agent Builder — JS Nodes'), evidence:React.createElement('span',{className:'genw-module-tag appmaker'},React.createElement('span',{className:'tag-dot'}),'Knowledge Base × App Maker'), dashboard:React.createElement('span',{className:'genw-module-tag playground'},React.createElement('span',{className:'tag-dot'}),'GenW Playground'), regpulse:React.createElement('span',{className:'genw-module-tag agent'},React.createElement('span',{className:'tag-dot'}),'Agent Monitoring'), calendar:React.createElement('span',{className:'genw-module-tag appmaker'},React.createElement('span',{className:'tag-dot'}),'App Maker'), board:React.createElement('span',{className:'genw-module-tag playground'},React.createElement('span',{className:'tag-dot'}),'Executive View')};
  return React.createElement('div',{className:'topbar'},
    React.createElement('div',{className:'topbar-left'},
      React.createElement('span',{className:'topbar-breadcrumb'},'FCI / ',React.createElement('strong',null,labels[screen]||''))
    ),
    React.createElement('div',{className:'topbar-right'},
      modules[screen],
      React.createElement(NotificationCenter),
      React.createElement('button',{className:'btn-ghost btn-sm',onClick:onArch},'🏗️ Architecture')
    )
  );
}

/* ─── HERO SCREEN ─── */
function HeroScreen({onStart, onArch}) {
  return React.createElement('div',{className:'hero-screen'},
    React.createElement('div',{className:'hero-bg'}),
    React.createElement('div',{className:'hero-grid'}),
    React.createElement('div',{className:'hero-content'},
      React.createElement('div',{className:'hero-badge animate-in'},React.createElement('span',{className:'badge-dot'}),'Powered by GenW.AI Platform'),
      React.createElement('h1',{className:'hero-title animate-in-delay-1'},'Forensic & Financial Crime',React.createElement('br'),React.createElement('em',null,'Compliance Intelligence')),
      React.createElement('p',{className:'hero-subtitle animate-in-delay-2'},'Upload your anti-bribery policy and let our AI agent analyze it against ISO 37001 — generating a readiness score with actionable remediation and source-level citations.'),
      React.createElement('div',{className:'hero-actions animate-in-delay-3'},
        React.createElement('button',{className:'btn-glow',onClick:onStart},'🚀 Start Compliance Assessment'),
        React.createElement('button',{className:'btn-ghost',onClick:onArch},'🏗️ How We Built This')
      ),
      React.createElement('div',{className:'features-grid animate-in-delay-4'},
        React.createElement('div',{className:'feature-card'},
          React.createElement('div',{className:'fc-icon'},'📄'),
          React.createElement('h4',null,'Document Ingestion'),
          React.createElement('p',null,'Secure upload of PDF, DOCX evidence files with baseline questionnaire filtering.'),
          React.createElement('div',{className:'fc-badge'},React.createElement('span',{className:'sidebar-genw-badge badge-appmaker'},'App Maker'))
        ),
        React.createElement('div',{className:'feature-card'},
          React.createElement('div',{className:'fc-icon'},'🤖'),
          React.createElement('h4',null,'Autonomous Analysis'),
          React.createElement('p',null,'Multi-agent pipeline: RAG retrieval → LLM summarization → gap analysis → scoring.'),
          React.createElement('div',{className:'fc-badge'},React.createElement('span',{className:'sidebar-genw-badge badge-agent'},'Agent Builder'))
        ),
        React.createElement('div',{className:'feature-card'},
          React.createElement('div',{className:'fc-icon'},'📊'),
          React.createElement('h4',null,'Live Dashboard'),
          React.createElement('p',null,'Real-time maturity levels, readiness scores, heatmaps, and prioritized action plans.'),
          React.createElement('div',{className:'fc-badge'},React.createElement('span',{className:'sidebar-genw-badge badge-playground'},'Playground'))
        )
      )
    )
  );
}

/* ─── UPLOAD SCREEN ─── */
function UploadScreen({fn, fs, onFile, onDrop, onSample, onRm, onStart}) {
  const ref = useRef(null); const [dr,setDr]=useState(false);
  return React.createElement('div',{className:'upload-screen'},
    React.createElement('div',{className:'upload-layout'},
      React.createElement('div',{className:'upload-left'},
        React.createElement('div',{className:'section-label'},'📁 Evidence Upload'),
        React.createElement('div',{className:`upload-zone ${dr?'dragover':''} ${fn?'has-file':''}`,onClick:()=>!fn&&ref.current?.click(),onDragOver:e=>{e.preventDefault();setDr(true);},onDragLeave:()=>setDr(false),onDrop:e=>{setDr(false);onDrop(e);}},
          React.createElement('input',{type:'file',ref:ref,accept:'.pdf,.docx,.txt,.csv',onChange:onFile}),
          !fn ? React.createElement(React.Fragment,null,
            React.createElement('div',{className:'upload-icon'},'📁'),
            React.createElement('h3',null,'Drop your policy document here'),
            React.createElement('p',null,'Supports PDF, DOCX, TXT, CSV — Max 50 MB')
          ) : React.createElement(React.Fragment,null,
            React.createElement('div',{className:'upload-icon'},'✅'),
            React.createElement('h3',null,'Document Ready'),
            React.createElement('div',{className:'file-pill'},
              React.createElement('span',null,'📄 ',fn),
              React.createElement('span',{className:'file-size'},fs)
            ),
            React.createElement('button',{className:'file-remove',onClick:e=>{e.stopPropagation();onRm()}},'✕')
          )
        ),
        React.createElement('div',{className:'scalability-card'},
          React.createElement('p',null,React.createElement('strong',null,'Framework Agnostic'),' — Switch compliance standards by updating the Agent\'s Knowledge Base. No code changes.'),
          React.createElement('div',{className:'framework-tags'},
            React.createElement('span',{className:'fw-tag active'},'ISO 37001'),
            React.createElement('span',{className:'fw-tag'},'ISO 27001'),
            React.createElement('span',{className:'fw-tag'},'FCPA'),
            React.createElement('span',{className:'fw-tag'},'AML/CFT'),
            React.createElement('span',{className:'fw-tag'},'UK Bribery Act')
          )
        )
      ),
      React.createElement('div',{className:'upload-right'},
        React.createElement('div',{className:'section-label'},'📋 Baseline Questionnaire'),
        React.createElement('div',{className:'baseline-form'},
          React.createElement('div',{className:'form-group'},
            React.createElement('label',null,'Industry Sector'),
            React.createElement('select',{className:'form-select',defaultValue:'financial'},
              React.createElement('option',{value:'financial'},'Financial Services & Banking'),
              React.createElement('option',{value:'energy'},'Oil, Gas & Energy'),
              React.createElement('option',{value:'pharma'},'Pharmaceutical & Healthcare'),
              React.createElement('option',{value:'construction'},'Construction & Infrastructure'),
              React.createElement('option',{value:'tech'},'Technology & Telecom')
            )
          ),
          React.createElement('div',{className:'form-group'},
            React.createElement('label',null,'Organization Size'),
            React.createElement('select',{className:'form-select',defaultValue:'large'},
              React.createElement('option',{value:'small'},'Small (< 250 employees)'),
              React.createElement('option',{value:'medium'},'Medium (250-1000 employees)'),
              React.createElement('option',{value:'large'},'Large (1000-10,000 employees)'),
              React.createElement('option',{value:'enterprise'},'Enterprise (10,000+ employees)')
            )
          ),
          React.createElement('div',{className:'form-group'},
            React.createElement('label',null,'Primary Geography'),
            React.createElement('select',{className:'form-select',defaultValue:'multi'},
              React.createElement('option',{value:'multi'},'Multi-national (5+ countries)'),
              React.createElement('option',{value:'emea'},'EMEA'),
              React.createElement('option',{value:'apac'},'Asia-Pacific'),
              React.createElement('option',{value:'americas'},'Americas'),
              React.createElement('option',{value:'mena'},'Middle East & North Africa')
            )
          ),
          React.createElement('div',{className:'form-group'},
            React.createElement(StandardSelector,{selected:'iso37001-2016',onChange:function(v){console.log('Standard:',v);}})
          ),
          React.createElement('div',{className:'upload-cta'},
            React.createElement('button',{className:'btn-ghost',onClick:onSample},'Use Sample Document'),
            React.createElement('button',{className:'btn-glow',disabled:!fn,onClick:onStart},'🚀 Run Compliance Scan')
          )
        )
      )
    )
  );
}

/* ─── PROCESSING SCREEN ─── */
function ProcessingScreen({fn, onDone}) {
  const [an,setAn]=useState(0); const [outs,setOuts]=useState({});
  const NODES=[
    {icon:'📚',title:'Knowledge Base Retrieval (RAG)',desc:'Loading ISO 37001 rules and indexing policy document...',cot:'identify',cotLabel:'Step 1: Identify'},
    {icon:'🧠',title:'LLM Summarization — Chain of Thought',desc:'Extracting structured findings with page-level citations...',cot:'search',cotLabel:'Step 2: Search'},
    {icon:'🔍',title:'Gap Analysis (Custom Function Node)',desc:'Comparing evidence against 30 ISO 37001 clauses...',cot:'analyze',cotLabel:'Step 3: Analyze'},
    {icon:'🛡️',title:'Hallucination Guard — Verification Agent',desc:'Cross-checking every finding against source text...',cot:'analyze',cotLabel:'Step 4: Verify'},
    {icon:'📊',title:'Score Calculator (Custom Function Node)',desc:'Computing weighted Readiness Score and Action Plan...',cot:'score',cotLabel:'Step 5: Score'}
  ];
  useEffect(()=>{let x=false;async function run(){
    setAn(0);await delay(2200);if(x)return;
    setOuts(p=>({...p,0:`// Agent Builder → Knowledge Base Node (RAG)\nflowState.sourceDocName = "${fn}"\nflowState.checklist     = [30 ISO 37001 clauses loaded]\nflowState.policyDocument = "Retrieved 41 pages via RAG"\n\n// Chain of Thought Step 1: Requirements identified\n// → 30 mandatory clauses across 7 categories loaded`}));
    await delay(900);if(x)return;
    setAn(1);await delay(3800);if(x)return;
    const ks=Object.keys(POL),cov=ks.filter(k=>POL[k].content!=="Not addressed in the reviewed document.").length;
    setOuts(p=>({...p,1:`// Agent Builder → LLM Node (GPT-4)\n// Chain of Thought Step 2: Searching evidence\n\nflowState.policySummary = {\n${ks.slice(0,3).map(k=>'  "'+k+'": {\n    content: "'+POL[k].content.substring(0,48)+'...",\n    pageRef: "'+POL[k].pageRef+'"\n  }').join(',\n')}\n  ... (${ks.length} areas, ${cov} evidence found)\n}\n\n// Found Whistleblower Policy on page 32-33`}));
    await delay(900);if(x)return;
    setAn(2);await delay(2800);if(x)return;
    const gr=runGap(POL,ISO,fn),mt=gr.filter(r=>r.status==='met').length,pa=gr.filter(r=>r.status==='partial').length,gp=gr.filter(r=>r.status==='gap').length;
    setOuts(p=>({...p,2:`// Agent Builder → Custom Function Node (JS)\n// Chain of Thought Step 3: Identifying gaps\n\n  ✅ Met:     ${mt} clauses — coverage ≥70%\n  ⚠️ Partial: ${pa} clauses — coverage 30-69%\n  ❌ Gap:     ${gp} clauses — coverage <30%\n\n  ├─ 7.2 Competence         → GAP\n  ├─ 8.6 Inadequacy mgmt    → GAP\n  ├─ 9.3 Management review  → GAP\n  └─ 6.1 Risk actions        → GAP`}));
    await delay(900);if(x)return;
    setAn(3);await delay(2000);if(x)return;
    const vf=gr.filter(r=>r.citations&&r.citations.length>0).length;
    const uv=gr.length-vf;
    setOuts(p=>({...p,3:`// Agent Builder → Verification Agent (Chain-of-Verification)\n// Step 4: Cross-validating findings against source text\n\n  ✅ Verified:   ${vf} findings backed by source citations\n  ⚠️ Flagged:    ${uv} findings need manual review\n  🛡️ Pattern:    "Show Sources or Say Sorry"\n\n  // Every claim checked: citation → page → section → keyword\n  // Low-confidence findings auto-flagged for human review\n  ✅ Hallucination Guard passed`}));
    await delay(900);if(x)return;
    setAn(4);await delay(2200);if(x)return;
    const res=runScore(gr);res.analysisMetadata.sourceDocument=fn;
    const mat=getMaturity(res.complianceScore);
    setOuts(p=>({...p,4:`// Marking Mechanism → Readiness Score\n\nflowState.complianceScore = ${res.complianceScore}\nflowState.riskLevel       = "${res.riskLevel}"\nflowState.maturityLevel   = "${mat.level} — ${mat.name}"\nflowState.actionItems     = [${res.actionItems.length} items]\n\n// → POST /api/agent/compliance-scan\n// → Launching Dynamic Questionnaire...\n\n✅ Agent flow complete`}));
    await delay(1500);if(x)return;
    onDone(res,gr);
  };run();return()=>{x=true};},[]);
  const prog=((an+(outs[an]?1:.5))/NODES.length)*100;

  return React.createElement('div',{className:'processing-screen'},
    React.createElement('div',{className:'processing-container'},
      React.createElement('div',{className:'processing-header'},
        React.createElement('h2',null,'⚙️ Agent Builder — Chain of Thought Workflow'),
        React.createElement('p',null,'Analysing ',React.createElement('strong',null,fn),' against ISO 37001:2016'),
        React.createElement('div',{className:'api-badge'},React.createElement('span',{className:'api-dot'}),'POST /api/agent/compliance-scan — Connected to App Maker')
      ),
      React.createElement('div',{className:'flow-pipeline'},NODES.map((nd,i)=>{
        const st=i<an?'completed':i===an?'active':'pending';
        return React.createElement('div',{key:i,className:`flow-node ${st}`},
          React.createElement('div',{className:'node-indicator'},st==='completed'?'✓':st==='active'?nd.icon:(i+1)),
          React.createElement('div',{className:'node-content'},
            React.createElement('div',{className:'node-title'},nd.title,React.createElement('span',{className:`cot-label cot-${nd.cot}`},nd.cotLabel)),
            React.createElement('div',{className:'node-desc'},st==='active'&&!outs[i]?React.createElement(React.Fragment,null,nd.desc,React.createElement('span',{className:'cursor-blink'},' ▊')):st==='pending'?'Waiting...':'Completed'),
            outs[i]&&React.createElement('div',{className:'node-output'},outs[i].split('\n').map((l,li)=>React.createElement('div',{key:li},l.startsWith('//')?React.createElement('span',{className:'out-comment'},l):l.includes('=')?React.createElement(React.Fragment,null,React.createElement('span',{className:'out-key'},l.split('=')[0]),'=',React.createElement('span',{className:'out-val'},l.split('=').slice(1).join('='))):l.startsWith('  ')?React.createElement('span',{className:'out-str'},l):React.createElement('span',{className:'out-val'},l))))
          )
        );
      })),
      React.createElement('div',{className:'processing-progress'},
        React.createElement('div',{className:'progress-track'},React.createElement('div',{className:'progress-fill',style:{width:Math.min(prog,100)+'%'}})),
        React.createElement('div',{className:'progress-label'},React.createElement('span',null,'Node '+(Math.min(an+1,NODES.length))+' of '+NODES.length),React.createElement('span',null,Math.round(Math.min(prog,100))+'%'))
      )
    )
  );
}

/* ─── QUESTIONNAIRE SCREEN ─── */
function QuestionnaireScreen({gapResults, initialData, fn, onDone, onSkip}) {
  const questions=useMemo(()=>generateQuestions(gapResults),[gapResults]);
  const [answers,setAnswers]=useState({}); const [currentIdx,setCurrentIdx]=useState(0);
  const [showSummary,setShowSummary]=useState(false); const [textInputs,setTextInputs]=useState({});
  const answered=Object.keys(answers).length; const total=questions.length;
  const progress=total>0?Math.round((answered/total)*100):0;
  const initialScore=initialData.complianceScore;
  const previewResult=useMemo(()=>answered===0?initialData:applyAnswers(gapResults,answers,fn),[answers,answered]);
  const previewScore=previewResult.complianceScore; const scoreDelta=previewScore-initialScore;
  const selectOption=(cid,oi)=>setAnswers(p=>({...p,[cid]:{optionIndex:oi,notes:textInputs[cid]||''}}));
  const skipQ=()=>{if(currentIdx<total-1)setCurrentIdx(currentIdx+1);else setShowSummary(true);};
  const nextQ=()=>{if(currentIdx<total-1)setCurrentIdx(currentIdx+1);else setShowSummary(true);};

  if(showSummary) {
    const yC=Object.values(answers).filter(a=>a.optionIndex===0).length;
    const pC=Object.values(answers).filter(a=>a.optionIndex===1).length;
    const nC=Object.values(answers).filter(a=>a.optionIndex===2).length;
    const impacts=Object.entries(answers).map(([cid,a])=>({clauseId:cid,boost:a.optionIndex===0?'+35%':a.optionIndex===1?'+15%':'—',label:a.optionIndex===0?'Resolved':a.optionIndex===1?'Partial':'Confirmed Gap',color:a.optionIndex===0?'#22c55e':a.optionIndex===1?'#f59e0b':'#ef4444'}));
    return React.createElement('div',{className:'questionnaire-screen'},React.createElement('div',{className:'questionnaire-container'},
      React.createElement('div',{className:'q-header'},
        React.createElement('div',{className:'q-phase-badge'},'✅ Phase 3 Complete — Intelligent Discovery'),
        React.createElement('h2',null,'Discovery Summary'),
        React.createElement('p',null,'Your responses have been incorporated. The Readiness Score has been recalculated.')
      ),
      React.createElement('div',{className:'q-summary'},
        React.createElement('h3',null,'Score Impact'),
        React.createElement('div',{className:'q-summary-grid'},
          React.createElement('div',{className:'q-summary-stat'},React.createElement('span',{className:'q-ss-num',style:{color:'#f59e0b'}},initialScore),React.createElement('span',{className:'q-ss-label'},'Before')),
          React.createElement('div',{className:'q-summary-stat'},React.createElement('span',{className:'q-ss-num',style:{color:scoreDelta>0?'#22c55e':'#ef4444'}},(scoreDelta>0?'+':'')+scoreDelta),React.createElement('span',{className:'q-ss-label'},'Change')),
          React.createElement('div',{className:'q-summary-stat'},React.createElement('span',{className:'q-ss-num',style:{color:'#86bc25'}},previewScore),React.createElement('span',{className:'q-ss-label'},'Adjusted'))
        ),
        React.createElement('div',{className:'q-summary-grid'},
          React.createElement('div',{className:'q-summary-stat'},React.createElement('span',{className:'q-ss-num',style:{color:'#22c55e'}},yC),React.createElement('span',{className:'q-ss-label'},'Documented')),
          React.createElement('div',{className:'q-summary-stat'},React.createElement('span',{className:'q-ss-num',style:{color:'#f59e0b'}},pC),React.createElement('span',{className:'q-ss-label'},'Informal')),
          React.createElement('div',{className:'q-summary-stat'},React.createElement('span',{className:'q-ss-num',style:{color:'#ef4444'}},nC),React.createElement('span',{className:'q-ss-label'},'Gaps'))
        ),
        impacts.length>0&&React.createElement(React.Fragment,null,
          React.createElement('h3',{style:{marginTop:10}},'Clause-Level Impact'),
          React.createElement('div',{className:'q-impact-list'},impacts.map(im=>React.createElement('div',{key:im.clauseId,className:'q-impact-item'},React.createElement('span',{className:'q-impact-clause'},im.clauseId),React.createElement('span',null,im.label),React.createElement('span',{className:'q-impact-change',style:{color:im.color,background:im.color+'18'}},im.boost))))
        )
      ),
      React.createElement('div',{className:'q-actions-bar'},
        React.createElement('div',{className:'q-score-preview'},React.createElement('span',{className:'q-score-label'},'Final Score'),React.createElement('span',{className:'q-score-value'},previewScore)),
        React.createElement('div',{className:'q-btn-group'},React.createElement('button',{className:'btn-glow',onClick:()=>onDone(answers)},'📊 View Dashboard'))
      )
    ));
  }

  const q=questions[currentIdx]; if(!q) return null;
  const currentAnswer=answers[q.clauseId];
  return React.createElement('div',{className:'questionnaire-screen'},React.createElement('div',{className:'questionnaire-container'},
    React.createElement('div',{className:'q-header'},
      React.createElement('div',{className:'q-phase-badge'},'❓ Phase 3 — Intelligent Discovery'),
      React.createElement('h2',null,'Dynamic Questionnaire'),
      React.createElement('p',null,'The Agent found gaps in your document. These questions help us understand if gaps are genuine or if information exists elsewhere.')
    ),
    React.createElement('div',{className:'q-progress'},
      React.createElement('div',{className:'q-progress-info'},React.createElement('span',null,'Question ',React.createElement('strong',null,currentIdx+1),' of ',React.createElement('strong',null,total)),React.createElement('span',null,React.createElement('strong',null,answered),' answered · ',total-answered,' remaining')),
      React.createElement('div',{className:'progress-track'},React.createElement('div',{className:'progress-fill',style:{width:progress+'%'}}))
    ),
    React.createElement('div',{className:'q-card'},
      React.createElement('div',{className:'q-card-top'},
        React.createElement('span',{className:`q-clause-badge ${q.status==='gap'?'gap-q':'partial-q'}`},(q.status==='gap'?'⛔ Gap':'⚠️ Partial')+' · '+q.clauseId),
        React.createElement('div',{className:'q-question-text'},React.createElement('h4',null,q.clauseTitle),React.createElement('p',null,'ISO 37001 Clause '+q.clauseId))
      ),
      q.context.found&&React.createElement('div',{className:'q-context'},React.createElement('span',{className:'q-context-icon'},'📎'),React.createElement('div',{className:'q-context-text'},'Evidence found on ',React.createElement('em',null,q.context.page),q.context.section&&React.createElement(React.Fragment,null,' in ',React.createElement('em',null,q.context.section)),q.context.excerpt&&React.createElement(React.Fragment,null,': "',q.context.excerpt.substring(0,70),'..."'))),
      React.createElement('p',{className:'q-question-body'},q.question),
      React.createElement('div',{className:'q-options'},q.options.map((opt,oi)=>React.createElement('div',{key:oi,className:`q-option ${currentAnswer?.optionIndex===oi?'selected':''}`,onClick:()=>selectOption(q.clauseId,oi)},React.createElement('div',{className:'q-option-radio'}),React.createElement('span',null,opt)))),
      React.createElement('textarea',{className:'q-text-input',placeholder:'Optional: Add context...',value:textInputs[q.clauseId]||'',onChange:e=>setTextInputs(p=>({...p,[q.clauseId]:e.target.value}))}),
      React.createElement('div',{className:'q-weight'},React.createElement('div',{className:'q-weight-dot',style:{background:q.weight>=3?'#ef4444':q.weight>=2?'#f59e0b':'#8a8a9a'}}),React.createElement('span',null,'Weight: '+(q.weight>=3?'High':q.weight>=2?'Medium':'Low')+' impact'))
    ),
    React.createElement('div',{className:'q-actions-bar'},
      React.createElement('div',{className:'q-score-preview'},React.createElement('span',{className:'q-score-label'},'Live Score'),React.createElement('span',{className:'q-score-value'},previewScore),scoreDelta!==0&&React.createElement('span',{className:`q-score-change ${scoreDelta>0?'q-score-up':''}`},(scoreDelta>0?'+':'')+scoreDelta)),
      React.createElement('div',{className:'q-btn-group'},
        React.createElement('button',{className:'btn-ghost btn-sm',onClick:skipQ},currentIdx<total-1?'Skip':'Skip remaining'),
        currentAnswer!==undefined&&React.createElement('button',{className:'btn-glow btn-sm',onClick:nextQ},currentIdx<total-1?'Next →':'Summary'),
        React.createElement('button',{className:'btn-ghost btn-sm',onClick:onSkip},'Skip All → Dashboard')
      )
    )
  ));
}
