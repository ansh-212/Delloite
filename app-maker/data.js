/* ═══════════════════════════════════════════════════════════════
   FinSafe Compliance Intel — Data & Engine Layer
   ISO 37001 clauses, policy evidence, gap analysis, scoring
   ═══════════════════════════════════════════════════════════════ */

const ISO = [
  {id:"4.1",clause:"Understanding the organization and its context",required:true,weight:2,keywords:["context","external issues","internal issues","organization","stakeholders","environment"],remediation:"Document all internal and external factors affecting bribery risk."},
  {id:"4.2",clause:"Understanding needs and expectations of stakeholders",required:true,weight:2,keywords:["stakeholders","interested parties","requirements","expectations","needs"],remediation:"Identify all stakeholders and document their anti-bribery expectations."},
  {id:"4.3",clause:"Determining the scope of the ABMS",required:true,weight:2,keywords:["scope","boundaries","applicability","ABMS","management system"],remediation:"Define and document the scope of the anti-bribery management system."},
  {id:"4.4",clause:"Anti-bribery management system",required:true,weight:3,keywords:["management system","establish","implement","maintain","improve","ABMS","anti-bribery"],remediation:"Establish a formal ABMS with documented processes and continuous improvement."},
  {id:"4.5",clause:"Bribery risk assessment",required:true,weight:3,keywords:["risk assessment","bribery risk","risk identification","risk analysis","risk evaluation","risk register"],remediation:"Conduct comprehensive bribery risk assessments covering all business activities."},
  {id:"5.1",clause:"Leadership and commitment",required:true,weight:3,keywords:["leadership","commitment","top management","governance","board","senior management","tone from the top"],remediation:"Ensure top management visibly endorses and supports the ABMS."},
  {id:"5.2",clause:"Anti-bribery policy",required:true,weight:3,keywords:["policy","anti-bribery policy","zero tolerance","bribery policy","code of conduct"],remediation:"Develop and communicate a formal anti-bribery policy."},
  {id:"5.3",clause:"Organizational roles, responsibilities and authorities",required:true,weight:2,keywords:["roles","responsibilities","authorities","compliance officer","compliance function","accountability"],remediation:"Appoint a compliance officer, define roles and responsibilities."},
  {id:"6.1",clause:"Actions to address risks and opportunities",required:true,weight:2,keywords:["risk mitigation","controls","opportunities","action plan","risk treatment","preventive measures"],remediation:"Develop action plans to mitigate identified bribery risks."},
  {id:"6.2",clause:"Anti-bribery objectives and planning",required:true,weight:2,keywords:["objectives","targets","goals","planning","KPIs","metrics","measurable"],remediation:"Set measurable anti-bribery objectives with clear timelines."},
  {id:"7.1",clause:"Resources",required:true,weight:2,keywords:["resources","budget","funding","staffing","personnel","infrastructure"],remediation:"Allocate adequate resources to implement the ABMS."},
  {id:"7.2",clause:"Competence",required:true,weight:2,keywords:["competence","skills","qualifications","training needs","capability","expertise"],remediation:"Assess competency requirements for all ABMS-related roles."},
  {id:"7.3",clause:"Awareness and training",required:true,weight:3,keywords:["awareness","training","education","communication","e-learning","workshops","induction"],remediation:"Implement a comprehensive anti-bribery training program."},
  {id:"7.4",clause:"Communication",required:true,weight:1,keywords:["communication","internal communication","external communication","reporting","disclosure"],remediation:"Establish formal communication channels for ABMS matters."},
  {id:"7.5",clause:"Documented information",required:true,weight:2,keywords:["documentation","records","documented information","document control","record keeping","evidence"],remediation:"Maintain comprehensive ABMS documentation."},
  {id:"8.1",clause:"Due diligence",required:true,weight:3,keywords:["due diligence","third party","business associates","vendors","suppliers","partners","KYC","background checks"],remediation:"Implement risk-based due diligence for all business associates."},
  {id:"8.2",clause:"Financial controls",required:true,weight:3,keywords:["financial controls","payments","approvals","authorization","accounting","audit trail","segregation of duties"],remediation:"Establish financial controls including approval thresholds and audit trails."},
  {id:"8.3",clause:"Non-financial controls",required:true,weight:2,keywords:["non-financial controls","gifts","hospitality","donations","sponsorships","political contributions","facilitation payments"],remediation:"Develop policies for gifts, hospitality, donations, and sponsorships."},
  {id:"8.4",clause:"Business associate controls",required:true,weight:2,keywords:["controlled organizations","subsidiaries","business associates","contractual controls","anti-bribery clauses"],remediation:"Include anti-bribery clauses in contracts with business associates."},
  {id:"8.5",clause:"Gifts, hospitality, donations",required:true,weight:2,keywords:["gifts","hospitality","donations","entertainment","benefits","thresholds","approval process"],remediation:"Establish clear thresholds and registers for gifts and hospitality."},
  {id:"8.6",clause:"Managing inadequacy of controls",required:true,weight:2,keywords:["inadequacy","residual risk","compensating controls","risk acceptance","escalation"],remediation:"Define escalation procedures for inadequate controls."},
  {id:"8.7",clause:"Raising concerns",required:true,weight:3,keywords:["whistleblowing","reporting","hotline","concerns","speak up","anonymous reporting","retaliation protection"],remediation:"Implement whistleblower hotline with anti-retaliation protections."},
  {id:"8.8",clause:"Investigation and dealing with bribery",required:true,weight:3,keywords:["investigation","incidents","disciplinary","sanctions","remediation","corrective action","case management"],remediation:"Establish investigation procedures for suspected bribery."},
  {id:"8.9",clause:"Human resources controls",required:true,weight:2,keywords:["HR","human resources","recruitment","screening","performance","disciplinary","employment"],remediation:"Integrate anti-bribery into HR processes."},
  {id:"9.1",clause:"Monitoring, measurement, analysis and evaluation",required:true,weight:2,keywords:["monitoring","measurement","KPIs","metrics","evaluation","effectiveness","performance indicators"],remediation:"Define KPIs and metrics for ABMS effectiveness."},
  {id:"9.2",clause:"Internal audit",required:true,weight:3,keywords:["internal audit","audit program","audit findings","audit schedule","independent review","assurance"],remediation:"Establish an internal audit program for the ABMS."},
  {id:"9.3",clause:"Management review",required:true,weight:2,keywords:["management review","board review","governance review","periodic review","top management review"],remediation:"Conduct regular management reviews of the ABMS."},
  {id:"9.4",clause:"Compliance function review",required:true,weight:2,keywords:["compliance function","compliance review","compliance officer","ongoing review","compliance monitoring"],remediation:"Ensure compliance function conducts ongoing reviews."},
  {id:"10.1",clause:"Nonconformity and corrective action",required:true,weight:2,keywords:["nonconformity","corrective action","root cause","improvement","remediation","lessons learned"],remediation:"Implement formal corrective action procedures."},
  {id:"10.2",clause:"Continual improvement",required:true,weight:2,keywords:["continual improvement","continuous improvement","maturity","enhancement","optimization","best practices"],remediation:"Establish mechanisms for continual ABMS improvement."}
];

