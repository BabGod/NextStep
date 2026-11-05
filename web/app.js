'use strict';
(() => {
const D=window.DYS_DATA,STORE='nextstep-dys-demo-v1';
const paths={news:'M4 3h16v18H4zM7 7h10M7 11h4v4H7zM14 11h3m-3 4h3M7 18h10',refresh:'M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 12-2l2 3M4 16l2 3a7 7 0 0 0 12-2',book:'M3 4h7l2 2 2-2h7v16h-7l-2 1-2-1H3zM12 6v15M6 8h3m-3 4h3m6-4h3m-3 4h3',calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h2m4 0h2m-8 4h2',home:'M3 10 12 3l9 7v11h-6v-7H9v7H3z',compass:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18m4 5-2 6-6 2 2-6z',bookmark:'M6 3h12v18l-6-4-6 4z',folder:'M3 6h7l2 3h9v11H3z',people:'M9 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6M3 21v-5a6 6 0 0 1 12 0v5m2-17a3 3 0 0 1 0 6m1 4a5 5 0 0 1 3 5v2',file:'M5 3h9l5 5v13H5zm9 0v6h5M9 13h6m-6 4h6',user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21v-2a8 8 0 0 1 16 0v2',arrow:'M4 12h16m-6-6 6 6-6 6',work:'M3 7h18v13H3zm5 0V3h8v4M3 12h18m-9-2v4',heart:'M12 21 3 12C-3 3 9-1 12 7c3-8 15-4 9 5z',school:'m2 9 10-6 10 6-10 6zm4 3v6l6 3 6-3v-6m4-3v9',phone:'M6 3h12v18H6zm4 15h4',more:'M5 12h.01M12 12h.01M19 12h.01',check:'m5 12 4 4L19 6',question:'M9 8a3 3 0 0 1 6 0c0 2-3 2-3 5m0 4h.01M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20'};
const illustration=window.NEXTSTEP_ART;
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+(paths[k]||paths.compass)+'"/></svg>';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external=(url,label,cls='')=>'<a class="'+cls+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const roles=[
{id:'care-detention',label:"I'm a parent or guardian of a youth in detention",short:'Parent · detention',desc:'Support during their stay, and a plan for what comes next.',icon:'people'},
{id:'care-commitment',label:"I'm a parent or guardian of a youth in commitment",short:'Parent · commitment',desc:'Stay connected and prepare for their return to the community.',icon:'people'},
{id:'youth-detention',label:"I've been released from detention",short:'Youth · detention',desc:'Find everyday support and keep your next steps in one place.',icon:'user'},
{id:'youth-commitment',label:"I've been released from commitment",short:'Youth · commitment',desc:'Build your plan for housing, school, work and life after DYS.',icon:'user'}
];
const topics=[['housing','A place to stay','home'],['essentials','Food & everyday essentials','compass'],['documents','ID & important documents','file'],['school','School, GED & college','school'],['work','Work & training','work'],['health','Health care & coverage','heart'],['counseling','Counseling & recovery','heart'],['transport','Getting around','compass'],['digital','Phone & internet','phone'],['family','Family support','people'],['mentor','An advocate or mentor','people'],['community','Activities & community','compass'],['records','Case records','folder']];
const extras=[['ajo','Aggravated juvenile offender (AJO) information'],['restrictions','Housing, travel or contact restrictions'],['other','Other requirements or questions']];
const barriers=[['transport','Transportation is difficult'],['digital','Limited phone or internet access'],['documents','Missing an ID or important documents'],['access','Accessibility or communication support'],['appointments','Help making appointments'],['language','Information in another language']];
const R=(id,title,org,desc,url,tags,audience,icon,base=0,more={})=>({id,title,org,desc,url,tags,audience,icon,base,...more});
const PACKET_URL='resources/Consequences-of-Adjudication-2019-Edition.pdf';
const resources=[
R('dys-faq','DYS frequently asked questions','Colorado · DYS','A guide for parents during detention: visits, calls, mail, personal items and who to contact. Read DYS’s statewide FAQ and find your facility’s local information.','https://cdhs.colorado.gov/our-services/youth-services/division-of-youth-services-faqs',['family','faq'],'care','question',0,{roles:['care-detention']}),
R("royal-rise","Mentoring during detention & beyond","R.O.Y.A.L. Mentoring Group · Denver","Royal Rise offers mentoring during detention and after release. Ask about support at your youth’s facility and how to make a referral.","https://www.royalforyouth.org/royal-rise",["mentor"],"care","people",5,{roles:["care-detention"]}),
R("halo-youth","Connect with HALO Youth","HALO Youth Reentry · Colorado Springs","Explore pre-release mentoring and ongoing peer support. Ask about your youth’s facility, service area and current openings.","https://haloreentry.com/services",["mentor"],"care","people",5,{roles:["care-detention"]}),
R("yfc-denver","Mentoring with Youth for Christ","Denver Area Youth for Christ","A Christian program offering voluntary mentoring and chaplaincy in youth facilities. Ask about participation at your youth’s center.","https://yfcdenver.org/ministry/juvenile-justice-ministry/",["mentor"],"care","people",5,{roles:["care-detention"]}),
R("friends-youth","Youth mentoring & family advocacy","Friends for Youth · Denver metro","Explore one-to-one mentoring and the Family Advocates and Mentoring (FAM) program. Ask staff about referrals, service area and whether support can begin during your youth’s detention.","https://friendsforyouth.com/programs/",["mentor","family"],"care","people",3,{"roles":["care-detention"]}),
R('adjudication-packet','Consequences of Adjudication','Colorado State Public Defender','Information for youth and caregivers about consequences beyond a juvenile sentence. 2019 edition; laws may have changed since publication.',PACKET_URL,['records'],'all','file',0),
R('checklist','Your transition checklist','OCR · LEAP','Use LEAP’s Transition to Adulthood Checklist to organize practical steps for life after a facility.','https://coloradochildrep.org/download/leap-transition-to-adulthood-checklist/',['documents','school','work','housing','health'],'all','file',8),
R('211','Find help close to home','2-1-1 Colorado','Look for food, housing, transportation and other everyday support in your community.','https://www.211colorado.org/',['housing','essentials','transport','digital','community'],'all','compass',5,{localFinder:true}),
R("dys-family","Stay connected during DYS","Colorado · DYS","Family information, visiting guidance and contacts for a youth’s time in a DYS facility.","https://cdhs.colorado.gov/our-services/youth-services/families-of-youth-services-clients",["family","mentor"],"care","people",1,{"roleOverrides":{"care-detention":{"title":"Family involvement at DYS","desc":"Connect with Family Advisory Councils and parent-led family support groups, including for families of detained youth. Find contacts and family guides in one place.","base":8}}}),
R('dys-centers','Your DYS facility directory','Colorado · DYS','Open the official center directory for current facility contacts and visiting information.',D.facilitySource,['family','mentor','transport'],'all','home',1),
R('ocr-youth','OCR youth resources','OCR · youth resources','Learn about a GAL’s role and find youth resources from the Office of the Child’s Representative.','https://coloradochildrep.org/youth/for-youth/',['mentor','family','records'],'youth','people',3),
R('gal-lists','Find GAL contact information','OCR · appointment lists','Use the official district lists for public contact details. A list does not confirm who is assigned to a case.','https://coloradochildrep.org/attorneys/attorneys-help-center/',['mentor','records'],'all','people',1),
R('coverage','Health coverage & care','Health First Colorado','Find coverage questions, member information and directions for finding a provider or applying.','https://www.healthfirstcolorado.gov/frequently-asked-questions/',['health','counseling','appointments'],'all','heart',1),
R('work','Take a step toward work','Colorado · Labor & Employment','Explore youth training and employment resources, then ask a local workforce center about next steps.','https://cdle.colorado.gov/jobs-training/youth/training-for-youth',['work','school'],'youth','work',1),
R('dys-education','Plan your education transition','Colorado · DYS education','Find DYS education information and use it to start a conversation about school after release.','https://cdhs.colorado.gov/our-services/youth-services/division-of-youth-services-education',['school'],'all','school',1),
R('urban-peak','Youth support in Denver','Urban Peak','Explore housing and other youth services. Ask the provider about age requirements and current availability.','https://www.urbanpeak.org/',['housing','essentials','school','work'],'youth','home',0,{counties:['Denver','Adams','Arapahoe','Jefferson','Broomfield','Douglas']}),
R('dys-records','Ask DYS for records','Colorado · DYS','See the official DYS records request process. DYS and court records are held by different offices.','https://cdhs.colorado.gov/our-services/youth-services/dys-records-requests',['records','documents'],'all','folder'),
R('court-records','Request court documents','Colorado Judicial Branch','Review the official court record request form and the court’s instructions about access and any fees.','https://www.coloradojudicial.gov/recorddocument-request-form',['records','documents'],'all','file'),
R('cpo','Help with a DYS concern','Colorado Child Protection Ombudsman','Find information about raising a concern involving DYS services and how the ombudsman can help.','https://coloradocpo.org/',['family','mentor'],'all','people'),
R('requirements','Find help explaining requirements','OCR · contacts & resources','Start with your GAL, attorney or support team to find information about the requirements you selected.','https://coloradochildrep.org/youth/for-youth/',['ajo','restrictions','other'],'all','people')
];
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const fresh=()=>({id:uid(),nickname:'',role:'',caseCounties:[],caseLabels:[],facilities:[],facilityStatus:{},otherFacility:'',gals:[],galStatus:{},otherGal:'',serviceCounties:[],familyCounties:[],age:'',timing:'',supervision:[],priorities:[],barriers:[],language:'',interests:'',extras:[],saved:[],contacts:[],events:[],messages:[],step:0,ready:false});
let state;
try{state=JSON.parse(localStorage.getItem(STORE)||'null')}catch{}
if(!state||state.version!==1||!Array.isArray(state.profiles)||!state.profiles.length){const p=fresh();state={version:1,active:p.id,profiles:[p]};}
// Keep supported preferences when retired topics are removed. Other profile data is unchanged.
for(const p of state.profiles)p.extras=[...new Set((Array.isArray(p.extras)?p.extras:[]).filter(id=>extras.some(([key])=>key===id)))];
for(const p of state.profiles)if(!Array.isArray(p.contacts))p.contacts=[];
for(const p of state.profiles)if(!Array.isArray(p.events))p.events=[];
// BEGIN_LEGACY_RESOURCE_LINKS: keys identify stored contacts; never navigation targets.
const LEGACY_RESOURCE_LINKS={"https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/betty-k-marler-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/betty-k-marler-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/betty-k-marler-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/gilliam-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/gilliam-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/gilliam-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/gilliam-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/golden-peak-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/lookout-mountain-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/golden-peak-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/lookout-mountain-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/golden-peak-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/lookout-mountain-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/grand-mesa-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/grand-mesa-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/grand-mesa-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/grand-mesa-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/marvin-w-foote-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/marvin-w-foote-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/marvin-w-foote-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/marvin-w-foote-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/platte-valley-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/platte-valley-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/platte-valley-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/platte-valley-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/prairie-vista-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/prairie-vista-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/prairie-vista-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/prairie-vista-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/pueblo-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/pueblo-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/pueblo-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/pueblo-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/rocky-mountain-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/rocky-mountain-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/rocky-mountain-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/spring-creek-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/spring-creek-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/spring-creek-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/spring-creek-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/willow-point-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/willow-point-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/willow-point-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/mount-view-youth-services-center","https://cdhs.colorado.gov/our-services/youth-services/dys-residential-youth-centers/zebulon-pike-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/zebulon-pike-youth-services-center","https://cdhs.nxt-dev.colorado.gov/our-services/youth-services/residential-youth-centers/zebulon-pike-youth-services-center":"https://cdhs.colorado.gov/our-services/youth-services/residential-youth-centers/zebulon-pike-youth-services-center","https://drive.google.com/open?id=0B9eaXW7_92zSZmFzamJHbVNtOGM":"https://drive.google.com/file/d/0B9eaXW7_92zSZmFzamJHbVNtOGM/view"};
// END_LEGACY_RESOURCE_LINKS
for(const p of state.profiles)for(const c of p.contacts){
 for(const key of ['url','sourceUrl'])if(LEGACY_RESOURCE_LINKS[c[key]])c[key]=LEGACY_RESOURCE_LINKS[c[key]];
 if(c.key?.startsWith('facility:')){const f=D.facilities.find(f=>c.key==='facility:'+f.id);if(f){c.url=f.url;c.sourceUrl=f.url;c.linkLabel=f.linkLabel||'Facility contacts & visiting information';if(f.linkNote)c.context=f.linkNote;}}
}
let view=profile().ready?'home':'onboarding',filter='all',search='',editing=false;
let galSearch='',galFilter='all';
const galTopics=()=>window.GAL_RESOURCES||[];
function profile(){return state.profiles.find(p=>p.id===state.active)||state.profiles[0]}
function care(){return profile().role.startsWith('care-')}
// Keep stored choices for route changes; only active choices appear or affect matching.
function priorityTopics(p=profile()){return p.role==='care-detention'?topics.filter(([id])=>id==='mentor'||id==='records'):topics}
function selectedPriorities(p=profile()){const allowed=new Set(priorityTopics(p).map(([id])=>id));return p.priorities.filter(id=>allowed.has(id))}
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));return true;}catch(e){toast('This profile could not be saved. Free some space before closing the demo.');return false;}}
function saveMessageDraft(to,body){
 body=String(body||'').trim();if(!body){toast('Write a message before saving a draft.');return false;}
 const p=profile(),previous=p.messages;p.messages=[{id:uid(),to:String(to||'').trim(),body,date:Date.now()},...previous];
 if(!save()){p.messages=previous;return false;}return true;
}
function toggleSavedResource(id){
 const p=profile(),previous=p.saved;p.saved=previous.includes(id)?previous.filter(value=>value!==id):[...previous,id];
 if(!save()){p.saved=previous;return false;}return true;
}
function toast(s){const t=document.getElementById('toast');t.textContent=s;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),4000)}
function names(ids,collection=D.counties){return ids.map(id=>collection.find(c=>c.id===id)?.name||id)}
function districtIds(){return [...new Set(profile().caseCounties.map(id=>D.counties.find(c=>c.id===id)?.district).filter(Boolean))]}
function labelName(p){return p.nickname||(roles.find(r=>r.id===p.role)?.short||'My resource profile')}
function navigate(v){view=v;search='';filter='all';editing=false;detailId=null;detailReturn=null;history.replaceState({view:v,profileId:profile().id},'',plainUrl());render();scrollTo(0,0);document.querySelector('h1')?.focus({preventScroll:true})}
window.matchMedia('(max-width:900px)').addEventListener('change',()=>{if(document.querySelector('.menu-open'))document.getElementById('close-more')?.click()});
function render(){
 const p=profile(),ids=onboardingSteps();
 if(!ids.includes(p.step)){p.step=ids.find(id=>id>p.step)??ids[0];save();}
 const title=({leap:'LEAP',news:'News','news-detail':'News summary',home:'For you',explore:'Resources',saved:'Saved resources',documents:'Documents',people:'Your people',calendar:'Calendar','gal-resources':'GAL Resources','gal-topic':'GAL reference',records:'Records',profile:'Your profile',onboarding:'Your starting point',resource:'Resource guide','matched-document':'Document library',sources:'About NextStep'})[view];
 document.getElementById('app').innerHTML='<div class="app-shell '+(view==='onboarding'?'is-onboarding':'')+'"><a class="skip-content" href="#content">Skip to content</a>'+sidebar()+'<main class="main"><header class="topbar"><div><span class="topbar-title">'+title+'</span><span class="topbar-profile">'+esc(labelName(p))+'</span></div><div class="topbar-actions"><span class="pill prototype-pill"><i class="dot"></i> Review prototype</span><button class="profile-avatar" data-nav="profile" aria-label="Open my profile">'+icon('user')+'</button></div></header><div class="content '+(view==='home'?'dashboard-content':'')+'" id="content" tabindex="-1">'+(view==='onboarding'?'<section class="onboarding-panel">'+onboarding()+'</section>':page())+'<footer class="footer-note"><span>Prepared for Chris Henderson · A project by Braeden</span><button class="quiet" data-nav="sources">About this demo & sources</button></footer></div></main></div>';
 document.querySelector('h1')?.setAttribute('tabindex','-1');bind();if(view==='documents')loadDocuments();
}
function sidebar(){
 const originView=(view==='resource'||view==='matched-document')?(detailReturn?.view||(view==='matched-document'?'documents':'explore')):view;
 const activeView=originView==='news-detail'?'news':originView==='gal-topic'?'gal-resources':originView;
 const item=([v,i,l])=>'<button data-nav="'+v+'" class="'+(activeView===v?'active':'')+'" '+(activeView===v?'aria-current="page"':'')+'>'+icon(i)+'<span>'+l+'</span></button>';
 return '<aside class="sidebar"><div class="brand"><img class="ocr-wordmark" src="assets/ocr-logo-white.png" alt="Colorado Office of the Child’s Representative"><div class="brand-title">NextStep<small>Youth & family resources</small></div></div><nav class="nav" aria-label="Main navigation"><div class="nav-main">'+[['home','home','For you'],['explore','compass','Resources'],['documents','folder','Documents'],['people','people','People'],['calendar','calendar','Calendar']].map(item).join('')+'</div><button class="mobile-more '+(['news','leap','gal-resources','gal-topic','saved','records','profile'].includes(activeView)?'active':'')+'" id="mobile-more" aria-expanded="false" aria-controls="nav-more" aria-label="More navigation">'+icon('more')+'<span>More</span></button><div class="nav-more" id="nav-more"><div class="more-heading">Your space <button id="close-more" aria-label="Close navigation">×</button></div><div class="nav-secondary">'+[['news','news','News'],['leap','people','LEAP'],['gal-resources','book','GAL Resources'],['saved','bookmark','Saved resources'],['records','file','Get my records'],['profile','user','My profile']].map(item).join('')+'</div><div class="side-bottom"><label for="profile-switch"><small>YOUR RESOURCE PROFILE</small></label><select id="profile-switch" aria-label="Switch profile">'+state.profiles.map(p=>'<option value="'+p.id+'" '+(p.id===state.active?'selected':'')+'>'+esc(labelName(p))+'</option>').join('')+'</select><button id="add-profile">＋ Add a profile</button><p>Selections and files stay with each profile.</p></div></div></nav></aside><button class="menu-scrim" id="menu-scrim" aria-label="Close navigation" tabindex="-1"></button>';
}
const steps=['Starting point','Case counties','DYS facilities','Your GAL','Extra topics','Your community','Age & timing','Your priorities','Making it work','Your profile'];
function onboardingSteps(p=profile()){return steps.map((_,i)=>i).filter(i=>p.role!=='care-detention'||(i!==4&&i!==8))}

