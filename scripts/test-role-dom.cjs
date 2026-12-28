"use strict";
// Exercise actual DOM event handlers with a small in-memory DOM contract.
// Not a replacement for browser layout or rendering tests.
const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
class Node {
 constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.listeners={};this._text="";this._value="";this.className="";this.disabled=false;this.classList={add:(name)=>{this.className=(this.className+" "+name).trim();}};}
 append(...items){for(const item of items){assert(item instanceof Node);this.children.push(item);item.parent=this;if(this.tagName==="select"&&this.children.length===1)this._value=item.value;}}
 replaceChildren(...items){this.children=[];this.append(...items);}
 set textContent(v){this._text=String(v);this.children=[];}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join("");}
 set value(v){this._value=String(v??"");}
 get value(){return this._value;}
 setAttribute(k,v){this.attributes[k]=String(v);}
 addEventListener(k,fn){this.listeners[k]=fn;}
 click(){if(!this.disabled)this.listeners.click?.();}
 fire(e){this.listeners[e]?.();}
 focus(){}
 matches(sel){return sel.startsWith(".")?sel.slice(1).split(".").every(x=>this.className.split(" ").includes(x)):sel===this.tagName;}
 querySelectorAll(sel){const [first,...rest]=sel.split(" ");const out=[];const walk=n=>{for(const c of n.children){if(c.matches(first))out.push(c);walk(c);}};walk(this);return rest.length?out.flatMap(x=>x.querySelectorAll(rest.join(" "))):out;}
 querySelector(sel){return this.querySelectorAll(sel)[0]||null;}
 remove(){this.parent.children=this.parent.children.filter(x=>x!==this);}
}
const body=new Node("body"),ids={};
for(const id of ["tour-app","app-nav","app-tabs","app-content","app-feedback","app-help","app-reset","app-scope","experience-guide"]){const n=new Node(id.endsWith("reset")||id.endsWith("help")?"button":"div");n.id=id;ids[id]=n;body.append(n);}
let downloads=0;
const document={body,createElement:tag=>new Node(tag),getElementById:id=>ids[id]||null};
const sandbox=vm.createContext({document,HTMLElement:Node,Blob,URL:{createObjectURL:()=>{downloads++;return "blob:fictional";},revokeObjectURL(){}},window:{setTimeout:fn=>fn()}});
for(const file of ["tour-runtime.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"..",file),"utf8"),sandbox);
const D=require("../tour-data.js"),panel=ids["app-content"],nav=ids["app-nav"],tabs=ids["app-tabs"];
const buttons=n=>n.querySelectorAll("button");
const exact=(n,label)=>{const b=buttons(n).find(x=>x.textContent.trim()===label);assert(b,"Button missing: "+label+"; available: "+buttons(n).map(x=>x.textContent).join(" | "));return b;};
const click=(n,label)=>{const b=exact(n,label);assert(!b.disabled,"disabled: "+label);b.click();};
const route=(g,v)=>{const b=buttons(nav).find(x=>x.textContent.endsWith(g));assert(b,g);b.click();if(v==="Platform catalog"){click(tabs,"Registration & catalog");click(panel,"Platform catalog");}else if(buttons(tabs).length)click(tabs,v);};
const h=()=>panel.querySelector("h2")?.textContent;
const field=(n,label,value)=>{const l=n.querySelectorAll("label").find(x=>x.children[0]?.textContent===label);assert(l,label);const sel=l.querySelector("select");assert(sel,label);sel.value=value;sel.fire("change");};
const openRow=(text)=>{const row=panel.querySelectorAll("tr").find(r=>r.textContent.includes(text)&&r.querySelectorAll("button").length);assert(row,text);click(row,"Open");};
assert.equal(h(),"Command center");assert.equal(panel.querySelectorAll(".app-metric").length,4);
let screens=0;
for(const g of D.groups)for(const [id,n] of g.views){route(g.name,n);assert(h(),id);screens++;}
assert.equal(screens,24);
route("Assets","Inventory");
const search=panel.querySelector("input");search.value="LAB-SRV-02";search.fire("input");assert.equal(panel.querySelectorAll("tbody tr").length,1);
openRow("LAB-SRV-02");assert.equal(h(),"LAB-SRV-02");click(panel,"Related records");assert(panel.textContent.includes("Linked assessments"));
click(panel,"← Inventory");assert.equal(panel.querySelector("input").value,"LAB-SRV-02");click(panel,"Clear");assert.equal(panel.querySelectorAll("tbody tr").length,3);
route("Assessments","Assessment intake");openRow("training-acas.nessus");
assert(exact(panel,"Commit assessment").disabled);
field(panel,"Scoped asset","AS-002");
const assetFilter=panel.querySelector("input");assetFilter.value="LAB-LNX-03";assetFilter.fire("input");
const assetSelect=panel.querySelectorAll("label").find(x=>x.children[0]?.textContent==="Scoped asset").querySelector("select");assert.equal(assetSelect.value,"AS-002");assert.equal(assetSelect.children.length,2);
assetFilter.value="";assetFilter.fire("input");assert.equal(assetSelect.value,"AS-002");
click(panel,"Map host to asset");click(panel,"Commit assessment");assert(panel.textContent.includes("Committed"));
route("Findings & remediation","Native findings");openRow("TRAIN-OBS-2");assert(panel.textContent.includes("AS-002")||panel.textContent.includes("LAB-SRV-02"));
click(panel,"← Native findings");openRow("TRAIN-V-001");click(panel,"Release remediation package");assert(h().includes("Package for TRAIN-V-001"));
click(panel,"Record external work");click(panel,"Open verification");assert(panel.textContent.includes("Attach fictional reassessment"));
field(panel,"Reassessment result","Pass");click(panel,"Attach fictional reassessment");click(panel,"Submit for independent verification");click(panel,"View simulated decision");assert(panel.textContent.includes("Technically verified"));assert(panel.textContent.includes("Fail"));
route("Findings & remediation","Native findings");openRow("TRAIN-V-001");click(panel,"Create linked POA&M");click(panel,"Create plan");assert(panel.textContent.includes("0 of 2"));click(panel,"Complete next sample milestone");click(panel,"Complete next sample milestone");click(panel,"Submit closure review");click(panel,"View simulated decision");assert(panel.textContent.includes("Technically closed"));
route("Reports & exports","Evidence vault");openRow("training-reassessment-TRAIN-V-001.txt");click(panel,"Download sample reference");assert.equal(downloads,0);click(panel,"Cancel export");assert.equal(downloads,0);click(panel,"Download sample reference");click(panel,"Confirm fictional export");assert.equal(downloads,1);
route("Reports & exports","Posture reports");click(panel,"Download sample summary");assert.equal(downloads,1);click(panel,"Confirm fictional export");assert.equal(downloads,2);
ids["app-help"].click();assert.equal(h(),"Guided help");click(panel,"Open next action →");assert.equal(h(),"Posture reports");
ids["app-reset"].click();click(panel,"Cancel");assert.equal(h(),"Posture reports");
ids["app-reset"].click();click(panel,"Reset sample data");assert.equal(h(),"Command center");assert.equal(panel.querySelectorAll(".app-metric")[0].children[1].textContent,"3");

const guide=ids["experience-guide"];
click(guide,"Start the guided walkthrough →");
assert(h().includes("training-acas.nessus"));let actions=0;
while(!guide.textContent.includes("Journey complete")){
 const primary=guide.querySelector(".guide-primary");assert(primary,"Missing guided action");
 if(++actions>25)throw new Error("Guided tour failed to converge");
 primary.click();
 if(ids["app-feedback"].className.includes("error"))throw new Error(ids["app-feedback"].textContent);
}
assert(guide.textContent.includes("Technically closed"));assert(guide.textContent.includes("Verified"));assert.equal(actions,16);
route("Findings & remediation","Native findings");openRow("TRAIN-OBS-2");assert(panel.textContent.includes("Fail"));assert(panel.textContent.includes("Technically verified"));click(panel,"Related records");assert(panel.textContent.includes("training-acas.nessus"));assert(panel.textContent.includes("POAM-001"));assert(panel.textContent.includes("Verification evidence"));
click(guide,"Review posture reports →");assert.equal(h(),"Posture reports");assert(panel.textContent.includes("Evidence references"));
click(guide,"Explore freely");assert(guide.textContent.includes("Explore the Functional Tester workspace"));click(guide,"Resume guided experience");assert(guide.textContent.includes("Journey complete"));
console.log("PASS: all 24 workspace routes, linked manual UI workflow, sample export cancel/confirm, full "+actions+"-action guided lifecycle, free exploration, resume and reset.");

