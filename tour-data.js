"use strict";
// Synthetic sample data and workspace definitions. No real system identifiers or evidence.
const TourData = (() => {
 const groups=[
  {id:"command",name:"Command center",icon:"command",views:[["home","Command center"]]},
  {id:"assets",name:"Assets",icon:"asset",views:[["assets","Inventory"],["onboarding","Registration & catalog"],["platforms","Platform catalog"]]},
  {id:"assessments",name:"Assessments",icon:"intake",views:[["assessments","Assessment intake"],["stig","STIG coverage"],["acas","ACAS coverage"],["library","Baseline library"]]},
  {id:"findings",name:"Findings & remediation",icon:"finding",views:[["intelligence","Priority queue"],["findings","Native findings"],["verification","Verification"],["procedures","Procedures"],["remediation","Remediation packages"]]},
  {id:"poam",name:"POA&M",icon:"plan",views:[["poam","Corrective action register"]]},
  {id:"rmf",name:"RMF & ATO",icon:"library",views:[["rmf","ATO cases"],["controls","Security controls"],["documents","Authorization documents"],["monitoring","Continuous monitoring"]]},
  {id:"reports",name:"Reports & exports",icon:"report",views:[["reports","Posture reports"],["emass","eMASS reporting"],["evidence","Evidence vault"]]},
  {id:"admin",name:"Administration",icon:"settings",views:[["scope","Identity & scope"],["audit","Scoped activity"],["test-data","Test data center"]]}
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
  {id:"F-001",asset:"AS-001",assessment:"IMP-001",source:"STIG",rule:"TRAIN-V-001",title:"Sample configuration baseline exception",priority:"P1",observed:"Fail",applicability:"Applicable",status:"Open",verification:"Not submitted",procedure:"PROC-01",package:"",evidence:"",plan:""},
  {id:"F-002",asset:"AS-001",assessment:"IMP-001",source:"STIG",rule:"TRAIN-V-002",title:"Sample evidence freshness gap",priority:"P2",observed:"Fail",applicability:"Undetermined",status:"Open",verification:"Not submitted",procedure:"",package:"",evidence:"",plan:""},
  {id:"F-003",asset:"AS-001",assessment:"IMP-001",source:"STIG",rule:"TRAIN-V-003",title:"Sample configuration matched baseline",priority:"P3",observed:"Pass",applicability:"Applicable",status:"Observed pass",verification:"Not submitted",procedure:"",package:"",evidence:"",plan:""}
 ],
 procedures:[{id:"PROC-01",name:"Sample baseline correction",finding:"F-001",revision:"1",status:"Approved",author:"Independent procedure author",reviewer:"Training reviewer"},{id:"PROC-02",name:"Sample assessment correction",finding:"",rule:"TRAIN-OBS-2",revision:"1",status:"Approved",author:"Independent procedure author",reviewer:"Training reviewer"}],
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