function onboarding(){
 const p=profile(),ids=onboardingSteps(),s=p.step,position=ids.indexOf(s);
 const titles=['Let’s find your next step.',care()?'Which counties handled your youth’s cases?':'Which counties handled your cases?',care()?'Where is or was your youth staying?':'Which DYS facilities have you stayed in?',care()?'Who is or was your youth’s GAL?':'Who is or was your GAL?','Would information about additional requirements help?',care()?'Where will your youth need support?':'Where would support be useful?','A little about this stage of life.',care()?'What would help you or your youth first?':'What would you like help with first?','What would make resources easier to use?','Your profile, your choices.'];
 const desc=['Choose a starting point. You can skip any question and change your answers whenever you want.','Choose every county that applies, even when you have more than one case in a county.','Select as many as you need. Suggested regional options come first; all DYS centers remain available.','Choose more than one, look for a name, or add someone who isn’t listed.','Choose topics you want resources about. These answers don’t determine a case status or any requirement.','This can be different from where a case happened. Choose places for support now or after release.','Age and timing help organize resources. No birth date or legal name is needed.','Pick any number. Your dashboard will put these resources closer to the top.','Share only what feels useful. You can return to these questions later.','Nothing here is required. Keep what’s useful, edit anything, or go straight to resources.'];
 return '<div class="eyebrow">A plan around you</div><div class="steps-row" aria-label="Step '+(position+1)+' of '+ids.length+'">'+ids.map((id,i)=>'<span class="step-bar '+(i<=position?'done':'')+'"></span>').join('')+'</div><div class="step-meta"><span>STEP '+String(position+1).padStart(2,'0')+' / '+ids.length+' · '+steps[s]+'</span><span>Every question is optional</span></div><div class="step-title"><div><h1 tabindex="-1">'+titles[s]+'</h1><p>'+desc[s]+'</p></div>'+illustration(s===0?'path':s===2?'home':s===3?'people':'growth')+'</div><div class="step-body">'+stepBody(s)+'</div><div class="step-footer"><button class="quiet" id="back">'+(s?' Back':'Explore first')+'</button><div><button class="quiet" id="skip">'+(s===9?'Finish without more answers':'Skip for now')+'</button><button class="button" id="next">'+(s===9?'See my resources':editing?'Save & return':'Continue')+' '+''+'</button></div></div>'+(s===0?'<div class="note">Start with what you know. A resource profile is a set of preferences, and you don’t need to share a case number or create an account.</div>':'');
}


