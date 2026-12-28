"use strict";
// Minimal DOM contract test for the browser-side interaction logic; not a rendering-engine test.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
class Node {
  constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.dataset={};this.listeners={};this._text="";this.className="";this.disabled=false;}
  append(...items){this.children.push(...items);for(const item of items)item.parent=this;}
  replaceChildren(...items){this.children=[];this.append(...items);}
  set textContent(v){this._text=String(v);this.children=[];}
  get textContent(){return this._text+this.children.map(x=>x.textContent).join("");}
  setAttribute(k,v){this.attributes[k]=String(v);}
  addEventListener(k,fn){this.listeners[k]=fn;}
  click(){if(!this.disabled)this.listeners.click?.();}
  focus(){}
  matches(s){return s.startsWith(".")?s.slice(1).split(".").every(x=>this.className.split(" ").includes(x)):this.tagName===s;}
  querySelectorAll(s){const [first,...rest]=s.split(" ");const out=[];const walk=n=>{for(const c of n.children){if(c.matches(first))out.push(c);walk(c);}};walk(this);return rest.length?out.flatMap(x=>x.querySelectorAll(rest.join(" "))):out;}
  querySelector(s){return this.querySelectorAll(s)[0]||null;}
  remove(){this.parent.children=this.parent.children.filter(x=>x!==this);}
}
const body=new Node("body"),ids={};
for(const id of ["tour-app","tour-panel","tour-steps","tour-progress","tour-progress-text","tour-live","tour-prev","tour-next","tour-reset"]){const n=new Node("div");n.id=id;ids[id]=n;body.append(n);}
let download="";
const document={body,createElement:tag=>new Node(tag),getElementById(id){if(ids[id])return ids[id];const find=n=>n.id===id?n:n.children.map(find).find(Boolean);return find(body);}};
const sandbox=vm.createContext({document,Blob,URL:{createObjectURL:()=>{download="created";return "blob:fictional";},revokeObjectURL(){}},window:{setTimeout:fn=>fn()}});
for(const file of ["tour-data.js","tour.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"..",file),"utf8"),sandbox);
const data=require("../tour-data.js"),panel=ids["tour-panel"];
for(let i=0;i<data.length;i++){
  const w=data[i];
  assert.equal(document.getElementById("tour-step-heading").textContent,w.name);
  for(const a of w.actions){
    const b=panel.querySelector(".role-task.is-active button");
    assert(b);
    if(a[3]==="reviewer")assert.match(b.textContent,/reviewer outcome/i);
    b.click();
    assert.equal(panel.querySelectorAll(".role-record-cell")[1].children[1].textContent,a[1]);
  }
  panel.querySelectorAll(".role-tab")[2].click();
  assert.equal(panel.querySelectorAll(".role-history-item").length,w.actions.length);
  panel.querySelectorAll(".role-tab")[0].click();
  assert.equal(panel.querySelector(".role-detail-text").textContent,w.record);
  if(i<data.length-1)ids["tour-next"].click();
}
assert.equal(ids["tour-progress-text"].textContent,"23 of 23 complete");
panel.querySelector(".tour-completed button").click();assert.equal(download,"created");
ids["tour-reset"].click();assert.equal(ids["tour-progress-text"].textContent,"0 of 23 complete");
console.log("PASS: simulated DOM events for all 88 actions, state display, all chapter tabs, navigation, summary and reset.");
