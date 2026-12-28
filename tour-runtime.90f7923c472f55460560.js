"use strict";
// Synthetic sample data and workspace definitions. No real system identifiers or evidence.
const TourData = (() => {
 const groups=[
  {id:"command",name:"Command center",icon:"▦",views:[["home","Overview"]]},
  {id:"assets",name:"Assets",icon:"▤",views:[["assets","Inventory"],["onboarding","Onboarding"],["platforms","Platforms"]]},
  {id:"assessments",name:"Assessments",icon:"◫",views:[["assessments","Import register"],["library","Baseline library"],["stig","STIG coverage"],["acas","ACAS coverage"]]},
  {id:"findings",name:"Findings & remediation",icon:"◈",views:[["intelligence","Priority queue"],["findings","Native findings"],["procedures","Procedures"],["remediation","Remediation packages"],["verification","Verification"]]},
  {id:"poam",name:"POA&M",icon:"☷",views:[["poam","Corrective actions"]]},
  {id:"rmf",name:"RMF & ATO",icon:"◇",views:[["controls","Security controls"],["rmf","RMF cases"],["documents","Authorization dossier"],["monitoring","Monitoring"]]},
  {id:"reports",name:"Reports & exports",icon:"▥",views:[["reports","Readiness"],["evidence","Evidence vault"],["emass","eMASS worksheets"]]},
  {id:"admin",name:"Administration",icon:"⚙",views:[["scope","Identity & scope"],["test-data","Test Data Center"],["audit","Scoped audit"]]}
 ];
 const rmfSteps=["Prepare","Categorize","Select","Implement","Assess","Authorize","Monitor"];
 const documents=["Executive summary","System Security Plan (SSP)","Privacy plan","Security Assessment Plan (SAP)","Security Assessment Report (SAR)","Privacy assessment report","POA&M summary","Risk assessment summary","Continuous monitoring strategy"];
 const formats=["SCAP / XCCDF","CKL / CKLB","ACAS / Nessus","Original only"];
 const seed=()=>({
 assets:[
  {id:"AS-001",name:"LAB-WKS-01",platform:"Windows workstation",owner:"Endpoint team",status:"Active",stig:"TRAIN-STIG v1",acas:"Credentialed monthly",details:"Fictional workstation in the Training Enclave."},
  {id:"AS-002",name:"LAB-SRV-02",platform:"Windows server",owner:"Infrastructure team",status:"Active",stig:"TRAIN-STIG v1",acas:"Unassigned",details:"Fictional server with an unassigned ACAS policy."},
  {id:"AS-003",name:"LAB-LNX-03",platform:"Linux server",owner:"Infrastructure team",status:"Active",stig:"Unassigned",acas:"Unassigned",details:"Fictional server awaiting applicable coverage."}
 ],
 platforms:[{id:"PL-01",name:"Windows workstation",status:"Active"},{id:"PL-02",name:"Windows server",status:"Active"},{id:"PL-03",name:"Linux server",status:"Active"}],
 baselines:[{id:"BL-01",name:"TRAIN-STIG v1",version:"1",rules:3,status:"Published"},{id:"BL-02",name:"TRAIN-STIG v2",version:"2",rules:4,status:"Staged"}],
 imports:[
  {id:"IMP-001",name:"training-scap.xml",format:"SCAP / XCCDF",host:"LAB-WKS-01",asset:"AS-001",status:"Committed",observations:3},
  {id:"IMP-002",name:"training-acas.nessus",format:"ACAS / Nessus",host:"LAB-SRV-02",asset:"",status:"Staged",observations:2}
 ],
 findings:[
  {id:"F-001",asset:"AS-001",source:"STIG",rule:"TRAIN-V-001",title:"Sample configuration baseline exception",priority:"P1",observed:"Fail",applicability:"Applicable",status:"Open",verification:"Not submitted",procedure:"PROC-01",package:"",evidence:"",plan:""},
  {id:"F-002",asset:"AS-001",source:"STIG",rule:"TRAIN-V-002",title:"Sample evidence freshness gap",priority:"P2",observed:"Fail",applicability:"Undetermined",status:"Open",verification:"Not submitted",procedure:"",package:"",evidence:"",plan:""},
  {id:"F-003",asset:"AS-001",source:"STIG",rule:"TRAIN-V-003",title:"Sample configuration matched baseline",priority:"P3",observed:"Pass",applicability:"Applicable",status:"Observed pass",verification:"Not submitted",procedure:"",package:"",evidence:"",plan:""}
 ],
 procedures:[{id:"PROC-01",name:"Sample baseline correction",finding:"F-001",revision:"1",status:"Approved",author:"Independent procedure author",reviewer:"Training reviewer"}],
 packages:[], evidence:[{id:"EV-001",name:"training-scap.xml",source:"Assessment intake",ref:"IMP-001",status:"Original retained",kind:"Source artifact"}],
 plans:[], controls:[
  {id:"CTRL-01",name:"TRAIN-AC-01",title:"Fictional access control objective",status:"Not assessed",allocation:"System specific",evidence:"",review:"Not submitted",plan:""},
  {id:"CTRL-02",name:"TRAIN-CM-01",title:"Fictional configuration objective",status:"Not assessed",allocation:"System specific",evidence:"",review:"Not submitted",plan:""}
 ],
 cases:[{id:"CASE-01",name:"Training authorization case",step:0,status:"Working",scope:"Training Enclave"}],
 docs:documents.map((name,i)=>({id:"DOC-"+String(i+1).padStart(2,"0"),name,revision:1,status:"Not started",sourceVersion:0})),
 monitors:[{id:"MON-01",name:"Evidence freshness review",owner:"Assurance team",interval:30,due:"2027-01-15",status:"Due soon",last:"Not recorded"}],
 history:[{id:"LOG-001",actor:"Training operator",action:"Committed fictional SCAP import",record:"IMP-001",result:"3 observations indexed"}],
 worksheet:{Hardware:"Not prepared",Software:"Not prepared","POA&M":"Not prepared"},sourceVersion:0,visited:["home"],dataset:"Loaded",scope:"Training Enclave",onboarding:"Not staged"
 });
 return {groups,rmfSteps,documents,formats,seed};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=TourData;

;
"use strict";
const Demo = (() => {
 const D=typeof module!=="undefined"&&module.exports?require("./tour-data.js"):TourData;
 const get=(arr,id)=>arr.find(r=>r.id===id);
 const addId=(arr,prefix)=>prefix+String(arr.length+1).padStart(3,"0");
 const log=(s,action,record,result,actor="Functional Tester")=>{s.history.unshift({id:addId(s.history,"LOG-"),actor,action,record,result});};
 const changed=s=>{s.sourceVersion++; for(const d of s.docs)if(d.status==="Reviewed"||d.status==="Draft"||d.status==="Pending review")d.status="Stale";};
 const create=D.seed;
 const allViews=D.groups.flatMap(g=>g.views.map(v=>v[0]));
 const assetName=(s,id)=>get(s.assets,id)?.name||"Unmapped";
 const ok=message=>({ok:true,message}),fail=message=>({ok:false,message});
 function run(s,action,id,value={}){
  let r,linked,rec;
  if(action.startsWith("review-")&&!["Accept","Return"].includes(value.decision))return fail("Choose a valid simulated reviewer decision.");
  const record=(arr)=>get(arr,id);
  const finish=(msg,actor)=>{log(s,action,id||"Training Enclave",msg,actor);return ok(msg);};
  switch(action){
   case "inspect-scope":return finish("Only the fictional Training Enclave is available. Protected account and deployment administration is unavailable.");
   case "preview-dataset":s.dataset="Preview validated";return finish("Synthetic training bundle validated. No external file was read.");
   case "load-dataset":if(s.dataset!=="Preview validated")return fail("Preview the training bundle first.");s.dataset="Loaded";return finish("Training records already available; no duplicates created.");
   case "preview-assets":s.onboarding="Preview validated";return finish("Two synthetic inventory rows are valid.");
   case "commit-assets":if(s.onboarding!=="Preview validated")return fail("Validate the preview first.");if(s.assets.some(a=>a.name==="LAB-WKS-04"))return fail("Sample inventory rows already exist.");s.assets.push({id:"AS-004",name:"LAB-WKS-04",platform:"Windows workstation",owner:"Endpoint team",status:"Active",stig:"Unassigned",acas:"Unassigned"},{id:"AS-005",name:"LAB-SRV-05",platform:"Windows server",owner:"Infrastructure team",status:"Active",stig:"Unassigned",acas:"Unassigned"});s.onboarding="Committed";changed(s);return finish("Two fictional assets registered. Requirements remain unassigned.");
   case "register-asset":if(!["Windows workstation","Windows server","Linux server"].includes(value.platform))return fail("Choose a platform.");if(s.assets.some(a=>a.name==="LAB-NEW-06"))return fail("The training asset is already registered.");s.assets.push({id:"AS-006",name:"LAB-NEW-06",platform:value.platform,owner:"Assurance team",status:"Active",stig:"Unassigned",acas:"Unassigned"});changed(s);return finish("LAB-NEW-06 registered.");
   case "add-platform":if(s.platforms.some(p=>p.name==="Training appliance"))return fail("Platform already exists.");s.platforms.push({id:"PL-04",name:"Training appliance",status:"Active"});return finish("Training platform added.");
   case "retire-platform":r=record(s.platforms);if(!r||r.id!=="PL-04"||r.status!=="Active")return fail("Only the sample custom platform can be retired.");r.status="Retired";return finish("Platform retired; existing asset labels are preserved.");
   case "publish-baseline":r=record(s.baselines);if(!r||r.status!=="Staged")return fail("Select a staged release.");r.status="Published";return finish("Release published; existing assets retain their adopted release.");
   case "assign-stig":case "assign-acas":
    r=record(s.assets);if(!r)return fail("Select a scoped asset.");if(action==="assign-stig"){linked=get(s.baselines,value.release);if(!linked||linked.status!=="Published")return fail("Select a published release.");r.stig=linked.name;}else{if(!["Credentialed monthly","Credentialed quarterly"].includes(value.policy))return fail("Choose a training scan policy.");r.acas=value.policy;}
    if(action==="assign-stig")r.stigEvidence="Not reviewed";else r.acasEvidence="Not reviewed";changed(s);return finish("Explicit requirement assigned to "+r.name+". This is not a compliance result.");
   case "propose-coverage":
    r=record(s.assets);if(!r||!["stig","acas"].includes(value.kind))return fail("Select a coverage type.");
    if(r[value.kind]==="Unassigned")return fail("Assign the applicable requirement first.");
    linked=get(s.imports,value.assessment);if(!linked||linked.status!=="Committed"||linked.asset!==r.id||(value.kind==="acas")!==(linked.format==="ACAS / Nessus"))return fail("Choose a committed matching source for this asset.");
    r[value.kind+"Evidence"]="Pending review";r[value.kind+"Source"]=linked.id;return finish("Coverage association proposed for independent review.");
   case "review-coverage":
    r=record(s.assets);if(!r||!["stig","acas"].includes(value.kind)||r[value.kind+"Evidence"]!=="Pending review")return fail("Coverage association is not pending.");r[value.kind+"Evidence"]=value.decision==="Return"?"Returned":"Accepted association";changed(s);return finish("Independent reviewer: "+r[value.kind+"Evidence"]+". No passing result inferred.","Independent reviewer (simulated)");
   case "stage-import":
    if(!D.formats.includes(value.format))return fail("Choose a sample format.");
    if(s.imports.some(x=>x.id==="IMP-003"))return fail("Example import already staged.");
    r={id:"IMP-003",name:value.format==="Original only"?"training-original.txt":value.format==="ACAS / Nessus"?"training-extra.nessus":value.format==="CKL / CKLB"?"training-checklist.ckl":"training-extra.xml",format:value.format,host:"LAB-LNX-03",asset:"",status:value.format==="Original only"?"Archived only":"Staged",observations:value.format==="Original only"?0:1};s.imports.push(r);
    if(r.status==="Archived only")s.evidence.push({id:addId(s.evidence,"EV-"),name:r.name,source:"Original-only import",ref:r.id,status:"Original retained",kind:"Source artifact"});
    return finish(r.status==="Archived only"?"Original retained; no findings generated.":"Sample import staged for explicit host reconciliation.");
   case "map-import":r=record(s.imports);linked=get(s.assets,value.asset);if(!r||r.status!=="Staged"||!linked)return fail("Select a staged import and scoped asset.");r.asset=linked.id;return finish("Host mapped to "+linked.name+". Commit remains separate.");
   case "commit-import":r=record(s.imports);if(!r||r.status!=="Staged"||!get(s.assets,r.asset))return fail("Map every sample host before committing.");r.status="Committed";
    s.findings.push({id:r.id==="IMP-002"?"F-004":"F-005",asset:r.asset,source:r.format==="ACAS / Nessus"?"ACAS":"STIG",rule:"TRAIN-OBS-"+r.id.slice(-1),title:"Imported fictional assessment observation",priority:"P2",observed:"Fail",applicability:"Undetermined",status:"Open",verification:"Not submitted",procedure:"",package:"",evidence:"",plan:""});
    if(r.observations===2)s.findings.push({id:"F-006",asset:r.asset,source:"ACAS",rule:"TRAIN-OBS-ACAS-PASS",title:"Imported fictional passing observation",priority:"P3",observed:"Pass",applicability:"Applicable",status:"Observed pass",verification:"Not submitted",procedure:"",package:"",evidence:"",plan:""});
    s.evidence.push({id:addId(s.evidence,"EV-"),name:r.name,source:"Assessment intake",ref:r.id,status:"Original retained",kind:"Source artifact"});changed(s);return finish("Assessment committed; its fictional finding and source evidence now appear in related workspaces.");
   case "applicability":r=record(s.findings);if(!r||r.observed!=="Fail"||r.status!=="Open"||!["Applicable","Not applicable","Undetermined"].includes(value.applicability))return fail("Choose an allowed applicability for an open failure.");r.applicability=value.applicability;changed(s);return finish("Applicability recorded; original observation remains unchanged.");
   case "correlate":r=record(s.findings);linked=get(s.findings,value.related);if(!r||!linked||r.id===linked.id||r.observed!=="Fail"||linked.observed!=="Fail")return fail("Select a different fictional failing observation.");r.related=linked.id;r.correlation="Proposed";return finish("Relationship proposed; native observations remain separate.");
   case "review-correlation":r=record(s.findings);if(!r||r.correlation!=="Proposed")return fail("No proposed relationship.");r.correlation=value.decision==="Return"?"Returned":"Reviewed";return finish("Independent reviewer: "+r.correlation+". Observations unchanged.","Independent reviewer (simulated)");
   case "create-procedure":r=record(s.findings);if(!r||r.observed!=="Fail"||r.applicability!=="Applicable"||r.procedure)return fail("Select an applicable failing finding without a procedure.");rec={id:addId(s.procedures,"PROC-"),name:"Procedure for "+r.rule,finding:r.id,revision:"1",status:"Draft",author:"Functional Tester",reviewer:""};s.procedures.push(rec);r.procedure=rec.id;return finish("Fictional procedure draft created with manual steps, rollback and verification references.");
   case "submit-procedure":r=record(s.procedures);if(!r||!["Draft","Returned"].includes(r.status))return fail("Select a draft or returned procedure.");r.status="Pending review";return finish("Procedure routed for independent review.");
   case "review-procedure":r=record(s.procedures);if(!r||r.status!=="Pending review")return fail("Procedure is not pending.");r.status=value.decision==="Return"?"Returned":"Approved";r.reviewer="Independent reviewer (simulated)";return finish("Separate reviewer: "+r.status+".",r.reviewer);
   case "release-package":
    r=record(s.findings);linked=get(s.procedures,r?.procedure);if(!r||r.status!=="Open"||r.applicability!=="Applicable"||linked?.status!=="Approved"||r.package)return fail("An applicable open finding and approved procedure are required.");
    rec={id:addId(s.packages,"PKG-"),name:"Package for "+r.rule,finding:r.id,asset:r.asset,procedure:linked.id,status:"Released",external:"Not recorded"};s.packages.push(rec);r.package=rec.id;r.status="Remediation in progress";changed(s);return finish("Package released for authorized external work. No script has executed.");
   case "record-work":r=record(s.packages);if(!r||r.status!=="Released"||r.external!=="Not recorded")return fail("Select a released package awaiting work.");r.external="Simulated external work recorded";changed(s);return finish("Fictional external work reference recorded.");
   case "attach-evidence":r=record(s.findings);linked=get(s.packages,r?.package);if(!r||!linked||linked.external==="Not recorded"||!["Pass","Fail"].includes(value.result)||!["Not submitted","Returned"].includes(r.verification))return fail("Record external work before attaching a fictional reassessment.");rec={id:addId(s.evidence,"EV-"),name:"training-reassessment-"+r.rule+".txt",source:"Verification",ref:r.id,status:"Original retained",kind:"Fictional supporting evidence"};s.evidence.push(rec);r.evidence=rec.id;r.reassessment=value.result==="Fail"?"Fail":"Pass";changed(s);return finish("Supporting sample evidence attached; original "+r.observed+" remains preserved.");
   case "submit-verification":r=record(s.findings);if(!r||!r.evidence||!["Not submitted","Returned"].includes(r.verification))return fail("Attach a fictional reassessment first.");r.verification="Pending review";return finish("Verification submitted to independent reviewer.");
   case "review-verification":r=record(s.findings);if(!r||r.verification!=="Pending review")return fail("Select pending verification.");r.verification=value.decision==="Accept"&&r.reassessment==="Pass"?"Validated":"Returned";r.status=r.verification==="Validated"?"Technically verified":"Remediation in progress";changed(s);return finish("Independent reviewer: "+r.verification+". Original observation retained; not risk acceptance.","Independent reviewer (simulated)");
   case "create-plan":
    if(!["finding","control","combined"].includes(value.type))return fail("Choose a target type.");
    r=get(s.findings,value.finding);linked=get(s.controls,value.control);
    if(value.type!=="control"&&(!r||r.observed!=="Fail"||r.plan))return fail("Choose an available failing finding.");
    if(value.type!=="finding"&&(!linked||linked.plan))return fail("Choose an available control.");
    rec={id:addId(s.plans,"POAM-"),name:value.type==="control"?"Control corrective action":value.type==="combined"?"Combined corrective action":"Finding corrective action",finding:value.type==="control"?"":r.id,control:value.type==="finding"?"":linked.id,owner:value.owner==="Infrastructure team"?"Infrastructure team":"Assurance team",due:"2027-02-15",milestones:0,status:"Active"};
    if(rec.finding)r.plan=rec.id;if(rec.control)linked.plan=rec.id;s.plans.push(rec);changed(s);return finish("Corrective action created with two fictional milestones.");
   case "complete-milestone":r=record(s.plans);if(!r||r.status!=="Active"||r.milestones>=2)return fail("Select an active plan with outstanding milestones.");r.milestones++;changed(s);return finish("Milestone "+r.milestones+" of 2 recorded.");
   case "submit-closure":r=record(s.plans);if(!r||r.status!=="Active"||r.milestones!==2)return fail("Complete both milestones first.");if(r.finding&&get(s.findings,r.finding)?.verification!=="Validated")return fail("Linked finding requires independently validated verification.");if(r.control&&get(s.controls,r.control)?.status!=="Satisfied")return fail("Linked control requires a reviewed satisfied result.");r.status="Pending closure review";return finish("Plan submitted for independent closure review.");
   case "review-closure":r=record(s.plans);if(!r||r.status!=="Pending closure review")return fail("Plan is not pending closure.");r.status=value.decision==="Return"?"Active":"Technically closed";changed(s);return finish("Independent reviewer: "+r.status+". No formal risk decision.","Independent reviewer (simulated)");
   case "implement-control":r=record(s.controls);if(!r||r.status!=="Not assessed")return fail("Select an unassessed control.");r.status="Implementation recorded";r.allocation=value.allocation==="Inherited"?"Inherited":"System specific";changed(s);return finish("Implementation revision saved; no assessed result implied.");
   case "assess-control":r=record(s.controls);if(!r||!["Implementation recorded","Returned"].includes(r.status))return fail("Record implementation before assessment.");r.status="Pending review";r.result=value.result==="Satisfied"?"Satisfied":"Other than satisfied";r.review="Pending review";return finish("Manual sample assessment submitted.");
   case "review-control":r=record(s.controls);if(!r||r.status!=="Pending review")return fail("Select pending control assessment.");r.status=value.decision==="Return"?"Returned":r.result;r.review=value.decision==="Return"?"Returned":"Reviewed independently";changed(s);return finish("Independent review recorded: "+r.status+".","Independent reviewer (simulated)");
   case "advance-rmf":r=record(s.cases);if(!r||r.step>=6)return fail("The optional case is at its last step.");r.step++;return finish("Case advanced to "+D.rmfSteps[r.step]+". This does not issue an authorization.");
   case "draft-doc":r=record(s.docs);if(!r||!["Not started","Stale","Returned"].includes(r.status))return fail("Select an unstarted, stale or returned working document.");r.revision+=r.status==="Not started"?0:1;r.status="Draft";r.sourceVersion=s.sourceVersion;return finish("Working document prepared from current fictional sources.");
   case "submit-doc":r=record(s.docs);if(!r||r.status!=="Draft")return fail("Prepare a current draft first.");r.status="Pending review";return finish("Working revision submitted.");
   case "review-doc":r=record(s.docs);if(!r||r.status!=="Pending review")return fail("Select a pending document.");r.status=value.decision==="Return"?"Returned":"Reviewed";return finish("Independent documentation review: "+r.status+". No official approval.","Independent reviewer (simulated)");
   case "complete-monitor":r=record(s.monitors);if(!r||![30,60,90].includes(Number(value.interval)))return fail("Choose an interval.");r.interval=Number(value.interval);r.last="2026-12-28";const dt=new Date("2026-12-28T00:00:00Z");dt.setUTCDate(dt.getUTCDate()+r.interval);r.due=dt.toISOString().slice(0,10);r.status="Scheduled";return finish("Next review calculated from the fictional performed date.");
   case "prepare-worksheet":if(!Object.hasOwn(s.worksheet,value.type))return fail("Choose a worksheet.");s.worksheet[value.type]="Sample prepared";return finish("Fictional "+value.type+" worksheet prepared from scoped records. Not an official eMASS upload.");
   default:return fail("Action unavailable.");
  }
 }
 function counts(s){return {assets:s.assets.length,open:s.findings.filter(f=>f.observed==="Fail"&&f.applicability!=="Not applicable"&&f.status!=="Technically verified").length,pending:s.findings.filter(f=>f.verification==="Pending review").length,staged:s.imports.filter(i=>i.status==="Staged").length,plans:s.plans.filter(p=>p.status!=="Technically closed").length,unassigned:s.assets.filter(a=>a.stig==="Unassigned"||a.acas==="Unassigned").length};}
 function rows(s,view){
  return ({assets:s.assets,platforms:s.platforms,library:s.baselines,assessments:s.imports,stig:s.assets,acas:s.assets,intelligence:s.findings.filter(f=>f.observed==="Fail"),findings:s.findings,procedures:s.procedures,remediation:s.packages,verification:s.findings.filter(f=>f.observed==="Fail"),poam:s.plans,controls:s.controls,rmf:s.cases,documents:s.docs,monitoring:s.monitors,evidence:s.evidence,audit:s.history})[view]||[];
 }
 function filtered(s,view,query="",status="All"){
  const q=String(query).trim().toLowerCase().slice(0,100);
  return rows(s,view).filter(r=>(!q||Object.values(r).some(v=>String(v).toLowerCase().includes(q)))&&(status==="All"||(status==="Actionable"&&view==="intelligence"?r.observed==="Fail"&&r.applicability!=="Not applicable"&&r.status!=="Technically verified":status==="Coverage missing"&&view==="assets"?r.stig==="Unassigned"||r.acas==="Unassigned":status==="Open plans"&&view==="poam"?r.status!=="Technically closed":(view==="verification"?r.verification:view==="stig"?r.stig:view==="acas"?r.acas:r.status||r.result)===status)));
 }
 function next(s){
  const staged=s.imports.find(i=>i.status==="Staged");if(staged)return {view:"assessments",id:staged.id,title:staged.asset?"Commit staged assessment":"Reconcile staged assessment",desc:"Resolve asset mapping before creating findings."};
  const f=s.findings.find(x=>x.id==="F-001");
  if(f&&!f.package)return {view:"findings",id:f.id,title:"Release a remediation package",desc:"Use the approved fictional procedure."};
  const p=s.packages.find(x=>x.finding==="F-001");if(p&&p.external==="Not recorded")return {view:"remediation",id:p.id,title:"Record external work",desc:"Record the simulated operator's work, not execute it."};
  if(f&&f.verification!=="Validated")return {view:"verification",id:f.id,title:"Verify the finding",desc:"Link reassessment evidence and view independent review."};
  if(!f?.plan)return {view:"poam",title:"Create linked corrective action",desc:"Track ownership, milestones and technical closure."};
  const plan=get(s.plans,f.plan);if(plan&&plan.status!=="Technically closed")return {view:"poam",id:plan.id,title:"Complete corrective action",desc:"Record milestones and independent closure."};
  return {view:"reports",title:"Review readiness",desc:"See the linked records and remaining open findings."};
 }
 function exportText(s){const c=counts(s);return ["RULITHANE — FICTIONAL DEMONSTRATION SUMMARY","No real assets, scans, approvals, scripts or evidence. Not an official report.","Training Enclave",...Object.entries(c).map(([k,v])=>k+": "+v),"","Activity",...s.history.map(h=>h.actor+" | "+h.action+" | "+h.record+" | "+h.result)].join("\n");}
 return {D,create,run,rows,filtered,counts,next,assetName,allViews,exportText};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=Demo;

if(typeof document!=="undefined"){
(()=>{
 const app=document.getElementById("tour-app");if(!app)return;
 const T=Demo,D=T.D;
 let s=T.create(),view="home",selected="",filters={},detailTab="Overview",help=false;
 const nav=document.getElementById("app-nav"),tabs=document.getElementById("app-tabs"),content=document.getElementById("app-content"),feedback=document.getElementById("app-feedback");
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=String(txt);return n;};
 const add=(node,...children)=>{node.append(...children.filter(Boolean));return node;};
 const button=(txt,fn,kind="secondary",disabled=false)=>{const b=el("button","app-btn "+kind,txt);b.type="button";b.disabled=disabled;b.addEventListener("click",fn);return b;};
 const link=(txt,v,id)=>button(txt,()=>go(v,id),"text");
 const heading=(title,desc,action)=>add(el("div","app-heading"),add(el("div","app-heading-copy"),el("h2",null,title),desc?el("p",null,desc):null),action);
 const hint=(text)=>el("p","app-hint",text);
 const card=(title,...children)=>add(el("section","app-card"),title?el("h3","app-card-title",title):null,...children);
 const badge=(v)=>{
  const txt=String(v??"—");let cls="neutral";
  if(/^(pass|published|approved|validated|reviewed|active|committed|technically (verified|closed)|satisfied|original retained|scheduled|observed pass|sample prepared)$/i.test(txt))cls="good";
  else if(/fail|returned|unassigned|stale|P1|other than satisfied/i.test(txt))cls="risk";
  else if(/pending|draft|staged|open|due|progress|P2|not assessed|not submitted/i.test(txt))cls="warn";
  return el("span","app-badge "+cls,txt);
 };
 const group=()=>D.groups.find(g=>g.views.some(x=>x[0]===view))||D.groups[0];
 const name=()=>group().views.find(v=>v[0]===view)?.[1]||"Overview";
 const find=(arr,id)=>arr.find(x=>x.id===id);
 const stateFor=v=>filters[v]||(filters[v]={q:"",status:v==="verification"?"Pending review":"All"});
 const msg=(message,error=false)=>{feedback.textContent=message;feedback.className="app-feedback "+(error?"error":"success");};
 function go(v,id="",keep=false){
  if(!T.allViews.includes(v))return;
  view=v;selected=id;detailTab="Overview";help=false;if(!s.visited.includes(v))s.visited.push(v);
  if(!keep)msg("");render();const h=content.querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView?.({block:"nearest"});}
 }
 function perform(action,id,value={},after){
  const result=T.run(s,action,id,value);
  if(result.ok){if(after)after();if(!s.visited.includes(view))s.visited.push(view);render();}msg(result.message,!result.ok);
 }
 const field=(label,values,initial)=>{
  const wrap=el("label","app-field");wrap.append(el("span",null,label));const select=el("select","app-select");
  for(const entry of values){const [v,txt]=Array.isArray(entry)?entry:[entry,entry];const op=el("option",null,txt);op.value=v;select.append(op);}
  if(initial!==undefined)select.value=initial;wrap.append(select);return {wrap,select};
 };
 function actionBox(title,description,action,id,fields=[],options={}){
  const controls=fields.map(f=>({key:f[0],...field(f[1],f[2],f[3])}));
  const b=button(options.label||title,()=>{const values=Object.fromEntries(controls.map(c=>[c.key,c.select.value]));perform(action,id,values,options.after);},options.reviewer?"review":"primary",!!options.disabled);
  const a=add(el("div","app-action"),add(el("div","app-action-copy"),el("strong",null,title),el("p",null,description),options.reviewer?el("span","app-review-label","Separate authorized reviewer · illustrative outcome"):null));
  if(controls.length)a.append(add(el("div","app-action-fields"),...controls.map(c=>c.wrap)));
  a.append(b);return a;
 }
 function review(title,description,action,id){return actionBox(title,description,action,id,[["decision","Reviewer decision",["Accept","Return"],"Accept"]],{reviewer:true,label:"View simulated decision"});}
 const details=(items)=>add(el("dl","app-record-grid"),...items.filter(x=>x[1]!==undefined&&x[1]!==null&&x[1]!=="").map(([k,v])=>add(el("div","app-record-field"),el("dt",null,k),v instanceof HTMLElement?add(el("dd"),v):el("dd",null,v))));
 const fieldList={
 assets:r=>[["Asset",r.name],["Record ID",r.id],["Platform",r.platform],["Owner",r.owner],["STIG requirement",r.stig],["ACAS policy",r.acas],["State",badge(r.status)]],
 platforms:r=>[["Platform",r.name],["Record ID",r.id],["State",badge(r.status)]],
 assessments:r=>[["Source file",r.name],["Format",r.format],["Imported host",r.host],["Mapped asset",T.assetName(s,r.asset)],["Observations",r.observations],["State",badge(r.status)]],
 library:r=>[["Benchmark",r.name],["Release",r.version],["Rules",r.rules],["State",badge(r.status)]],
 stig:r=>[["Asset",r.name],["Assigned benchmark",badge(r.stig)],["Association review",badge(r.stigEvidence||"Not reviewed")],["Source reference",r.stigSource||"None"],["Platform",r.platform]],
 acas:r=>[["Asset",r.name],["Assigned policy",badge(r.acas)],["Association review",badge(r.acasEvidence||"Not reviewed")],["Source reference",r.acasSource||"None"],["Platform",r.platform]],
 intelligence:r=>findingFields(r),findings:r=>findingFields(r),verification:r=>findingFields(r),
 procedures:r=>[["Procedure",r.name],["Revision",r.revision],["Related finding",r.finding],["Author",r.author],["State",badge(r.status)],["Reviewer",r.reviewer||"Not reviewed"]],
 remediation:r=>[["Package",r.id],["Finding",r.finding],["Target asset",T.assetName(s,r.asset)],["Approved procedure",r.procedure],["Release",badge(r.status)],["External work",r.external]],
 poam:r=>[["Plan",r.id],["Type",r.name],["Owner",r.owner],["Target date",r.due],["Linked finding",r.finding||"None"],["Linked control",r.control||"None"],["State",badge(r.status)],["Milestones",r.milestones+" of 2"]],
 controls:r=>[["Control",r.name],["Objective",r.title],["Allocation",r.allocation],["Result",badge(r.status)],["Review",r.review],["Corrective action",r.plan||"None"]],
 rmf:r=>[["Case",r.name],["Stage",D.rmfSteps[r.step]],["State",badge(r.status)],["Boundary",r.scope]],
 documents:r=>[["Document",r.name],["Revision",r.revision],["State",badge(r.status)],["Selected source version",r.sourceVersion],["Current source version",s.sourceVersion]],
 monitoring:r=>[["Obligation",r.name],["Owner",r.owner],["Interval",r.interval+" days"],["Last actual review",r.last],["Next due",r.due],["State",badge(r.status)]],
 evidence:r=>[["Artifact",r.name],["Type",r.kind],["Source",r.source],["Record reference",r.ref],["State",badge(r.status)]],
 audit:r=>[["Event",r.id],["Actor",r.actor],["Operation",r.action],["Target",r.record],["Result",r.result]]
 };
 function findingFields(r){return [["Finding",r.id],["Native rule",r.rule],["Source",r.source],["Asset",T.assetName(s,r.asset)],["Priority",badge(r.priority)],["Original observation",badge(r.observed)],["Applicability",r.applicability],["Operational state",badge(r.status)],["Verification",badge(r.verification)],["Reassessment",r.reassessment||"Not recorded"]];}
 const cols={
  assets:[["Asset",r=>r.name],["Platform",r=>r.platform],["STIG",r=>badge(r.stig)],["ACAS",r=>badge(r.acas)],["Owner",r=>r.owner]],
  platforms:[["Platform",r=>r.name],["Status",r=>badge(r.status)]],
  assessments:[["Source file",r=>r.name],["Format",r=>r.format],["Mapped asset",r=>T.assetName(s,r.asset)],["Observations",r=>r.observations],["Status",r=>badge(r.status)]],
  library:[["Benchmark",r=>r.name],["Release",r=>r.version],["Rules",r=>r.rules],["Status",r=>badge(r.status)]],
  stig:[["Asset",r=>r.name],["Platform",r=>r.platform],["Assigned benchmark",r=>badge(r.stig)],["Evidence association",r=>badge(r.stigEvidence||"Not reviewed")]],
  acas:[["Asset",r=>r.name],["Platform",r=>r.platform],["Assigned scan policy",r=>badge(r.acas)],["Evidence association",r=>badge(r.acasEvidence||"Not reviewed")]],
  intelligence:[["Priority",r=>badge(r.priority)],["Finding",r=>r.rule],["Asset",r=>T.assetName(s,r.asset)],["Observation",r=>badge(r.observed)],["State",r=>badge(r.status)]],
  findings:[["Finding",r=>r.rule],["Asset",r=>T.assetName(s,r.asset)],["Original result",r=>badge(r.observed)],["Status",r=>badge(r.status)],["Verification",r=>badge(r.verification)]],
  procedures:[["Procedure",r=>r.name],["Finding",r=>r.finding],["Revision",r=>r.revision],["Status",r=>badge(r.status)]],
  remediation:[["Package",r=>r.id],["Finding",r=>r.finding],["Target",r=>T.assetName(s,r.asset)],["Work",r=>r.external],["Status",r=>badge(r.status)]],
  verification:[["Finding",r=>r.rule],["Asset",r=>T.assetName(s,r.asset)],["Observed",r=>badge(r.observed)],["Reassessment",r=>r.reassessment||"—"],["Review",r=>badge(r.verification)]],
  poam:[["Plan",r=>r.id],["Type",r=>r.name],["Owner",r=>r.owner],["Milestones",r=>r.milestones+"/2"],["Status",r=>badge(r.status)]],
  controls:[["Control",r=>r.name],["Objective",r=>r.title],["Allocation",r=>r.allocation],["Result",r=>badge(r.status)]],
  rmf:[["Case",r=>r.name],["Current step",r=>D.rmfSteps[r.step]],["Status",r=>badge(r.status)]],
  documents:[["Document",r=>r.name],["Revision",r=>r.revision],["Status",r=>badge(r.status)]],
  monitoring:[["Review obligation",r=>r.name],["Owner",r=>r.owner],["Next due",r=>r.due],["Status",r=>badge(r.status)]],
  evidence:[["Artifact",r=>r.name],["Source",r=>r.source],["Reference",r=>r.ref],["Status",r=>badge(r.status)]],
  audit:[["Action",r=>r.action],["Actor",r=>r.actor],["Record",r=>r.record],["Result",r=>r.result]]
 };
 const descriptions={assets:"Manage scoped inventory and follow linked compliance records.",platforms:"Review active platform types and the fictional catalog.",assessments:"Stage synthetic assessment results, reconcile hosts, then explicitly commit.",library:"Maintain versioned benchmark releases. Publishing does not assign them to assets.",stig:"Explicitly assign a published baseline; assignment is not a pass result.",acas:"Keep scan policy and freshness obligations separate from STIG coverage.",intelligence:"Prioritize native failing observations and trace proposed relationships.",findings:"Follow original observations, applicability, corrective work, evidence and related plans.",procedures:"Draft and independently review rule-specific manual procedures.",remediation:"Release approved packages and record external work. No execution is performed.",verification:"Review reassessment evidence and preserve independent verification.",poam:"Track finding, control and combined corrective actions.",controls:"Trace control implementation, individual assessment outcomes and independent review.",rmf:"Track an optional working authorization case across the seven RMF steps.",documents:"Prepare working document revisions from selected fictional records.",monitoring:"Calculate review obligations from actual completed review dates.",evidence:"Review original sample-artifact references and provenance.",audit:"Review activity and separate reviewer decisions within the training boundary."};
 function navRender(){
  nav.replaceChildren();
  for(const g of D.groups){
   const b=button("",()=>go(g.views[0][0]),"nav");
   if(g.id===group().id)b.setAttribute("aria-current","page");
   const icon=el("span","app-nav-icon",g.icon);icon.setAttribute("aria-hidden","true");add(b,icon,el("span",null,g.name));nav.append(b);
  }
  tabs.replaceChildren();
  for(const [v,n] of group().views){
   const b=button(n,()=>go(v),"tab");if(view===v)b.setAttribute("aria-current","page");tabs.append(b);
  }
 }
 function metric(label,num,fn,sub){return add(el("button","app-metric"),el("span",null,label),el("strong",null,num),el("small",null,sub));}
 function metricButton(label,num,target,sub,status){const b=metric(label,num,null,sub);b.type="button";b.addEventListener("click",()=>{if(status)stateFor(target).status=status;else stateFor(target).status="All";stateFor(target).q="";go(target);});return b;}
 function dashboard(){
  const c=T.counts(s),n=T.next(s);
  const quick=add(el("div","app-metrics"),metricButton("Scoped assets",c.assets,"assets","Open inventory"),metricButton("Actionable findings",c.open,"intelligence","Open priority queue","Actionable"),metricButton("Pending verification",c.pending,"verification","Open review queue","Pending review"),metricButton("Staged imports",c.staged,"assessments","Open reconciliation","Staged"));
  const path=[["Assets","assets"],["Assessments","assessments"],["Findings","findings"],["Verification","verification"],["POA&M","poam"],["Readiness","reports"]];
  const pathway=add(el("div","app-path"),...path.map(([label,v])=>{const b=button(label,()=>go(v),"path");if(s.visited.includes(v))b.classList.add("visited");return b;}));
  const tasks=[];if(c.staged)tasks.push(["Reconcile staged assessment",c.staged+" staged","assessments","Staged"]);if(c.pending)tasks.push(["Review pending verification",c.pending+" awaiting review","verification","Pending review"]);if(c.unassigned)tasks.push(["Review unassigned coverage",c.unassigned+" assets","assets","Coverage missing"]);if(c.open)tasks.push(["Prioritize actionable findings",c.open+" open","intelligence","Actionable"]);if(c.plans)tasks.push(["Review corrective actions",c.plans+" active","poam","Open plans"]);
  const attention=card("Work requiring attention",...(tasks.length?tasks.map(([title,sub,v,status])=>add(el("div","app-task-row"),add(el("div"),el("strong",null,title),el("span",null,sub)),button("Open →",()=>{stateFor(v).status=status;stateFor(v).q="";go(v);},"text"))):[hint("No sample actions currently require attention. This does not establish compliance.")]));
  const guidance=card("Continue the connected demonstration",el("h4","app-guide-title",n.title),el("p","app-guide-desc",n.desc),button("Continue workflow →",()=>go(n.view,n.id),"primary"),el("div","app-guide-foot","Explore freely using the workspace navigation. Your fictional changes carry forward."));
  content.append(heading("Command center","Training Enclave · scoped operational overview"),quick,add(el("div","app-dashboard-grid"),attention,guidance),card("Connected workflow",pathway));
 }
 function table(viewId,records,options={}){
  const schema=cols[viewId]||[];const wrap=el("div","app-table-scroll");
  const t=el("table","app-table");const header=el("tr");for(const [label] of schema){const th=el("th",null,label);th.scope="col";header.append(th);}const openTh=el("th","app-open-cell","Action");openTh.scope="col";header.append(openTh);t.append(add(el("thead"),header));
  const body=el("tbody");for(const r of records){const row=el("tr");for(const [i,[label,fn]] of schema.entries()){const val=fn(r),td=el("td");if(i===0){const b=button(val instanceof HTMLElement?val.textContent:String(val),()=>go(viewId,r.id),"record");if(val instanceof HTMLElement)td.append(val);else td.append(b);}else if(val instanceof HTMLElement)td.append(val);else td.textContent=String(val??"—");row.append(td);}row.append(add(el("td","app-open-cell"),button("Open",()=>go(viewId,r.id),"text")));body.append(row);}t.append(body);wrap.append(t);
  if(!records.length)wrap.append(add(el("div","app-empty"),el("strong",null,options.empty||"No matching records"),el("p",null,"Change the search or status filter, or create a fictional record where available.")));
  return wrap;
 }
 function toolbar(viewId,renderTable){
  const f=stateFor(viewId),b=el("div","app-toolbar");
  const wrap=el("label","app-search");wrap.append(el("span","sr-only","Search "+name()));const search=el("input","app-input");search.type="search";search.placeholder="Search records";search.value=f.q;search.maxLength=100;search.addEventListener("input",()=>{f.q=search.value;renderTable();});wrap.append(search);
  let statuses=[...new Set(T.rows(s,viewId).map(r=>viewId==="verification"?r.verification:viewId==="stig"?r.stig:viewId==="acas"?r.acas:r.status||r.result).filter(Boolean))];
  if(viewId==="verification")statuses=["Pending review","Not submitted","Returned","Validated"];
  if(viewId==="intelligence")statuses=["Actionable","Open","Remediation in progress","Technically verified"];
  if(viewId==="assets")statuses=["Coverage missing","Active"];
  if(viewId==="poam")statuses=["Open plans","Active","Pending closure review","Technically closed"];
  if(viewId==="assessments")statuses=["Staged","Committed","Archived only"];
  const status=field("Status",["All",...statuses],f.status);if(!["All",...statuses].includes(f.status)){f.status="All";status.select.value="All";}status.select.addEventListener("change",()=>{f.status=status.select.value;renderTable();});
  b.append(wrap,status.wrap,button("Clear",()=>{f.q="";f.status="All";search.value="";status.select.value="All";renderTable();},"text"));return b;
 }
 function register(){
  const actions={
   assets:button("Register asset",()=>go("onboarding"),"primary"),
   platforms:button("Add sample platform",()=>perform("add-platform",""),"primary",s.platforms.some(p=>p.id==="PL-04")),
   assessments:button("Import sample",()=>go("assessments","new"),"primary",s.imports.some(i=>i.id==="IMP-003")),
   poam:button("Create corrective action",()=>go("poam","new"),"primary"),
   remediation:button("Select finding",()=>go("findings"),"secondary"),
   procedures:button("Select finding",()=>go("findings"),"secondary")
  };
  content.append(heading(name(),descriptions[view],actions[view]));
  const c=card(null),tableHost=el("div","app-register-results"),count=el("span","app-result-count");
  const refresh=()=>{const f=stateFor(view),rs=T.filtered(s,view,f.q,f.status);count.textContent=rs.length+" of "+T.rows(s,view).length+" records";tableHost.replaceChildren(table(view,rs,{empty:view==="verification"?"No records in this review filter":undefined}));};
  c.append(add(el("div","app-register-header"),toolbar(view,refresh),count),tableHost);content.append(c);refresh();
  if(view==="remediation")content.append(hint("Packages are released from an applicable finding with an approved procedure."));
  if(view==="verification"&&!T.rows(s,view).some(x=>x.verification==="Pending review"))content.append(card("Prepare a verification",hint("Use the All filter to see sample findings, or open the released package to record external work first."),button("Go to remediation packages",()=>go("remediation"),"secondary")));
 }
 function related(title,items){
  return card(title,...(items.length?items.map(x=>add(el("div","app-related-row"),add(el("div"),el("strong",null,x.label),el("span",null,x.sub||"")),button("Open →",()=>go(x.view,x.id),"text"))):[hint("No linked records yet.")]));
 }
 function relations(r){
  if(["assets","stig","acas"].includes(view)){
   const f=s.findings.filter(x=>x.asset===r.id);
   return [related("Linked assessments",s.imports.filter(x=>x.asset===r.id).map(x=>({label:x.name,sub:x.status,view:"assessments",id:x.id}))),related("Native findings",f.map(x=>({label:x.rule,sub:x.status,view:"findings",id:x.id}))),related("Corrective actions",s.plans.filter(p=>f.some(x=>x.id===p.finding)).map(x=>({label:x.id,sub:x.status,view:"poam",id:x.id})))];
  }
  if(["intelligence","findings","verification"].includes(view))return [related("Connected records",[{label:T.assetName(s,r.asset),sub:"Asset inventory",view:"assets",id:r.asset},r.procedure?{label:r.procedure,sub:"Procedure",view:"procedures",id:r.procedure}:null,r.package?{label:r.package,sub:"Remediation package",view:"remediation",id:r.package}:null,r.evidence?{label:r.evidence,sub:"Verification evidence",view:"evidence",id:r.evidence}:null,r.plan?{label:r.plan,sub:"Corrective action",view:"poam",id:r.plan}:null,r.related?{label:r.related,sub:"Correlation: "+r.correlation,view:"findings",id:r.related}:null].filter(Boolean))];
  if(view==="assessments")return [related("Mapped asset",r.asset?[{label:T.assetName(s,r.asset),sub:"Asset record",view:"assets",id:r.asset}]:[]),related("Source artifact",s.evidence.filter(e=>e.ref===r.id).map(e=>({label:e.name,sub:e.status,view:"evidence",id:e.id})))];
  if(["procedures","remediation","poam"].includes(view))return [related("Connected records",[r.finding?{label:r.finding,sub:"Native finding",view:"findings",id:r.finding}:null,r.procedure?{label:r.procedure,sub:"Procedure",view:"procedures",id:r.procedure}:null,r.control?{label:r.control,sub:"Security control",view:"controls",id:r.control}:null].filter(Boolean))];
  if(view==="controls")return [related("Corrective actions",r.plan?[{label:r.plan,sub:"Control-linked corrective action",view:"poam",id:r.plan}]:[])];
  return [];
 }
 function actionsFor(r){
  const a=[],decisionFields=[["decision","Separate reviewer decision",["Accept","Return"],"Accept"]];
  const box=(title,desc,action,fields=[],options={})=>actionBox(title,desc,action,r.id,fields,options);
  if(["assets","stig"].includes(view))a.push(box("Assign STIG requirement","Adopt an exact published release; no pass status is inferred.","assign-stig",[["release","Published release",s.baselines.filter(x=>x.status==="Published").map(x=>[x.id,x.name])]]));
  if(["assets","acas"].includes(view))a.push(box("Assign ACAS policy","Assign a credentialed scan/freshness policy for this asset.","assign-acas",[["policy","Training policy",["Credentialed monthly","Credentialed quarterly"]]]));
  if(["stig","acas"].includes(view)){
   const kind=view, candidates=s.imports.filter(x=>x.asset===r.id&&x.status==="Committed"&&(kind==="acas")===(x.format==="ACAS / Nessus"));
   if(r[kind]!=="Unassigned"&&candidates.length&&r[kind+"Evidence"]!=="Pending review")a.push(box("Propose evidence association","Select a committed source for this scoped asset. Independent review is still required.","propose-coverage",[["kind","Coverage type",[[kind,kind.toUpperCase()]],kind],["assessment","Committed assessment",candidates.map(x=>[x.id,x.name])]]));
   if(r[kind+"Evidence"]==="Pending review")a.push(box("Review coverage association","The separate reviewer accepts or returns the association, not a compliance determination.","review-coverage",[["kind","Coverage type",[[kind,kind.toUpperCase()]],kind],...decisionFields],{reviewer:true,label:"View simulated decision"}));
  }
  if(view==="platforms"&&r.id==="PL-04"&&r.status==="Active")a.push(box("Retire custom platform","Existing asset labels are preserved.","retire-platform"));
  if(view==="library"&&r.status==="Staged")a.push(box("Publish staged release","Publishing makes a release available; it does not auto-adopt it.","publish-baseline"));
  if(view==="assessments"&&r.status==="Staged"){
   a.push(box("Map host to asset","Choose the fictional asset explicitly.", "map-import",[["asset","Scoped asset",s.assets.map(x=>[x.id,x.name]),r.asset||s.assets[0].id]]));
   a.push(box("Commit assessment","Create linked native observations and retain source evidence.","commit-import",[],{disabled:!r.asset}));
  }
  if(["intelligence","findings"].includes(view)&&r.observed==="Fail"){
   if(r.status==="Open")a.push(box("Record applicability","Original assessment result is preserved.","applicability",[["applicability","Applicability",["Applicable","Not applicable","Undetermined"],r.applicability]]));
   if(view==="intelligence"){
    a.push(box("Propose native relationship","Correlate findings without merging original records.","correlate",[["related","Related finding",s.findings.filter(f=>f.id!==r.id&&f.observed==="Fail").map(f=>[f.id,f.rule])]]));
    if(r.correlation==="Proposed")a.push(review("Review proposed relationship","Illustrate a separate reviewer accepting or returning the relationship.","review-correlation",r.id));
   }
   if(!r.procedure&&r.applicability==="Applicable")a.push(box("Draft procedure","Create rule-specific manual correction, rollback and verification references.","create-procedure",[],{after:()=>{view="procedures";selected=find(s.findings,r.id).procedure;}}));
   const p=find(s.procedures,r.procedure);
   if(!r.package&&r.applicability==="Applicable"&&p?.status==="Approved"&&r.status==="Open")a.push(box("Release remediation package","Use the approved procedure for the scoped target. No commands or scripts execute.","release-package",[],{after:()=>{view="remediation";selected=find(s.findings,r.id).package;}}));
   if(r.procedure&&!r.package&&p?.status!=="Approved")a.push(add(el("div","app-action"),el("strong",null,"Procedure requires independent review."),button("Open procedure",()=>go("procedures",r.procedure),"secondary")));
   if(r.package)a.push(add(el("div","app-action"),el("strong",null,"Remediation package exists."),button("Open remediation package",()=>go("remediation",r.package),"secondary")));
   if(!r.plan)a.push(add(el("div","app-action"),el("strong",null,"Track corrective action"),el("p",null,"Link this native finding to a fictional plan and milestones."),button("Create linked POA&M",()=>go("poam","new:"+r.id),"secondary")));
  }
  if(view==="procedures"){
   if(["Draft","Returned"].includes(r.status))a.push(box("Submit procedure","Route the document for separate review.","submit-procedure"));
   if(r.status==="Pending review")a.push(review("Review procedure","The author cannot approve their own work. This is a separate reviewer simulation.","review-procedure",r.id));
  }
  if(view==="remediation"){
   if(r.external==="Not recorded")a.push(box("Record external work","Illustrate work performed by an authorized operator outside the application.","record-work"));
   else a.push(add(el("div","app-action"),el("strong",null,"Ready for reassessment"),button("Open verification",()=>go("verification",r.finding),"primary")));
  }
  if(view==="verification"){
   const p=find(s.packages,r.package);
   if(p?.external==="Simulated external work recorded"&&["Not submitted","Returned"].includes(r.verification)){
    a.push(box("Attach fictional reassessment","A sample evidence reference will appear in the Evidence Vault.", "attach-evidence",[["result","Reassessment result",["Pass","Fail"],"Pass"]]));
    if(r.evidence)a.push(box("Submit for independent verification","Original observation and dated reassessment remain distinct.","submit-verification"));
   }
   if(r.verification==="Pending review")a.push(review("Independent verification","Only a passing reassessment can be validated. A failing result or return remains unresolved.","review-verification",r.id));
   if(!p)a.push(add(el("div","app-action"),el("strong",null,"Remediation package required"),button("Open native finding",()=>go("findings",r.id),"secondary")));
   else if(p.external==="Not recorded")a.push(add(el("div","app-action"),el("strong",null,"External work not yet recorded"),button("Open package",()=>go("remediation",p.id),"secondary")));
  }
  if(view==="poam"){
   if(r.status==="Active"&&r.milestones<2)a.push(box("Complete next sample milestone","Record progress against the fictional corrective action.","complete-milestone"));
   if(r.status==="Active"&&r.milestones===2)a.push(box("Submit closure review","Requires independently verified linked finding or reviewed satisfied control.","submit-closure"));
   if(r.status==="Pending closure review")a.push(review("Independent closure review","Technical closure is not official risk acceptance.","review-closure",r.id));
  }
  if(view==="controls"){
   if(r.status==="Not assessed")a.push(box("Save implementation revision","Record allocation without implying satisfaction.","implement-control",[["allocation","Allocation",["System specific","Inherited"]]]));
   if(["Implementation recorded","Returned"].includes(r.status))a.push(box("Record manual assessment","Select an illustrative result; no assessment is executed.","assess-control",[["result","Sample outcome",["Satisfied","Other than satisfied"]]]));
   if(r.status==="Pending review")a.push(review("Review control objective","A separate reviewer records the outcome, including negative results.","review-control",r.id));
   if(!r.plan)a.push(add(el("div","app-action"),el("strong",null,"Control-only corrective action"),button("Create linked POA&M",()=>go("poam","new:"+r.id),"secondary")));
  }
  if(view==="rmf"&&r.step<6)a.push(box("Advance working case","Illustrate a local working checkpoint, not an approval, external decision or ATO.","advance-rmf"));
  if(view==="documents"){
   if(["Not started","Returned","Stale"].includes(r.status))a.push(box("Prepare working revision","Capture current fictional source context.","draft-doc"));
   if(r.status==="Draft")a.push(box("Submit working revision","Send for independent documentation review.","submit-doc"));
   if(r.status==="Pending review")a.push(review("Review working revision","No official authorization is conferred.","review-doc",r.id));
  }
  if(view==="evidence")a.push(add(el("div","app-action"),el("strong",null,"Export fictional reference"),el("p",null,"Downloads only a synthetic text reference, not original or customer evidence."),button("Download sample reference",()=>download("Rulithane-"+r.id+"-Fictional.txt","FICTIONAL EVIDENCE REFERENCE\n"+r.id+" | "+r.name+" | "+r.source+" | "+r.ref),"secondary")));
  if(view==="monitoring")a.push(box("Record completed sample review","Next date is based on the fictional actual completed date (December 28, 2026).","complete-monitor",[["interval","Interval (days)",["30","60","90"],String(r.interval)]]));
  return a;
 }
 function recordDetail(r){
  const label=r.title||r.name||r.rule||r.id;
  content.append(add(el("div","app-breadcrumb"),button("← "+name(),()=>{selected="";detailTab="Overview";render();},"text"),el("span",null,"/ "+r.id)),heading(label,"Fictional record · "+group().name));
  const rel=relations(r),actions=actionsFor(r);
  const choices=["Overview",...(rel.length?["Related records"]:[]),"Activity"];
  const sub=add(el("div","app-detail-tabs"),...choices.map(n=>{const b=button(n,()=>{detailTab=n;render();},"tab");if(n===detailTab)b.setAttribute("aria-current","page");return b;}));
  content.append(sub);
  if(detailTab==="Activity"){
   const events=s.history.filter(x=>x.record===r.id);content.append(card("Record activity",...(events.length?events.map(e=>add(el("div","app-related-row"),add(el("div"),el("strong",null,e.action),el("span",null,e.actor+" · "+e.result)))):[hint("No changes to this record during the current session.")])));
  }else if(detailTab==="Related records"&&rel.length){content.append(...rel);}
  else{
   if(view==="rmf")content.append(card("RMF working checkpoints",add(el("div","app-path"),...D.rmfSteps.map((n,i)=>el("span","app-step "+(i===r.step?"current":i<r.step?"visited":""),n)))));
   const info=card("Record details",details(fieldList[view](r)));
   if(view==="poam")info.append(add(el("div","app-milestone-track"),...["Plan and owner confirmed","Supporting work documented"].map((n,i)=>add(el("div","app-milestone"),el("span",r.milestones>i?"complete":"",r.milestones>i?"✓":"○"),el("span",null,n)))));
   if(["findings","intelligence","verification"].includes(view))info.append(hint("Original observations are retained even after technical verification; review state is separate."));
   const actionPanel=card("Available actions",...(actions.length?actions:[hint("No additional action is available in the current fictional state.")]));
   content.append(add(el("div","app-detail-grid"),info,actionPanel));
  }
 }
 function newRecord(){
  const isPoam=view==="poam",title=isPoam?"Create corrective action":"Stage sample assessment";
  content.append(add(el("div","app-breadcrumb"),button("← "+name(),()=>go(view),"text")),heading(title,isPoam?"Choose a valid finding, control, or combined target.":"No file upload is enabled. Select a bundled fictional format."));
  if(isPoam){
   const id=selected.split(":")[1],fs=s.findings.filter(f=>f.observed==="Fail"&&!f.plan),cs=s.controls.filter(c=>!c.plan),defaultType=id?.startsWith("CTRL")?"control":"finding";
   content.append(card("Corrective action details",actionBox("Create plan","A plan adds ownership, target date and two fictional milestones. Closure stays independent.","create-plan","",[["type","Target type",["finding","control","combined"],defaultType],["finding","Native finding",[["","None"],...fs.map(x=>[x.id,x.rule+" · "+T.assetName(s,x.asset)])],id?.startsWith("F-")?id:fs[0]?.id||""],["control","Control",[["","None"],...cs.map(x=>[x.id,x.name])],id?.startsWith("CTRL")?id:cs[0]?.id||""],["owner","Owner",["Assurance team","Infrastructure team"]]],{after:()=>{selected=s.plans.at(-1).id;}})));
  }else content.append(card("Sample import",actionBox("Stage assessment","A parsed source requires explicit mapping and commit. An original-only file generates no findings.","stage-import","",[["format","Fictional source format",D.formats]],{after:()=>{selected=s.imports.at(-1).id;}})));
 }
 function onboarding(){
  content.append(heading("Asset onboarding","Register sample assets or preview a bundled two-row inventory import."),add(el("div","app-dashboard-grid"),card("Single registration",details([["Asset name","LAB-NEW-06"],["Owner","Assurance team"]]),actionBox("Register asset","Choose a fictional platform. STIG and ACAS remain unassigned.","register-asset","",[["platform","Platform",["Windows workstation","Windows server","Linux server"]]],{disabled:s.assets.some(a=>a.name==="LAB-NEW-06"),after:()=>{view="assets";selected="AS-006";}})),card("Bulk inventory",details([["Source","training-inventory.csv"],["Rows","2 fictional rows"],["State",badge(s.onboarding)]]),actionBox("Preview inventory","Validate the bundled example; no local files are read.","preview-assets","",[],{disabled:s.onboarding==="Committed"}),s.onboarding==="Preview validated"?actionBox("Commit validated rows","Create two sample scoped assets without implied coverage.","commit-assets","",[],{after:()=>{view="assets";selected="";}}):null)));
 }
 function scope(){content.append(heading("Identity & scope","Development-only Functional Tester experience."),add(el("div","app-dashboard-grid"),card("Current context",details([["Role","Functional Tester"],["Boundary","Training Enclave"],["Environment","Public fictional simulation"],["Protected administration","Not available"]]),actionBox("Inspect scope","Illustrate the normal scoped-access boundary.","inspect-scope","")),card("Role separation",hint("Operational access is not protected account, role or deployment administration. Reviewer decisions in this website are clearly labeled illustrations from a separate actor."))));}
 function testData(){content.append(heading("Test Data Center","Development-only, synthetic training data."),card("Training scenario",details([["Dataset","Training Enclave sample records"],["State",badge(s.dataset)],["Scope","Browser memory only"]]),actionBox("Preview training bundle","Review the bundled demonstration records; no actual file upload.","preview-dataset",""),s.dataset==="Preview validated"?actionBox("Confirm sample dataset","Retain existing sample records without duplicates.","load-dataset",""):null));}
 function download(name,body){const url=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"}));const a=el("a");a.href=url;a.download=name;document.body.append(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);msg("Fictional summary downloaded.");}
 function report(){
  const c=T.counts(s);content.append(heading("Readiness","Live demonstration counts reflect your in-memory sample actions.",button("Download sample summary",()=>download("Rulithane-Fictional-Summary.txt",T.exportText(s)),"primary")),add(el("div","app-metrics"),metricButton("Assets",c.assets,"assets","Inventory"),metricButton("Open findings",c.open,"intelligence","Native priority queue","Actionable"),metricButton("Pending reviews",c.pending,"verification","Review queue","Pending review"),metricButton("Open plans",c.plans,"poam","Corrective actions","Open plans")),card("Evidence and readiness",details([["Committed assessments",s.imports.filter(i=>i.status==="Committed").length],["Unassigned coverage assets",c.unassigned],["Evidence references",s.evidence.length],["Reviewed working documents",s.docs.filter(d=>d.status==="Reviewed").length],["Reviewed satisfied controls",s.controls.filter(x=>x.status==="Satisfied").length]]),hint("These are scoped operational indicators, not an ATO or compliance score.")),related("Continue reporting",[{label:"Evidence vault",sub:"Sample retained artifacts",view:"evidence"},{label:"eMASS worksheets",sub:"Manual reporting preparation",view:"emass"}]));
 }
 function emass(){
  const c=card("Reporting worksheets");for(const type of Object.keys(s.worksheet)){
   const count=type==="POA&M"?s.plans.length:s.assets.length;
   c.append(actionBox(type,count+" linked fictional "+(type==="POA&M"?"plans":"assets")+" · "+s.worksheet[type],"prepare-worksheet","",[["type","Worksheet",[[type,type]],type]],{label:"Prepare sample worksheet"}));
   if(s.worksheet[type]==="Sample prepared")c.append(add(el("div","app-inline-action"),button("Download "+type+" sample",()=>download("Rulithane-"+(type==="POA&M"?"POAM":type)+"-Fictional.txt","FICTIONAL WORKSHEET PREVIEW — Not an official eMASS template\n"+(type==="POA&M"?s.plans.map(p=>p.id+" | "+p.status):s.assets.map(a=>a.name+" | "+a.platform)).join("\n")),"secondary")));
  }
  content.append(heading("eMASS worksheets","Prepare linked hardware, software and POA&M reporting examples."),c,hint("No eMASS connection or upload. Downloaded text is illustrative, not a field-complete official workbook."));
 }
 function guided(){
  const n=T.next(s);content.append(heading("Guided help","Explore the full role or follow the next suggested workflow action.",button("Return to workspace",()=>{help=false;render();},"secondary")),card("Recommended next action",el("h4","app-guide-title",n.title),el("p","app-guide-desc",n.desc),button("Open next action →",()=>go(n.view,n.id),"primary")),card("All workspaces",...D.groups.map(g=>add(el("div","app-related-row"),add(el("div"),el("strong",null,g.name),el("span",null,g.views.map(v=>v[1]).join(" · "))),button("Explore",()=>go(g.views[0][0]),"text")))));
 }
 function render(){
  navRender();content.replaceChildren();
  if(help){guided();return;}
  if(view==="home"){dashboard();return;}
  if(view==="onboarding"){onboarding();return;}
  if(view==="scope"){scope();return;}
  if(view==="test-data"){testData();return;}
  if(view==="reports"){report();return;}
  if(view==="emass"){emass();return;}
  if(selected&&(selected==="new"||selected.startsWith("new:"))&&["assessments","poam"].includes(view)){newRecord();return;}
  const r=T.rows(s,view).find(x=>x.id===selected);
  if(r){recordDetail(r);return;}
  selected="";register();
 }
 document.getElementById("app-help").addEventListener("click",()=>{help=true;msg("");render();});
 document.getElementById("app-reset").addEventListener("click",()=>{
  content.replaceChildren(heading("Reset demonstration","Discard all fictional session changes and restore the initial training scenario."),card("Confirm reset",add(el("div","app-button-row"),button("Reset sample data",()=>{s=T.create();filters={};go("home");msg("Training scenario reset.");},"primary"),button("Cancel",()=>render(),"secondary"))));
 });
 render();
})();
}