function stepBody(s){
 const p=profile();
 if(s===0)return '<div class="route-grid">'+roles.map(r=>'<button class="route" data-role="'+r.id+'" aria-pressed="'+(p.role===r.id)+'"><span><h3>'+esc(r.label)+'</h3><p>'+r.desc+'</p></span><span class="check">'+(p.role===r.id?icon('check'):'')+'</span>'+illustration(r.id==='care-detention'?'home':r.id==='care-commitment'?'people':r.id==='youth-detention'?'path':'growth')+'</button>').join('')+'</div>';
 if(s===1)return countyControl('caseCounties')+'<details><summary>More than one case? Add optional labels</summary><p>Use labels you recognize, like “Denver case A.” These don’t need to be case numbers.</p><div class="inline-fields"><label class="field"><span>Case label</span><input id="case-label" maxlength="60" placeholder="A name that helps you remember"></label><button class="button secondary" id="add-case">Add label</button></div><div class="selected-list">'+p.caseLabels.map((l,i)=>'<span class="tag">'+esc(l)+'<button aria-label="Remove '+esc(l)+'" data-remove-case="'+i+'">×</button></span>').join('')+'</div></details>';
 if(s===2)return facilities();
 if(s===3)return gals();
 if(s===4)return '<div class="choice-grid">'+extras.map(([id,l])=>choice('extras',id,l,p.extras.includes(id))).join('')+'</div><div class="note">AJO means aggravated juvenile offender. Each choice is a separate resource topic; choosing one does not imply the others.</div>';
 if(s===5)return countyControl('serviceCounties')+(care()?'<details><summary>Add a different area for caregiver support</summary>'+countyControl('familyCounties',false)+'</details>':'')+'<div class="note">No destination yet? Skip this and start with statewide resources. Your case counties are kept separate.</div>';
 if(s===6)return '<div class="panel"><div class="grid-2">'+field('nickname',care()?'Profile nickname (for this youth)':'Profile nickname','text','How you’d like to label this profile')+field('age',care()?'Youth’s age in years':'Your age in years','number','Optional')+'</div>'+selectField('timing',care()?'What are you preparing for?':'Where are you in the transition?',care()?[['stay','Support during their stay'],['soon','Release expected soon'],['unknown','Release timing is unknown'],['out','My youth is already out']]:[['stay','Still in a facility, planning ahead'],['soon','Leaving soon'],['recent','Released within the past month'],['out','Released longer ago'],['unknown','Not sure']])+'<p style="margin:18px 0 10px">Would supervision resources be useful?</p><div class="choice-grid">'+[['probation','Probation'],['parole','Parole'],['other','Another arrangement']].map(([id,l])=>choice('supervision',id,l,p.supervision.includes(id))).join('')+'</div></div>';
 if(s===7)return '<div class="choice-grid">'+priorityTopics(p).map(([id,l])=>choice('priorities',id,l,p.priorities.includes(id))).join('')+'</div>';
 if(s===8)return '<div class="choice-grid">'+barriers.map(([id,l])=>choice('barriers',id,l,p.barriers.includes(id))).join('')+'</div><div class="grid-2" style="margin-top:24px">'+field('language','Preferred language or communication support','text','Optional')+field('interests','An interest or goal you want to remember','text','Sports, art, a certificate…')+'</div><div class="note">Access needs help highlight useful directories. This English-language demo records language and accessibility preferences, but does not yet translate or verify a provider’s accommodations.</div>';
 return review();
}
function field(k,label,type='text',placeholder=''){return '<label class="field"><span>'+label+'</span><input data-field="'+k+'" type="'+type+'" value="'+esc(profile()[k])+'" placeholder="'+esc(placeholder)+'" '+(type==='number'?'min="0" max="99" step="1"':'maxlength="140"')+'></label>'}
function selectField(k,label,options){return '<label class="field"><span>'+label+'</span><select data-field="'+k+'"><option value="">Skip / not selected</option>'+options.map(([v,l])=>'<option value="'+v+'" '+(profile()[k]===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label>'}
function choice(key,id,label,checked,sub=''){return '<label class="choice"><input type="checkbox" data-multi="'+key+'" value="'+esc(id)+'" '+(checked?'checked':'')+'><span>'+esc(label)+(sub?'<span class="sub">'+esc(sub)+'</span>':'')+'</span></label>'}
function countyControl(k,withMap=true){
 const ids=profile()[k];
 const map=withMap?'<div class="map-wrap"><svg viewBox="0 0 505 380" role="group" aria-label="Choose Colorado counties">'+D.counties.map(c=>'<path class="county '+(ids.includes(c.id)?'selected':'')+'" d="'+c.d+'" role="checkbox" aria-checked="'+ids.includes(c.id)+'" tabindex="0" aria-label="'+c.name+' County, district '+c.district+'" data-map="'+k+'" data-id="'+c.id+'"><title>'+c.name+' · District '+c.district+'</title></path>').join('')+D.counties.filter(c=>c.label).map(c=>'<text class="county-label '+(ids.includes(c.id)?'selected':'')+'" x="'+c.x+'" y="'+c.y+'" text-anchor="middle">'+c.name+'</text>').join('')+'</svg><div class="map-caption"><span>Colorado · all 64 counties</span><span>● Selected</span></div></div>':'';
 return '<div class="'+(withMap?'map-layout':'')+'">'+map+'<div><label class="field search"><span>Search counties</span><input type="search" data-search-list="'+k+'" placeholder="County name"></label><div class="choice-list" data-list="'+k+'">'+D.counties.map(c=>choice(k,c.id,c.name,ids.includes(c.id),'Judicial district '+c.district)).join('')+'</div></div></div><div class="selected-list" data-selections="'+k+'">'+(ids.length?ids.map(id=>'<span class="tag">'+esc(D.counties.find(c=>c.id===id)?.name||id)+'<button aria-label="Remove '+esc(D.counties.find(c=>c.id===id)?.name||id)+'" data-remove="'+k+'" data-id="'+id+'">×</button></span>').join(''):'<small class="muted">No counties selected · you can keep going.</small>')+'</div>';
}
function facilities(){
 const p=profile(),ds=districtIds(),sorted=[...D.facilities].sort((a,b)=>Number(b.districts.some(d=>ds.includes(d)))-Number(a.districts.some(d=>ds.includes(d)))||a.name.localeCompare(b.name));
 return '<label class="field search"><span>Search all DYS facilities</span><input type="search" data-search-list="facilities" placeholder="Facility, city or earlier name"></label><div class="choice-list" data-list="facilities">'+sorted.map(f=>choice('facilities',f.id,f.name,p.facilities.includes(f.id),f.city+' · '+f.type+(f.districts.some(d=>ds.includes(d))?' · Regional option':'')+(f.alias?' · '+f.alias:''))).join('')+'</div>'+p.facilities.map(id=>{const f=D.facilities.find(f=>f.id===id);return '<div class="entry"><div><strong>'+esc(f?.name||id)+'</strong></div>'+statusSelect('facilityStatus',id,f?.name||id,[['','Not sure'],['current','There now'],['former','Stayed before']])+'</div>'}).join('')+'<div style="margin-top:20px">'+field('otherFacility','Another DYS facility or earlier facility name','text','Optional — add names separated by commas')+'</div><p style="font-size:12px">A case district does not determine placement. All centers stay available for current and past stays.</p><div class="source-links">'+external(D.facilitySource,'Official DYS center directory')+'</div>';
}
function statusSelect(k,id,name,options){return '<select aria-label="Status for '+esc(name)+'" data-status="'+k+'" data-id="'+id+'">'+options.map(([v,l])=>'<option value="'+v+'" '+(profile()[k][id]===v?'selected':'')+'>'+l+'</option>').join('')+'</select>'}
function gals(){
 const p=profile(),ds=districtIds(),list=ds.length?D.gals.filter(g=>g.districts.some(d=>ds.includes(d))):D.gals;
 return '<div class="note" style="margin:0 0 18px">Names come from OCR’s public FY2027 appointment lists. These lists don’t confirm a GAL’s assignment to a youth or their availability. Use the official list for contact details and county or conflict restrictions.</div><label class="field search"><span>Search GAL names</span><input type="search" data-search-list="gals" placeholder="Name"></label><label class="choice" style="border:0;padding:0 0 14px"><input type="checkbox" id="all-gals"> Search every district</label><div class="choice-list" data-list="gals">'+D.gals.map(g=>'<div data-district-match="'+list.some(x=>x.id===g.id)+'" '+(!list.some(x=>x.id===g.id)?'hidden':'')+'>'+choice('gals',g.id,g.name,p.gals.includes(g.id),'District'+(g.districts.length>1?'s ':' ')+g.districts.join(', '))+'</div>').join('')+'</div>'+p.gals.map(id=>{const g=D.gals.find(g=>g.id===id);return '<div class="entry"><div><strong>'+esc(g?.name||id)+'</strong></div>'+statusSelect('galStatus',id,g?.name||id,[['','Not sure'],['current','Current'],['former','Former']])+'</div>'}).join('')+field('otherGal','Another GAL or support person','text','Optional name; use commas for more than one')+'<div class="source-links">'+(ds.length?ds.map(d=>external(D.districtSources[d],'District '+d+' appointment list')).join(''):external('https://coloradochildrep.org/attorneys/attorneys-help-center/','OCR appointment lists'))+'</div>';
}
function review(){
 const p=profile(),blocks=[
[0,'Starting point',roles.find(r=>r.id===p.role)?.label],
[1,'Cases',names(p.caseCounties).join(', ')+(p.caseLabels.length?' · '+p.caseLabels.join(', '):'')],
[2,'DYS facilities',names(p.facilities,D.facilities).join(', ')+(p.otherFacility?' · '+p.otherFacility:'')],
[3,'GALs',names(p.gals,D.gals).join(', ')+(p.otherGal?' · '+p.otherGal:'')],
[4,'Additional resource topics',extras.filter(([id])=>p.extras.includes(id)).map(a=>a[1]).join(', ')],
[5,'Resource locations',names(p.serviceCounties).join(', ')+(p.familyCounties.length?' · Caregiver support: '+names(p.familyCounties).join(', '):'')],
[6,'Age & timing',[p.nickname,p.age?('Age '+p.age):'',p.timing?({stay:'Support during stay',soon:'Preparing for release',recent:'Recently released',out:'Already out',unknown:'Timing unknown'}[p.timing]):'',...p.supervision.map(s=>s.charAt(0).toUpperCase()+s.slice(1))].filter(Boolean).join(' · ')],
[7,'Priorities',priorityTopics(p).filter(([id])=>p.priorities.includes(id)).map(a=>a[1]).join(', ')],
[8,'Access & interests',[...barriers.filter(([id])=>p.barriers.includes(id)).map(a=>a[1]),p.language,p.interests].filter(Boolean).join(' · ')]
];
 return '<div class="review-grid">'+blocks.filter(([s])=>onboardingSteps().includes(s)).map(([s,title,value])=>'<div class="review-block"><div><h3>'+title+'</h3><button class="quiet" data-edit="'+s+'">Edit</button></div><p>'+esc(value||'Skipped · you can add this later')+'</p></div>').join('')+'</div>';
}
function page(){
 if(view==='leap')return leapPage();
 if(view==='news')return newsPage();
 if(view==='news-detail')return newsDetailPage();
 if(view==='gal-resources')return galLibraryPage();
 if(view==='gal-topic')return galTopicPage();
 if(view==='calendar')return calendarPage();
 if(view==='resource')return resourcePage();
 if(view==='matched-document')return matchedDocumentPage();
 if(view==='home')return dashboard();
 if(view==='explore'||view==='saved')return explore();
 if(view==='profile')return '<div class="intro"><div><div class="eyebrow">Personal, at your pace</div><h1>My profile</h1><p>Edit any answer. Each youth or caregiver profile keeps its own resources, notes and documents.</p></div><div class="profile-actions"><button class="button secondary" id="export-profile">Export profile</button><button class="button secondary profile-remove" id="remove-profile">Remove profile</button></div></div>'+review()+profileRemovalDialog();
 if(view==='documents')return documentsPage();
 if(view==='people')return peoplePage();
 if(view==='records')return recordsPage();
 return sourcesPage();
}
const detentionParentExcluded=new Set(['ocr-youth','urban-peak','211','checklist','coverage','dys-education','work','requirements']);
function resourceCatalog(p=profile()){
 return resources.filter(r=>(!r.roles||r.roles.includes(p.role))&&(p.role!=='care-detention'||!detentionParentExcluded.has(r.id))).map(r=>({...r,...r.roleOverrides?.[p.role]}));
}
function resourceFilters(){return profile().role==='care-detention'?[['all','All resources'],['family','Family involvement'],['mentor','Advocacy & mentors'],['records','Records']]:[['all','All resources'],['housing','Housing'],['school','School'],['work','Work'],['health','Health'],['family','Family'],['records','Records']]}
function scored(){
 const p=profile(),aud=care()?'care':p.role?'youth':'all',loc=names(p.serviceCounties),wanted=[...selectedPriorities(p),...(p.role==='care-detention'?[]:p.barriers),...(p.role==='care-detention'?[]:p.extras),...(p.supervision.length?['mentor']:[])];
 return resourceCatalog(p).map(r=>{
 const matches=r.tags.filter(t=>wanted.includes(t)),near=r.counties?.some(n=>loc.includes(n))||false;
 const score=r.base+matches.length*10+(r.audience===aud&&aud!=='all'?4:0)+(near?12:0)+(p.timing==='stay'&&r.id==='dys-family'?5:0)+(p.timing==='soon'&&r.id==='checklist'?3:0);
 let reason=matches.length?'Matches your '+(p.extras.some(t=>r.tags.includes(t))?'resource topics':'priorities'):r.audience===aud&&aud!=='all'?(care()?'For parents & guardians':'For young people'):'A place to start';
 if(near)reason='Near your selected community';
 if(r.localFinder&&loc.length)reason='Use the directory to search '+loc.join(', ');
 if(r.id==='dys-family'&&p.timing==='stay')reason='Support during a DYS stay';

 return {...r,score,reason,near};
 }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
}
function resourceCard(r,compact=false){
 const saved=profile().saved.includes(r.id),hasDetail=!!window.RESOURCE_DETAILS[r.id];
 const link=hasDetail?'<a href="#resource/'+r.id+'" data-open-resource="'+r.id+'" class="resource-link" aria-label="View details for '+esc(r.title)+'">View details</a>':'<span class="resource-unavailable">Summary unavailable</span>';
 return '<article class="resource '+(hasDetail?'has-detail':'')+(compact?' resource-compact':'')+'" data-resource="'+r.id+'"><div class="resource-top"><span class="resource-icon">'+icon(r.icon)+'</span><button class="save" data-save="'+r.id+'" aria-label="'+(saved?'Unsave ':'Save ')+esc(r.title)+'" aria-pressed="'+saved+'">'+icon('bookmark')+'</button></div><h3>'+esc(r.title)+'</h3><p>'+esc(r.desc)+'</p><div class="resource-includes">'+resourceIncludes(r.id)+'</div><div class="match '+(r.localFinder&&profile().serviceCounties.length?'local-match':'')+'">'+esc(r.reason)+'</div><div class="resource-bottom"><span class="source">'+esc(r.org)+'</span><div class="resource-actions">'+link+'</div></div></article>';
}
let detailId=null,detailReturn=null;
function plainUrl(){return location.href.split('#')[0]}

function reviewLabel(date){
 const value=String(date||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return value;
 return new Intl.DateTimeFormat('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z'));
}
function galCard(t){
 const number=String(galTopics().findIndex(x=>x.id===t.id)+1).padStart(2,'0');
 return '<article class="gal-card" data-gal-card="'+esc(t.id)+'"><div class="gal-card-top"><span class="gal-number">'+number+'</span><span class="gal-category">'+esc(t.category)+'</span>'+icon('book')+'</div><h2><a href="#gal/'+esc(t.id)+'" data-open-gal="'+esc(t.id)+'">'+esc(t.title)+'</a></h2><p>'+esc(t.summary)+'</p><div class="gal-card-foot"><span>'+t.laws.length+' law excerpt'+(t.laws.length===1?'':'s')+'</span><a href="#gal/'+esc(t.id)+'" data-open-gal="'+esc(t.id)+'" aria-label="Read '+esc(t.title)+'">Read reference '+''+'</a></div></article>';
}
function galResults(){
 const query=galSearch.trim().toLowerCase(),results=galTopics().filter(t=>(galFilter==='all'||t.category===galFilter)&&[t.title,t.summary,t.scope,...t.takeaways,...t.laws.map(l=>l.citation+' '+l.quote)].join(' ').toLowerCase().includes(query));
 return '<div class="results-caption" role="status">'+results.length+' reference'+(results.length===1?'':'s')+'<span>Colorado law & court guidance</span></div>'+(results.length?'<div class="gal-grid">'+results.map(galCard).join('')+'</div>':'<div class="empty"><h2>No references match yet.</h2><p>Try a topic such as records, detention or education, or clear your filters.</p><button class="button secondary" id="clear-gal-search">Show all references</button></div>');
}
function galLibraryPage(){
 return '<section class="gal-library-hero"><div><div class="eyebrow">A shared starting point</div><h1>GAL Resources</h1><p>Clear references for conversations between GALs, young people and families.</p><div class="gal-hero-tags"><span>Understand the role</span><span>Find the law</span><span>Keep a reference</span></div></div><span class="gal-hero-mark" aria-hidden="true">'+icon('book')+'</span></section><div class="gal-library-intro"><p>Choose a topic for a plain-language overview, selected law excerpts, source documents and questions to bring to your team.</p><span>Resource information · not case-specific legal advice</span></div><div class="gal-search-panel"><label class="field search"><span>Search GAL references</span><input id="gal-search" type="search" value="'+esc(galSearch)+'" placeholder="GAL role, detention, records, education…"></label><div class="filter-row gal-filters" aria-label="Reference categories">'+['all',...new Set(galTopics().map(t=>t.category))].map(c=>'<button class="filter '+(galFilter===c?'active':'')+'" data-gal-filter="'+esc(c)+'" aria-pressed="'+(galFilter===c)+'">'+esc(c==='all'?'All references':c)+'</button>').join('')+'</div></div><div id="gal-results">'+galResults()+'</div><p class="gal-library-note">Excerpts are selected passages, not the whole law. Each reference identifies its source and scope. Your GAL or attorney can explain how it applies to your case.</p>';
}
function galTopicPage(){
 const t=galTopics().find(t=>t.id===detailId);if(!t)return '<div class="empty"><h1>Choose a GAL reference.</h1><button class="button" data-nav="gal-resources">GAL Resources</button></div>';
 const number=String(galTopics().indexOf(t)+1).padStart(2,'0');
 const related=(t.related||[]).map(id=>resourceCatalog().find(r=>r.id===id)).filter(Boolean);
 const laws=t.laws.map(l=>'<figure class="law-excerpt"><figcaption><span>Selected law excerpt</span><h3>'+esc(l.citation)+'</h3></figcaption><blockquote>'+esc(l.quote)+'</blockquote>'+(l.note?'<p class="excerpt-context">'+esc(l.note)+'</p>':'')+'<div class="excerpt-source">'+external(l.url,'Read the full source','text-link')+'<span>'+esc(l.edition||'')+'</span></div></figure>').join('');
 return '<article class="resource-detail gal-topic" data-gal-topic="'+esc(t.id)+'"><div class="detail-toolbar"><button class="quiet" id="gal-back"> Back to GAL Resources</button><span class="reference-id">REFERENCE '+number+'</span></div><header class="detail-header"><div class="eyebrow">'+esc(t.category)+'</div><h1>'+esc(t.title)+'</h1><p>'+esc(t.summary)+'</p><div class="detail-guide-label">'+icon('book')+' Colorado legal reference <span>•</span> Reviewed '+esc(reviewLabel(t.reviewed))+'</div></header><nav class="detail-jumps" aria-label="On this reference"><a href="#gal-overview">Overview</a><a href="#gal-law">Law excerpts</a><a href="#gal-documents">Sources & documents</a><a href="#gal-contacts">Contacts</a></nav><div class="law-scope"><span class="eyebrow">Where this applies</span><p>'+esc(t.scope)+'</p></div><div class="detail-layout"><div class="detail-main"><section class="detail-section" id="gal-overview"><h2>What to know</h2><ul class="reference-takeaways">'+t.takeaways.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></section><section class="detail-section" id="gal-law"><h2>From the law</h2><p class="section-hint">Read each excerpt with its full source. Related provisions and case-specific orders may also matter.</p>'+laws+'</section><section class="detail-section reference-questions"><div class="eyebrow">Prepare for a conversation</div><h2>Questions you can ask</h2><ul>'+t.questions.map(q=>'<li>'+esc(q)+'</li>').join('')+'</ul></section><section class="detail-section" id="gal-documents"><h2>Sources & documents</h2><div class="detail-documents">'+(t.documents||[]).map(detailLink).join('')+'</div><div class="source-links">'+t.sources.map(([label,url])=>external(url,esc(label))).join('')+'</div></section>'+(related.length?'<section class="detail-section gal-related"><h2>Related resources for this profile</h2>'+related.map(r=>'<a class="reference-related" href="#resource/'+r.id+'" data-open-resource="'+r.id+'"><span><strong>'+esc(r.title)+'</strong><small>'+esc(r.org)+'</small></span>'+''+'</a>').join('')+'</section>':'')+'</div><aside class="detail-contact" id="gal-contacts" aria-label="Reference contacts"><section class="contact-panel"><div class="eyebrow">Continue the conversation</div><h2>People & contacts</h2><p class="section-hint">Bring questions about your own case to your GAL or attorney.</p><button class="button secondary reference-people" data-nav="people">'+icon('people')+'Open my People</button>'+(t.contacts||[]).map((c,i)=>contactCard(c,'gal-topic:'+t.id+':'+i)).join('')+'</section><section class="reference-share"><span class="eyebrow">Keep or pass it along</span><h2>Share this reference</h2><p>Send the topic title and official sources, or use the title to find it in GAL Resources.</p><button class="button secondary" id="copy-gal-reference">'+icon('file')+'Copy reference</button><button class="quiet" id="download-gal-reference">Download reference (.txt)</button><small>Only this public reference is included. No profile or case information is shared.</small></section></aside></div><footer class="detail-sources"><p>Reviewed '+esc(reviewLabel(t.reviewed))+'. Resource information, not case-specific legal advice.</p></footer></article>';
}
function galReferenceText(t){
 return 'NextStep · GAL Resources\n'+t.title+'\nReviewed '+reviewLabel(t.reviewed)+'\n\n'+t.summary+'\n\nScope: '+t.scope+'\n\n'+t.laws.map(l=>l.citation+'\n“'+l.quote+'”\n'+(l.note?l.note+'\n':'')+l.sourceTitle+'\n'+l.url+'\n'+l.edition).join('\n\n')+'\n\nQuestions to discuss\n'+t.questions.map(q=>'• '+q).join('\n')+'\n\nSource documents\n'+t.sources.map(([name,url])=>name+'\n'+url).join('\n\n')+'\n\nIn the NextStep app, open GAL Resources and search for “'+t.title+'”.\nResource information, not case-specific legal advice.\n';
}
function bindGalResources(){
 document.querySelectorAll('[data-open-gal]').forEach(el=>el.onclick=e=>{e.preventDefault();openGal(el.dataset.openGal)});
 document.querySelectorAll('[data-gal-card]').forEach(el=>el.onclick=e=>{if(!e.target.closest('a,button'))openGal(el.dataset.galCard)});
 const redraw=()=>{document.getElementById('gal-results').innerHTML=galResults();bindGalResources();history.replaceState({...history.state,galSearch,galFilter},'',location.href)};
 const input=document.getElementById('gal-search');if(input)input.oninput=()=>{galSearch=input.value;redraw()};
 document.querySelectorAll('[data-gal-filter]').forEach(el=>el.onclick=()=>{galFilter=el.dataset.galFilter;render();history.replaceState({...history.state,galSearch,galFilter},'',location.href);document.querySelector('[data-gal-filter="'+CSS.escape(galFilter)+'"]')?.focus({preventScroll:true})});
 const clear=document.getElementById('clear-gal-search');if(clear)clear.onclick=()=>{galSearch='';galFilter='all';render();history.replaceState({...history.state,galSearch,galFilter},'',location.href);document.getElementById('gal-search')?.focus()};
 const back=document.getElementById('gal-back');if(back)back.onclick=()=>{if(detailReturn?.profileId===profile().id&&history.state?.detail===detailId)history.back();else navigate('gal-resources')};
 const saveReference=()=>{const t=galTopics().find(t=>t.id===detailId);if(t)download('nextstep-gal-'+t.id+'.txt',galReferenceText(t))};
 const down=document.getElementById('download-gal-reference');if(down)down.onclick=saveReference;
 const copy=document.getElementById('copy-gal-reference');if(copy)copy.onclick=async()=>{
  const t=galTopics().find(t=>t.id===detailId);if(!t)return;
  try{await navigator.clipboard.writeText(galReferenceText(t));toast('Reference and source links copied.');}
  catch{saveReference();toast('Clipboard unavailable. Your reference was downloaded instead.');}
 };
}
function bindDetailJumps(){
 document.querySelectorAll('.detail-jumps a,.skip-content').forEach(el=>el.onclick=e=>{
  e.preventDefault();const target=document.getElementById(el.getAttribute('href').slice(1));if(!target)return;
  target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 });
}


function resourceIncludes(id){
 const d=window.RESOURCE_DETAILS[id];if(!d)return '';
 return '<span>Overview</span>'+((d.contacts||[]).length?'<span>Contacts</span>':'')+((d.links||[]).some(l=>l.pdf||l.offline)?'<span>Documents</span>':'<span>Useful links</span>');
}
function openDetail(kind,id){
 const valid=kind==='news'?!!currentNewsItem(id):kind==='resource'?resourceCatalog().some(r=>r.id===id)&&window.RESOURCE_DETAILS[id]:kind==='document'?matchedDocuments().some(d=>d.id===id):galTopics().some(t=>t.id===id);
 if(!valid)return;
 const previous={view,search,filter,galSearch,galFilter,newsQuery,newsCategory,newsSource,newsLimit,y:scrollY,focus:id,focusType:kind,profileId:profile().id,detail:detailId,returnTo:detailReturn};
 history.replaceState(previous,'',location.href);
 detailReturn=previous;detailId=id;view=kind==='news'?'news-detail':kind==='gal'?'gal-topic':kind==='document'?'matched-document':'resource';
 history.pushState({view,detail:id,returnTo:previous,profileId:profile().id,search,filter,galSearch,galFilter,newsQuery,newsCategory,newsSource,newsLimit},'','#'+kind+'/'+id);
 render();scrollTo(0,0);document.querySelector('h1')?.focus({preventScroll:true});
}
function openResource(id){openDetail('resource',id)}
function openGal(id){openDetail('gal',id)}
function restoreLocation(){
 // Resume a legacy unfinished profile at its next supported onboarding step.
 // A stale history entry must not keep the user on a removed question or summary.
 if(!profile().ready&&!onboardingSteps().includes(profile().step)){detailId=null;detailReturn=null;view='onboarding';history.replaceState(null,'',plainUrl());return;}
 const h=history.state,match=location.hash.match(/^#(resource|document|gal|news)\/([a-z0-9-]+)$/),same=h?.profileId===profile().id;
 if(same){newsQuery=h.newsQuery||'';newsCategory=h.newsCategory||'all';newsSource=h.newsSource||'all';newsLimit=Math.max(12,Number(h.newsLimit)||12);}
 if(match&&((match[1]==='news')||(match[1]==='resource'&&resourceCatalog().some(r=>r.id===match[2])&&window.RESOURCE_DETAILS[match[2]])||(match[1]==='document'&&matchedDocuments().some(d=>d.id===match[2]))||(match[1]==='gal'&&galTopics().some(t=>t.id===match[2])))){
  detailId=match[2];detailReturn=same?(h.returnTo||(h.detail?{...h}:null)):null;view=match[1]==='news'?'news-detail':match[1]==='gal'?'gal-topic':match[1]==='document'?'matched-document':'resource';
  if(same){search=h.search||'';filter=h.filter||'all';galSearch=h.galSearch||'';galFilter=h.galFilter||'all';}
 }else{
  detailId=null;detailReturn=null;
  view=same&&['home','explore','saved','profile','documents','people','calendar','gal-resources','records','sources','news','leap'].includes(h.view)?h.view:profile().ready?'home':'onboarding';
  search=same?h.search||'':'';filter=same?h.filter||'all':'all';galSearch=same?h.galSearch||'':'';galFilter=same?h.galFilter||'all':'all';
  if(match)history.replaceState(null,'',plainUrl());
 }
}
window.addEventListener('popstate',()=>{
 restoreLocation();render();
 if(view==='resource'||view==='matched-document'||view==='gal-topic'||view==='news-detail'){scrollTo(0,0);document.querySelector('h1')?.focus({preventScroll:true});}
 else {const h=history.state;if(h?.profileId===profile().id){scrollTo(0,h.y||0);document.querySelector('[data-open-'+(h.focusType||'resource')+'="'+h.focus+'"]')?.focus({preventScroll:true});}}
});
function returnToResources(){
 if(detailReturn?.profileId===profile().id&&history.state?.detail===detailId)history.back();
 else navigate('explore');
}
function detailLink(item){
 const contactKey=item.contactKey||(item.url===D.facilitySource?'resource:dys-centers:0':'');
 return '<div class="detail-document"><div><span class="document-kind">'+esc(item.kind)+'</span><h3>'+esc(item.title)+'</h3><p>'+esc(item.desc)+'</p></div><div class="document-actions">'+external(item.url,item.pdf?'Open PDF':esc(item.linkLabel||'Open link'),'text-link').replace('<a ', '<a aria-label="Open '+esc(item.title)+'" ')+(item.offline?'<button class="quiet" data-packet-download>Download PDF</button>':'')+(contactKey&&!(view==='resource'&&detailId==='dys-centers'&&contactKey==='resource:dys-centers:0')?contactAddAction(contactKey):'')+'</div></div>';
}
function leapMembers(){return (window.LEAP_DATA?.members||[]).filter(m=>m.listingApproved===true)}
function leapPage(){
 const l=window.LEAP_DATA,c=l.contacts.ocr;
 return '<section class="leap-hero" aria-labelledby="leap-title"><div><div class="eyebrow">Lived Experts Action Panel</div><h1 id="leap-title">Your experience can shape change.</h1><p>'+esc(l.summary)+'</p></div><div class="leap-apply"><h2>Interested in joining?</h2><p>Explore LEAP as a way to use your voice after DYS. Ask OCR about eligibility and the next application period.</p>'+external(l.applicationUrl,'Apply to LEAP','button leap-apply-button')+'<p class="leap-status"><strong>'+esc(l.applicationStatus)+'</strong><br>'+esc(l.applicationNote)+'</p></div></section>'+
 '<section class="leap-about" aria-labelledby="leap-about-title"><div class="section-line"><h2 id="leap-about-title">What the panel does</h2>'+external(l.sourceUrl,'About LEAP at OCR','text-link')+'</div><div class="leap-activities">'+l.activities.map((a,i)=>'<article><span class="leap-step" aria-hidden="true">0'+(i+1)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.text)+'</p></article>').join('')+'</div></section>'+
 '<section class="leap-connect" aria-labelledby="leap-connect-title"><div class="section-line"><h2 id="leap-connect-title">Connect with LEAP</h2></div><p class="leap-connect-intro">Parents, guardians and young people can ask about the panel or request a connection. This list includes members who have chosen to be listed in NextStep.</p><div class="leap-contact-grid"><div class="leap-member-list">'+leapMembers().map(m=>{
 const contact=l.contacts[m.contactId];
 return '<article class="leap-member" data-leap-member="'+esc(m.id)+'"><div class="leap-member-heading"><span class="leap-avatar" aria-hidden="true">'+esc(m.initials)+'</span><div><h3>'+esc(m.name)+'</h3><p>'+esc(m.role)+'</p></div></div><p>'+esc(m.summary)+'</p><div class="leap-member-route"><strong>Connect through OCR</strong><p>For now, ask OCR about connecting with '+esc(m.name.split(' ')[0])+'. The email below goes to OCR, not directly to this member.</p>'+(contact?.email?'<a class="button secondary" href="mailto:'+esc(contact.email)+'?subject='+encodeURIComponent('LEAP connection request: '+m.name)+'">Ask OCR about connecting</a>':'')+'</div></article>';
 }).join('')+'</div><aside class="panel leap-ocr" aria-labelledby="leap-ocr-title"><div class="eyebrow">Program contact</div><h3 id="leap-ocr-title">Questions about LEAP?</h3><p>Contact OCR about joining, upcoming opportunities or a member connection.</p>'+contactFields(c)+contactAddAction('leap:ocr')+'</aside></div><p class="leap-scope">LEAP brings lived experience to advocacy and system improvement. For advice about an individual case, contact the youth’s legal team.</p></section><div class="leap-source">'+external(l.sourceUrl,'Source: OCR’s LEAP page')+'<span>Reviewed '+esc(l.checked)+'</span></div>';
}
function contactFields(c){
 const digits=(c.phone||'').replace(/\D/g,''),tel=digits.length===3?digits:digits.length===10?'+1'+digits:'+'+digits;
 return (c.phone?'<a class="contact-line" href="tel:'+tel+'" aria-label="Call '+esc(c.label||'this contact')+' at '+esc(c.phone)+'">'+esc(c.phone)+'</a>':'')+(c.email?'<a class="contact-line" href="mailto:'+esc(c.email)+'" aria-label="Email '+esc(c.label||'this contact')+' at '+esc(c.email)+'">'+esc(c.email)+'</a>':'')+(c.address?'<p class="contact-address">'+esc(c.address)+'</p>':'')+(c.hours?'<p class="contact-hours">'+esc(c.hours)+'</p>':'')+(c.url?external(c.url,esc(c.linkLabel||'Contact website'),'contact-line'):'');
}
function resolveContact(key){
 const parts=key.split(':');
 if(parts[0]==='leap'){const c=window.LEAP_DATA?.contacts?.[parts[1]];return c?{...c,key}:null;}
 if(parts[0]==='facility'){
  const f=D.facilities.find(f=>f.id===parts[1]);if(!f)return null;
  return {key,label:f.name,url:f.url,linkLabel:f.linkLabel||'Facility contacts & visiting information',sourceUrl:f.url,sourceTitle:f.linkLabel||f.name,context:f.linkNote||(f.type+' · '+f.city)};
 }
 if(parts[0]==='gal-topic'){
  const t=galTopics().find(t=>t.id===parts[1]),c=t?.contacts?.[Number(parts[2])];if(!c)return null;
  return {...c,key,sourceUrl:c.url||t.sources[0]?.[1],sourceTitle:'GAL Resources · '+t.title,context:t.title};
 }
 if(parts[0]!=='resource')return null;
 const r=resources.find(r=>r.id===parts[1]),d=window.RESOURCE_DETAILS?.[parts[1]],c=d?.contacts[Number(parts[2])];
 if(!r||!c)return null;
 return {...c,key,resourceId:r.id,sourceUrl:c.sourceUrl||c.url||d.website||r.url,sourceTitle:r.org,context:r.org};
}
function sameContact(a,b){
 if(a.key===b.key)return true;
 const normal=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
 return normal(a.label)===normal(b.label)&&normal(a.email)===normal(b.email)&&(a.phone||'').replace(/\D/g,'')===(b.phone||'').replace(/\D/g,'')&&((a.email||a.phone)||a.url===b.url);
}
function storedContact(key){const c=resolveContact(key);return c&&profile().contacts.find(saved=>sameContact(saved,c))}
function contactAddAction(key){
 const c=resolveContact(key);if(!c)return '';
 const exists=!!storedContact(key);
 return '<div class="contact-save-actions"><button class="button secondary contact-add" data-add-contact="'+esc(key)+'" aria-label="'+(exists?'Already added: ':'Add to People: ')+esc(c.label)+'" '+(exists?'disabled':'')+'>'+icon('people')+(exists?'Added to People':'Add to People')+'</button>'+(exists?'<button class="quiet" data-nav="people">View in People</button>':'')+'</div>';
}
function contactCard(c,key){
 return '<div class="contact-card"><h3>'+esc(c.label)+'</h3>'+contactFields(c)+contactAddAction(key)+'</div>';
}
function bindContacts(){
 document.querySelectorAll('[data-add-contact]').forEach(el=>el.onclick=()=>{
  const key=el.dataset.addContact,c=resolveContact(key);if(!c)return;
  if(!storedContact(key)){const p=profile(),previous=p.contacts;p.contacts=[...previous,{...c,id:uid(),addedAt:Date.now()}];if(!save()){p.contacts=previous;return;}}
  const y=scrollY;render();scrollTo(0,y);
  document.querySelector('[data-add-contact="'+CSS.escape(key)+'"]')?.parentElement.querySelector('[data-nav]')?.focus({preventScroll:true});
  toast(c.label+' added to People in this profile.');
 });
 document.querySelectorAll('[data-delete-contact]').forEach(el=>el.onclick=()=>{
  const id=el.dataset.deleteContact,c=profile().contacts.find(c=>c.id===id);if(!c)return;
  const previous=profile().contacts;profile().contacts=previous.filter(c=>c.id!==id);if(!save()){profile().contacts=previous;return;}
  const y=scrollY;render();scrollTo(0,y);document.getElementById('resource-people-title')?.focus({preventScroll:true});
  toast(c.label+' removed from People.');
 });
 document.querySelectorAll('[data-plan-contact]').forEach(el=>el.onclick=()=>{pendingCalendarContact=el.dataset.planContact;navigate('calendar')});
}


function faqPage(r){
 const saved=profile().saved.includes(r.id),d=window.RESOURCE_DETAILS[r.id];
 const facilities=profile().facilities.filter(id=>profile().facilityStatus[id]!=='former').map(id=>D.facilities.find(f=>f.id===id)).filter(Boolean);
 const local=facilities.length?facilities.map(f=>({title:f.name,url:f.url,contactKey:'facility:'+f.id,linkLabel:f.linkLabel,kind:'Your selected facility',desc:f.linkNote||'Contacts, visiting information and local procedures.'})):[{title:'Find your youth’s facility',url:D.facilitySource,kind:'DYS center directory',desc:'Choose a center to find its contact and visiting information.'}];
 return '<article class="resource-detail faq-detail" data-detail="dys-faq"><div class="detail-toolbar"><button class="quiet" id="resource-back"> Back to '+(detailReturn?.view==='home'?'your dashboard':detailReturn?.view==='saved'?'saved resources':'resources')+'</button><button class="button secondary detail-save" data-save="dys-faq" aria-pressed="'+saved+'" aria-label="'+(saved?'Remove FAQ from saved resources':'Save FAQ resource')+'">'+icon('bookmark')+(saved?'Saved to this profile':'Save resource')+'</button></div><header class="detail-header"><div class="eyebrow">Colorado Division of Youth Services</div><h1 tabindex="-1">DYS frequently asked questions</h1><p>A starting point for parents during detention. Find answers about daily life, staying in touch and who to contact.</p><div class="faq-source-action">'+external(r.url,'Read the full DYS FAQ','button detail-website')+'<span>Official DYS webpage · opens online</span></div></header><dl class="detail-facts"><div><dt>For</dt><dd>Parents during detention</dd></div><div><dt>Scope</dt><dd>Statewide DYS guidance</dd></div><div><dt>Format</dt><dd>Official webpage · online</dd></div></dl><div class="detail-layout"><div class="detail-main"><section class="detail-section faq-questions"><h2>Common questions</h2><p class="section-hint">A brief guide to DYS’s FAQ. Your youth’s center can explain its local procedures.</p>'+d.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</section></div><aside class="detail-contact" aria-label="Facility information"><section class="contact-panel"><div class="eyebrow">For your youth’s stay</div><h2>Your facility information</h2><p class="section-hint">Local visiting hours and rules come from the center. Use its current page before planning a visit.</p><div class="detail-documents">'+local.map(detailLink).join('')+'</div><button class="quiet" data-nav="documents">'+icon('folder')+'Handbook & GAL directories</button></section></aside></div><footer class="detail-sources"><p>Guide reviewed September 26, 2026. DYS publishes the full FAQ as a webpage; no separate facility FAQ PDF was found.</p><div class="source-links">'+external(r.url,'Official DYS FAQ source')+'</div></footer></article>';
}


function resourcePage(){
 const r=resourceCatalog().find(r=>r.id===detailId),d=window.RESOURCE_DETAILS[detailId];
 if(!r||!d)return '<div class="empty"><h1>Choose a resource for this profile.</h1><button class="button" data-nav="explore">Explore resources</button></div>';
 if(r.id==='dys-faq')return faqPage(r);
 const saved=profile().saved.includes(r.id);
 const related=r.id==='dys-faq'?profile().facilities.filter(id=>profile().facilityStatus[id]!=='former').map(id=>D.facilities.find(f=>f.id===id)).filter(Boolean).map(f=>({title:f.name,url:f.url,contactKey:'facility:'+f.id,linkLabel:f.linkLabel,kind:'Your selected facility',desc:f.linkNote||'Check this center’s contacts, visitation guidance and local procedures.'})):r.id==='gal-lists'?districtIds().map(n=>({title:'District '+n+' appointment list',url:D.districtSources[n],kind:'OCR · FY2027 · PDF',desc:'Public attorney contact details for a selected case district.',pdf:true})):r.id==='dys-centers'?profile().facilities.map(id=>D.facilities.find(f=>f.id===id)).filter(Boolean).map(f=>({title:f.name,url:f.url,contactKey:'facility:'+f.id,linkLabel:f.linkLabel,kind:f.type+' · '+f.city,desc:f.linkNote||'Current contacts and guidance from this center’s official page.'})):[];
 return '<article class="resource-detail" data-detail="'+r.id+'"><div class="detail-toolbar"><button class="quiet" id="resource-back"> Back to '+(detailReturn?.view==='saved'?'saved resources':detailReturn?.view==='home'?'your dashboard':detailReturn?.view==='gal-topic'?'GAL reference':'resources')+'</button><button class="button secondary detail-save" data-save="'+r.id+'" aria-pressed="'+saved+'">'+icon('bookmark')+(saved?'Saved to this profile':'Save resource')+'</button></div><header class="detail-header"><div class="eyebrow">'+esc(r.org)+'</div><h1 tabindex="-1">'+esc(r.title)+'</h1><p>'+esc(r.desc)+'</p><div class="detail-guide-label">'+icon('compass')+' Resource guide <span>•</span> Overview, documents & connections</div></header><nav class="detail-jumps" aria-label="On this resource"><a href="#resource-overview">Overview</a><a href="#resource-documents">Documents & links</a><a href="#resource-contacts">Contacts</a></nav><dl class="detail-facts">'+d.facts.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl><div class="detail-layout"><div class="detail-main"><section class="detail-section" id="resource-overview"><h2>At a glance</h2>'+d.summary.map(p=>'<p>'+esc(p)+'</p>').join('')+'</section>'+(d.faq?'<section class="detail-section faq-questions"><h2>Common questions during detention</h2><p class="section-hint">A brief guide to the topics on DYS’s FAQ page.</p>'+d.faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'<div class="faq-source-action">'+external(r.url,'Read the full DYS FAQ','button')+'<span>Official DYS webpage · opens online</span></div></section>':'')+'<section class="detail-section next-step"><span class="eyebrow">A place to begin</span><h2>How to get started</h2><p>'+esc(d.start)+'</p></section>'+(related.length?'<section class="detail-section"><h2>'+(r.id==='dys-faq'?'Your facilities · local information':'From your profile')+'</h2><div class="detail-documents">'+related.map(detailLink).join('')+'</div></section>':'')+'<section class="detail-section" id="resource-documents"><h2>Documents & useful links</h2><p class="section-hint">Open documents and forms here. Online links open a new tab; PDF viewers offer download controls.</p><div class="detail-documents">'+d.links.map(detailLink).join('')+'</div></section></div><aside class="detail-contact" id="resource-contacts" aria-label="Contact information"><div class="contact-panel"><div class="eyebrow">Make a connection</div><h2>Contact information</h2>'+d.contacts.map((c,i)=>contactCard(c,'resource:'+r.id+':'+i)).join('')+external(d.website||r.url,'Visit resource website','button detail-website')+'<p class="contact-footnote">Use the provider’s current page to check availability and contact details.</p></div></aside></div><footer class="detail-sources"><p>Snapshot reviewed '+esc(reviewLabel(d.reviewed||'2026-09-26'))+' · Resource information</p><div class="source-links">'+d.sources.map(([title,url])=>external(url,esc(title))).join('')+'</div></footer></article>';
}


function matchedDocuments(p=profile()){
 if(p.role!=='care-detention')return [];
 const catalog=window.MATCHED_DOCUMENT_DATA,grouped=new Map();
 for(const id of [...new Set(p.facilities)]){
  if(p.facilityStatus[id]==='former')continue;
  const f=D.facilities.find(x=>x.id===id),mapping=catalog.facilities[id],doc=catalog.documents[mapping?.documentId];
  if(!f||!doc)continue;
  if(!grouped.has(doc.id))grouped.set(doc.id,{...doc,facilities:[],counties:[]});
  grouped.get(doc.id).facilities.push({...f,status:p.facilityStatus[id]||''});
 }
 const countyList=[...new Set(p.caseCounties)].map(id=>D.counties.find(c=>c.id===id)).filter(Boolean);
 for(const district of [...new Set(countyList.map(c=>c.district))].sort((a,b)=>a-b)){
  const doc=catalog.documents[catalog.districts[district]];if(!doc)continue;
  grouped.set(doc.id,{...doc,facilities:[],counties:countyList.filter(c=>c.district===district)});
 }
 return [...grouped.values()];
}
function documentMatchText(doc){
 return doc.kind==='handbook'?'Linked by '+doc.facilities.map(f=>f.name.replace(' Youth Services Center','')).join(', '):'Case '+(doc.counties.length===1?'county: ':'counties: ')+doc.counties.map(c=>c.name).join(', ');
}
function matchedDocumentCard(doc){
 return '<article class="matched-document" data-matched-document="'+doc.id+'"><img class="matched-thumb" src="'+esc(doc.preview)+'" alt="" loading="lazy"><div class="matched-copy"><span class="document-kind">'+esc(doc.edition)+' · '+doc.pages+' pages · Offline PDF</span><h3><a href="#document/'+doc.id+'" data-open-document="'+doc.id+'">'+esc(doc.title)+'</a></h3><p>'+esc(documentMatchText(doc))+'</p><div class="matched-actions"><a class="text-link" href="#document/'+doc.id+'" data-open-document="'+doc.id+'" aria-label="View '+esc(doc.title)+'">View document</a><button class="quiet" data-download-document="'+doc.id+'" aria-label="Download '+esc(doc.title)+'">Download PDF</button></div></div></article>';
}
function matchedDocumentsSection(){
 if(profile().role!=='care-detention')return '';
 const docs=matchedDocuments(),hasBook=docs.some(d=>d.kind==='handbook'),hasList=docs.some(d=>d.kind==='directory');
 return '<section class="matched-section" aria-label="Documents for your youth"><div class="section-line"><div><div class="eyebrow">Added from your profile</div><h2>Documents for your youth</h2></div></div><p class="matched-intro">Your facility handbook and OCR GAL contact directories, gathered automatically from your selections.</p><div class="matched-grid">'+docs.map(matchedDocumentCard).join('')+'</div>'+(!hasBook||!hasList?'<div class="matched-missing">'+(!hasBook?'<p>Choose a facility where your youth is staying to add its published youth handbook. <button class="quiet" data-edit="2">Choose facilities</button></p>':'')+(!hasList?'<p>Choose the case counties to add the matching OCR district directories. <button class="quiet" data-edit="1">Choose case counties</button></p>':'')+'</div>':'')+(profile().otherFacility?'<p class="matched-footnote">A facility entered by name needs to be matched to the directory. '+external(D.facilitySource,'Find its official page')+'</p>':'')+'<p class="matched-footnote">These documents follow this profile. Facilities marked “Stayed before” are excluded; unspecified facility status uses your selection. Case counties determine the OCR lists.</p></section>';
}
function openDocument(id){openDetail('document',id)}
function matchedDocumentPage(){
 const doc=matchedDocuments().find(d=>d.id===detailId);
 if(!doc)return '<div class="empty"><h1>This document no longer matches this profile.</h1><button class="button" data-nav="documents">View my documents</button></div>';
 const handbook=doc.kind==='handbook',back=detailReturn?.view==='home'?'your dashboard':detailReturn?.view==='explore'?'resources':'my documents';
 const context=handbook?'<h2>Matched facilities</h2>'+doc.facilities.map(f=>'<div class="contact-card"><h3>'+esc(f.name)+'</h3><p>'+(f.status==='current'?'There now':'Selected facility · status not specified')+'</p>'+(f.linkNote?'<p>'+esc(f.linkNote)+'</p>':'')+external(f.url,esc(f.linkLabel||'Official facility page'),'contact-line')+contactAddAction('facility:'+f.id)+'</div>').join(''):'<h2>Matched case counties</h2><p>'+esc(doc.counties.map(c=>c.name).join(', '))+'</p><p>Judicial district '+doc.district+'</p>';
 const selectedGals=handbook?[]:D.gals.filter(g=>profile().gals.includes(g.id)&&g.districts.includes(doc.district));
 const intro=handbook?'The youth handbook linked from your selected facilities’ official DYS pages. These centers currently share the same published handbook, so it is included once.':'The original OCR appointment eligibility list for this case district, including attorney names, addresses, phone numbers and email contacts.';
 return '<article class="resource-detail matched-document-detail" data-document-detail="'+doc.id+'"><div class="detail-toolbar"><button class="quiet" id="document-back"> Back to '+back+'</button><span class="pill">Automatically added</span></div><header class="detail-header"><div class="eyebrow">'+esc(doc.publisher)+'</div><h1 tabindex="-1">'+esc(doc.title)+'</h1><p>'+intro+'</p></header><dl class="detail-facts"><div><dt>Edition</dt><dd>'+esc(doc.edition)+'</dd></div><div><dt>Document</dt><dd>'+doc.pages+' pages · PDF</dd></div><div><dt>Available</dt><dd>Open & download PDF</dd></div></dl><div class="detail-layout"><div class="detail-main"><section class="detail-section"><h2>'+(handbook?'About this handbook':'The GAL contact directory')+'</h2><p>'+(handbook?'Information for youth about rights and responsibilities, daily life, visits, calls, education and asking for support. This is the published DYS youth handbook; ask the center for any local rules or newer supplements.':'The full directory is preserved, including case-type sections and appointment restrictions. A listing does not confirm that an attorney is assigned to your youth’s case.')+'</p>'+(selectedGals.length?'<p>GAL names you selected in this district: <strong>'+esc(selectedGals.map(g=>g.name).join('; '))+'</strong>.</p>':'')+'<div class="document-primary-actions">'+external(doc.file,'Open full PDF','button')+'<button class="button secondary" data-download-document="'+doc.id+'">Download PDF</button></div><p class="section-hint">Original document · '+esc(doc.edition)+' · Source checked '+esc(window.MATCHED_DOCUMENT_DATA.checked)+'. The provider’s current copy is linked below.</p></section><section class="document-preview" aria-label="First-page preview"><div class="preview-caption"><span>Document preview</span><span>Page 1 of '+doc.pages+'</span></div><a href="'+esc(doc.file)+'" target="_blank" rel="noopener noreferrer" aria-label="Open the full '+esc(doc.title)+'"><img src="'+esc(doc.preview)+'" alt="First page of '+esc(doc.title)+'"></a></section></div><aside class="detail-contact" aria-label="Profile match"><div class="contact-panel"><div class="eyebrow">Why this is here</div>'+context+(!handbook?selectedGals.map(g=>'<div class="contact-card"><h3>'+esc(g.name)+'</h3>'+(window.GAL_CONTACT_DATA?.contacts[g.id]?.entries||[]).map(c=>contactFields({...c,label:g.name})).join('')+'<button class="quiet" data-nav="people">View in People</button></div>').join(''):'')+'<button class="quiet" data-edit="'+(handbook?2:1)+'">Edit '+(handbook?'facilities':'case counties')+'</button>'+external(doc.source,'Current source document','button detail-website')+'<p class="contact-footnote">The original PDF is included in this demo. Check with the provider for changes after the edition date.</p></div></aside></div></article>';
}
async function downloadMatchedDocument(id,button){
 const doc=matchedDocuments().find(d=>d.id===id);if(!doc)return;
 try{downloadUrl(doc.file,doc.file.split('/').pop());toast('PDF download requested. You can also use Open full PDF.');}
 catch{toast('The PDF could not be downloaded. Try Open full PDF or the source document.');}
}

function bindMatchedDocuments(){
 document.querySelectorAll('[data-open-document]').forEach(el=>el.onclick=e=>{e.preventDefault();openDocument(el.dataset.openDocument)});
 document.querySelectorAll('[data-download-document]').forEach(el=>el.onclick=()=>downloadMatchedDocument(el.dataset.downloadDocument,el));
 const back=document.getElementById('document-back');if(back)back.onclick=()=>{if(detailReturn?.profileId===profile().id&&history.state?.detail===detailId)history.back();else navigate('documents')};
}


function documentHub(){
 const docs=matchedDocuments(),book=docs.find(d=>d.kind==='handbook'),directories=docs.filter(d=>d.kind==='directory');
 return '<section class="document-hub" aria-label="Documents for your youth"><div class="hub-heading"><span class="hub-icon">'+icon('folder')+'</span><span class="eyebrow">Gathered for your youth</span><span class="count-badge">'+docs.length+'</span></div><h2>Your document library</h2><p>Handbooks and GAL directories, matched to your profile.</p><div class="hub-items">'+(book?'<a href="#document/'+book.id+'" data-open-document="'+book.id+'" class="hub-item">'+icon('file')+'<span><strong>Youth handbook</strong><small>'+esc(book.facilities.map(f=>f.name.replace(' Youth Services Center','')).join(', '))+'</small></span>'+''+'</a>':'<button class="hub-item" data-edit="2">'+icon('file')+'<span><strong>Add your youth’s facility</strong><small>Find the published youth handbook</small></span>'+''+'</button>')+(directories.length?'<button class="hub-item" data-nav="documents">'+icon('people')+'<span><strong>GAL contact directories</strong><small>'+directories.length+' case district'+(directories.length===1?'':'s')+' · Offline PDFs</small></span>'+''+'</button>':'<button class="hub-item" data-edit="1">'+icon('people')+'<span><strong>Add the case counties</strong><small>Find the OCR GAL contact directories</small></span>'+''+'</button>')+'</div><button class="quiet hub-all" data-nav="documents">Open all documents '+''+'</button></section>';
}
function faqFeature(){
 return '<section class="faq-feature" aria-label="DYS frequently asked questions"><div class="feature-top"><span class="feature-icon">'+icon('question')+'</span><span class="eyebrow">For parents during detention</span><span class="feature-label">DYS guide</span></div><h2>Questions about<br>your youth’s stay?</h2><p>Start with DYS’s frequently asked questions about visits, calls, mail and everyday life.</p><div class="faq-topic-pills"><span>Visits & calls</span><span>Mail & belongings</span><span>Who to contact</span></div><a href="#resource/dys-faq" data-open-resource="dys-faq" class="button">Explore the DYS FAQ '+''+'</a><small>Statewide guidance · local rules vary by facility</small></section>';
}
function dashboard(){
 const p=profile(),parent=p.role==='care-detention',top=scored().filter(r=>r.id!=='dys-faq'&&(!r.counties||r.near)).slice(0,3);
 const heading=p.nickname?'Here for '+esc(p.nickname)+'.':parent?'Here for your family.':'Your next step starts here.';
 return '<section class="hero"><div><div class="eyebrow">'+(care()?'Connection through every step':'Your pace. Your path.')+'</div><h1>'+heading+'</h1><p>'+(parent?'Clear information. The right contacts. A place to keep it together.':'Resources and connections for the things that matter to you.')+'</p></div>'+illustration('path')+'</section>'+(parent?'<div class="dashboard-focus">'+faqFeature()+documentHub()+'</div>':'<div class="quick-grid dashboard-shortcuts">'+[['explore','compass','Find resources','Start with what you need'],['documents','folder','My documents','Your files in one place'],['people','people','My people','Keep your connections close']].map(([v,i,l,s])=>'<button class="quick" data-nav="'+v+'">'+icon(i)+'<span><strong>'+l+'</strong><small>'+s+'</small></span>'+''+'</button>').join('')+'</div>')+'<section class="dashboard-recommendations"><div class="section-line"><div><div class="eyebrow">Selected for this profile</div><h2>'+(parent?'Support worth exploring':'A few places to begin')+'</h2></div><button class="quiet" data-nav="explore">View all resources '+''+'</button></div><div class="resource-grid">'+top.map(r=>resourceCard(r,true)).join('')+'</div><div class="priority-note"><span class="priority-summary">'+(selectedPriorities(p).length?selectedPriorities(p).slice(0,3).map(id=>'<span data-priority="'+id+'">'+esc(topics.find(t=>t[0]===id)?.[1])+'</span>').join(''):'<span data-priority="">A statewide starting point</span>')+'</span><button class="quiet" data-edit="7">Edit your priorities</button></div></section>';
}

function explore(){const saved=view==='saved',parent=profile().role==='care-detention';if(!resourceFilters().some(([id])=>id===filter))filter='all';return '<div class="intro"><div><div class="eyebrow">'+(saved?'Keep what matters':'Find your kind of support')+'</div><h1>'+(saved?'Saved resources':'Explore resources')+'</h1><p>'+(saved?'Your own short list, ready when you need it.':parent?'Family involvement, advocacy, youth mentoring and case records for parents and guardians of detained youth.':'Browse every resource or narrow it to what would help today.')+'</p></div>'+(!saved?'<button class="button secondary" data-nav="saved">'+icon('bookmark')+'Saved resources</button>':'')+'</div>'+(!saved&&parent?'<div class="library-shortcut"><span>'+icon('folder')+' Your matched handbooks and GAL directories are in Documents.</span><button class="quiet" data-nav="documents">Open library</button></div>':'')+'<label class="field search"><span>Search resources</span><input id="resource-search" type="search" value="'+esc(search)+'" placeholder="'+(parent?'FAQs, groups, mentors, records…':'Housing, school, records…')+'"></label><div class="filter-row">'+resourceFilters().map(([id,l])=>'<button class="filter '+(filter===id?'active':'')+'" data-filter="'+id+'">'+l+'</button>').join('')+'</div><div id="resource-results">'+resourceResults()+'</div>'}
function resourceResults(){
 const results=scored().filter(r=>(view!=='saved'||profile().saved.includes(r.id))&&(filter==='all'||r.tags.includes(filter))&&(r.title+' '+r.desc+' '+r.org+' '+r.tags.join(' ')).toLowerCase().includes(search.toLowerCase()));
 return results.length?'<div class="results-caption" role="status">'+results.length+' resource'+(results.length===1?'':'s')+' <span>Open a guide for details and contacts</span></div><div class="resource-grid">'+results.map(r=>resourceCard(r)).join('')+'</div>':'<div class="empty"><h3>'+(view==='saved'?'No saved resources here yet.':'No matching resources.')+'</h3><p>'+(view==='saved'?'Tap the bookmark on any resource to keep it in this profile.':'Try another search or choose All resources.')+'</p><button class="button secondary" data-nav="explore">Explore resources</button></div>';
}


function documentsPage(){return '<div class="intro"><div><div class="eyebrow">A place for important things</div><h1>My documents</h1><p>Save a file to this profile, give it a category, and download it again when you need it.</p></div></div>'+matchedDocumentsSection()+'<div class="note warm" style="margin:0 0 22px">Try this demo with sample documents. Files are stored in this browser on this device and do not sync or back up automatically. This is not yet a secure production document vault or a backup service.</div><div class="panel"><div class="grid-2"><label class="field"><span>Choose a file · up to 10 MB</span><input id="document-file" type="file"></label><label class="field"><span>File category</span><select id="document-category"><option>Important document</option><option>ID or personal records</option><option>School or work</option><option>DYS or court</option><option>Health information</option><option>Other</option></select></label></div><button class="button" id="upload-document">Save document locally</button><p class="warning" id="document-error" role="alert"></p><div id="document-list" class="document-list" aria-live="polite"><p>Loading this profile’s documents…</p></div></div>'}
const F=window.NEXTSTEP_FORMATS;
let pendingCalendarContact=null;
function calendarContacts(){const p=profile();return [...p.gals.map(id=>'gal:'+id),...p.contacts.map(c=>'saved:'+c.id),...(p.otherGal?['manual:other']:[])].map(key=>{const c=contactExportData(key);return c?{key,label:c.label}:null}).filter(Boolean)}
function contactDateButton(key){return '<button class="quiet" data-plan-contact="'+esc(key)+'">Plan a date</button>'}
function calendarContactFields(key,old){const c=calendarContacts().find(c=>c.key===key);return {contactKey:c?.key||(key===old?.contactKey?key:''),contactName:c?.label||(key===old?.contactKey?old.contactName:'')||''}}

function calendarToday(){const parts=new Intl.DateTimeFormat('en-US',{timeZone:F.ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()),p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}
let calendarMonth=calendarToday().slice(0,7),calendarDay=null,calendarAll=false,calendarUndo=null;
const calendarKinds=['Court date','Facility visit','GAL / advocate meeting','Appointment','School / work','Other'];
function calendarLabel(date,options={month:'long',day:'numeric',year:'numeric'}){return new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...options}).format(new Date(date+'T12:00:00Z'))}
function calendarTime(t){const [h,m]=t.split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+' '+(h>=12?'PM':'AM')}
function eventTiming(e){
 const range=e.startDate===e.endDate?'': ' – '+calendarLabel(e.endDate,{month:'short',day:'numeric',...(e.startDate.slice(0,4)!==e.endDate.slice(0,4)?{year:'numeric'}:{})});
 return calendarLabel(e.startDate,{month:'short',day:'numeric',year:'numeric'})+range+' · '+(e.allDay?'All day':calendarTime(e.startTime)+' – '+calendarTime(e.endTime)+' Mountain');
}
function eventCard(e){
 return '<article class="calendar-event" data-event="'+esc(e.id)+'"><div class="event-date"><strong>'+Number(e.startDate.slice(8))+'</strong><span>'+calendarLabel(e.startDate,{month:'short'})+'</span></div><div class="event-body"><span class="person-type">'+esc(e.category)+'</span><h3>'+esc(e.title)+'</h3><p class="event-time">'+esc(eventTiming(e))+'</p>'+(e.contactName?'<p class="event-contact">With '+esc(e.contactName)+'</p>':'')+(e.location?'<p class="event-location">'+esc(e.location)+'</p>':'')+(e.notes?'<p class="event-notes">'+esc(e.notes)+'</p>':'')+(e.reminderMinutes!==null?'<small class="event-reminder">Calendar reminder · '+({15:'15 minutes',60:'1 hour',1440:'1 day',10080:'1 week'}[e.reminderMinutes])+' before</small>':'')+'<div class="event-actions"><button class="quiet" data-edit-event="'+esc(e.id)+'" aria-label="Edit '+esc(e.title)+'">Edit</button><button class="quiet" data-remove-event="'+esc(e.id)+'" aria-label="Remove '+esc(e.title)+'">Remove</button></div><details class="event-share"><summary>Use in my calendar</summary><div class="event-share-options"><a class="button secondary" target="_blank" rel="noopener noreferrer" href="'+esc(F.googleUrl(e))+'" aria-label="Review '+esc(e.title)+' in Google Calendar">Google Calendar</a><button class="button secondary" data-export-event="'+esc(e.id)+'">Download .ics</button><button class="button secondary" data-share-event="'+esc(e.id)+'">Share calendar file</button></div><p>Review and save a copy in your calendar. This does not invite the contact or sync later changes.</p></details></div></article>';
}
function calendarPage(){
 const p=profile(),events=p.events,[year,month]=calendarMonth.split('-').map(Number),first=new Date(Date.UTC(year,month-1,1)),start=new Date(first);start.setUTCDate(1-first.getUTCDay());
 const today=calendarToday(),days=[];
 for(let i=0;i<42;i++){const d=new Date(start);d.setUTCDate(start.getUTCDate()+i);const value=d.toISOString().slice(0,10),n=events.filter(e=>e.startDate<=value&&e.endDate>=value).length,selected=value===calendarDay;
  days.push('<button class="calendar-day '+(value.slice(0,7)!==calendarMonth?'outside-month ':'')+(value===today?'is-today ':'')+(selected?'selected':'')+'" data-calendar-day="'+value+'" aria-pressed="'+selected+'" '+(value===today?'aria-current="date"':'')+' aria-label="'+esc(calendarLabel(value,{weekday:'long',month:'long',day:'numeric',year:'numeric'}))+(n?', '+n+' saved event'+(n===1?'':'s'):'')+'"><span>'+d.getUTCDate()+'</span><i '+(!n?'class="no-event"':'')+' aria-hidden="true"></i></button>');
 }
 const last=new Date(Date.UTC(year,month,0)).toISOString().slice(0,10),from=calendarDay||calendarMonth+'-01',until=calendarDay||last;
 const shown=events.filter(e=>calendarAll||e.startDate<=until&&e.endDate>=from).slice().sort((a,b)=>a.startDate.localeCompare(b.startDate)||(a.startTime||'').localeCompare(b.startTime||'')||a.title.localeCompare(b.title));
 const title=calendarAll?'All saved dates':calendarDay?calendarLabel(calendarDay,{weekday:'long',month:'short',day:'numeric'}):'Dates this month';
 return '<div class="intro calendar-intro"><div><div class="eyebrow">Make room for what matters</div><h1>My calendar</h1><p>Visits, meetings and important dates, together in this profile.</p></div><button class="button" id="new-event">'+icon('calendar')+'Add a date</button></div><div class="calendar-layout"><section class="month-panel" aria-label="Month calendar"><header class="month-heading"><h2 id="calendar-month-label">'+calendarLabel(calendarMonth+'-01',{month:'long',year:'numeric'})+'</h2><div><button class="quiet month-arrow" data-month-shift="-1" aria-label="Previous month" '+(calendarMonth==='2000-01'?'disabled':'')+'>‹</button><button class="quiet month-arrow" data-month-shift="1" aria-label="Next month" '+(calendarMonth==='2100-12'?'disabled':'')+'>›</button></div></header><div class="calendar-weekdays" aria-hidden="true">'+['S','M','T','W','T','F','S'].map(d=>'<span>'+d+'</span>').join('')+'</div><div class="calendar-grid" aria-labelledby="calendar-month-label">'+days.join('')+'</div><footer><button class="quiet" id="calendar-today">Today</button><span><i class="calendar-dot"></i> Saved date</span></footer></section><section class="calendar-agenda" aria-label="Saved events"><div class="section-line"><div><h2 tabindex="-1" id="calendar-list-title">'+title+'</h2><p class="section-hint">'+shown.length+' date'+(shown.length===1?'':'s')+' · Mountain time (Colorado)</p></div><button class="quiet" id="calendar-show-all">'+(calendarAll||calendarDay?'Show month':'All dates')+'</button></div>'+(calendarUndo?.profileId===p.id?'<div class="calendar-undo" role="status">Date removed from this profile. <button class="quiet" id="undo-event">Undo</button></div>':'')+(shown.length?shown.map(eventCard).join(''):'<div class="calendar-empty">'+icon('calendar')+'<h3>A little space for your next step</h3><p>No dates saved '+(calendarAll?'yet.':'for this '+(calendarDay?'day.':'month.'))+'</p><button class="button secondary" data-new-event>Add a date</button></div>')+'</section></div><section class="calendar-connections"><div class="calendar-connection-icon">'+icon('calendar')+'</div><div><h2>Use Apple or Google Calendar</h2><p>Open a saved date to send a copy to your calendar, or download all your dates as a calendar file.</p><p class="calendar-sync-note">Dates save on this device. Calendar exports are copies, not automatic sync. Calendar apps handle imported reminders.</p><details><summary>How calendar sharing works</summary><p>Google Calendar opens a date for you to review and save. For Apple Calendar or another calendar, import the downloaded .ics file. Later edits and removals here do not update those copies; review them in your calendar. Importing again may create duplicates. This demo does not show phone notifications.</p><div class="source-links">'+external('https://support.google.com/calendar/answer/37118','Google import instructions')+external('https://support.apple.com/guide/calendar/import-or-export-calendars-icl1023/mac','Apple import instructions')+'</div></details></div><button class="button secondary" id="export-calendar" '+(!events.length?'disabled':'')+'>Export all dates</button></section>'+calendarDialog();
}
function calendarDialog(){
 return '<dialog class="calendar-dialog" id="event-dialog" aria-labelledby="event-dialog-title"><form id="event-form"><header><div><div class="eyebrow">Your next step</div><h2 id="event-dialog-title">Add a date</h2></div><button type="button" class="quiet dialog-close" id="close-event" aria-label="Close date editor">×</button></header><label class="field"><span>Title</span><input id="event-title" required maxlength="140" placeholder="A visit, meeting or important date"></label><label class="field"><span>With someone (optional)</span><select id="event-contact"><option value="">No linked contact</option></select></label><label class="field"><span>Type</span><select id="event-category">'+calendarKinds.map(k=>'<option>'+esc(k)+'</option>').join('')+'</select></label><div class="event-form-dates"><label class="field"><span>Starts</span><input id="event-start-date" type="date" required min="2000-01-01" max="2100-12-31"></label><label class="field"><span>Ends</span><input id="event-end-date" type="date" required min="2000-01-01" max="2100-12-31"></label></div><label class="event-all-day"><input id="event-all-day" type="checkbox" checked> All day</label><div class="event-form-dates" id="event-times" hidden><label class="field"><span>Start time</span><input id="event-start-time" type="time" value="09:00"></label><label class="field"><span>End time</span><input id="event-end-time" type="time" value="10:00"></label></div><p class="event-zone">Times use Mountain time (Colorado), even when you travel.</p><label class="field"><span>Location (optional)</span><input id="event-location" maxlength="240" placeholder="Address, office or meeting link"></label><label class="field"><span>Notes (optional)</span><textarea id="event-notes" maxlength="2000" rows="3" placeholder="Anything you want to remember"></textarea></label><label class="field"><span>Reminder in your calendar</span><select id="event-reminder"><option value="">No reminder</option><option value="15">15 minutes before</option><option value="60">1 hour before</option><option value="1440">1 day before</option><option value="10080">1 week before</option></select><small>Applies to calendar-file exports. Review reminders after adding a date to your calendar.</small></label><p id="event-error" class="warning" role="alert"></p><footer><button type="button" class="button secondary" id="cancel-event">Cancel</button><button type="submit" class="button" id="save-event">Save date</button></footer></form></dialog>';
}
function bindCalendar(){
 if(view!=='calendar')return;
 const dialog=document.getElementById('event-dialog'),form=document.getElementById('event-form'),field=id=>document.getElementById('event-'+id);let editingId=null;
 function setTimes(){const all=field('all-day').checked;document.getElementById('event-times').hidden=all;field('start-time').required=!all;field('end-time').required=!all}
 function openEditor(event){
  editingId=event?.id||null;form.reset();field('error').textContent='';document.getElementById('event-dialog-title').textContent=event?'Edit date':'Add a date';
  const date=calendarDay||(calendarMonth===calendarToday().slice(0,7)?calendarToday():calendarMonth+'-01');
  field('title').value=event?.title||'';field('category').value=event?.category||'Other';field('start-date').value=event?.startDate||date;field('end-date').value=event?.endDate||date;
  field('all-day').checked=event?.allDay??true;field('start-time').value=event?.startTime||'09:00';field('end-time').value=event?.endTime||'10:00';
  const contacts=calendarContacts(),selected=event?.contactKey||pendingCalendarContact||'';
  if(event?.contactKey&&event.contactName&&!contacts.some(c=>c.key===event.contactKey))contacts.push({key:event.contactKey,label:event.contactName+' (saved with this date)'});
  field('contact').innerHTML='<option value="">No linked contact</option>'+contacts.map(c=>'<option value="'+esc(c.key)+'">'+esc(c.label)+'</option>').join('');field('contact').value=selected;
  if(!event&&selected){const c=contacts.find(c=>c.key===selected);if(c)field('title').value=('Meeting with '+c.label).slice(0,140)}
  pendingCalendarContact=null;
  field('location').value=event?.location||'';field('notes').value=event?.notes||'';field('reminder').value=event?.reminderMinutes??'';setTimes();dialog.showModal();field('title').focus();
 }
 document.getElementById('new-event').onclick=()=>openEditor();
 document.querySelectorAll('[data-new-event]').forEach(el=>el.onclick=()=>openEditor());
 document.querySelectorAll('[data-edit-event]').forEach(el=>el.onclick=()=>openEditor(profile().events.find(e=>e.id===el.dataset.editEvent)));
 for(const id of ['close-event','cancel-event'])document.getElementById(id).onclick=()=>dialog.close();
 field('all-day').onchange=setTimes;
 field('start-date').onchange=()=>{if(field('end-date').value<field('start-date').value)field('end-date').value=field('start-date').value};
 form.onsubmit=e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const p=profile(),old=p.events.find(e=>e.id===editingId),previous=p.events.slice(),now=new Date().toISOString();
  try{
   const event=F.normalizeEvent({...calendarContactFields(field('contact').value,old),id:old?.id||uid(),title:field('title').value,category:field('category').value,startDate:field('start-date').value,endDate:field('end-date').value,allDay:field('all-day').checked,startTime:field('start-time').value,endTime:field('end-time').value,location:field('location').value,notes:field('notes').value,reminderMinutes:field('reminder').value,createdAt:old?.createdAt||now,updatedAt:now,revision:old?(old.revision||0)+1:0});
   if(old)p.events[p.events.indexOf(old)]=event;else p.events.push(event);
   if(!save()){p.events=previous;throw Error('This date could not be saved. Free some space and try again.')}calendarMonth=event.startDate.slice(0,7);calendarDay=null;calendarAll=false;calendarUndo=null;dialog.close();render();
   document.querySelector('[data-event="'+event.id+'"] [data-edit-event]')?.focus({preventScroll:true});
   toast(old?'Date updated in this profile.':'Date saved to this profile.');
  }catch(error){field('error').textContent=error.message;field('error').scrollIntoView({block:'nearest'})}
 };
 document.querySelectorAll('[data-remove-event]').forEach(el=>el.onclick=()=>{const p=profile(),event=p.events.find(e=>e.id===el.dataset.removeEvent);if(!event)return;const previous=p.events;p.events=p.events.filter(e=>e.id!==event.id);if(!save()){p.events=previous;return}calendarUndo={profileId:p.id,event};render();document.getElementById('undo-event')?.focus({preventScroll:true});toast('Removed here. Any exported calendar copy stays in that calendar.')});
 const undo=document.getElementById('undo-event');if(undo)undo.onclick=()=>{const p=profile(),previous=p.events.slice();if(calendarUndo?.profileId===p.id&&!p.events.some(e=>e.id===calendarUndo.event.id))p.events.push(calendarUndo.event);if(!save()){p.events=previous;return}calendarUndo=null;render()};
 document.querySelectorAll('[data-month-shift]').forEach(el=>el.onclick=()=>{const [y,m]=calendarMonth.split('-').map(Number);calendarMonth=new Date(Date.UTC(y,m-1+Number(el.dataset.monthShift),1)).toISOString().slice(0,7);calendarDay=null;calendarAll=false;render();document.querySelector('[data-month-shift="'+el.dataset.monthShift+'"]')?.focus({preventScroll:true})});
 document.querySelectorAll('[data-calendar-day]').forEach(el=>el.onclick=()=>{const day=el.dataset.calendarDay;if(day<'2000-01-01'||day>'2100-12-31')return;calendarMonth=day.slice(0,7);calendarDay=day;calendarAll=false;render();document.querySelector('[data-calendar-day="'+day+'"]')?.focus({preventScroll:true})});
 document.getElementById('calendar-today').onclick=()=>{calendarMonth=calendarToday().slice(0,7);calendarDay=calendarToday();calendarAll=false;render()};
 document.getElementById('calendar-show-all').onclick=()=>{calendarAll=!calendarAll&&!calendarDay;calendarDay=null;render()};
 document.querySelectorAll('[data-export-event]').forEach(el=>el.onclick=()=>exportCalendar(profile().events.filter(e=>e.id===el.dataset.exportEvent)));
 document.getElementById('export-calendar').onclick=()=>exportCalendar(profile().events);
 document.querySelectorAll('[data-share-event]').forEach(el=>el.onclick=()=>{const event=profile().events.find(e=>e.id===el.dataset.shareEvent);if(event)shareCalendar(event)});
 if(pendingCalendarContact)openEditor();
}
async function shareCalendar(event){
 try{
  const file=new File([F.calendar([event])],'nextstep-date.ics',{type:'text/calendar;charset=utf-8'});
  let supported=false;try{supported=!!navigator.canShare?.({files:[file]})&&!!navigator.share}catch{}
  if(!supported){exportCalendar([event]);return}
  try{await navigator.share({files:[file],title:event.title})}catch(error){if(error.name!=='AbortError')toast('Sharing was unavailable. Use Download .ics to save this date.')}
 }catch(error){toast(error.message)}
}
function exportCalendar(events){if(!events.length)return;try{download('nextstep-dates.ics',F.calendar(events),'text/calendar;charset=utf-8');toast('Calendar file downloaded. Import it into your calendar.')}catch(error){toast(error.message)}}
function contactExportData(key){
 const [kind,id]=key.split(':');
 if(kind==='gal'){
  const g=D.gals.find(g=>g.id===id);if(!g||!profile().gals.includes(id))return null;
  const entries=window.GAL_CONTACT_DATA?.contacts[id]?.entries||[],comma=g.name.indexOf(',');
  return {id:'gal-'+id,label:g.name,...(comma>=0?{familyName:g.name.slice(0,comma).trim(),givenName:g.name.slice(comma+1).trim()}:{}),phones:entries.map(c=>c.phone),emails:entries.map(c=>c.email),sourceUrl:g.sources[0]?.url};
 }
 if(kind==='saved'){const c=profile().contacts.find(c=>c.id===id);return c?{...c,id:'resource-'+c.id}:null}
 if(kind==='manual'&&profile().otherGal)return {id:'manual-'+profile().id,label:profile().otherGal};
 return null;
}
function shareContactButton(key){return '<button class="quiet" data-share-contact="'+esc(key)+'">Share contact</button>'}
async function shareContacts(keys){
 const contacts=keys.map(contactExportData).filter(Boolean);if(!contacts.length){toast('Add a contact first.');return}
 const data=F.vCards(contacts),name=contacts.length===1?'nextstep-contact.vcf':'nextstep-contacts.vcf';
 const file=new File([data],name,{type:'text/vcard;charset=utf-8'});
 let canShareFiles=false;try{canShareFiles=!!navigator.canShare?.({files:[file]})&&!!navigator.share}catch{}
 if(canShareFiles){
  try{await navigator.share({files:[file],title:contacts.length===1?contacts[0].label:'NextStep contacts'});toast('Contact card shared. Choose Contacts to import it on your device.')}
  catch(error){if(error.name!=='AbortError')toast('Sharing was unavailable. Use Download contacts to save the file.')}
 }else{download(name,data,'text/vcard;charset=utf-8');toast('Contact card downloaded. Import it into Apple or Google Contacts.')}
}
function bindContactSharing(){
 document.querySelectorAll('[data-share-contact]').forEach(el=>el.onclick=()=>shareContacts([el.dataset.shareContact]));
 const all=document.getElementById('export-contacts');
 if(all)all.onclick=()=>{const p=profile(),keys=[...p.gals.map(id=>'gal:'+id),...p.contacts.map(c=>'saved:'+c.id),...(p.otherGal?['manual:other']:[])],contacts=keys.map(contactExportData).filter(Boolean);if(contacts.length)download('nextstep-contacts.vcf',F.vCards(contacts),'text/vcard;charset=utf-8');else toast('Add a contact first.')};
}


function galPersonCard(g){
 const p=profile(),record=window.GAL_CONTACT_DATA?.contacts[g.id],status=p.galStatus[g.id]==='former'?'Former GAL':p.galStatus[g.id]==='current'?'Current GAL':'Selected GAL';
 const entries=record?.entries||[];
 return '<article class="person-card gal-person" data-gal-contact="'+esc(g.id)+'"><header><span class="person-icon">'+icon('people')+'</span><div><span class="person-type">'+status+'</span><h3>'+esc(g.name)+'</h3><p>District'+(g.districts.length>1?'s ':' ')+g.districts.join(', ')+'</p></div></header><div class="person-details">'+(entries.length?entries.map(c=>'<div class="gal-contact-methods">'+contactFields({...c,label:g.name})+(!c.phone?'<p class="contact-missing">Phone not listed in the directory.</p>':'')+(!c.email?'<p class="contact-missing">Email not listed in the directory.</p>':'')+'</div>').join(''):'<p>Contact details are available through the OCR directory.</p>')+'</div><footer><div class="person-share-actions">'+contactDateButton('gal:'+g.id)+''+shareContactButton('gal:'+g.id)+'</div></footer></article>';
}
function savedPersonCard(c){
 return '<article class="person-card saved-person" data-person-contact="'+esc(c.id)+'"><header><span class="person-icon">'+icon('people')+'</span><div><span class="person-type">From your resources</span><h3>'+esc(c.label)+'</h3>'+(c.context&&c.context!==c.label?'<p>'+esc(c.context)+'</p>':'')+'</div></header><div class="person-details">'+contactFields(c)+(!c.phone&&!c.email?'<p class="contact-missing">Find current contact details on the linked website.</p>':'')+'</div><footer><div class="source-links">'+external(c.sourceUrl,'Original resource')+'</div><div class="person-actions">'+contactDateButton('saved:'+c.id)+''+shareContactButton('saved:'+c.id)+'<button class="quiet remove-contact" data-delete-contact="'+esc(c.id)+'" aria-label="Remove '+esc(c.label)+' from People">Remove</button></div></footer></article>';
}
function peoplePage(){
 const p=profile(),gals=p.gals.map(id=>D.gals.find(g=>g.id===id)).filter(Boolean);
 return '<div class="intro people-intro"><div><div class="eyebrow">Your connections, in one place</div><h1>My people</h1></div><div class="people-intro-actions"><button class="button secondary" data-edit="3">Edit GAL selections</button><button class="button secondary" id="export-contacts">Download contacts</button></div></div><section class="people-section"><div class="section-line"><div><h2>Your GAL & support people</h2></div><span class="contact-count">'+gals.length+' GAL'+(gals.length===1?'':'s')+'</span></div><div class="people-grid">'+gals.map(galPersonCard).join('')+(p.otherGal?'<article class="person-card"><header><span class="person-icon">'+icon('people')+'</span><div><span class="person-type">Added by you</span><h3>'+esc(p.otherGal)+'</h3></div></header><p class="contact-missing">No directory contact details linked.</p>'+contactDateButton('manual:other')+''+shareContactButton('manual:other')+'</article>':'')+'</div>'+(!gals.length&&!p.otherGal?'<div class="people-empty"><h3>Add your GAL when you’re ready</h3><p>Select a name to see their public phone number and email here.</p><button class="button secondary" data-edit="3">Choose a GAL</button></div>':'')+'<div class="people-contact-note"><span>Selections don’t confirm an assignment.</span><details class="people-contact-info"><summary>About these contacts</summary><p>Public contact details come from OCR’s FY2027 directory, checked September 26, 2026. Details may change. '+external('https://coloradochildrep.org/attorneys/attorneys-help-center/','View the current OCR directory')+'</p><p>Share or download a contact card to add it to your device’s contacts.</p></details></div></section><section class="people-section"><div class="section-line"><div><h2 id="resource-people-title" tabindex="-1">Contacts from resources</h2></div><button class="quiet" data-nav="explore">Browse resources</button></div><div class="people-grid">'+p.contacts.map(savedPersonCard).join('')+'</div>'+(!p.contacts.length?'<div class="people-empty"><h3>A place for the people you find</h3><p>Open a resource and choose “Add to People” beside a contact. Their details will be saved here.</p></div>':'')+'</section>';
}


function recordsPage(){
 return '<div class="intro"><div><div class="eyebrow">Make the first step easier</div><h1>Get my records</h1><p>Find where to start for court documents, DYS records or a defense case file.</p></div></div><section class="panel records-guide"><h2>Find the right starting point</h2><div class="entry"><div><strong>Court documents</strong><p>Start with the court clerk’s instructions. The court decides access and any charges.</p><div class="source-links">'+external('https://www.coloradojudicial.gov/recorddocument-request-form','Official court request form')+'</div></div></div><div class="entry"><div><strong>DYS records</strong><p>Follow DYS’s records request process for records held by the agency.</p><div class="source-links">'+external('https://cdhs.colorado.gov/our-services/youth-services/dys-records-requests','DYS records instructions')+'</div></div></div><div class="entry"><div><strong>Discovery or a defense case file</strong><p>Ask the defense attorney or public defender which records they hold and how to request a copy. Discovery may not be part of the public court file.</p></div></div><details><summary>Before you submit a request</summary><p>Check the official instructions for identification, releases, access restrictions and fees. A caregiver profile here does not establish authority to access a youth’s records.</p></details></section>';
}
function sourcesPage(){return '<div class="intro"><div><div class="eyebrow">Behind this draft</div><h1>Built around the next step.</h1><p>A Colorado DYS resource app concept prepared for Chris Henderson by Braeden.</p></div></div><div class="panel source-panel"><h2>What works in this web demo</h2><p>Optional onboarding, multiple counties and DYS facilities, GAL contacts with phone and email, saved resource contacts, separate profiles, resource matching, saved resources, document upload/download, a calendar for important dates, calendar/contact file exports and directions for finding the right records office.</p><p>This web version can be opened on phones and computers. Live messaging, identity checks, agency integrations, cloud backup, automatic device calendar sync and court submission are not connected in this demo.</p><h3>Made with Braeden’s starting point</h3><p>Braeden is a LEAP member and helped write OCR’s Transition to Adulthood Checklist. That work is a foundation for this resource navigator. This is a review prototype prepared for Chris Henderson. The OCR logo is included at Braeden’s direction.</p><h3>How matching works</h3><p>Selected priorities and access needs raise relevant resource categories. Your starting route selects which resources appear; your answers help order them. Service counties highlight location-specific providers; case counties suggest court-area contacts. Skipped answers keep general resources available. Age, language, interests and case labels are stored for planning; this demo does not use them to claim eligibility or provider accommodations.</p><h3>Visual identity</h3><p>OCR logo assets are sourced from <a href="https://coloradochildrep.org/" target="_blank" rel="noopener noreferrer">OCR’s official website</a>. The interface uses a maroon-and-white presentation palette; the official logo artwork is preserved.</p><h3>Directory sources · checked '+D.checked+'</h3><ul><li>'+external(D.districtSource,'Colorado Judicial Branch district directory')+' — 64 counties and 23 current districts.</li><li>'+external(D.mapSource,'US Atlas / Census-derived county geometry')+' — embedded for offline selection.</li><li>'+external(D.facilitySource,'DYS residential youth centers')+' — center names and regional suggestions; historical facility names can be added manually.</li><li>'+external('https://coloradochildrep.org/attorneys/attorneys-help-center/','OCR FY2027 appointment lists')+' — name suggestions from relevant appointment categories, with official list links for restrictions and contact details.</li></ul><p>Directories change. A saved GAL name is a user selection, not a verified assignment. Regional suggestions do not restrict DYS placement. Use source websites for current information.</p><h3>Detained-parent family resources · checked September 26, 2026</h3><p>'+external('https://cdhs.colorado.gov/our-services/youth-services/families-of-youth-services-clients','DYS family involvement')+', '+external('https://www.royalforyouth.org/royal-rise','Royal Rise')+', '+external('https://haloreentry.com/services','HALO Youth')+', '+external('https://yfcdenver.org/ministry/juvenile-justice-ministry/','Denver Area Youth for Christ')+' and '+external('https://friendsforyouth.com/programs/','Friends for Youth')+' provide starting points for family participation, peer support and mentoring. Provider pages explain current contacts and referral steps. Friends for Youth describes services in the Denver metro area.</p><h3>Your data in this demo</h3><p>Profiles and files stay in this browser on this device. They do not sync between your phone and computer. Clearing site data can remove them. Profiles are separated for organization; they are not separate authenticated accounts. Anyone using this demo in the same browser can switch profiles. Use sample data while reviewing the design.</p><p>Resource websites need an internet connection and have their own policies. This demo sends no profile data with the links. Closing the app does not delete your saved information.</p>'+(location.protocol==='https:'?'<p><a href="/access">Access settings and locking this browser</a></p>':'')+'</div>'}
function bind(){
 const more=document.getElementById('mobile-more'),panel=document.getElementById('nav-more');
 function setMenu(open){
  document.querySelector('.app-shell').classList.toggle('menu-open',open);more.setAttribute('aria-expanded',String(open));
  for(const el of document.querySelectorAll('.main,.brand,.nav-main'))el.inert=open;
  if(open){panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label','More navigation');panel.querySelector('[data-nav]')?.focus();}
  else{panel.removeAttribute('role');panel.removeAttribute('aria-modal');panel.removeAttribute('aria-label');more.focus();}
 }
 more.onclick=()=>setMenu(more.getAttribute('aria-expanded')!=='true');
 document.getElementById('close-more').onclick=()=>setMenu(false);
 document.getElementById('menu-scrim').onclick=()=>setMenu(false);
 panel.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();setMenu(false)}
  if(e.key==='Tab'&&more.getAttribute('aria-expanded')==='true'){
   const controls=[...panel.querySelectorAll('button,select,a[href]')].filter(el=>el.getClientRects().length);
   const first=controls[0],last=controls[controls.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 };

 
 document.querySelectorAll('[data-nav]').forEach(el=>el.onclick=()=>navigate(el.dataset.nav));
 document.getElementById('profile-switch').onchange=e=>{state.active=e.target.value;save();navigate(profile().ready?'home':'onboarding')};
 document.getElementById('add-profile').onclick=()=>{const p=fresh();state.profiles.push(p);state.active=p.id;save();navigate('onboarding')};
 document.querySelectorAll('[data-role]').forEach(el=>el.onclick=()=>{profile().role=el.dataset.role;save();render()});
 document.querySelectorAll('[data-field]').forEach(el=>el.oninput=()=>{if(el.type==='number'&&el.value!==''&&(!Number.isInteger(Number(el.value))||Number(el.value)<0||Number(el.value)>99)){el.setCustomValidity('Use a whole age from 0 to 99, or leave blank.');return;}el.setCustomValidity('');profile()[el.dataset.field]=el.value;save()});
 document.querySelectorAll('[data-status]').forEach(el=>el.onchange=()=>{profile()[el.dataset.status][el.dataset.id]=el.value;save()});
 document.querySelectorAll('[data-multi]').forEach(el=>el.onchange=()=>toggle(el.dataset.multi,el.value));
 document.querySelectorAll('[data-map]').forEach(el=>{el.onclick=()=>toggle(el.dataset.map,el.dataset.id);el.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();toggle(el.dataset.map,el.dataset.id)}}});
 document.querySelectorAll('[data-remove]').forEach(el=>el.onclick=()=>toggle(el.dataset.remove,el.dataset.id));
 document.querySelectorAll('[data-search-list]').forEach(el=>el.oninput=()=>filterList(el.dataset.searchList,el.value));
 const all=document.getElementById('all-gals');if(all)all.onchange=()=>filterList('gals',document.querySelector('[data-search-list="gals"]').value);
 document.querySelectorAll('[data-edit]').forEach(el=>el.onclick=()=>{const target=+el.dataset.edit;if(!onboardingSteps().includes(target))return;window.returnView=view==='onboarding'?'onboarding':view;profile().step=target;view='onboarding';editing=true;save();render()});
 const skip=document.getElementById('skip'),next=document.getElementById('next'),back=document.getElementById('back');
 if(skip)skip.onclick=advance;if(next)next.onclick=advance;
 if(back)back.onclick=()=>{if(editing){view=window.returnView||'profile';if(view==='onboarding')profile().step=9;editing=false;render()}else if(profile().step>0){const ids=onboardingSteps();profile().step=ids[Math.max(0,ids.indexOf(profile().step)-1)];save();render()}else navigate('home')};
 const add=document.getElementById('add-case');if(add)add.onclick=()=>{const v=document.getElementById('case-label').value.trim();if(v){profile().caseLabels.push(v);save();render()}};
 document.querySelectorAll('[data-remove-case]').forEach(el=>el.onclick=()=>{profile().caseLabels.splice(+el.dataset.removeCase,1);save();render()});
 bindNews();bindGalResources();bindDetailJumps();bindCalendar();bindContactSharing();bindContacts();bindResources();bindMatchedDocuments();document.querySelectorAll('[data-filter]').forEach(el=>el.onclick=()=>{filter=el.dataset.filter;render()});
 const rs=document.getElementById('resource-search');if(rs)rs.oninput=()=>{search=rs.value;document.getElementById('resource-results').innerHTML=resourceResults();bindResources();document.querySelectorAll('#resource-results [data-nav]').forEach(el=>el.onclick=()=>navigate(el.dataset.nav))};
 const ex=document.getElementById('export-profile');if(ex)ex.onclick=()=>download('nextstep-profile.json',JSON.stringify(profile(),null,2),'application/json');
 bindProfileRemoval();
 const upload=document.getElementById('upload-document');if(upload)upload.onclick=uploadDocument;
 const message=document.getElementById('save-message');if(message)message.onclick=()=>{if(!saveMessageDraft(document.getElementById('message-to').value,document.getElementById('message-body').value))return;render();toast('Draft saved locally. Nothing was sent.')};
 document.querySelectorAll('[data-download-message]').forEach(el=>el.onclick=()=>{const m=profile().messages.find(m=>m.id===el.dataset.downloadMessage);download('message-draft.txt','LOCAL DRAFT — NOT SENT\nTo: '+(m.to||'(not selected)')+'\n\n'+m.body)});
}
function profileRemovalDialog(){
 return '<dialog class="calendar-dialog profile-remove-dialog" id="profile-remove-dialog" aria-labelledby="profile-remove-title" aria-describedby="profile-remove-description"></dialog>';
}
function bindProfileRemoval(){
 const trigger=document.getElementById('remove-profile'),dialog=document.getElementById('profile-remove-dialog');
 if(!trigger||!dialog)return;
 let targetId=null,busy=false;
 function close(){if(busy)return;dialog.close();trigger.focus();}
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 function showStep(step){
  const target=state.profiles.find(p=>p.id===targetId);if(!target)return close();
  const final=step===2;
  dialog.innerHTML='<div class="eyebrow">Confirmation '+step+' of 2</div><h2 id="profile-remove-title">'+(final?'Permanently remove this profile?':'Remove this profile?')+'</h2><p class="removal-name">'+esc(labelName(target))+'</p><div id="profile-remove-description">'+(final?'<p>This cannot be undone. This profile and its uploaded files will be deleted from this demo on this device.</p><p>Other profiles and the resource library will stay. Previously exported files and contacts or dates copied to another app will stay there.</p>':'<p>This removes this profile’s answers, saved resources, contacts, calendar dates, message drafts and uploaded files.</p><p>You will confirm once more before anything is removed.</p>')+'</div><p id="profile-remove-error" class="warning" role="alert" hidden></p><footer><button class="button secondary" id="cancel-profile-remove" autofocus>Keep profile</button><button class="button '+(final?'profile-delete-final':'')+'" id="confirm-profile-remove">'+(final?'Yes, remove profile':'Continue')+'</button></footer>';
  document.getElementById('cancel-profile-remove').onclick=close;
  document.getElementById('confirm-profile-remove').onclick=async()=>{
   if(busy)return;
   if(!final){showStep(2);return;}
   busy=true;dialog.setAttribute('aria-busy','true');dialog.querySelectorAll('button').forEach(b=>b.disabled=true);
   document.getElementById('confirm-profile-remove').textContent='Removing…';
   try{
    await removeProfileData(targetId);
    calendarUndo=null;window.returnView=null;dialog.close();navigate(profile().ready?'profile':'onboarding');toast('Profile removed from this device.');
   }catch(e){
    const error=document.getElementById('profile-remove-error');
    error.hidden=false;error.textContent='Removal could not be completed. Close and reopen the demo to check this profile before trying again.';
    dialog.querySelectorAll('button').forEach(b=>b.disabled=false);
    document.getElementById('confirm-profile-remove').textContent='Try removing again';
    document.getElementById('cancel-profile-remove').focus();
   }finally{busy=false;dialog.removeAttribute('aria-busy');}
  };
  document.getElementById('cancel-profile-remove').focus();
 }
 trigger.onclick=()=>{targetId=profile().id;showStep(1);dialog.showModal();document.getElementById('cancel-profile-remove').focus()};
}
async function removeProfileData(id){
 // Delete only this profile's uploads. Abort the document transaction if saving
 // the remaining profiles fails, so a storage error cannot silently lose files.
 const database=await db(),before=localStorage.getItem(STORE);
 if(!state.profiles.some(p=>p.id===id))throw Error('Profile no longer exists');
 if(before&&JSON.stringify(JSON.parse(before))!==JSON.stringify(state))throw Error('Profile changed in another window');
 const remaining=state.profiles.filter(p=>p.id!==id);
 if(!remaining.length)remaining.push(fresh());
 const next={...state,profiles:remaining,active:state.active===id?remaining[0].id:state.active};
 const serialized=JSON.stringify(next);
 await new Promise((resolve,reject)=>{
  const tx=database.transaction('documents','readwrite'),store=tx.objectStore('documents');
  let saved=false,failure=null;
  tx.oncomplete=()=>{state=next;resolve()};
  tx.onabort=()=>{
   try{
    if(saved&&localStorage.getItem(STORE)===serialized){if(before===null)localStorage.removeItem(STORE);else localStorage.setItem(STORE,before)}
   }catch(e){failure=e;}
   reject(failure||tx.error||new Error('Document deletion aborted'));
  };
  tx.onerror=()=>{};
  const cursor=store.openCursor();
  cursor.onsuccess=()=>{
   const row=cursor.result;
   if(row){if(row.value.profileId===id)row.delete();row.continue();return;}
   try{
    if(localStorage.getItem(STORE)!==before)throw Error('Profile changed in another window');
    localStorage.setItem(STORE,serialized);saved=true;
   }catch(e){failure=e;tx.abort();}
  };
 });
}
function bindResources(){
 document.querySelectorAll("[data-open-resource]").forEach(el=>el.onclick=e=>{e.preventDefault();openResource(el.dataset.openResource)});
 document.querySelectorAll(".resource.has-detail").forEach(el=>el.onclick=e=>{if(!e.target.closest("a,button,input,select,textarea"))openResource(el.dataset.resource)});
 const back=document.getElementById("resource-back");if(back)back.onclick=returnToResources;
 document.querySelectorAll('[data-packet-download]').forEach(el=>el.onclick=()=>{downloadUrl(PACKET_URL,'Consequences-of-Adjudication-2019-Edition.pdf');});document.querySelectorAll('[data-save]').forEach(el=>el.onclick=()=>{const id=el.dataset.save;if(!toggleSavedResource(id))return;const ids=profile().saved;const y=scrollY;render();scrollTo(0,y);document.querySelector('[data-save="'+id+'"]')?.focus({preventScroll:true});toast(ids.includes(id)?'Resource saved to this profile.':'Resource removed from saved items.')})}
function filterList(key,query){
 const all=document.getElementById('all-gals')?.checked;
 document.querySelectorAll('[data-list="'+key+'"] > '+(key==='gals'?'div':'label')).forEach(el=>{el.hidden=!el.textContent.toLowerCase().includes(query.toLowerCase())||(key==='gals'&&!all&&el.dataset.districtMatch==='false')});
}
function toggle(k,id){
 const v=profile()[k];v.includes(id)?v.splice(v.indexOf(id),1):v.push(id);save();
 const queryEl=document.querySelector('[data-search-list="'+k+'"]'),query=queryEl?.value||'',all=document.getElementById('all-gals')?.checked;
 const active=document.activeElement,focusMap=active?.dataset.map,focusValue=active?.value,scroll=scrollY,listTop=document.querySelector('[data-list="'+k+'"]')?.scrollTop||0;
 render();const q=document.querySelector('[data-search-list="'+k+'"]');if(q)q.value=query;
 if(k==='gals'&&document.getElementById('all-gals'))document.getElementById('all-gals').checked=all;
 if(q)filterList(k,query);const list=document.querySelector('[data-list="'+k+'"]');if(list)list.scrollTop=listTop;
 if(focusMap)document.querySelector('[data-map="'+k+'"][data-id="'+id+'"]')?.focus({preventScroll:true});
 else if(focusValue)document.querySelector('[data-multi="'+k+'"][value="'+esc(id)+'"]')?.focus({preventScroll:true});
 scrollTo(0,scroll);
}
function advance(){const p=profile();if(editing){view=window.returnView||'profile';if(view==='onboarding')p.step=9;editing=false;}else{const ids=onboardingSteps(),position=ids.indexOf(p.step);if(position===ids.length-1){p.ready=true;view='home';}else p.step=ids[position+1];}save();render();document.querySelector('h1')?.focus({preventScroll:true});scrollTo(0,0)}
function downloadUrl(url,name){
 const a=document.createElement('a');a.href=url;a.download=name;a.hidden=true;
 document.body.appendChild(a);try{a.click()}finally{a.remove()}
}
function download(name,data,type='text/plain;charset=utf-8'){
 const blob=data instanceof Blob?data:new Blob([data],{type}),url=URL.createObjectURL(blob);
 try{downloadUrl(url,name)}finally{setTimeout(()=>URL.revokeObjectURL(url),60000)}
}
let dbPromise;
function db(){if(!dbPromise)dbPromise=new Promise((res,rej)=>{const req=indexedDB.open('nextstep-demo-documents',1);req.onupgradeneeded=()=>req.result.createObjectStore('documents',{keyPath:'id'});req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error)});return dbPromise}
async function transaction(mode,operation){const d=await db();return new Promise((res,rej)=>{const tx=d.transaction('documents',mode),request=operation(tx.objectStore('documents'));tx.oncomplete=()=>res(request.result);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error||new Error('Storage transaction aborted'))})}
async function loadDocuments(){
 const pid=profile().id;
 try{const docs=(await transaction('readonly',s=>s.getAll())).filter(d=>d.profileId===pid);if(view!=='documents'||profile().id!==pid)return;
 const list=document.getElementById('document-list');
 list.innerHTML=docs.length?docs.map(d=>'<div class="entry"><div><strong class="file-name">'+esc(d.name)+'</strong><small>'+esc(d.category)+' · '+Math.max(1,Math.ceil(d.blob.size/1024))+' KB · '+new Date(d.date).toLocaleDateString()+'</small></div><div class="actions"><button class="quiet" data-file-download="'+d.id+'">Download</button><button class="quiet" data-file-delete="'+d.id+'">Remove</button></div></div>').join(''):'<div class="empty" style="margin-top:20px"><h3>Your uploaded files will live here.</h3><p>Choose a sample file to try saving and downloading.</p></div>';
 list.querySelectorAll('[data-file-download]').forEach(el=>el.onclick=()=>{const d=docs.find(d=>d.id===el.dataset.fileDownload);download(d.name,d.blob)});
 list.querySelectorAll('[data-file-delete]').forEach(el=>el.onclick=async()=>{try{await transaction('readwrite',s=>s.delete(el.dataset.fileDelete));await loadDocuments();toast('Document removed from this demo.')}catch(e){toast('The document could not be removed.')}});
 }catch(e){const el=document.getElementById('document-list');if(el)el.innerHTML='<p class="warning">Local document storage is unavailable. No files have been saved. Check browser storage permissions and available space, then try again.</p>'}
}
async function uploadDocument(){
 const input=document.getElementById('document-file'),file=input.files[0],err=document.getElementById('document-error'),button=document.getElementById('upload-document');
 if(!file){err.textContent='Choose a file first.';return}if(file.size>10*1024*1024){err.textContent='This file is larger than 10 MB. Try a smaller sample file.';return}
 const pid=profile().id,category=document.getElementById('document-category').value;button.disabled=true;
 try{await transaction('readwrite',s=>s.put({id:uid(),profileId:pid,name:file.name,category,date:Date.now(),blob:file}));if(profile().id===pid&&view==='documents'){input.value='';err.textContent='';await loadDocuments();}toast('Document saved locally.')}catch(e){if(view==='documents')document.getElementById('document-error').textContent='The file could not be saved. Check available space and reopen the demo.'}finally{button.disabled=false}
}