const POL = {
  organization_context:{content:"The organization has documented its context including the regulatory environment and industry-specific external issues. Internal issues such as organizational culture and governance structure are addressed.",pageRef:"p.2-3",sectionRef:"Section 1.1"},
  stakeholder_management:{content:"Key stakeholders including regulators, employees, and shareholders have been identified. Their anti-bribery expectations and requirements are documented in the stakeholder register.",pageRef:"p.4",sectionRef:"Section 1.2"},
  abms_scope:{content:"The scope of the anti-bribery management system covers all business units and subsidiaries. Boundaries and applicability are defined.",pageRef:"p.5",sectionRef:"Section 2.1"},
  management_system:{content:"A formal anti-bribery management system (ABMS) has been established and is maintained with documented processes for continual improvement.",pageRef:"p.6-8",sectionRef:"Section 2.2"},
  risk_assessment:{content:"Regular bribery risk assessments are conducted. The risk register identifies and evaluates bribery risks across business activities and geographies.",pageRef:"p.9-12",sectionRef:"Section 3"},
  leadership_commitment:{content:"The board and senior management demonstrate commitment through tone from the top communications and governance oversight.",pageRef:"p.13",sectionRef:"Section 4.1"},
  anti_bribery_policy:{content:"A formal anti-bribery policy with zero tolerance for bribery has been established. The code of conduct prohibits all forms of bribery.",pageRef:"p.14-15",sectionRef:"Section 4.2"},
  roles_responsibilities:{content:"A compliance officer has been appointed. Roles and responsibilities for the compliance function are documented but accountability chains need strengthening.",pageRef:"p.16",sectionRef:"Section 4.3"},
  risk_mitigation_actions:{content:"Not addressed in the reviewed document.",pageRef:null,sectionRef:null},
  objectives_planning:{content:"Not addressed in the reviewed document.",pageRef:null,sectionRef:null},
  resources:{content:"Budget and staffing for the compliance function are mentioned but specific resource allocation for the ABMS is not detailed.",pageRef:"p.17",sectionRef:"Section 5.1"},
  competence:{content:"Not addressed in the reviewed document.",pageRef:null,sectionRef:null},
  training_awareness:{content:"An e-learning training program exists for anti-bribery awareness. Annual workshops are conducted for high-risk roles.",pageRef:"p.18-19",sectionRef:"Section 5.3"},
  communication:{content:"Internal communication channels for reporting compliance matters exist.",pageRef:"p.20",sectionRef:"Section 5.4"},
  documentation:{content:"Document control procedures are in place. Records of policies and risk assessments are maintained with version control.",pageRef:"p.21",sectionRef:"Section 5.5"},
  due_diligence:{content:"Third-party due diligence procedures including KYC and background checks are documented for business associates, vendors, and suppliers.",pageRef:"p.22-25",sectionRef:"Section 6.1"},
  financial_controls:{content:"Financial controls including segregation of duties, approval thresholds, and audit trail requirements for payments and accounting are established.",pageRef:"p.26-28",sectionRef:"Section 6.2"},
  non_financial_controls:{content:"Policies on gifts, hospitality, and donations exist but facilitation payments guidance is unclear.",pageRef:"p.29",sectionRef:"Section 6.3"},
  business_associate_controls:{content:"Anti-bribery clauses are included in contracts with business associates. Subsidiaries are expected to implement equivalent controls.",pageRef:"p.30",sectionRef:"Section 6.4"},
  gifts_hospitality:{content:"Gift and hospitality thresholds and approval processes are defined. A gifts register is maintained.",pageRef:"p.31",sectionRef:"Section 6.5"},
  inadequacy_management:{content:"Not addressed in the reviewed document.",pageRef:null,sectionRef:null},
  whistleblowing:{content:"A whistleblower hotline is available for anonymous reporting. Retaliation protections are documented in the speak-up policy.",pageRef:"p.32-33",sectionRef:"Section 7.1"},
  investigation_procedures:{content:"Investigation procedures for bribery incidents exist including case management and disciplinary sanctions.",pageRef:"p.34-35",sectionRef:"Section 7.2"},
  hr_controls:{content:"Pre-employment screening and recruitment procedures are in place. Performance evaluation and disciplinary processes reference anti-bribery requirements.",pageRef:"p.36",sectionRef:"Section 7.3"},
  monitoring_measurement:{content:"Some KPIs and metrics for monitoring ABMS effectiveness are defined but the evaluation framework is incomplete.",pageRef:"p.37",sectionRef:"Section 8.1"},
  internal_audit:{content:"An internal audit program with a regular audit schedule exists. Independent review and assurance activities are conducted.",pageRef:"p.38-39",sectionRef:"Section 8.2"},
  management_review:{content:"Not addressed in the reviewed document.",pageRef:null,sectionRef:null},
  compliance_function:{content:"The compliance officer conducts ongoing compliance monitoring and reviews. Reports are submitted to the governance body.",pageRef:"p.40",sectionRef:"Section 8.4"},
  corrective_action:{content:"Corrective action procedures exist but root cause analysis processes are not formalised. Lessons learned are tracked informally.",pageRef:"p.41",sectionRef:"Section 9.1"},
  continual_improvement:{content:"Not addressed in the reviewed document.",pageRef:null,sectionRef:null}
};

