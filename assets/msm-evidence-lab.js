
/* WFUSB School of Business | MSM Work Sample Lab | November 2026.
   All student entries remain in this page; exporting and print are opt-in. */
(function(){
"use strict";
var examples={
"msm-1":{sector:"Business operations",problem:"A fictional services team is missing customer onboarding targets because approvals and handoffs are inconsistent.",metrics:["Onboarding cycle time","CRM record completeness","Customer satisfaction"],sample:"Create a before-and-after workflow, a four-metric Excel dashboard, and an owner-led improvement plan.",steps:["Define the onboarding start/end and data-quality checks.","Map three handoffs and identify a plausible root-cause hypothesis.","Build Excel KPIs with a baseline, target, and measured or simulated period.","Propose actions, owners, risks, and a monitoring cadence."],pitch:"Explain which onboarding bottleneck you would test first, who owns the change, and how you would know it worked.",resume:"Analyzed a simulated customer-onboarding process, built an Excel KPI dashboard, and recommended changes to handoffs and data-quality controls.",prompt:"A manager challenges your recommendation because cycle-time improvements might reduce service quality. What additional metric and trade-off would you discuss?"},
"msm-2":{sector:"Commercial strategy",problem:"A fictional business-to-business company has uneven lead conversion and incomplete customer segmentation.",metrics:["Qualified lead rate","Lead-to-meeting conversion","Sales-cycle length"],sample:"Build a CRM funnel and customer segmentation workbook plus an executive account-prioritization brief.",steps:["Define target segments, qualified-lead criteria, and CRM field definitions.","Calculate a simple funnel from simulated prospect records.","Design a two-touch outreach and discovery approach.","Recommend segments to prioritize and a test plan for conversion."],pitch:"Explain the segment you would prioritize and how you would know if your outreach hypothesis is working.",resume:"Developed a simulated sales-funnel analysis and customer segmentation plan, linking CRM indicators to a targeted outreach recommendation.",prompt:"A prospect declines a meeting. How would you respond, document feedback, and refine your qualification approach?"},
"msm-3":{sector:"People operations",problem:"A fictional organization sees inconsistent new-hire training completion and uneven employee onboarding experiences.",metrics:["Training completion","Time-to-productivity","New-hire experience response rate"],sample:"Produce a privacy-conscious workforce dashboard, an onboarding process map, and a management note about adoption.",steps:["Define metrics without exposing personal employee data.","Analyze simulated onboarding/training patterns.","Map the new-hire journey and identify process bottlenecks.","Recommend one change with an accountable owner and measurement plan."],pitch:"Explain how your recommendation improves onboarding without treating attendance as proof of proficiency.",resume:"Built a simulated people-operations scorecard and proposed an onboarding process change with defined owners and training-adoption measures.",prompt:"What would you do if a manager requested identifiable employee data that was not necessary for your analysis?"},
"msm-4":{sector:"Project delivery",problem:"A fictional cross-functional rollout is delayed by unclear dependencies and inconsistent status reporting.",metrics:["Milestones on time","Critical open risks","Resolution cycle time"],sample:"Create a project charter, RACI, milestone tracker, RAID log, and a concise recovery recommendation.",steps:["Define the goal, milestones, constraints, and deliverables.","Create a RACI and risk/dependency register.","Visualize project status using a short dashboard.","Propose a recovery sequence and stakeholder update."],pitch:"Explain the first dependency you would address and how you would escalate a risk without overstating control.",resume:"Developed a simulated project charter, RACI, and risk tracker to evaluate a delayed rollout and propose a milestone-recovery plan.",prompt:"Two functional leaders disagree about priority. How would you surface the trade-off and clarify who has decision authority?"},
"msm-5":{sector:"Business rotation",problem:"A fictional operating division must decide how to improve service quality without increasing cost per transaction.",metrics:["Cost per transaction","Service resolution time","Customer satisfaction"],sample:"Create a cross-functional business case comparing two improvement options, with an Excel decision matrix and five-slide executive brief.",steps:["Frame a measurable service/cost decision.","Prepare a simple model with transparent assumptions.","Map cross-functional trade-offs and decision owners.","Recommend a pilot, checkpoints, and measurable success criteria."],pitch:"Explain why your proposed action is justified despite incomplete data and how you would test it.",resume:"Modeled simulated service-cost trade-offs and developed a cross-functional business improvement recommendation with documented assumptions.",prompt:"What would make you reverse your recommendation after the first month of a pilot?"},
"msm-6":{sector:"Management development",problem:"A fictional service operation has rising rework and inconsistent process adherence across teams.",metrics:["Rework rate","Cost per case","Process adoption"],sample:"Build a process-improvement dashboard, root-cause hypotheses, a three-workstream implementation plan, and adoption measures.",steps:["Define operational problems and quality checks.","Compare baseline and target KPIs using simulated data.","Assign workstreams for Operations, Data, and People/Change.","Present cost, service, risk, and adoption trade-offs."],pitch:"Explain one efficiency improvement and why employee adoption matters as much as the forecast.",resume:"Designed a simulated three-workstream process-improvement case with KPI tracking, responsibilities, and an executive decision brief.",prompt:"An executive asks why better training alone has not improved rework. How would you investigate?"},
"msm-7":{sector:"Consulting",problem:"A fictional regional services company must choose among three expansion opportunities with imperfect market data.",metrics:["Market potential","Contribution margin","Implementation risk"],sample:"Prepare a defendable market-sizing model, hypothesis tree, alternatives matrix, and five-slide client recommendation.",steps:["State the client decision and structure testable hypotheses.","Estimate a market using documented simulated assumptions.","Compare commercial upside and operational risks.","Recommend a phased test and explain sensitivities."],pitch:"Lead with a clear client recommendation, then defend one assumption and one alternative.",resume:"Structured a simulated market-entry case, built a transparent sizing model, and delivered a recommendation with risks and sensitivity analysis.",prompt:"Your market-size estimate looks optimistic. Which assumption would you stress-test first, and why?"},
"msm-8":{sector:"Client operations",problem:"A fictional customer support team has repeat inquiries and slow issue escalations.",metrics:["First-contact resolution","Average resolution time","Repeat contact rate"],sample:"Design a service KPI scorecard, issue-escalation process map, and client-facing communication improvement brief.",steps:["Define service issues and the escalation decision points.","Measure simulated response and resolution performance.","Create a customer-impact and quality-control plan.","Recommend changes and show how service recovery will be monitored."],pitch:"Explain how you would resolve a recurring service issue while protecting accuracy and trust.",resume:"Analyzed a simulated client-service process, created a service KPI scorecard, and recommended an escalation workflow improvement.",prompt:"A client is upset about a repeated error. How would you communicate the response and prevent recurrence?"}
};

/* All values below are purpose-built fictional examples, not employer or student data. */
var practiceKpis={
 "msm-1":[["Onboarding cycle time","days",12,8,11,10,9,8,6],["CRM record completeness","percent",95,72,77,80,84,86,90],["Customer satisfaction","percent",85,70,74,76,79,81,83]],
 "msm-2":[["Qualified lead rate","percent",32,18,20,23,25,27,29],["Lead-to-meeting conversion","percent",22,9,11,13,15,16,18],["Sales-cycle length","days",24,39,37,34,33,30,28]],
 "msm-3":[["Training completion","percent",90,60,65,70,76,81,86],["Time-to-productivity","days",28,49,46,44,40,37,34],["New-hire experience response rate","percent",75,45,49,52,58,62,68]],
 "msm-4":[["Milestones on time","percent",90,52,58,62,69,74,80],["Critical open risks","count",2,9,9,7,6,5,4],["Resolution cycle time","days",7,18,18,15,13,11,9]],
 "msm-5":[["Cost per transaction","USD",18,28,27,25,24,23,21],["Service resolution time","hours",20,39,36,35,31,27,24],["Customer satisfaction","percent",88,71,74,77,79,82,85]],
 "msm-6":[["Rework rate","percent",5,16,15,13,12,10,8],["Cost per case","USD",35,58,55,52,48,45,42],["Process adoption","percent",90,42,49,56,63,72,81]],
 "msm-7":[["Market potential","USD millions",20,12,13,15,16,17,18],["Contribution margin","percent",25,14,15,16,19,20,22],["Implementation risk","score 1-10 lower is better",3,8,8,7,6,5,4]],
 "msm-8":[["First-contact resolution","percent",80,50,53,57,63,68,73],["Average resolution time","hours",12,31,28,26,22,19,16],["Repeat contact rate","percent",12,30,28,25,22,19,15]]
};
function downloadPracticeData(){
 var rows=[["month","metric","unit","value","illustrative_target","status","role","source_note"]];
 var role=byId[selected],m=practiceKpis[selected]||practiceKpis["msm-5"];
 var dates=["2026-05","2026-06","2026-07","2026-08","2026-09","2026-10"];
 m.forEach(function(metric){
   dates.forEach(function(month,i){
     rows.push([month,metric[0],metric[1],metric[3+i],metric[2],"SIMULATED",role.title,"Practice-only hypothetical values; not real employer outcomes"]);
   });
 });
 function q(s){return '"'+String(s==null?"":s).replace(/"/g,'""')+'"';}
 var csv=rows.map(function(row){return row.map(q).join(",");}).join("\r\n");
 var blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob);
 var a=document.createElement("a");a.href=url;a.download="MSM_"+selected+"_SIMULATED_KPI_Practice.csv";
 document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000);
 $("#msmLabStatus").textContent="Simulated practice data downloaded (18 observations). Review KPI definitions and targets before drawing conclusions.";
}

var catalogUrl="data/in-demand-skills.json",roles=[],byId={},selected="",done={},profile={notes:"",artifact:"",ownership:"",validation:"",action:""};
var $=function(s,root){return(root||document).querySelector(s);};
function escape(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function roleName(){return(byId[selected]||{}).title||"Selected MSM role";}
function caseData(){return examples[selected]||examples["msm-5"];}
function checklist(){return [
"Defined the business problem, baseline, target, and key assumptions",
"Produced a working Excel/BI KPI analysis with documented formulas or a justified alternative",
"Explained at least one cross-functional responsibility, dependency, or trade-off",
"Prepared an executive recommendation with a named decision and metric owner",
"Verified calculations, data sources, limitations, and AI-assisted steps",
"Created a truthful 90-second interview narrative and identified my individual contribution"
];}
function state(){return $("#msmLabRole");}
function updateProgress(){
 var items=Array.from(document.querySelectorAll("#msmLabChecklist input[type=checkbox]"));
 var count=items.filter(function(c){return c.checked;}).length;
 var label=$("#msmLabProgressText"),fill=$("#msmLabProgressFill");
 if(label)label.textContent=count+" of "+items.length+" evidence-preparation checks completed";
 if(fill){fill.style.width=Math.round(100*count/Math.max(items.length,1))+"%";fill.parentNode.setAttribute("aria-valuenow",String(count));fill.parentNode.setAttribute("aria-valuemax",String(items.length));}
}
function field(id){var e=$("#"+id);return e?(e.value||"").trim():"";}
function reflectFromFields(){
 profile.notes=field("msmLabNotes");profile.artifact=field("msmLabArtifact");profile.ownership=field("msmLabOwnership");profile.validation=field("msmLabValidation");profile.action=field("msmLabAction");
}
function render(){
 var role=byId[selected],data=caseData();if(!role)return;
 $("#msmLabTitle").textContent=role.title;
 $("#msmLabSector").textContent=data.sector+" · Illustrative simulation";
 $("#msmLabProblem").textContent=data.problem;
 $("#msmLabMetrics").innerHTML=data.metrics.map(function(m){return '<span class="msm-lab-tag">'+escape(m)+'</span>';}).join("");
 $("#msmLabSample").textContent=data.sample;
 $("#msmLabSteps").innerHTML=data.steps.map(function(s){return"<li>"+escape(s)+"</li>";}).join("");
 $("#msmLabPitch").textContent=data.pitch;
 $("#msmLabInterview").textContent=data.prompt;
 $("#msmLabResume").textContent=data.resume;
 $("#msmLabChecklist").innerHTML=checklist().map(function(c,i){return '<label class="msm-lab-check"><input type="checkbox" data-msm-check="'+i+'" '+(done[selected+"-"+i]?"checked":"")+'><span>'+escape(c)+'</span></label>';}).join("");
 updateProgress();
 $("#msmLabStatus").textContent="Role selected. Your written draft and checklist stay in memory during this visit, including when switching roles. Download your brief before refreshing or leaving the site.";
}
/* Role-specific practice drafts remain in memory during this visit; nothing is uploaded or stored across reloads. */
var roleDrafts=Object.create(null);
var draftFields=["msmLabNotes","msmLabArtifact","msmLabOwnership","msmLabValidation","msmLabAction","msmLabScope","msmLabTimeline"];
var draftDefaults=null;
function setRole(id,scroll){
 if(!byId[id])return;
 if(!draftDefaults){draftDefaults={};draftFields.forEach(function(k){draftDefaults[k]=$("#"+k).tagName==="SELECT"?$("#"+k).options[0].value:"";});}
 if(id!==selected){
  var saved={};draftFields.forEach(function(k){saved[k]=$("#"+k).value;});roleDrafts[selected]=saved;
  selected=id;var next=roleDrafts[id]||draftDefaults;
  draftFields.forEach(function(k){$("#"+k).value=next[k]||"";});
  reflectFromFields();
  var preview=$("#msmLabBrief");if(preview){preview.hidden=true;$("#msmLabResult").textContent="";}
  state().value=id;render();
 }else{state().value=id;}
 $("#msmLabStatus").textContent="Drafts and checklist progress are kept separately for each role during this visit. Download your brief before refreshing or leaving the site.";
 if(scroll){if(typeof window.msmNavigate==="function")window.msmNavigate("#msm-evidence-lab");else{window.location.hash="msm-evidence-lab";$("#msm-evidence-lab").scrollIntoView({behavior:"auto",block:"start"});}}
}
function textBrief(){
 reflectFromFields();
 var r=byId[selected],data=caseData();
 var checks=checklist().map(function(c,i){return(done[selected+"-"+i]?"[x] ":"[ ] ")+c;}).join("\n");
 return [
 "WFUSB MARKET READINESS & EMPLOYMENT | MSM WORK SAMPLE LAB",
 "Coaching-preparation brief | Generated from student entries",
 "",
 "TARGET ROLE: "+r.title,
 "STUDENT-IDENTIFIED EVIDENCE SOURCE: "+({"simulation":"Illustrative simulation / practice","course":"Coursework or academic project","practicum":"Practicum or consulting project","internship":"Internship or work experience","organization":"Student organization or service"}[field("msmLabScope")]||"Not specified"),
 "PREPARATION GOAL: "+field("msmLabTimeline"),
 "PRACTICE SCENARIO (fictional): "+data.problem,
 "Suggested employer-relevant skills: "+r.hard.replace(/\.$/,""),
 "Suggested KPI choices: "+data.metrics.join("; "),
 "Example work sample: "+data.sample,
 "Case steps:\n- "+data.steps.join("\n- "),
 "",
 "MY WORK SAMPLE / EXPERIENCE: "+(profile.artifact||"(Not yet entered)"),
 "EVIDENCE STATUS: Draft / self-reported. Not independently validated by MRE.",
 "MY BUSINESS QUESTION / RECOMMENDATION: "+(profile.notes||"(Not yet entered)"),
 "MY OWN CONTRIBUTION: "+(profile.ownership||"(Not yet entered)"),
 "MY QUALITY CHECKS AND LIMITATIONS: "+(profile.validation||"(Not yet entered)"),
 "MY NEXT ACTION: "+(profile.action||"(Not yet entered)"),
 "",
 "EVIDENCE CHECKLIST (self-reported, not independently verified):\n"+checks,
 "",
 "90-SECOND INTERVIEW PRACTICE:",
 data.pitch,
 "Interviewer challenge: "+data.prompt,
 "",
 "MY PROPOSED SPRINT: Define scope and metrics; create a reproducible artifact; document quality checks and ownership; rehearse the 90-second explanation; request coach review.",
 "",
 "ILLUSTRATIVE RESUME LANGUAGE — ADAPT ONLY AFTER VERIFYING YOUR OWN WORK:",
 data.resume,
 "",
 "Source context: WFUSB MRE Entry-Level Roles & Skills Intelligence, October 27, 2026; MSM KPI Dashboard Work Sample Guide, November 16, 2026.",
 "Employer examples are not current job openings. KPI scenarios are fictitious.",
 "Do not claim a simulated projection as a realized business result. Avoid confidential data and verify all claims with an MRE coach."
 ].join("\n");
}
function generate(){
 var s=textBrief();
 $("#msmLabResult").textContent=s;$("#msmLabBrief").hidden=false;
 $("#msmLabStatus").textContent="Brief generated below. Review it for accuracy before sharing with a coach.";
}
function download(){
 var t=textBrief(),blob=new Blob([t],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob);
 var a=document.createElement("a");a.href=url;a.download="WFUSB_MSM_Work_Sample_Coaching_Brief.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},1000);
 $("#msmLabStatus").textContent="Text brief saved to your device; no information was submitted to the website.";
}
function copy(){
 var s=textBrief();
 function fallback(){
  var t=document.createElement("textarea");t.value=s;t.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(t);t.select();
  var ok=false;try{ok=document.execCommand("copy");}catch(e){}t.remove();
  $("#msmLabStatus").textContent=ok?"Coaching brief copied.":"Copy unavailable. Use Download TXT instead.";
 }
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(function(){$("#msmLabStatus").textContent="Coaching brief copied.";}).catch(fallback);else fallback();
}
function injectInSkills(){
 var target=$("#mreDemandDetail");
 if(target&&!target.querySelector("[data-msm-lab-launch]")){
  var row=target.querySelector(".mre-demand-actions");
  if(row){
   var b=document.createElement("button");b.type="button";b.className="mre-demand-button";b.dataset.msmLabLaunch="1";b.textContent="Build a Work Sample";
   row.insertBefore(b,row.firstChild);
  }
 }
}
function init(){
 var app=$("#msmEvidenceLab");if(!app)return;
 fetch(catalogUrl,{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("Cannot load MSM role catalog");return r.json();}).then(function(d){
  if(!d||d.program!=="msm"||!Array.isArray(d.roles)||d.roles.length!==8)throw Error("Unexpected MSM role catalog");
  roles=d.roles;roles.forEach(function(r){byId[r.id]=r;});
  state().innerHTML=roles.map(function(r){return '<option value="'+escape(r.id)+'">'+escape(r.title)+'</option>';}).join("");
  var current=$("#mreDemandRole"),id=current&&byId[current.value]?current.value:"msm-5";
  selected=id;state().value=id;render();
  $("#msmLabStatus").textContent="Choose your role and complete a practice challenge. The lab does not save or transmit personal entries.";
  injectInSkills();
  var skillsApp=$("#mreDemandDetail");
  if(skillsApp){
   var watch=new MutationObserver(function(){injectInSkills();});
   watch.observe(skillsApp,{childList:true});
   skillsApp.addEventListener("click",function(e){var el=e.target.closest("[data-msm-lab-launch]");if(el){var ch=$("#mreDemandRole");setRole(ch&&byId[ch.value]?ch.value:"msm-5",true);}});
  }
 }).catch(function(e){$("#msmLabStatus").textContent="The work-sample role catalog could not load. "+e.message;});
 state().addEventListener("change",function(e){setRole(e.target.value,false);});
 $("#msmLabChecklist").addEventListener("change",function(e){if(e.target.matches("[data-msm-check]")){done[selected+"-"+e.target.dataset.msmCheck]=e.target.checked;updateProgress();}});
 $("#msmLabGenerate").addEventListener("click",generate);
 $("#msmLabDownload").addEventListener("click",download);
 $("#msmLabSampleData").addEventListener("click",downloadPracticeData);
 $("#msmLabCopy").addEventListener("click",copy);
 $("#msmLabPrint").addEventListener("click",function(){generate();window.print();});
 var jump=$("#msmLabGoSkills");if(jump)jump.addEventListener("click",function(){var sel=$("#mreDemandRole");if(sel&&byId[selected]){var stage=$("#mreDemandStage");if(stage&&stage.value!=="all"){stage.value="all";stage.dispatchEvent(new Event("change",{bubbles:true}));} sel.value=selected;sel.dispatchEvent(new Event("change",{bubbles:true}));}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
