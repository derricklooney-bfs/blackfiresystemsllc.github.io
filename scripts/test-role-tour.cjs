"use strict";
const assert=require("node:assert/strict"), T=require("../tour.js");
const expected=["home","scope","test-data","assets","onboarding","library","stig","acas","assessments","intelligence","findings","procedures","remediation","verification","poam","controls","rmf","documents","monitoring","evidence","emass","reports","audit"];
assert.deepEqual(T.data.map(w=>w.id),expected);
let s=T.create();
assert.equal(T.count(s),0);
assert.equal(T.navigate(s,-1),false);
assert.equal(T.navigate(s,999),false);
assert.equal(T.advance(s,0,1),false);
assert.equal(T.advance(s,1,0),false);
let actions=0;
for(let i=0;i<T.data.length;i++){
  const w=T.data[i];
  assert(T.navigate(s,i));
  assert(w.actions.length>=3);
  for(let j=0;j<w.actions.length;j++){
    assert(T.advance(s,i,j),w.id+" "+j);
    assert.equal(T.advance(s,i,j),false);
    const entry=s.history.at(-1);
    assert.equal(entry.actor,w.actions[j][3]==="reviewer"?"Independent reviewer (illustration)":"Functional Tester (illustration)");
    actions++;
  }
  assert.equal(T.advance(s,i,w.actions.length),false);
}
assert.equal(T.count(s),23);assert.equal(s.history.length,88);assert.equal(actions,88);
assert(T.summary(s).includes("23 of 23 workspaces explored"));
assert(T.summary(s).includes("Independent reviewer (illustration)"));
assert(T.summary(s).includes("no real records"));
s=T.create();assert.equal(s.history.length,0);assert.equal(T.count(s),0);
console.log("PASS: all 23 workspace chapters, 88 actions, step ordering, replay prevention, independent reviewer labeling, summary, reset");