const REGIONS = [
  {name:'North America',flag:'🇺🇸',scores:{ctx:80,lead:90,plan:30,sup:65,ops:78,perf:70,imp:40}},
  {name:'Europe (EU)',flag:'🇪🇺',scores:{ctx:85,lead:95,plan:60,sup:80,ops:82,perf:85,imp:55}},
  {name:'Asia-Pacific',flag:'🌏',scores:{ctx:60,lead:70,plan:20,sup:45,ops:58,perf:50,imp:25}},
  {name:'Middle East',flag:'🌍',scores:{ctx:40,lead:50,plan:10,sup:30,ops:42,perf:35,imp:15}},
  {name:'Latin America',flag:'🌎',scores:{ctx:55,lead:60,plan:15,sup:40,ops:50,perf:45,imp:20}},
  {name:'United Kingdom',flag:'🇬🇧',scores:{ctx:90,lead:100,plan:65,sup:85,ops:88,perf:90,imp:60}}
];
const HM_CATS = ['ctx','lead','plan','sup','ops','perf','imp'];
const HM_CAT_NAMES = {ctx:'Context',lead:'Leadership',plan:'Planning',sup:'Support',ops:'Operations',perf:'Performance',imp:'Improvement'};

/* ─── ENGINE ─── */
function bldSec(s) { return Object.entries(s).map(([k,v]) => ({key:k, text:typeof v==='string'?v:(v.content||''), pageRef:v?.pageRef||null, sectionRef:v?.sectionRef||null})); }
function findB(kw, secs) { let b=null, bc=0; for(const s of secs) { const t=s.text.toLowerCase(); let c=0,p=0; while((p=t.indexOf(kw,p))!==-1){c++;p+=kw.length;} if(c>bc){bc=c;b=s;} } return b; }
function exc(text, kw, m=120) { const i=text.toLowerCase().indexOf(kw); if(i===-1)return''; const s=Math.max(0,i-60),e=Math.min(text.length,s+m); let x=text.slice(s,e).trim(); if(s>0)x='...'+x; if(e<text.length)x+='...'; return x; }

