/* MSM dashboard v2. Local search and pathway preferences; no student text is sent. */
(function dashboard(){
"use strict";
var $=function(id){return document.getElementById(id)},main=$("msm-main");
if(!main)return;
var paths={
marketing:{name:"Marketing / Sales",titles:"Marketing Analyst, Digital Marketing Analyst, Sales Development Representative, Account Manager",skills:"Customer segmentation, CRM, commercial analysis, business communication",sample:"Analyze a simulated sales funnel and recommend a customer acquisition strategy.",plan:"path-marketing",builder:"account-manager",roles:["msm-2"],roleFilter:"marketing"},
consulting:{name:"Consulting",titles:"Associate Consultant, Business Analyst, Strategy Analyst",skills:"Structured problem solving, market research, Excel, executive communication",sample:"Develop a client recommendation supported by market research and business analysis.",plan:"path-consulting",builder:"consultant",roles:["msm-7"],roleFilter:"consulting"},
finance:{name:"Finance",titles:"Financial Analyst, FP&A Analyst, Investment Analyst, Client Service Associate",skills:"Financial literacy, Excel, forecasting, business analysis",sample:"Build an illustrative financial forecast and explain the business implications.",plan:"path-finance",builder:"financial-analyst",roles:[],roleFilter:"finance"},
operations:{name:"Operations / Supply Chain",titles:"Operations Analyst, Associate Project Manager, Business Operations Associate",skills:"Process improvement, KPI reporting, project planning, Excel",sample:"Map a business process and develop a performance improvement plan.",plan:"path-operations",builder:"operations-role",roles:["msm-6","msm-8","msm-1","msm-4"],roleFilter:"operations"},
hr:{name:"Human Resources",titles:"HR Analyst, Talent Development Associate, People Operations Associate",skills:"Workforce analysis, stakeholder communication, people-process design",sample:"Analyze a simulated onboarding process and propose improvements.",plan:"path-hr",builder:"hr-bp",roles:["msm-3"],roleFilter:"hr"},
gm:{name:"General Management",titles:"Management Associate, Rotational Analyst, Leadership Development Associate",skills:"Business communication, project management, financial literacy, leadership",sample:"Develop an implementation plan for an illustrative cross-functional business initiative.",plan:"path-general-management",builder:"strategy",roles:["msm-5"],roleFilter:""},
analytics:{name:"Analytics / Data Analytics",titles:"Business Analyst, Data Analyst, Insights Analyst",skills:"Excel, visualization, SQL/data handling, business interpretation",sample:"Build a dashboard that supports a specific business decision.",plan:"path-analytics",builder:"",roles:[],roleFilter:"analytics"},
it:{name:"Information Technology",titles:"Technology Consulting, IT Project Coordination, Digital Transformation roles",skills:"Project planning, stakeholder communication, business systems literacy",sample:"Map an illustrative technology implementation and identify risks and dependencies.",plan:"",builder:"",roles:[],roleFilter:""},
education:{name:"Education",titles:"Program Coordination, Education Administration, Learning and Development roles",skills:"Program management, communication, analysis and stakeholder coordination",sample:"Create an illustrative program evaluation with defined success measures.",plan:"",builder:"",roles:[],roleFilter:""}
};
var groups={"career-navigator":"Career Navigator","readiness-accelerator":"Readiness Accelerator","career-execution":"Career Execution Platform"};
var names={"pathway-explorer":"Home","top":"Home","msm-my-pathway":"My Career Pathway","msm-progress-view":"My Progress","msm-readiness-checklist":"My Preparation Checklist","career-navigator":"Career Navigator","readiness-accelerator":"Readiness Accelerator","career-execution":"Career Execution Platform","overview":"Where Graduates Work","pathways":"Explore Career Paths","pathway-employers":"Employers by Career Path","trends":"Career Outcomes & Trends","industries":"Industries","employers":"Explore Employers","roles":"Job Titles","research":"Job Search Resources","mre-demand-skills":"Explore In-Demand Skills","mre-employer-valued-skills":"Employer-Valued Skills","msm-evidence-lab":"Demonstrate Skills Through Work Samples","skills":"Build Skills Through Coursework","curriculum":"How Your Courses Prepare You","timelines":"Hiring Timelines","career-planning-calendar":"Career Planning Calendar","strategies":"Job Search Plan","story":"Tell Your Career Story","linkedin-learning":"LinkedIn Learning"};
var groupFor={};
[["career-navigator","overview pathways pathway-employers trends industries employers roles research"],["readiness-accelerator","mre-demand-skills mre-employer-valued-skills msm-evidence-lab skills curriculum linkedin-learning"],["career-execution","timelines career-planning-calendar strategies story msm-progress-view msm-readiness-checklist"]].forEach(function(g){g[1].split(" ").forEach(function(id){groupFor[id]=g[0]})});
var aliases={"pathways":"career options job functions career paths","roles":"job titles jobs analyst associate entry level search keywords","employers":"companies organizations firms recruiting employers","research":"Handshake 12Twenty O*NET Wake Network salaries resources","mre-employer-valued-skills":"skills competencies Excel AI professional foundational technical","mre-demand-skills":"role profiles role-specific skills employer-valued skills by category competencies Excel AI professional foundational technical employers requirements","msm-evidence-lab":"work sample simulation portfolio practice case","skills":"skill builder development Excel analytics practice coursework courses curriculum graduate consulting project GCP","curriculum":"coursework courses graduate consulting project GCP","strategies":"apply applications job search networking weekly plan","story":"career story elevator pitch personal branding","linkedin-learning":"LinkedIn Learning courses training","timelines":"hiring recruiting offer acceptance dates","career-planning-calendar":"calendar deadlines recruiting plan","msm-readiness-checklist":"progress checklist preparation","msm-my-pathway":"personalization pathway interest role"};
var activeHash="",activeTarget=null,ready=false;
var roleSelect=$("msmPilotRole"),roleOptions=Array.from(roleSelect.options).map(function(o){return {value:o.value,label:o.textContent}});
var allRoleOrder=["msm-5","msm-6","msm-7","msm-8","msm-1","msm-2","msm-3","msm-4"];
function get(k){try{return localStorage.getItem(k)||""}catch(e){return ""}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function node(tag,txt,cls){var n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
function link(id,txt,action){var a=node("a",txt+" →","pilot-secondary");a.href="#"+id;if(action)a.dataset.pathAction=action;return a}
function normalized(s){return String(s||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function targetFor(hash){try{return $(decodeURIComponent(String(hash||"").replace(/^#/,"")))}catch(e){return null}}
function rootFor(target){if(!target||!main.contains(target)||target===main)return null;while(target.parentElement!==main){target=target.parentElement;if(!target)return null}return target}
function openDetails(target){for(var p=target;p&&p!==main;p=p.parentElement){if(p.tagName==="DETAILS")p.open=true}}
function revealCard(target){
 var c=target.closest(".employer-card,.job-card");if(!c||c.style.display!=="none")return;
 var container=c.closest("#pathway-cards,#employer-cards,#role-cards");if(!container)return;
 Array.from(container.children).forEach(function(n){n.style.display=""});
 var section=container.closest("#pathways,#employers,#roles");
 if(section)section.querySelectorAll(".filter-btn,.tab-btn").forEach(function(b){b.classList.toggle("active",(b.getAttribute("onclick")||"").includes("'all'"))});
}
function markNav(target,root){
 var id=target.id,rid=root.id,group=groups[id]?id:(groupFor[id]||groupFor[rid]||"");
 document.querySelectorAll("#msmPilotNavLinks a").forEach(function(a){var dest=a.getAttribute("href"),active=dest==="#"+id||(rid==="top"&&dest==="#pathway-explorer");if(active){a.setAttribute("aria-current","location");a.classList.add("active")}else{a.removeAttribute("aria-current");a.classList.remove("active")}});
 document.querySelectorAll("#msmPilotNavLinks .nav-item").forEach(function(item){item.classList.toggle("pilot-nav-current",!!group&&!!item.querySelector('a[href="#'+group+'"]'))});
}
function scrollFocus(target,focus){
 var nav=document.querySelector("nav"),offset=(nav?nav.getBoundingClientRect().height:0)+12;
 var dest=target.id==="pathway-explorer"||target.id==="top"?$("top"):target;
 if(focus){var heading=target.matches("h1,h2,h3,h4,[role=heading]")?target:target.querySelector("h1,h2,h3,h4,.section-title");
 if(target.matches(".employer-card,.job-card"))heading=target.querySelector(".employer-name,.job-title-text");
 if(!heading)heading=target;heading.setAttribute("tabindex","-1");try{heading.focus({preventScroll:true})}catch(e){heading.focus()}}
 var y=dest.getBoundingClientRect().top+window.pageYOffset-offset;window.scrollTo({top:Math.max(0,y),behavior:"auto"});
}
function recent(){
 var el=$("msmRecent"),id=get("wfusb-msm-recent-v2");el.replaceChildren();if(!names[id]||!$(id)){el.hidden=true;return}
 el.hidden=false;el.append(node("strong","Recently viewed: "),link(id,names[id]));
}
function route(hash,push,focus){
 var retired=["#resume-prep","#interview-prep","#linkedin-prep","#first-90-days"];if(retired.includes(hash)){hash="#career-execution";try{history.replaceState(null,"",hash)}catch(e){}}var target=targetFor(hash)||$("pathway-explorer");if(target===main){if(activeTarget)scrollFocus(activeTarget,true);else main.focus();return true}
 var root=rootFor(target);if(!root||root.id==="skills-modal")return false;
 var canonical="#"+target.id,old=activeHash;
 if(!push&&ready&&old===canonical){markNav(target,root);return true}
 var home=root.id==="top"||root.id==="pathway-explorer";
 Array.from(main.children).forEach(function(n){if(n.id==="skills-modal"||n.classList.contains("divider"))return;n.classList.toggle("msm-v2-hidden",home?!(n.id==="top"||n.id==="pathway-explorer"):n!==root)});
 openDetails(target);revealCard(target);
 activeTarget=target;activeHash=canonical;ready=true;
 if(push&&location.hash!==canonical){try{if(old)sessionStorage.setItem("wfusbReturnHash",old);history.pushState(null,"",canonical)}catch(e){location.hash=canonical}}
 if(!home&&names[target.id]&&target.id!=="msm-my-pathway"&&target.id!=="msm-readiness-checklist"&&!groups[target.id])put("wfusb-msm-recent-v2",target.id);
 if(home)recent();
 markNav(target,root);if(typeof window.updateReturnLinks==="function"){try{window.updateReturnLinks()}catch(e){}}
 if(push&&old!==canonical){try{window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(e){window.dispatchEvent(new Event("hashchange"))}}
 scrollFocus(target,focus);return true;
}
window.msmNavigate=function(hash){return route(hash,true,true)};
function filterForPath(type){
 var id=type==="employers"?"employers":"roles",container=$(type==="employers"?"employer-cards":"role-cards"),p=paths[$("msmPathSelect").value];if(!container||!p)return;
 var cards=Array.from(container.children),key=type==="employers"?$("msmPathSelect").value:p.roleFilter;
 var matching=cards.filter(function(c){return key&&String(type==="employers"?c.dataset.pathways:c.dataset.function).split(/[\s,|]+/).includes(key)});
 cards.forEach(function(c){c.style.display=matching.length&&!matching.includes(c)?"none":""});
 var region=$(id);region.querySelectorAll(".filter-btn,.tab-btn").forEach(function(b){var v=b.getAttribute("onclick")||"";b.classList.toggle("active",matching.length?type==="roles"&&v.includes("'"+key+"'"):v.includes("'all'"))});
 var note=region.querySelector(".msm-v2-filter-note");if(!note){note=node("div","","pilot-advice msm-v2-filter-note");container.parentElement.insertBefore(note,container)}
 note.replaceChildren(node("strong",matching.length?"Showing "+p.name+" matches":"Showing all available cards"),node("p",matching.length?"Use the existing filters to explore other categories.":"No dedicated matching cards are available in this directory yet. Use the pathway profile and related search keywords."));
 var all=node("button","Show all cards","pilot-outline");all.type="button";all.addEventListener("click",function(){cards.forEach(function(c){c.style.display=""});region.querySelectorAll(".filter-btn,.tab-btn").forEach(function(b){b.classList.toggle("active",(b.getAttribute("onclick")||"").includes("'all'"))});note.remove()});note.append(all);
}
function preview(){
 var value=$("msmPathSelect").value,p=paths[value],box=$("msmPathPreview"),apply=$("msmPathApply"),home=$("msmHomePathLabel"),oldRole=roleSelect.value;
 put("wfusb-msm-pathway-v2",value);box.replaceChildren();$("msmPathStatus").textContent="";
 roleSelect.replaceChildren(new Option("Choose a role, or explore first",""));
 var available=p?p.roles:allRoleOrder;
 available.forEach(function(id){var opt=roleOptions.find(function(o){return o.value===id});if(opt)roleSelect.append(new Option(opt.label,opt.value))});
 var saved=get("wfusb-msm-role-v2");if(available.includes(oldRole))roleSelect.value=oldRole;else if(available.includes(saved))roleSelect.value=saved;
 roleSelect.dispatchEvent(new Event("change",{bubbles:true}));
 if(!p){home.textContent="Choose a career interest to connect employers, roles and skills.";box.append(node("p","Compare career paths before choosing an interest. Every resource remains available."),link("pathways","Explore all career paths"));apply.hidden=true;return}
 home.textContent=p.name+" · View your suggested roles, skills and next steps.";box.append(node("h3",p.name));
 var card=main.querySelector('#pathway-cards .employer-card[data-fn="'+value+'"]'),employers=card?Array.from(card.querySelectorAll(".pathway-mini-name")).map(function(n){return n.textContent.trim()}).join(", "):"";
 [["Job titles to research",p.titles],["Priority skills to explore",p.skills],["Employers to research",employers||"See the pathway and employer directory."],["Suggested practice task (illustrative)",p.sample]].forEach(function(row){box.append(node("strong",row[0]),node("p",row[1]))});
 var links=node("div");if(card)links.append(link(card.id,"View pathway profile"));
 links.append(link("employers","Explore matching employers","employers"),link("roles","Explore matching job-title cards","roles"),link("mre-demand-skills","Explore in-demand skills"),link("skills","Build skills through coursework"),link("msm-evidence-lab","Browse practice cases"),link("career-planning-calendar","View recruiting calendar"),link("strategies","Open job search plan"));box.append(links);
 box.append(node("p",p.roles.length?"Choose an optional sourced role below to connect to all four tools. Some pathways have internship-only examples.":"The current sourced role catalog has no dedicated example for this pathway. Use the general skills, practice cases and job-title resources; no unrelated role is substituted.","pilot-small"));
 apply.hidden=!p.plan&&!p.builder;if(apply.hidden)box.append(node("p","No dedicated Job Search Plan or Skill Builder mapping is available for this pathway yet.","pilot-small"));
}
function applyPath(){
 var p=paths[$("msmPathSelect").value];if(!p)return;
 var plan=$("msmPlanTarget"),builder=p.builder?Array.from(document.querySelectorAll("#se-role-grid .se-role-btn")).find(function(b){return (b.getAttribute("onclick")||"").includes("'"+p.builder+"'")}):null;
 var planOK=!!p.plan&&!!plan&&Array.from(plan.options).some(function(o){return o.value===p.plan});
 var changing=(planOK&&plan.value&&plan.value!==p.plan)||(builder&&document.querySelector("#se-role-grid .se-role-btn.selected")&&!builder.classList.contains("selected"));
 if(changing&&!window.confirm("Apply this pathway to the planning tools? Changing existing selections can reset selected skills. Your Work Sample Lab drafts will not be changed.")){$("msmPathStatus").textContent="No tool selections changed.";return}
 if(planOK&&plan.value!==p.plan){plan.value=p.plan;plan.dispatchEvent(new Event("change",{bubbles:true}))}
 if(builder&&!builder.classList.contains("selected"))builder.click();
 var applied=[];if(planOK)applied.push("Job Search Plan");if(builder)applied.push("Skill Builder / coursework evidence");
 $("msmPathStatus").textContent=applied.length?"Applied to "+applied.join(" and ")+". Other tools were not changed.":"No dedicated mappings are available. Use the resources above.";
}
function progress(){
 var items=Array.from(document.querySelectorAll("[data-pilot-check]")),completed=items.filter(function(c){return c.checked}).length;
 $("msmHomeProgress").max=items.length;$("msmHomeProgress").value=completed;$("msmHomeProgressText").textContent=completed+" of "+items.length+" activities completed";
 var next=$("msmHomeNext");next.replaceChildren();var unfinished=items.filter(function(c){return !c.checked}).slice(0,2);
 if(!unfinished.length){next.append(node("p","Review your evidence and next steps with your Career Coach."));return}
 unfinished.forEach(function(c){var a=c.closest("div").querySelector("a");if(a)next.append(a.cloneNode(true))});
}
function prepareCards(){
 [["#pathway-cards>.employer-card","pathway",".employer-name"],["#employer-cards>.employer-card","employer",".employer-name"],["#role-cards>.job-card","job-title",".job-title-text"]].forEach(function(config){
 document.querySelectorAll(config[0]).forEach(function(card){var t=card.querySelector(config[2]);if(!t)return;if(!card.id){var base=config[1]+"-"+normalized(t.textContent).replace(/ /g,"-"),id=base,n=2;while($(id)&&$(id)!==card)id=base+"-"+(n++);card.id=id}
 if(config[1]!=="pathway")return;var children=Array.from(card.children),first=children.findIndex(function(n){return n.classList.contains("pathway-employers")});if(first<0)return;
 var nodes=children.slice(first),d=node("details","","pilot-disclosure msm-v2-pathway-detail"),s=node("summary","See employers, details and resources"),body=node("div","","pilot-disclosure-content");
 card.insertBefore(d,nodes[0]);d.append(s,body);nodes.forEach(function(n){body.append(n)});
 })});
}
function search(){
 var input=$("msmQuickFind"),results=$("msmSearchResults"),status=$("msmSearchStatus"),q=normalized(input.value),tokens=q.split(" ").filter(Boolean);
 results.replaceChildren();if(!q){results.hidden=true;status.textContent="";return}
 var entries=[];Object.keys(names).forEach(function(id){var el=$(id);if(!el||id==="top"||id==="pathway-explorer"||id==="msm-progress-view"||id==="mre-employer-valued-skills"||id==="curriculum")return;entries.push({id:id,title:names[id],alias:aliases[id]||"",body:el.textContent.slice(0,50000),kind:groups[id]?"Resource group":"Resource"})});
 [["#pathway-cards>.employer-card",".employer-name","Career path"],["#employer-cards>.employer-card",".employer-name","Employer"],["#role-cards>.job-card",".job-title-text","Job title"]].forEach(function(c){document.querySelectorAll(c[0]).forEach(function(card){var t=card.querySelector(c[1]);if(t&&card.id)entries.push({id:card.id,title:t.textContent.trim(),alias:"",body:card.textContent,kind:c[2]})})});
 var ranked=entries.map(function(e){var title=normalized(e.title),alias=normalized(e.alias),body=normalized(e.body),all=title+" "+alias+" "+body;if(!tokens.every(function(t){return all.includes(t)}))return null;var score=(title===q?120:title.includes(q)?65:0)+(alias.includes(q)?35:0)+tokens.reduce(function(n,t){return n+(title.includes(t)?12:0)+(alias.includes(t)?6:0)+(body.includes(t)?1:0)},0)+(e.kind==="Resource group"?-3:0);return {entry:e,score:score}}).filter(Boolean).sort(function(a,b){return b.score-a.score});
 results.hidden=false;status.textContent=ranked.length?ranked.length+" matching resources"+(ranked.length>10?" · showing the 10 most relevant":""):"No matches. Try a broader term or explore a career pathway.";
 ranked.slice(0,10).forEach(function(m){var e=m.entry,a=node("a");a.href="#"+e.id;a.append(node("strong",e.title),node("small",e.kind));results.append(a)});
}
function init(){
 if(!$("pathway-explorer")||!$("msmPathSelect"))return;
 Array.from(main.children).filter(function(n){return n.classList.contains("career-coach-callout")}).forEach(function(n){$("skills").append(n)});
 prepareCards();
 main.querySelectorAll(".section-title,.employer-name,.job-title-text").forEach(function(n){if(!n.matches("h1,h2,h3,h4")){n.setAttribute("role","heading");n.setAttribute("aria-level",n.classList.contains("section-title")?"2":"3")}});
 main.querySelectorAll("table").forEach(function(t){if(t.closest(".table-wrap,.pilot-table-wrap"))return;var wrap=node("div","","pilot-table-wrap");t.parentElement.insertBefore(wrap,t);wrap.append(t)});
 var saved=get("wfusb-msm-pathway-v2");if(paths[saved])$("msmPathSelect").value=saved;
 $("msmPathSelect").addEventListener("change",preview);roleSelect.addEventListener("change",function(){put("wfusb-msm-role-v2",roleSelect.value)});
 $("msmPathApply").addEventListener("click",applyPath);preview();progress();recent();
 document.querySelectorAll("[data-pilot-check]").forEach(function(c){c.addEventListener("change",progress)});$("msmPilotReset").addEventListener("click",progress);
 $("msmQuickFind").addEventListener("input",search);$("msmQuickFind").addEventListener("keydown",function(e){if(e.key==="Escape"){this.value="";search()}if(e.key==="Enter"){var first=$("msmSearchResults").querySelector("a");if(first){e.preventDefault();window.msmNavigate(first.hash)}}});
 document.addEventListener("click",function(e){var a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var hash=a.getAttribute("href");if(!hash||hash==="#"||!targetFor(hash))return;if(a.dataset.pathAction)filterForPath(a.dataset.pathAction);if(route(hash,true,true))e.preventDefault()});
 document.addEventListener("click",function(e){var b=e.target.closest("#employers .filter-btn,#roles .tab-btn");if(b){var section=b.closest("#employers,#roles"),note=section.querySelector(".msm-v2-filter-note");if(note)note.remove()}});
 window.addEventListener("hashchange",function(){route(location.hash,false,true)});window.addEventListener("popstate",function(){route(location.hash,false,true)});
 document.documentElement.classList.add("msm-v2-ready");
 route(location.hash||"#pathway-explorer",false,false);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
