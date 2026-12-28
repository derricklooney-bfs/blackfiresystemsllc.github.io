"use strict";
const RoleTour = (() => {
  const data = typeof module !== "undefined" && module.exports ? require("./tour-data.js") : RoleTourData;
  const create = () => ({current:0, completed:data.map(()=>0), history:[]});
  const count = state => data.reduce((n,w,i)=>n+(state.completed[i]===w.actions.length?1:0),0);
  function navigate(state,index){
    if(!Number.isInteger(index)||index<0||index>=data.length)return false;
    state.current=index; return true;
  }
  function advance(state,chapter,action){
    if(!Number.isInteger(chapter)||chapter!==state.current||!Number.isInteger(action)||action!==state.completed[chapter])return false;
    const w=data[chapter], a=w?.actions[action];
    if(!a)return false;
    state.completed[chapter]++;
    state.history.push({workspace:w.id,action:a[0],status:a[1],actor:a[3]==="reviewer"?"Independent reviewer (illustration)":"Functional Tester (illustration)"});
    return true;
  }
  function summary(state){
    return ["RULITHANE — FUNCTIONAL TESTER PRODUCT WALKTHROUGH","Fictional illustration only; no real records, uploads, scans, script execution or approvals.","Training enclave • local in-memory simulation",count(state)+" of "+data.length+" workspaces explored","",...data.map((w,i)=>w.name+": "+state.completed[i]+"/"+w.actions.length+" actions explored"),"","Activity log:",...state.history.map(h=>h.workspace+" | "+h.actor+" | "+h.action+" | "+h.status)].join("\n");
  }
  return {data,create,count,navigate,advance,summary};
})();
if(typeof module!=="undefined"&&module.exports)module.exports=RoleTour;
if(typeof document!=="undefined") {
  (() => {
    const app=document.getElementById("tour-app");
    if(!app)return;
    const T=RoleTour, D=T.data;
    let state=T.create();
    const get=id=>document.getElementById(id);
    const panel=get("tour-panel"), nav=get("tour-steps"), progress=get("tour-progress"), progressText=get("tour-progress-text"), live=get("tour-live"), prev=get("tour-prev"), next=get("tour-next");
    function el(tag,cls,text){
      const n=document.createElement(tag);
      if(cls)n.className=cls;
      if(text!==undefined)n.textContent=text;
      return n;
    }
    function btn(label,cls,handler,disabled=false){
      const b=el("button",cls,label);b.type="button";b.disabled=disabled;b.addEventListener("click",handler);return b;
    }
    function append(parent,...children){parent.append(...children);return parent;}
    function setLive(msg){live.textContent=msg;}
    function choose(index,focus=true){
      if(!T.navigate(state,index))return;
      setLive(""); render();
      if(focus)get("tour-step-heading")?.focus({preventScroll:true});
    }
    function navRender(){
      nav.replaceChildren();
      for(const group of new Set(D.map(x=>x.group))){
        const members=D.map((w,i)=>({w,i})).filter(x=>x.w.group===group);
        const done=members.filter(({w,i})=>state.completed[i]===w.actions.length).length;
        const section=el("details","role-nav-group");
        section.dataset.group=group; section.open=group===D[state.current].group;
        const label=el("summary",null);
        append(label,el("span",null,group),el("span","role-nav-count",done+"/"+members.length));
        section.append(label);
        const list=el("div","role-nav-list");
        for(const {w,i} of members){
          const complete=state.completed[i]===w.actions.length;
          const b=btn("", "role-nav-button",()=>choose(i));
          if(i===state.current)b.setAttribute("aria-current","step");
          const marker=el("span","step-marker",complete?"✓":String(i+1));marker.setAttribute("aria-hidden","true");
          append(b,marker,el("span",null,w.name));
          if(complete)b.setAttribute("aria-label",w.name+" – completed");
          list.append(b);
        }
        section.append(list);nav.append(section);
      }
    }
    function render(){
      const i=state.current, w=D[i], pos=state.completed[i], total=w.actions.length, done=pos===total;
      navRender();progress.max=D.length;progress.value=T.count(state);
      progressText.textContent=T.count(state)+" of "+D.length+" complete";
      panel.replaceChildren();
      const h=el("div","tour-panel-head");
      append(h,el("p",null,w.group.toUpperCase()+" / WORKSPACE "+(i+1)+" OF "+D.length));
      const heading=el("h2",null,w.name);heading.tabIndex=-1;heading.id="tour-step-heading";
      append(h,heading,el("span",null,w.desc));panel.append(h);
      const status=pos?w.actions[pos-1][1]:w.initial;
      const card=el("section","tour-card role-sample");
      const cardHead=el("div","tour-card-title");
      append(cardHead,el("h3",null,"Workspace preview"),el("span","tour-pill neutral","Fictional sample"));
      const record=el("div","role-record");
      append(record,append(el("div","role-record-cell"),el("span",null,"SELECTED RECORD"),el("strong",null,w.record)),append(el("div","role-record-cell"),el("span",null,"CURRENT STATE"),el("strong",null,status)));
      const tabs=el("div","role-subtabs");
      for(const item of ["Record","Workflow","History"]){
        const b=btn(item,"role-tab",()=>{displayTab(item);});
        b.setAttribute("aria-pressed",item==="Workflow"?"true":"false");tabs.append(b);
      }
      const view=el("div","role-tab-view");
      function displayTab(tab){
        for(const b of tabs.querySelectorAll("button"))b.setAttribute("aria-pressed",b.textContent===tab?"true":"false");
        view.replaceChildren();
        if(tab==="Record"){
          append(view,el("p","role-detail-label","SELECTED SAMPLE"),el("p","role-detail-text",w.record),el("p","role-detail-label","CURRENT STATE"),el("p","role-detail-text",status),el("p","tour-body-copy",w.desc));
        } else if(tab==="History"){
          const rows=state.history.filter(x=>x.workspace===w.id);
          if(!rows.length)view.append(el("p","tour-body-copy","No actions explored in this workspace yet."));
          else for(const entry of rows)append(view,append(el("div","role-history-item"),el("strong",null,entry.action),el("span",null,entry.actor+" · "+entry.status)));
        } else {
          const intro=el("div","role-workflow-head");append(intro,el("strong",null,"Guided actions"),el("span",null,pos+" of "+total+" explored"));
          view.append(intro);
          for(let j=0;j<total;j++){
            const a=w.actions[j], complete=j<pos, active=j===pos;
            const row=el("div","role-task"+(complete?" is-done":active?" is-active":""));
            append(row,el("span","role-task-icon",complete?"✓":String(j+1)));
            const body=el("div","role-task-body");append(body,el("strong",null,a[0]));
            if(a[3]==="reviewer")body.append(el("span","role-actor","Separate authorized reviewer • illustrative only"));
            if(complete)body.append(el("p",null,a[2]));
            else if(active)body.append(el("p",null,"Select the action to see the sample result."));
            row.append(body);
            if(active){
              const actionButton=btn(a[3]==="reviewer"?"View reviewer outcome":"Run example","tour-btn solid",()=>{
                if(!T.advance(state,i,j)){setLive("Action unavailable.");return;}
                render();setLive(a[1]);
                const nextAction=panel.querySelector(".role-task.is-active button");
                if(nextAction)nextAction.focus({preventScroll:true});else next.focus({preventScroll:true});
              });
              actionButton.setAttribute("aria-label",a[0]+" — "+(a[3]==="reviewer"?"view separate reviewer outcome":"run fictional example"));row.append(actionButton);
            } else row.append(el("span","role-task-state",complete?"Explored":"Upcoming"));
            view.append(row);
          }
          if(done)view.append(el("p","tour-confirm","Workspace explored. Continue to the next workspace or revisit any area."));
        }
      }
      append(card,cardHead,record,tabs,view);panel.append(card);displayTab("Workflow");
      const guard=el("div","tour-callout role-guard");append(guard,el("strong",null,"Governance boundary"),el("p",null,w.guard));panel.append(guard);
      const all=T.count(state)===D.length;
      if(all){
        const complete=el("section","tour-completed");append(complete,el("h3",null,"Full Functional Tester walkthrough complete"),el("p","tour-body-copy","All "+D.length+" workspace examples explored. Download a fictional activity summary."));
        complete.append(btn("Download fictional tour summary","tour-btn solid",download));panel.append(complete);
      }
      prev.disabled=i===0;next.disabled=i===D.length-1;next.textContent=i===D.length-1?"End of walkthrough":"Next workspace →";
    }
    function download(){
      const url=URL.createObjectURL(new Blob([T.summary(state)],{type:"text/plain;charset=utf-8"}));
      const link=el("a");link.href=url;link.download="Rulithane-Functional-Tester-Fictional-Tour.txt";document.body.append(link);link.click();link.remove();
      window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    prev.addEventListener("click",()=>choose(state.current-1));next.addEventListener("click",()=>choose(state.current+1));
    get("tour-reset").addEventListener("click",()=>{state=T.create();nav.replaceChildren();render();setLive("Walkthrough reset. All progress is local to this page.");});
    render();
  })();
}