function runGap(pol, cl, dn) {
  const secs = bldSec(pol), full = secs.map(s=>s.text).join(' ').toLowerCase();
  return cl.map(c => {
    const kws = c.keywords || [];
    if(!kws.length) return {...c, status:'gap', coverageRatio:0, missingKeywords:[], citations:[], sourceDocument:dn};
    const ma=[], un=[], ci=[];
    for(const kw of kws) {
      const k = kw.toLowerCase();
      if(full.includes(k)) { ma.push(kw); const b=findB(k,secs); if(b) ci.push({keyword:kw, document:dn, section:b.sectionRef, page:b.pageRef, excerpt:exc(b.text,k)}); }
      else un.push(kw);
    }
    const r = ma.length/kws.length;
    const st = r>=.7?'met':r>=.3?'partial':'gap';
    return {...c, status:st, coverageRatio:Math.round(r*100)/100, missingKeywords:un, citations:ci, remediationNeeded:st!=='met', sourceDocument:dn};
  });
}

function runScore(gr) {
  const M={met:1,partial:.5,gap:0}; let tW=0,tE=0; const cats={};
  const CN={'4':'Context & Scope','5':'Leadership','6':'Planning','7':'Support','8':'Operations','9':'Performance Evaluation','10':'Improvement'};
  for(const r of gr) { const w=r.weight||1, e=w*(M[r.status]??0); tW+=w; tE+=e; const c=r.id.split('.')[0]; if(!cats[c])cats[c]={earned:0,possible:0,clauses:[]}; cats[c].earned+=e; cats[c].possible+=w; cats[c].clauses.push(r.id); }
  const sc = tW>0?Math.round((tE/tW)*100):0;
  const ss = {}; for(const[c,d] of Object.entries(cats)) ss[c]={name:CN[c]||'Cat '+c, score:d.possible>0?Math.round((d.earned/d.possible)*100):0, clauseIds:d.clauses};
  const ai = gr.filter(r=>r.status!=='met').map((r,i)=>({id:'AI-'+String(i+1).padStart(3,'0'), clauseId:r.id, clauseTitle:r.clause, severity:r.status==='gap'?'Critical':'Moderate', priority:(r.weight||1)*10+(r.status==='gap'?30:15)+(r.required?20:0)+Math.round((1-(r.coverageRatio||0))*10), status:r.status==='gap'?'Not Addressed':'Partially Addressed', coverageRatio:r.coverageRatio, missingAreas:r.missingKeywords||[], remediation:r.remediation||'Review this clause.', citations:r.citations||[], sourceDocument:r.sourceDocument})).sort((a,b)=>b.priority-a.priority);
  const met=gr.filter(r=>r.status==='met').length, par=gr.filter(r=>r.status==='partial').length, gp=gr.filter(r=>r.status==='gap').length;
  return {complianceScore:sc, riskLevel:sc>=75?'LOW':sc>=45?'MEDIUM':'HIGH', actionItems:ai, scoreSummary:ss, analysisMetadata:{analyzedAt:new Date().toISOString(), sourceDocument:'', totalClauses:gr.length, metCount:met, partialCount:par, gapCount:gp, criticalItems:ai.filter(a=>a.severity==='Critical').length, moderateItems:ai.filter(a=>a.severity==='Moderate').length}};
}

