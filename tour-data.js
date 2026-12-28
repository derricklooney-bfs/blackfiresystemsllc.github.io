"use strict";
// An original, fictional public illustration. No real Rulithane data, code, or credentials.
const RoleTourData = (() => {
  const W = (id, group, name, desc, record, initial, actions, guard) => ({id,group,name,desc,record,initial,actions,guard});
  // Each action: [visible action, resulting record state, explanatory outcome, optional actor].
  return [
    W("home","Command center","Command center","See only items requiring attention in the selected fictional boundary.","Training enclave attention queue","4 actionable items",[
      ["Open attention queue","4 items • prioritized","See an unmatched assessment host, an open high-priority finding, a pending independent review and an upcoming monitoring obligation."],
      ["Inspect readiness indicators","Scope-filtered indicators","STIG coverage, ACAS freshness, open corrective actions and due reviews are distinct; zero counts are not proof of compliance."],
      ["Open next recommended task","Asset onboarding","The home screen links to the relevant work queue rather than repeating every module."]
    ],"Overview indicators never imply an approved baseline or official authorization."),
    W("scope","Command center","Identity & scope","Inspect the tester's own role and current authorization boundary.","Functional Tester • Training enclave","Development-only",[
      ["Inspect effective access","52 delegable operational permissions","Includes Package 22 operations when development testing is enabled; no protected identity administration."],
      ["Inspect authorized boundary","Training enclave selected","Only records in the assigned fictional boundary are visible."],
      ["Check unassigned scope","Access denied","An unassigned boundary remains inaccessible; neither role nor navigation bypasses scope."]
    ],"Application administrator provisioning, role editing, deployment settings, bootstrap and credentials are deliberately not included."),
    W("test-data","Command center","Test Data Center","Explore the development-only training utility described in Package 22.3.","TRAINING dataset bundle","Not loaded",[
      ["Inspect bundled training datasets","Preview • fictional records","Review dataset prerequisites and affected scoped workspaces; the demo never reads local files."],
      ["Preview sample import","Validated preview","Explicit validation comes before a commit; failures do not receive partial credit."],
      ["Simulate explicit import","Fictional dataset ready","Sample assets, catalog, assessments, findings, evidence and governance records become available in the training scenario."]
    ],"Development only. This public preview is not an admin tool and cannot import or reset a real database."),
    W("assets","Assets","Asset inventory","Search and inspect the system inventory; use an asset as the starting point for related work.","TRAIN-WS-01 • workstation","Existing training asset",[
      ["Open asset register","2 sample assets","Inventory includes platform, hostname, boundary and current status."],
      ["Open TRAIN-WS-01","Asset detail","See linked requirements, assessments, native findings, POA&M, controls and report rows."],
      ["Preview bulk assignment","2 eligible targets selected","Review compatible scoped assets before confirming any requirement association."]
    ],"Asset registration does not automatically assign a security policy."),
    W("onboarding","Assets","Asset onboarding & platform catalog","Register one asset or validate a bulk CSV; maintain platform labels where permitted.","TRAIN-SRV-02 • synthetic CSV","Awaiting validation",[
      ["Validate invalid sample","Rejected • missing or duplicate fields","No records are committed if the sample is invalid."],
      ["Preview corrected sample","2 valid rows • ready","Inspect normalized rows and chosen platform labels before writing."],
      ["Commit sample assets","2 records registered","Registration retains explicit scope and asset identity."],
      ["Review platform catalog","Custom label retired","Existing assets keep their historical platform label; retirement does not rewrite old assets."]
    ],"No actual upload, asset connection or inventory discovery."),
    W("library","Assessments","Baseline library","Review versioned benchmarks, differences, publication and explicit adoption.","TRAIN-STIG • release 2","Staged release",[
      ["Inspect release & comparison","Added / changed / retired rules","Review rule details and changes relative to the prior release."],
      ["Publish example release","Published locally","Publication makes the version available without updating assets."],
      ["Preview explicit adoption","Release 2 selected","Choose exact eligible targets for adoption; old requirements remain version-pinned."]
    ],"Publishing a local benchmark is not official approval, and does not silently change an adopted baseline."),
    W("stig","Assessments","STIG coverage","Assign requirements and review version-specific observations.","TRAIN-WS-01 • STIG R2","Unassigned",[
      ["Assign requirement","Requirement assigned","Choose the exact published benchmark release and applicable target."],
      ["Propose assessment association","Pending independent review","Check mapped asset, rule completeness, release and actual capture date."],
      ["Attempt own association approval","Blocked • no self-approval","The author cannot independently accept the association."],
      ["Show reviewer outcome","Association accepted • separate reviewer","Illustrate a different authorized reviewer accepting the documentation.","reviewer"]
    ],"Unassigned, missing, stale and partial evidence are distinct from accepted observations."),
    W("acas","Assessments","ACAS coverage","Track credential and freshness requirements independently of STIG results.","TRAIN-SRV-02 • ACAS policy","Missing accepted assessment",[
      ["Inspect scan policy","Credentialed • defined cadence","Set applicable scope, credential requirement and freshness interval."],
      ["Propose captured observation","Pending review","Inspect capture date, scope and credential status of an external assessment."],
      ["Show reviewer outcome","Accepted • separate reviewer","Independent review confirms the association, not compliance.","reviewer"]
    ],"STIG and ACAS are distinct; missing results are not passing results."),
    W("assessments","Assessments","Assessment intake","Stage externally produced results, reconcile hosts and commit only validated observations.","training-scap.xml • TRAIN-HOST-01","Not staged",[
      ["Inspect supported import formats","SCAP/XCCDF/ARF, CKL/CKLB, ACAS/Nessus","Supported subsets parse; unsupported variants are retained original-only."],
      ["Stage fictional SCAP result","1 unmatched host • 3 observations","Inspect source identity and stage before creating findings."],
      ["Map to TRAIN-WS-01","Host mapped • preview","Show 2 failing and 1 passing native observation; preserve source."],
      ["Commit staged assessment","Committed • 3 observations","Explicit commit creates scoped native records; original retained. An unsupported file stays original-only."]
    ],"Rulithane does not perform scans or launch SCAP/ACAS tools."),
    W("intelligence","Findings & remediation","Finding intelligence","Prioritize operational issues and review relationships without merging native evidence.","DEMO-STIG-001 • related ACAS observation","Priority review needed",[
      ["Inspect priority queue","High-priority sample","Show source severity, age and contextual priority rationale, not a mandated severity crosswalk."],
      ["Inspect proposed correlation","Proposed • native identities retained","Review source-specific evidence for a related observation."],
      ["Show independent correlation review","Association reviewed","A separate reviewer confirms or rejects the proposed relationship without changing raw observations.","reviewer"]
    ],"Correlation is a reviewable link, not destructive merging or a new compliance result."),
    W("findings","Findings & remediation","Native findings","Inspect source history, applicability and remediation state in a single record.","DEMO-STIG-001 • training exception","Observed Fail",[
      ["Open native record","Fail • original preserved","View rule, benchmark release, observed source, history and related records."],
      ["Record applicability","Applicable • work needed","Keep observed result distinct from applicability, priority and work status."],
      ["Inspect linked work","Procedure / evidence / control / POA&M","Trace the finding to work records without rewriting the raw evidence."]
    ],"Applicability and closure decisions never rewrite imported source results."),
    W("procedures","Findings & remediation","Procedure library","Author versioned, externally performed remediation procedures and route them for review.","PROC-DEMO-001 • revision 1","Draft",[
      ["Draft fictional procedure","Draft • exact rule/release pinned","Include prerequisites, manual steps, rollback, verification and change context; no executable sample."],
      ["Submit for technical review","Pending independent approval","The author submits the exact revision."],
      ["Attempt self-approval","Blocked","Functional Tester cannot approve their own submission."],
      ["Show approved revision","Approved • separate reviewer","A different authorized reviewer inspects and approves the version for release.","reviewer"]
    ],"Procedures and scripts, if present in the application, are downloadable only; no execution occurs here."),
    W("remediation","Findings & remediation","Remediation packages","Release an approved procedure for compatible scoped targets.","PKG-DEMO-001 • TRAIN-WS-01","Not released",[
      ["Select approved procedure","Approved revision selected","Unapproved or retired procedure versions cannot be used to release new packages."],
      ["Preview eligible target & instructions","Manifest preview","Inspect prerequisites, external manual work, rollback, verification and change reference."],
      ["Release fictional package","Released • manual handoff","Illustrate an auditable downloadable package for the selected target."],
      ["Record external work reference","External work recorded","The human operator performs authorized work outside Rulithane; no code executed."]
    ],"Release is not execution; the public demo contains no scripts or sensitive remediation payloads."),
    W("verification","Findings & remediation","Verification & evidence","Link fresh observations and evidence, submit and track independent review.","DEMO-STIG-001 • reassessment","Awaiting evidence",[
      ["Associate fresh reassessment","Observed Pass • prior Fail retained","Use matching scoped external observations captured after fictional remediation."],
      ["Attach sample evidence & submit","Pending independent verification","Preserve source date, provenance and change reference."],
      ["Attempt own verification","Blocked","Submitting evidence does not authorize its independent validation."],
      ["Show reviewer decision","Validated • separate reviewer","A separate reviewer validates matching evidence or returns it; original failure remains historical.","reviewer"]
    ],"A pending, rejected or missing-evidence record is not verified; technical verification is not risk acceptance."),
    W("poam","POA&M","Enterprise POA&M","Manage finding-only, control-only and combined corrective action plans.","POAM-DEMO-002 • training deficiency","Draft",[
      ["Select target type","Finding / control / combined","Link actual scoped deficiency records; no fabricated technical finding for a control-only gap."],
      ["Set owner, resources & milestones","Active • two milestones","Document mitigation, priority rationale, ownership and target dates."],
      ["Record progress & closure evidence","Closure review requested","Retain milestones and evidence; unresolved work stays visible."],
      ["Show independent closure review","Returned • evidence gap remains","The separate reviewer returns incomplete closure evidence. Technical closure is not official risk acceptance.","reviewer"]
    ],"Historical plan transitions, notes, milestones and independent decision history are retained."),
    W("controls","RMF & ATO","RMF security controls","Import approved-source control catalogs, assign/tailor registers, maintain implementation and assess objectives.","TRAIN-CTRL-01 • register R1","Catalog staged",[
      ["Inspect & publish training catalog","Version-pinned catalog","Validate control definitions, objectives and explicit baseline membership."],
      ["Create & tailor register","5 fictional controls","Select exact release, justify tailoring and preserve scope."],
      ["Save implementation revision","Implementation recorded","Record allocation, provider/reference where inherited, statement and responsibility; no implied satisfaction."],
      ["Plan & record objective","Other than satisfied","Document manual Examine/Interview/Test and actual evidence from external work."],
      ["Show independent objective review","Reviewed • gap remains","A distinct reviewer accepts the documentation, not the negative result as satisfied.","reviewer"],
      ["Trace control to evidence and POA&M","Relationships retained","Link version-specific rule, finding, artifact or plan; preserve reverse history."]
    ],"Revising implementation makes old assessments historical. Published catalogs are not automatically adopted, and an inherited implementation is not proof of assessment."),
    W("rmf","RMF & ATO","Optional ATO / RMF cases","Track a local authorization workflow without making technical compliance dependent on an ATO case.","CASE-DEMO-01 • optional cycle","Prepare",[
      ["Prepare","Prepare • scope documented","Capture purpose, responsibilities, boundary, risk context and dependencies."],
      ["Categorize","Categorize • reference recorded","Document information types and authorized CIA determinations."],
      ["Select","Select • register linked","Link selected/tailored control register and selection reference."],
      ["Implement","Implement • evidence linked","Reference implementation revisions and existing operational records."],
      ["Assess","Assess • gaps retained","Link objective results, findings, corrective actions and evidence."],
      ["Authorize","Authorize • external decision only","Record an externally issued decision reference where authorized; no official decision is made here."],
      ["Monitor","Monitor • ongoing obligations","Track ongoing obligations, reviews and decision expiry where recorded."]
    ],"Seven RMF steps are local working checkpoints, not official decisions. Cases are optional and archived cases are read-only."),
    W("documents","RMF & ATO","Authorization documents","Build a dossier from explicitly selected source records and maintain working document revisions.","DOSSIER-DEMO-01 • local working package","Draft",[
      ["Create dossier & select sources","Selected • traceable","Choose scoped register, assets, POA&Ms and evidence with rationale; standalone or optional case-linked."],
      ["Inspect document register","9 working document types","Executive summary, SSP, privacy plan, SAP, SAR, privacy assessment report, POA&M summary, risk assessment summary and monitoring strategy."],
      ["Prepare & submit revision","Submitted • source fingerprint","Populate or justify required sections; preserve content/revision history."],
      ["Show independent document review","Reviewed • separate reviewer","Separate reviewer accepts or returns documentation; no official approval.","reviewer"],
      ["Simulate source update","Stale • new revision required","Change to selected source requires new revision and review."],
      ["Preview export qualification","Working draft only","Local current candidate requires nine current independently reviewed revisions and valid selected sources; draft Word/ZIP exports are not official templates."]
    ],"No official SCA/AO approval, eMASS submission or authorization is issued."),
    W("monitoring","RMF & ATO","Continuous monitoring","Track freshness, readiness exceptions and recurring manual review obligations.","MON-DEMO-01 • evidence review","Due • 2026-12-20",[
      ["Inspect monitoring queue","Open issues • due reviews","Review missing/stale evidence, overdue milestones, control gaps and case/decision alerts separately."],
      ["Set cadence","60-day interval","Choose a review obligation, responsible team, first due date and instructions."],
      ["Record completed review","Next due • 2027-02-18","The actual fictional performed date, December 20, 2026, plus 60 days sets the next date."],
      ["Inspect unable-to-complete example","Cadence not reset","A review unable to complete does not advance the schedule; outcome remains visible."]
    ],"No scheduler, scan execution, email notification or automatic finding closure is simulated."),
    W("evidence","Reports & exports","Evidence Center","Retain original artifacts with provenance; export only authorized selected records.","EVID-DEMO-01 • training original","Retained original",[
      ["Filter evidence vault","2 scoped artifacts","Filter by source, asset and date; review metadata and source link."],
      ["Inspect original details","Integrity information retained","Original application exports preserve bytes and SHA-256; linked records do not grant additional access."],
      ["Preview single & ZIP export","Selected • authorized only","Illustrate download/export selection and export history without exposing actual file contents."]
    ],"Actual downloads require source visibility and specific artifact/bundle privileges; no customer evidence is exposed."),
    W("emass","Reports & exports","eMASS worksheets","Manage hardware, software and POA&M reporting rows linked to governed source records.","TRAINING report profile","Not prepared",[
      ["Review Hardware tab","Hardware rows • linked assets","Review explicit profile metadata, field values and IDs; validate sample rows before commit."],
      ["Review Software tab","Software rows • linked assets","Review software record provenance, identifiers and field completeness."],
      ["Review POA&M tab","POA&M rows • linked plans","Prefill from scoped plans and milestones; review official/handling values explicitly."],
      ["Preview workbook & export","Manual handoff candidate","Preview ordered workbook fields, retain export history; official values are not automatically invented."]
    ],"Public demo does not generate certified eMASS workbooks or connect to eMASS; authorized users manually review and upload."),
    W("reports","Reports & exports","Reports & readiness","Review scoped posture and use targeted reports rather than a misleading compliance score.","Training readiness snapshot","Current scoped view",[
      ["Filter assessment posture","STIG & ACAS separate","Filter source, asset, severity and date; preserve denominators and coverage distinctions."],
      ["Inspect finding & control readiness","Native observations • gaps","Show applicability, review status, negative controls and open corrective actions separately."],
      ["Preview readiness export","Fictional report snapshot","Demonstrate intentional local CSV export with handling acknowledgment and scope."]
    ],"Readiness is an operational aid, not formal compliance, accreditation or authorization."),
    W("audit","Governance","Scoped audit","Explore the authorized activity timeline and traceable decisions.","Training enclave • activity","Scoped history",[
      ["Inspect activity timeline","Scoped events only","Review operation type, time, actor and target associated with the fictional scenario."],
      ["Inspect decision provenance","Author / independent reviewer","Review the sequence of submission and independent decisions."],
      ["Inspect export activity","Export history retained","Trace selected record/export events. Protected identity administration is not available."]
    ],"No other boundary records, real identities, deployment secrets, protected admin settings or actual audit logs are shown.")
  ];
})();
if (typeof module !== "undefined" && module.exports) module.exports = RoleTourData;