const NEWS_CACHE='nextstep-reviewed-news-v3',NEWS_ENDPOINT=location.protocol==='file:'?'http://127.0.0.1:18767':null;
let newsQuery='',newsCategory='all',newsSource='all',newsLimit=12,newsBusy=false,newsError='',newsAttempted=false,newsConnected=false,newsSourceRefreshing=false,newsPolls=0;
function safeNewsUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function normalizeNews(raw){
 if(raw?.reviewedThrough!==window.DYS_NEWS?.reviewedThrough)throw Error('Different editorial edition');
 if(!raw||raw.policyVersion!==3||raw.version!==1||!Array.isArray(raw.items)||!Array.isArray(raw.sources))throw Error('Invalid news response');
 const approvals=new Map((window.DYS_NEWS?.reviewPolicy?.version===3?window.DYS_NEWS.reviewPolicy.articles:[]).map(a=>[a.url,a]));
 const approvedItems=new Map((window.DYS_NEWS?.items||[]).map(i=>[i.url,i]));
 const recent=i=>{const d=Date.parse(i.publishedAt);return Number.isFinite(d)&&d<=Date.now()+86400000&&d>=Date.now()-90*86400000};
 const published=i=>{const a=approvals.get(i?.url),seed=approvedItems.get(i?.url);return a&&seed&&a.bodyHash===i.reviewedHash&&a.title===i.title&&a.publishedAt===i.publishedAt&&a.reviewedAt===i.reviewedAt&&Number.isFinite(Date.parse(i.reviewedAt))&&seed.summary===i.summary&&seed.sourceId===i.sourceId&&seed.category===i.category};
 const sourceApprovals=new Map((window.DYS_NEWS?.sources||[]).map(s=>[s.id,s]));
 const seen=new Set(),sources=raw.sources.filter(s=>s&&sourceApprovals.has(s.id)).map(s=>({id:s.id,name:sourceApprovals.get(s.id).name,url:safeNewsUrl(sourceApprovals.get(s.id).url),status:['ok','partial','unavailable','cached'].includes(s.status)?s.status:'unavailable',lastSuccessAt:s.lastSuccessAt&&Number.isFinite(Date.parse(s.lastSuccessAt))?s.lastSuccessAt:null,pendingReviewCount:Math.max(0,Math.min(999,Number(s.pendingReviewCount)||0))}));
 const items=raw.items.filter(i=>published(i)&&recent(i)&&i&&typeof i.title==='string'&&i.title.trim()&&safeNewsUrl(i.url)&&sources.some(s=>s.id===i.sourceId)).map(i=>({...i,id:approvedItems.get(i.url).id,url:safeNewsUrl(i.url),title:i.title.slice(0,300),summary:String(i.summary||'').slice(0,700),sourceName:sources.find(s=>s.id===i.sourceId).name,category:['DYS','Juvenile justice','OCR','Oversight','Policy & participation'].includes(i.category)?i.category:'Juvenile justice',publishedAt:i.publishedAt&&Number.isFinite(Date.parse(i.publishedAt))&&Date.parse(i.publishedAt)<=Date.now()+86400000?i.publishedAt:null})).filter(i=>{if(seen.has(i.url))return false;seen.add(i.url);return true}).sort((a,b)=>(Date.parse(b.publishedAt)||0)-(Date.parse(a.publishedAt)||0)).slice(0,200);
 return {version:1,policyVersion:3,reviewedThrough:raw.reviewedThrough,checkedAt:raw.checkedAt&&Number.isFinite(Date.parse(raw.checkedAt))?raw.checkedAt:null,items,sources};
}
let newsData;
try{newsData=normalizeNews(JSON.parse(localStorage.getItem(NEWS_CACHE)||'null'))}catch{}
if(!newsData)try{newsData=normalizeNews(window.DYS_NEWS)}catch{newsData={version:1,checkedAt:null,items:[],sources:[]}}
function newsDate(value,time=false){if(!value)return 'Publication date not provided';return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',...(time?{hour:'numeric',minute:'2-digit'}:{timeZone:'UTC'})}).format(new Date(value))}
function newsStatus(){
 const reviewDate=window.DYS_NEWS?.reviewedThrough,reviewOverdue=!reviewDate||Date.now()-Date.parse(reviewDate)>7*86400000;
 const failed=newsData.sources.filter(s=>!['ok','success','fresh'].includes(s.status)),last=newsData.checkedAt;
 const text=newsBusy||newsSourceRefreshing?'Checking the connected news sources…':newsError?newsError:newsConnected?(failed.length?'Some sources could not refresh. Available and saved stories are shown.':'Connected sources checked. Reviewed stories appear newest first.'):(NEWS_ENDPOINT?'Saved edition. Open News with the desktop launcher to check for updates.':'Reviewed edition included with this app. Visit the source links for newer reporting.');
 return '<div class="news-refresh-status" role="status" aria-live="polite"><span class="news-status-dot '+(newsBusy||newsSourceRefreshing?'is-checking':newsError||failed.length?'is-cached':'')+'" aria-hidden="true"></span><div><strong>'+esc(text)+'</strong><small>'+(last?'Last source check: '+esc(newsDate(last,true)):'No successful source check yet.')+' · Article dates are publication dates.</small><small class="news-edition-date">'+esc(reviewOverdue?'Editorial update due. New reporting may be awaiting review.':'Editorial review: '+newsDate(reviewDate))+'. Publications from the last 90 days.</small></div></div>';
}
function newsSourceList(){return '<details class="news-source-details"><summary>Sources & update status</summary><p>This feed covers leadership changes, investigations, oversight, policy, advocacy and public participation. Stories are selected for relevance to youth and families, whether the developments are positive or troubling. It includes independent reporting and public agency updates from the last 90 days. Individual youth cases and case details are excluded. New or changed stories stay out of the feed until reviewed. The article itself is reviewed; publisher recommendations and linked pages are outside this selection. Some publishers may require a subscription. A source refresh checks known stories and finds candidates; publication requires a separate editorial review.</p><div>'+newsData.sources.map(s=>'<div class="news-source-row"><div>'+external(s.url,esc(s.name))+'<small>'+(['ok','success','fresh'].includes(s.status)?'Available':s.status==='cached'?'Saved copy':'Could not refresh')+(s.lastSuccessAt?' · Last available '+esc(newsDate(s.lastSuccessAt,true)):'')+'</small></div></div>').join('')+'</div><p>News is shared across profiles. No case information or profile answers are sent to these sources.</p></details>'}
function currentNewsItem(id){return newsData.items.find(i=>i.id===id&&Date.parse(i.publishedAt)>=Date.now()-90*86400000)}
function newsPresentation(i){const p=window.NEWS_PRESENTATION?.[i.id];return p?.url===i.url?p:{title:i.title,format:'News update',area:'See source for coverage'}}
function newsDetailPage(){
 const i=currentNewsItem(detailId),back='<button class="quiet news-back" id="news-back"> Back to News</button>';
 if(!i)return '<section class="news-detail news-unavailable">'+back+'<h1>This story is no longer in the reviewed edition.</h1><p>It may have changed or passed the publication window. Return to News for the available stories.</p></section>';
 const p=newsPresentation(i);
 return '<article class="news-detail" data-news-detail="'+esc(i.id)+'"><div class="detail-toolbar">'+back+'<span class="reference-id">THE NEXTSTEP BRIEFING</span></div><header class="news-detail-header"><div class="news-detail-kicker"><span>'+esc(i.category)+'</span><time datetime="'+esc(i.publishedAt)+'">'+esc(newsDate(i.publishedAt))+'</time></div><h1>'+esc(i.title)+'</h1><p class="news-byline">From '+esc(i.sourceName)+'</p></header><div class="news-detail-layout"><section class="news-summary"><div class="eyebrow">At a glance</div><h2>What to know</h2><p>'+esc(i.summary)+'</p><div class="news-summary-foot">A NextStep summary of the linked source.</div></section><aside class="news-original" aria-label="About this update"><h2>About this update</h2><dl><div><dt>Coverage</dt><dd>'+esc(p.area)+'</dd></div><div><dt>Source type</dt><dd>'+esc(p.format)+'</dd></div><div><dt>Reviewed</dt><dd>'+esc(newsDate(i.reviewedAt))+'</dd></div></dl>'+external(i.url,'Read original source','button news-original-link')+'<p>Opens the publisher’s website in a new tab. Some publishers require a subscription.</p></aside></div></article>';
}
function newsResults(){
 const q=newsQuery.trim().toLowerCase(),items=newsData.items.filter(i=>Number.isFinite(Date.parse(i.publishedAt))&&Date.parse(i.publishedAt)>=Date.now()-90*86400000).filter(i=>(newsCategory==='all'||i.category===newsCategory)&&(newsSource==='all'||i.sourceId===newsSource)&&[i.title,i.summary,i.sourceName,newsPresentation(i).title,newsPresentation(i).preview||''].join(' ').toLowerCase().includes(q));
 return '<div class="news-result-count" role="status">'+items.length+' stor'+(items.length===1?'y':'ies')+'<span>Newest publication first</span></div>'+(items.length?'<div class="news-grid">'+items.slice(0,newsLimit).map(i=>{const p=newsPresentation(i);return '<article class="news-card" data-news-story="'+esc(i.id)+'"><a class="news-card-link" data-open-news="'+esc(i.id)+'" href="#news/'+esc(i.id)+'" aria-label="Read summary: '+esc(i.title)+'"><div class="news-card-top"><span class="news-card-category">'+esc(i.category)+'</span><time datetime="'+esc(i.publishedAt)+'">'+esc(newsDate(i.publishedAt))+'</time></div><div class="news-card-heading"><span class="news-card-kind">'+esc(p.format)+'</span><h2>'+esc(p.title)+'</h2><p class="news-card-preview">'+esc(p.preview||i.summary)+'</p></div><div class="news-card-bottom"><span class="news-card-source">'+esc(i.sourceName)+'</span><span class="news-card-action">Read summary </span></div></a></article>'}).join('')+'</div>'+(items.length>newsLimit?'<div class="news-load"><button class="button secondary" id="more-news">Show more stories</button><span>Showing '+Math.min(newsLimit,items.length)+' of '+items.length+'</span></div>':''):'<div class="empty news-empty"><h2>'+(newsData.items.length?'No stories match these filters.':'No reviewed stories in the last 90 days.')+'</h2><p>'+(newsData.items.length?'Try a different topic, source or search.':'New reporting needs editorial review before it appears. You can check the source pages below.')+'</p>'+(newsData.items.length?'<button class="button secondary" id="clear-news">Clear filters</button>':'')+'</div>');
}
function rememberNewsFilters(){if(view==='news')history.replaceState({...history.state,view,profileId:profile().id,newsQuery,newsCategory,newsSource,newsLimit},'',location.href)}
function returnToNews(){if(detailReturn?.profileId===profile().id&&history.state?.detail===detailId)history.back();else navigate('news')}
function newsPage(){
 return '<section class="news-hero"><div class="news-hero-copy"><div class="eyebrow">The NextStep briefing</div><h1>News</h1><p>Follow Colorado youth justice and relevant national developments: oversight, rights, reentry and ways to take part.</p></div><div class="news-hero-aside"><span class="news-hero-icon" aria-hidden="true">'+icon('news')+'</span><span>Stay informed.<br>Stay involved.</span></div></section><div class="news-toolbar"><div id="news-status">'+newsStatus()+'</div><button class="button secondary" id="refresh-news" '+(newsBusy?'disabled':'')+'>'+icon('refresh')+(newsBusy?'Checking…':'Refresh news')+'</button></div><p class="news-editorial-note">System news, including concerns and calls for change. Individual youth cases and case details are excluded.<span class="news-rule-detail"> New or changed stories are reviewed before appearing here.</span></p><section class="news-controls" aria-label="Find news"><div class="news-control-fields"><label class="field search"><span>Search news</span><input id="news-search" type="search" value="'+esc(newsQuery)+'" placeholder="Facilities, education, youth rights…"></label><label class="field"><span>Source</span><select id="news-source"><option value="all">All sources</option>'+newsData.sources.map(s=>'<option value="'+esc(s.id)+'" '+(s.id===newsSource?'selected':'')+'>'+esc(s.name)+'</option>').join('')+'</select></label></div><div class="filter-row news-filters" aria-label="News topics">'+['all','Oversight','Policy & participation','DYS','Juvenile justice','OCR'].filter(c=>c==='all'||newsCategory===c||newsData.items.some(i=>i.category===c)).map(c=>'<button class="filter '+(newsCategory===c?'active':'')+'" data-news-filter="'+c+'" aria-pressed="'+(newsCategory===c)+'">'+(c==='all'?'All updates':c)+'</button>').join('')+'</div></section><div id="news-results">'+newsResults()+'</div><div id="news-sources">'+newsSourceList()+'</div>';
}
function paintNews(){
 if(view==='news-detail'){const item=currentNewsItem(detailId),shown=document.querySelector('[data-news-detail]')?.dataset.newsDetail;if((item&&shown!==item.id)||(!item&&!document.querySelector('.news-unavailable'))){render();document.querySelector('h1')?.focus({preventScroll:true})}return;}
 if(view!=='news')return;
 document.getElementById('news-status').innerHTML=newsStatus();
 document.getElementById('news-results').innerHTML=newsResults();
 const details=document.querySelector('.news-source-details'),opened=details?.open;
 document.getElementById('news-sources').innerHTML=newsSourceList();
 if(opened)document.querySelector('.news-source-details').open=true;
 const button=document.getElementById('refresh-news');button.disabled=newsBusy;button.innerHTML=icon('refresh')+(newsBusy?'Checking…':'Refresh news');
 const select=document.getElementById('news-source');
 select.innerHTML='<option value="all">All sources</option>'+newsData.sources.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name)+'</option>').join('');
 if(newsSource!=='all'&&!newsData.sources.some(s=>s.id===newsSource))newsSource='all';select.value=newsSource;
 bindNewsControls();
}
async function refreshNews(force=false){
 if(!NEWS_ENDPOINT){newsAttempted=true;newsConnected=false;newsError='Reviewed edition included with this app. Visit the source links for newer reporting.';paintNews();return;}
 if(newsBusy)return;if(force)newsPolls=0;newsBusy=true;newsError='';newsAttempted=true;paintNews();
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),55000);
 try{
  const response=await fetch(NEWS_ENDPOINT+(force?'/refresh':'/news'),{method:force?'POST':'GET',headers:force?{'Content-Type':'application/json'}:{},cache:'no-store',signal:controller.signal,credentials:'omit'});
  if(!response.ok)throw Error('News source unavailable');
  const raw=await response.json(),next=normalizeNews(raw);newsSourceRefreshing=raw.refreshing===true;
  newsData=next;
  newsConnected=true;
  try{localStorage.setItem(NEWS_CACHE,JSON.stringify(newsData))}catch{newsError='News loaded, but this edition could not be saved on this device.'}
 }catch{newsConnected=false;newsSourceRefreshing=false;newsError='Could not connect to news updates. Saved stories are still available. Reopen the desktop launcher and try again.'}
 finally{clearTimeout(timer);newsBusy=false;paintNews();if(newsSourceRefreshing&&newsPolls++<15)setTimeout(()=>{if((view==='news'||view==='news-detail')&&!document.hidden)void refreshNews()},3000);else if(!newsSourceRefreshing)newsPolls=0;}
}
function bindNewsControls(){
 rememberNewsFilters();
 document.querySelectorAll('[data-open-news]').forEach(el=>el.onclick=e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();openDetail('news',el.dataset.openNews)});
 const back=document.getElementById('news-back');if(back)back.onclick=returnToNews;
 document.querySelectorAll('[data-news-filter]').forEach(el=>el.onclick=()=>{newsCategory=el.dataset.newsFilter;newsLimit=12;document.querySelectorAll('[data-news-filter]').forEach(b=>{const active=b.dataset.newsFilter===newsCategory;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});paintNews()});
 const search=document.getElementById('news-search');if(search)search.oninput=()=>{newsQuery=search.value;newsLimit=12;document.getElementById('news-results').innerHTML=newsResults();bindNewsControls()};
 const source=document.getElementById('news-source');if(source)source.onchange=()=>{newsSource=source.value;newsLimit=12;paintNews()};
 const refresh=document.getElementById('refresh-news');if(refresh)refresh.onclick=()=>refreshNews(true);
 const more=document.getElementById('more-news');if(more)more.onclick=()=>{const first=newsLimit;newsLimit+=12;paintNews();document.querySelectorAll('[data-open-news]')[first]?.focus({preventScroll:true})};
 const clear=document.getElementById('clear-news');if(clear)clear.onclick=()=>{newsQuery='';newsCategory='all';newsSource='all';newsLimit=12;render();document.getElementById('news-search').focus()};
}
function bindNews(){if(view!=='news'&&view!=='news-detail')return;bindNewsControls();if(!newsAttempted)void refreshNews()}
setInterval(()=>{if((view==='news'||view==='news-detail')&&!document.hidden&&!newsBusy)void refreshNews()},60000);

save();restoreLocation();render();
})();