function delay(ms){return new Promise(r=>setTimeout(r,ms));}
function getMaturity(s){if(s>=85)return{level:5,name:'Optimizing',cls:'mat-optimizing'};if(s>=70)return{level:4,name:'Managed',cls:'mat-managed'};if(s>=50)return{level:3,name:'Defined',cls:'mat-defined'};if(s>=30)return{level:2,name:'Developing',cls:'mat-developing'};return{level:1,name:'Initial',cls:'mat-initial'};}
function hmColor(v){if(v>=80)return'#16a34a';if(v>=60)return'#65a30d';if(v>=40)return'#d97706';if(v>=20)return'#ea580c';return'#dc2626';}

/* ─── QUESTIONNAIRE ENGINE ─── */
function generateQuestions(gapResults) {
  const QDB = {
    '4.3':{q:"I found scope documentation on {page}, but it doesn't mention applicability exclusions. Are there any business units or geographies excluded from the ABMS scope?",opts:['Yes — exclusions are documented separately','No — all units are in scope','Partially — some exclusions exist but are not documented']},
    '4.5':{q:"Your risk register is referenced on {page}, but I don't see a formal risk evaluation methodology. Do you use a quantitative or qualitative risk scoring model?",opts:['Yes — we use a formal scoring matrix','We use a qualitative approach informally','No — risks are identified but not scored']},
    '5.3':{q:"A compliance officer is appointed (noted on {page}), but accountability chains appear weak. Is there a documented RACI matrix for anti-bribery responsibilities?",opts:['Yes — RACI matrix exists','No — responsibilities are informal','Partially — some roles documented, others not']},
    '6.1':{q:"I found references to 'controls' on {page}, but no documented action plans for risk mitigation. Do you maintain a risk treatment plan with assigned owners and deadlines?",opts:['Yes — full risk treatment plan exists','Partially — some controls mapped but no plan','No — no formal action plan exists']},
    '6.2':{q:"No evidence of formal anti-bribery objectives was found. Do you set measurable KPIs for your anti-bribery program?",opts:['Yes — KPIs are tracked quarterly','We track some metrics informally','No — no formal objectives set']},
    '7.1':{q:"Budget is mentioned on {page} but not detailed. Is there a dedicated, ring-fenced budget for the ABMS?",opts:['Yes — dedicated ABMS budget exists','Budget is shared with general compliance','No — no specific budget allocated']},
    '7.2':{q:"No competence assessment evidence found. Do you conduct skills gap analyses for staff in high-risk roles?",opts:['Yes — formal competence assessments exist','Informal assessments during performance reviews','No — no competence assessments conducted']},
    '7.4':{q:"Internal communication channels exist ({page}), but I don't see external communication protocols. Do you have a process for communicating anti-bribery expectations to external stakeholders?",opts:['Yes — external comms protocol exists','Only on a case-by-case basis','No — external communication is ad-hoc']},
    '8.3':{q:"I see your gifts & hospitality policy on {page}, but facilitation payments guidance is unclear. Do you have a separate policy explicitly prohibiting facilitation payments?",opts:['Yes — explicit prohibition policy exists','Covered implicitly in the anti-bribery policy','No — facilitation payments not specifically addressed']},
    '8.6':{q:"No escalation procedures for inadequate controls were found. When a control is identified as insufficient, is there a documented escalation path to senior management?",opts:['Yes — formal escalation procedure exists','Escalation happens informally','No — no defined escalation process']},
    '8.7':{q:"I see your Whistleblower hotline on {page}, but I don't see evidence of a retaliation tracking mechanism. Do you monitor and report on retaliation complaints?",opts:['Yes — retaliation tracking in place','Monitored informally by HR','No — not specifically tracked']},
    '8.9':{q:"HR screening is documented on {page}, but ongoing monitoring isn't clear. Do you conduct periodic re-screening of employees in high-risk positions?",opts:['Yes — periodic re-screening program exists','Only at promotion or role change','No — only pre-employment screening']},
    '9.1':{q:"Some KPIs are defined on {page}, but the evaluation framework is incomplete. Do you have a formal dashboard or reporting cadence for anti-bribery effectiveness metrics?",opts:['Yes — quarterly dashboard to the board','Ad-hoc reporting exists','No — no formal reporting framework']},
    '9.3':{q:"No evidence of management reviews was found. Does your board or senior leadership conduct periodic formal reviews of the ABMS?",opts:['Yes — annual board-level review','Discussed informally at leadership meetings','No — no formal management review']},
    '10.1':{q:"Corrective action procedures exist ({page}), but root cause analysis is informal. Do you use a structured methodology for investigating non-conformities?",opts:['Yes — formal RCA methodology used','Root cause discussed but not structured','No — issues are addressed without RCA']},
    '10.2':{q:"No continual improvement mechanisms found. Do you have a formal process for incorporating lessons learned into the ABMS on an ongoing basis?",opts:['Yes — continuous improvement cycle exists','Improvements made ad-hoc','No — no formal improvement process']}
  };
  return gapResults.filter(r=>r.status!=='met').map(r=>{
    const db=QDB[r.id]; const pg=r.citations.length>0?r.citations[0].page:'the document'; const sec=r.citations.length>0?r.citations[0].section:'';
    let question, options;
    if(db){question=db.q.replace('{page}',pg).replace('{section}',sec);options=db.opts;}
    else{
      const found=r.citations.length>0;
      const foundText=found?`I found partial evidence related to "${r.clause}" on ${pg}${sec?' ('+sec+')':''}. However, key elements are missing.`:`I could not find evidence for "${r.clause}" in your policy document.`;
      question=foundText+` Do you have a separate document or internal process that addresses ${r.missingKeywords.slice(0,3).join(', ')}?`;
      options=['Yes — documented in a separate policy/process','Partially — exists informally but not documented','No — this is a genuine gap'];
    }
    return {clauseId:r.id, clauseTitle:r.clause, status:r.status, weight:r.weight, question, options, context:r.citations.length>0?{found:true,page:r.citations[0].page,section:r.citations[0].section,excerpt:r.citations[0].excerpt}:{found:false}, missingKeywords:r.missingKeywords, coverageRatio:r.coverageRatio};
  }).sort((a,b)=>(b.weight||1)-(a.weight||1));
}

function applyAnswers(gapResults, answers, fn) {
  const adjusted = gapResults.map(r=>{
    const ans=answers[r.id]; if(!ans||ans.optionIndex===undefined) return r;
    let boost=0; if(ans.optionIndex===0)boost=.35; else if(ans.optionIndex===1)boost=.15;
    const newCov=Math.min(1,r.coverageRatio+boost);
    const newSt=newCov>=.7?'met':newCov>=.3?'partial':'gap';
    return {...r, coverageRatio:Math.round(newCov*100)/100, status:newSt, missingKeywords:newSt==='met'?[]:r.missingKeywords, questionnaireResponse:ans};
  });
  const result=runScore(adjusted);
  result.analysisMetadata.sourceDocument=fn;
  result.analysisMetadata.questionnaireApplied=true;
  result.analysisMetadata.questionsAnswered=Object.keys(answers).length;
  return result;
}
