"use strict";
const TourEngine = (() => {
  const steps = ["Import & reconcile", "Review findings", "Prepare remediation", "Verify evidence", "Track corrective action", "Prepare authorization", "Monitor & summarize"];
  const example = Object.freeze({
    source: "fictional-scap-results.xml", reportedHost: "TRAIN-HOST-01", asset: "TRAIN-WS-01",
    date: "2026-12-20", findings: Object.freeze([
      Object.freeze({id:"DEMO-STIG-001", title:"Training baseline exception A", severity:"High", result:"Fail"}),
      Object.freeze({id:"DEMO-STIG-002", title:"Training baseline exception B", severity:"Medium", result:"Fail"}),
      Object.freeze({id:"DEMO-STIG-003", title:"Training baseline check C", severity:"Low", result:"Pass"})
    ])
  });
  const create = () => ({ step:0, completed:[false,false,false,false,false,false,false], loaded:false, mapped:false, imported:false, triaged:false, packaged:false, externalWork:false, evidence:false, submitted:false, verified:false, plan:false, owner:"", targetDays:30, draft:false, reviewed:false, monitor:false, interval:30, nextDue:"", log:[] });
  const allowed = s => Math.min(6, Math.max(0, s.completed.indexOf(false) < 0 ? 6 : s.completed.indexOf(false)));
  const record = (s,message) => {s.log.push(message);return {ok:true,message};};
  const finish = (s,index,message) => {s.completed[index]=true;return record(s,message);};
  const reject = message => ({ok:false,message});
  const addDays = (date,n) => {const d=new Date(date+"T00:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
  function transition(s, action, value) {
    if(action==="go"){const n=Number(value);if(!Number.isInteger(n)||n<0||n>allowed(s))return reject("Complete the preceding step first.");s.step=n;return {ok:true,message:""};}
    if(action==="next"){if(!s.completed[s.step]||s.step>=6)return reject("Complete the required action before moving on.");s.step++;return {ok:true,message:""};}
    if(action==="prev"){if(s.step===0)return reject("You are at the first step.");s.step--;return {ok:true,message:""};}
    if(s.completed[s.step]) return reject("This step is already complete. Reset the tour to try again.");
    switch(action){
      case "load":
        if(s.step!==0 || s.loaded)return reject("The fictional source has already been loaded or is unavailable.");
        s.loaded=true;return record(s,"Fictional assessment staged. Select the matching asset.");
      case "map":
        if(s.step!==0||!s.loaded)return reject("Load the sample assessment first.");
        if(value!==example.asset)return reject("This training host corresponds to TRAIN-WS-01. Select that asset.");
        s.mapped=true;return record(s,"Host-to-asset association confirmed.");
      case "commit":
        if(s.step!==0||!s.mapped)return reject("Confirm the host-to-asset association first.");
        s.imported=true;return finish(s,0,"Assessment committed: three observations, two observed failures. No scan was performed.");
      case "triage":
        if(s.step!==1||!s.imported)return reject("Commit the fictional assessment first.");
        if(value!=="DEMO-STIG-001")return reject("For this scenario, prioritize the high-severity finding DEMO-STIG-001.");
        s.triaged=true;return finish(s,1,"Higher-severity finding selected for the next action. Both failed observations remain tracked.");
      case "package":
        if(s.step!==2||!s.triaged||s.packaged)return reject("Select the priority finding before preparing a package.");
        s.packaged=true;return record(s,"Sample reviewed procedure package prepared. No code was executed.");
      case "external":
        if(s.step!==2||!s.packaged)return reject("Prepare the demonstration package first.");
        if(value!==true)return reject("Acknowledge that external work is simulated.");
        s.externalWork=true;return finish(s,2,"Fictional external remediation recorded. A fresh reassessment is still required.");
      case "evidence":
        if(s.step!==3||!s.externalWork||s.evidence)return reject("Record fictional external work before linking evidence.");
        s.evidence=true;return record(s,"Fictional reassessment and evidence reference linked. Independent review is still required.");
      case "submit":
        if(s.step!==3||!s.evidence||s.submitted)return reject("Link the fresh reassessment evidence first.");
        s.submitted=true;return record(s,"Submitted for the simulated independent reviewer.");
      case "verify":
        if(s.step!==3||!s.submitted)return reject("Submit the evidence for independent review first.");
        s.verified=true;return finish(s,3,"Independent review simulated: DEMO-STIG-001 is technically verified. DEMO-STIG-002 remains open.");
      case "plan":
        if(s.step!==4||!s.verified)return reject("Complete the verification stage first.");
        if(!["System engineering","Cybersecurity team"].includes(value?.owner)||![15,30,60].includes(Number(value?.days)))return reject("Select an owner and target interval.");
        s.plan=true;s.owner=value.owner;s.targetDays=Number(value.days);
        return finish(s,4,"Corrective action plan created for DEMO-STIG-002. One open milestone is retained.");
      case "draft":
        if(s.step!==5||!s.plan||s.draft)return reject("Create the corrective action plan first.");
        if(!Array.isArray(value)||!["assessment","evidence","poam"].every(i=>value.includes(i)))return reject("Select all three fictional source records to assemble this working summary.");
        s.draft=true;return record(s,"Working authorization summary assembled from the selected example sources.");
      case "review":
        if(s.step!==5||!s.draft)return reject("Assemble the working summary first.");
        s.reviewed=true;return finish(s,5,"Illustrative independent document review recorded. No official approval or authorization is issued.");
      case "monitor":
        if(s.step!==6||!s.reviewed)return reject("Complete the sample document review first.");
        if(![30,60,90].includes(Number(value)))return reject("Select a valid review interval.");
        s.monitor=true;s.interval=Number(value);s.nextDue=addDays(example.date,s.interval);
        return finish(s,6,"Tour complete. Next due date calculated from the example review date and selected interval.");
      default:return reject("Unknown action.");
    }
  }
  function summary(s) {
    if(!s.completed.every(Boolean))return null;
    return [
      "RULITHANE — FICTIONAL PRODUCT TOUR SUMMARY",
      "Illustration only. Not an official authorization package, assessment result, or risk decision.",
      "Boundary: Training enclave","Assessment source: "+example.source,"Asset: "+example.asset,
      "Observed results at intake: 3 (2 failures, 1 pass)",
      "Technical verification simulated: DEMO-STIG-001",
      "Unresolved finding: DEMO-STIG-002",
      "Corrective action owner: "+s.owner,"Illustrative target date: "+addDays(example.date,s.targetDays),
      "Working authorization summary: illustrative independent review recorded",
      "Last fictional completed review: "+example.date,"Selected interval: "+s.interval+" days","Calculated next due: "+s.nextDue,
      "No scan, script execution, risk acceptance, official submission, or authorization took place.",
      "", "Demo activity log:", ...s.log.map((line,i)=>(i+1)+". "+line)
    ].join("\n");
  }
  return {steps,example,create,allowed,transition,summary,addDays};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=TourEngine;
if(typeof document!=="undefined"){
(() => {
  const app=document.getElementById("tour-app");if(!app)return;
  const T=TourEngine,e=T.example;
  let s=T.create();
  const panel=document.getElementById("tour-panel"),nav=document.getElementById("tour-steps"),progress=document.getElementById("tour-progress"),progressText=document.getElementById("tour-progress-text"),live=document.getElementById("tour-live"),prev=document.getElementById("tour-prev"),next=document.getElementById("tour-next"),reset=document.getElementById("tour-reset");
  const escape=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pill=(txt,type="neutral")=>'<span class="tour-pill '+type+'">'+escape(txt)+'</span>';
  const disabled=v=>v?" disabled":"";
  const button=(label,action,off=false)=>'<button type="button" class="tour-btn solid" data-action="'+action+'"'+disabled(off)+'>'+label+'</button>';
  const table=(headers,rows)=>'<div class="tour-table-scroll"><table class="tour-table"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join("")+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(c=>'<td>'+c+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
  const note=(title,txt)=>'<div class="tour-callout"><strong>'+title+'</strong><p>'+txt+'</p></div>';
  const heading=(name,desc)=>'<div class="tour-panel-head"><p>GUIDED WORKFLOW · STEP '+(s.step+1)+' OF 7</p><h2 id="tour-step-heading" tabindex="-1">'+name+'</h2><span>'+desc+'</span></div>';
  function metrics(){return '<div class="tour-metrics"><div><small>Imported observations</small><b>'+(s.imported?3:0)+'</b></div><div><small>Observed failures at intake</small><b>'+(s.imported?2:0)+'</b></div><div><small>Technical verification</small><b>'+(s.verified?1:0)+'</b></div><div><small>Open corrective plans</small><b>'+(s.plan?1:0)+'</b></div></div>';}
  const select=(id,label,options,selected="",off=false)=>'<label class="tour-field" for="'+id+'"><span>'+label+'</span><select id="'+id+'"'+disabled(off)+'>'+options.map(([v,l])=>'<option value="'+escape(v)+'"'+(String(v)===String(selected)?' selected':'')+'>'+escape(l)+'</option>').join("")+'</select></label>';
  function renderPanel(){
    let html=heading(T.steps[s.step],[
      "Start with a built-in fictional source. No upload, scan or external connection occurs.",
      "Separate recorded failures from the review and prioritization of corrective work.",
      "Prepare an illustrative procedure and record work performed outside the application.",
      "Connect a fresh reassessment and evidence reference, then simulate a separate authorized reviewer.",
      "Create a corrective action plan for the remaining unresolved finding.",
      "Assemble a working document summary from selected source records.",
      "Calculate a review due date from the fictional completed-review date."
    ][s.step]);
    switch(s.step){
      case 0:
        html+='<div class="tour-card"><div class="tour-card-title"><h3>Sample assessment source</h3>'+pill(s.loaded?"Staged":"Ready to load",s.loaded?"green":"neutral")+'</div><div class="tour-file"><span class="tour-file-mark">XML</span><div><b>'+e.source+'</b><small>Training-only SCAP example · 3 observations · 1 reported host</small></div></div>'+button("Load fictional assessment","load",s.loaded)+'</div>';
        if(s.loaded)html+='<div class="tour-card"><div class="tour-card-title"><h3>Reconcile reported host</h3>'+pill(s.mapped?"Confirmed":"Needs mapping",s.mapped?"green":"amber")+'</div><div class="tour-field-row"><div class="tour-field"><span>Reported host</span><b class="field-value">'+e.reportedHost+'</b></div>'+select("map-asset","Confirm matching asset",[["","Choose the matching asset"],["TRAIN-WS-01","TRAIN-WS-01 · Training workstation"],["TRAIN-SRV-02","TRAIN-SRV-02 · Training server"]],s.mapped?e.asset:"",s.mapped)+'</div><div class="tour-action-row">'+button("Confirm association","map",s.mapped)+button("Commit assessment","commit",!s.mapped||s.imported)+'</div></div>';
        if(s.imported)html+=metrics();
        html+=note("Automation in Rulithane","Supported assessment inputs are staged and organized; an authorized person confirms asset reconciliation before committing the assessment.");
        break;
      case 1:
        html+=metrics()+'<div class="tour-card"><div class="tour-card-title"><h3>Imported observations</h3>'+pill(s.triaged?"Priority selected":"Review needed",s.triaged?"green":"amber")+'</div>'+table(["Finding","Observation","Severity","Result"],e.findings.map(f=>[f.id,f.title,pill(f.severity,f.severity==="High"?"red":f.severity==="Medium"?"amber":"neutral"),pill(f.result,f.result==="Fail"?"red":"green")]))+'<div class="tour-field-row">'+select("priority-finding","Which finding should this scenario prioritize?",[["","Select a finding"],["DEMO-STIG-001","DEMO-STIG-001 · High severity"],["DEMO-STIG-002","DEMO-STIG-002 · Medium severity"]],s.triaged?"DEMO-STIG-001":"",s.triaged)+button("Confirm priority","triage",s.triaged)+'</div></div>'+note("Automation in Rulithane","Imported observations, asset relationships and source identifiers provide a structured basis for prioritization; severity is not a risk acceptance decision.");
        break;
      case 2:
        html+='<div class="tour-card"><div class="tour-card-title"><h3>Remediation procedure</h3>'+pill("Illustrative reviewed procedure","green")+'</div>'+table(["Finding","Procedure","Revision"],[["DEMO-STIG-001","DEMO-PROC-001","2"]])+'<div class="tour-tags"><span>Scope</span><span>Prerequisites</span><span>Instructions</span><span>Rollback</span><span>Verification criteria</span></div>'+button("Prepare sample procedure package","package",s.packaged)+'</div>';
        if(s.packaged)html+='<div class="tour-card"><div class="tour-card-title"><h3>External corrective work</h3>'+pill(s.externalWork?"Recorded":"Awaiting record",s.externalWork?"green":"amber")+'</div><p class="tour-body-copy">In this fictional scenario, a separately authorized operator has performed the corrective work outside Rulithane.</p><label class="tour-check"><input type="checkbox" id="external-check"'+(s.externalWork?" checked disabled":"")+'> I acknowledge this is simulated external work; no script or command is executed.</label>'+button("Record fictional external work","external",s.externalWork)+'</div>';
        html+=note("Automation in Rulithane","Prepare reviewed procedure packages and retain their context. Execution occurs externally under the organization’s authorization.");
        break;
      case 3:
        html+='<div class="tour-card"><div class="tour-card-title"><h3>Fresh reassessment &amp; evidence</h3>'+pill(s.evidence?"Linked":"Awaiting sample evidence",s.evidence?"green":"amber")+'</div><div class="tour-file"><span class="tour-file-mark">XML</span><div><b>fictional-reassessment.xml</b><small>Example result after simulated external work · DEMO-STIG-001 reported Pass</small></div></div>'+button("Link fictional reassessment evidence","evidence",s.evidence)+'</div>';
        if(s.evidence)html+='<div class="tour-card"><div class="tour-card-title"><h3>Independent technical review</h3>'+pill(s.verified?"Verified in demo":s.submitted?"Pending reviewer":"Ready to submit",s.verified?"green":"amber")+'</div><div class="tour-review"><div><small>Submitting actor</small><b>Demo engineer</b></div><div><small>Separate review actor</small><b>Demo ISSM</b></div></div><div class="tour-action-row">'+button("Submit for simulated review","submit",s.submitted)+button("Simulate independent review","verify",!s.submitted||s.verified)+'</div></div>';
        html+=note("Automation in Rulithane","Retain source bytes and digests, associate evidence, and enforce the technical review workflow. The tour only simulates evidence links and separate actors; it performs no cryptographic verification or formal approval.");
        break;
      case 4:
        html+=metrics()+'<div class="tour-card"><div class="tour-card-title"><h3>Plan of Action &amp; Milestones (POA&amp;M)</h3>'+pill(s.plan?"In progress":"Unresolved finding",s.plan?"amber":"red")+'</div>'+table(["Target","Status","Proposed milestone"],[["DEMO-STIG-002","Open","Resolve deficiency and submit fresh evidence"]])+'<div class="tour-field-row">'+select("plan-owner","Assign fictional owner",[["","Choose owner"],["System engineering","System engineering"],["Cybersecurity team","Cybersecurity team"]],s.owner,s.plan)+select("plan-days","Target interval from example date",[[15,"15 days"],[30,"30 days"],[60,"60 days"]],s.targetDays,s.plan)+'</div>'+button("Create corrective action plan","plan",s.plan)+(s.plan?'<p class="tour-confirm">Owner: '+escape(s.owner)+' · Target: '+T.addDays(e.date,s.targetDays)+' · 1 open milestone</p>':'')+'</div>'+note("Automation in Rulithane","Track finding-based, control-based or mixed corrective plans, deadlines and milestones. Technical closure requires verification; official risk acceptance is external.");
        break;
      case 5:
        html+='<div class="tour-card"><div class="tour-card-title"><h3>RMF authorization preparation</h3>'+pill(s.reviewed?"Locally reviewed in demo":s.draft?"Working draft":"Select sources",s.reviewed?"green":"amber")+'</div><div class="tour-rmf"><span>Prepare</span><span>Categorize</span><span>Select</span><span>Implement</span><span class="current">Assess</span><span>Authorize</span><span>Monitor</span></div><p class="tour-body-copy">Select the three records to include in this fictional working summary.</p>'+[["assessment","Committed assessment · 3 observations"],["evidence","Verified finding · DEMO-STIG-001"],["poam","Open corrective action · DEMO-STIG-002"]].map(([v,l])=>'<label class="tour-check"><input class="source-select" type="checkbox" value="'+v+'"'+(s.draft?" checked disabled":"")+'> '+l+'</label>').join("")+button("Assemble working summary","draft",s.draft)+'</div>';
        if(s.draft)html+='<div class="tour-card"><div class="tour-card-title"><h3>Illustrative document set</h3>'+pill(s.reviewed?"Demo review recorded":"Draft",s.reviewed?"green":"neutral")+'</div>'+table(["Working outline","Included source"],[["SSP","Training asset and context"],["SAR","Example assessment and verification"],["POA&M summary","Open corrective action"]])+button("Simulate separate document review","review",s.reviewed)+'</div>';
        html+=note("Automation in Rulithane","Support generic working outlines, source appendices, revision history and exports. Formal assessor conclusions, approved templates, official eMASS entries and authorization decisions remain external.");
        break;
      case 6:
        html+='<div class="tour-card"><div class="tour-card-title"><h3>Recurring review obligation</h3>'+pill(s.monitor?"Date calculated":"Set interval",s.monitor?"green":"neutral")+'</div><div class="tour-field-row"><div class="tour-field"><span>Last fictional completed review</span><b class="field-value">'+e.date+'</b></div>'+select("review-interval","Example review interval",[[30,"30 days"],[60,"60 days"],[90,"90 days"]],s.interval,s.monitor)+'</div>'+button("Calculate next due date","monitor",s.monitor)+(s.monitor?'<p class="tour-confirm">Next due: '+s.nextDue+' · calculated from '+e.date+' + '+s.interval+' days</p>':'')+'</div>';
        if(s.monitor)html+='<div class="tour-completed"><div class="tour-completed-head"><span aria-hidden="true">✓</span><div><h3>Walkthrough complete</h3><p>All seven fictional workflow stages completed.</p></div></div>'+metrics()+'<ul><li>One finding technically verified in the simulation.</li><li>One finding remains open with a corrective action plan.</li><li>A locally reviewed illustrative working summary and next review date are recorded.</li></ul><div class="tour-action-row"><button class="tour-btn solid" type="button" data-action="download">Download fictional summary ↓</button><button class="tour-btn ghost" type="button" data-action="restart">Start again ↺</button></div></div>';
        html+=note("Automation in Rulithane","Calculate freshness and due dates from recorded activity and configured intervals. Human review, official compliance determinations, and operating authorization remain external.");
        break;
    }
    panel.innerHTML=html;
  }
  function render(moveFocus=false){
    const count=s.completed.filter(Boolean).length;
    progress.value=count;progressText.textContent=count+" of 7 complete";
    nav.innerHTML=T.steps.map((name,i)=>'<button type="button" data-step="'+i+'"'+disabled(i>T.allowed(s))+(i===s.step?' aria-current="step"':'')+'><span class="step-marker">'+(s.completed[i]?"✓":i+1)+'</span><span>'+name+'</span></button>').join("");
    prev.disabled=s.step===0;next.disabled=!s.completed[s.step]||s.step===6;next.textContent=s.step===6?"End of tour":"Next step →";
    renderPanel();
    if(moveFocus){const h=document.getElementById("tour-step-heading");if(h){h.focus({preventScroll:true});if(h.getBoundingClientRect().top<90||h.getBoundingClientRect().top>window.innerHeight-160)h.scrollIntoView({block:"start"});}}
  }
  function message(out){live.textContent=out.message;live.classList.toggle("error",!out.ok);}
  function act(action,value,move=false){
    const out=T.transition(s,action,value);if(out.ok){render(move);if(!move && action!=="next" && action!=="prev"){const control=panel.querySelector('[data-action="'+action+'"]');if(control&&!control.disabled)control.focus({preventScroll:true});else {const first=panel.querySelector('button[data-action]:not(:disabled),select:not(:disabled),input:not(:disabled)');if(first)first.focus({preventScroll:true});else if(!next.disabled)next.focus({preventScroll:true});}}}message(out);
  }
  function restart(){s=T.create();render(true);message({ok:true,message:"Walkthrough reset."});}
  nav.addEventListener("click",event=>{const b=event.target.closest("button[data-step]");if(b)act("go",b.dataset.step,true);});
  prev.addEventListener("click",()=>act("prev",null,true));next.addEventListener("click",()=>act("next",null,true));reset.addEventListener("click",restart);
  panel.addEventListener("click",event=>{
    const b=event.target.closest("button[data-action]");if(!b)return;
    let value,action=b.dataset.action;
    if(action==="map")value=document.getElementById("map-asset").value;
    if(action==="triage")value=document.getElementById("priority-finding").value;
    if(action==="external")value=document.getElementById("external-check").checked;
    if(action==="plan")value={owner:document.getElementById("plan-owner").value,days:document.getElementById("plan-days").value};
    if(action==="draft")value=Array.from(panel.querySelectorAll(".source-select:checked"),x=>x.value);
    if(action==="monitor")value=document.getElementById("review-interval").value;
    if(action==="restart"){restart();return;}
    if(action==="download"){
      const text=T.summary(s);if(!text)return;
      const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
      const a=document.createElement("a");a.href=url;a.download="RULITHANE-fictional-tour-summary.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      message({ok:true,message:"Fictional summary generated for download."});return;
    }
    act(action,value);
  });
  render();
})();
}
