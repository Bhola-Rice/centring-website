import {thinkingLabel} from './thinking-status.mjs';
import {createNoticeReader,noticePreview} from './notice-reader.mjs';
import {awardView,bindAwardActions,portfolioAnalytics} from './award-center.mjs';
import {balances,usd,cents,demoDay,familyDemo,transitionDemo} from './award-ledger.mjs';
import {activeChatTurns,fromRetiredWorkspace} from './workspace-origin.mjs';
import {readBeedyResponse} from './beedy-activity.mjs';
import {applicationStage,preparingStage,documentSheet,narrativeCopy,opportunityKey,recordProgress,heritageExample} from './application-record.mjs';
import {createFundingLibrary} from './funding-library.mjs';
import {showOriginal} from './citation-document.mjs';
import {installPractice} from './guidance.mjs';
import {briefId,briefFields,briefName,briefHeading} from './lantern-brief.mjs';
import {createSharedWorkspace,sharedPart,importMissing} from './shared-workspace.mjs';
import {cloudAccount} from './cloud-client.mjs';
import {voiceButton} from './voice.mjs';
import {missingQuestions,memoryPanel,collectMemoryAnswers,applyRememberedUpdates,rememberedProfilePanel} from './project-memory.mjs';
let profileMemory=null;
import {readOpportunityMaterials} from './opportunity-draft.mjs';
import {citationPanel,sourceBasedDraft,applicationPanel,applicationText,updateApplicationAnswer,approveApplicationAnswer} from './application-draft.mjs';
import {reviewPaper,reviewCards} from './inline-review.mjs';
import {importedGrantDocument} from './grant-document.mjs';
import {validateDocumentEdits,applyReviewedEdit,reviewAll,draftForOpportunity} from './document-edits.mjs';
import {prepareDocumentReview,workingDocumentBlob,newDraftDocx} from './document-working-copy.mjs';
import {renderChatMarkdown, renderSavedGrantText, renderGrantResults} from './chat-format.mjs';
import {documentContext,selectContextDocument,connectionState,signInPath,discussionContextSnapshot} from './beedy-context.mjs';
import {createGrantBrowser} from './grants-ui.mjs';
import {readPdf,readImage} from './document-reader.mjs';
import {mountSourceViewer,stopSourceViewer,shouldMountSourceViewer} from './source-viewer.mjs';
import {validateChange,changeTarget,fingerprint,applyChange} from './agent-protocol.mjs';
import {refreshStarterDiscussions,seedDiscussions,addDiscussionMessage,discussionFollowup} from './discussions.mjs';
import {validateDocumentFile,cleanDocumentText,wordCount,buildGrantOutline,draftReview,planTasksForDocument,sourceTextForContext} from './document-core.mjs';
import {createSampleIfMissing,removeRetiredClientBrief,allDocuments,putDocument,deleteDocument,localDocuments,migrateLocalDocuments,retryLocalDocuments,saveConflictedDocumentsAsCopies} from './document-store.mjs';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={home:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',folder:'M3 7V5h7l2 3h9v12H3V7Z',rail:'M3 4h18v16H3zM9 4v16',sun:'M12 3v2m0 14v2M3 12h2m14 0h2M5.5 5.5l1.5 1.5m10 10 1.5 1.5m0-13L17 7M7 17l-1.5 1.5M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',team:'M15 19v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m9-13a3 3 0 1 1-6 0 3 3 0 0 1 6 0m4 0a3 3 0 0 1 0 6m1 2a4 4 0 0 1 3 4v1',copy:'M8 8h12v13H8zM16 8V3H3v13h5',expand:'M8 3H3v5m0-5 7 7m6 11h5v-5m0 5-7-7',contract:'M3 8h5V3m0 5L2 2m19 14h-5v5m0-5 6 6',chevron:'m7 10 5 5 5-5',send:'M12 20V4m-6 6 6-6 6 6',upload:'M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6',download:'M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3',check:'m5 12 4 4L19 6',discussion:'M4 3h16v13H9l-5 5V3Zm4 5h8m-8 4h5',today:'M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Zm2-2v4m10-4v4M3 10h18',search:'M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',file:'M14 2H5v20h14V7Zm0 0v5h5M8 12h8m-8 4h6',layers:'m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5',book:'M12 5C8 2 4 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-2-10 1Zm0 0v16',settings:'M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Zm6 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',help:'M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M9 21h6',menu:'M3 6h18M3 12h18M3 18h18',close:'m6 6 12 12M6 18 18 6',arrow:'m9 5 7 7-7 7'};
const icon=n=>n==='arrow'?'<i class=direction-arrow aria-hidden=true></i>':`<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[n]||icons.file}"/></svg>`;
function sampleDate(days, anchor=pacificDate()){
 const date=new Date(anchor+'T12:00:00Z');
 date.setUTCDate(date.getUTCDate()+days);
 return date.toISOString().slice(0,10);
}
function closeoutDue(){return state.report.due||sampleDate(4);}
function closeoutStatus(){const r=state.report;return r.sentOn?'Sent '+dateLabel(r.sentOn):r.approved?'Reviewed':'Due '+dateLabel(closeoutDue());}
const opportunities=[
 {id:'creative',name:'Caregiver support',area:'Foster care and adoption',description:'Support for foster families and caregivers.',reason:'Support for foster families and caregivers.',check:'Identify an open funder notice and confirm the applicant and geographic requirements.',funder:'Funding scenario',eligibility:'Verify with the funder',fit:'Program alignment',amount:'To confirm',term:'Confirm against the notice.',get deadline(){return sampleDate(17,closeoutDue());}},
 {id:'heritage',name:'Early childhood family engagement',area:'Head Start and Early Head Start',description:'Support for family engagement in early childhood education.',reason:'Support for family engagement in early childhood education.',check:'Confirm participating centers, allowable costs and evidence requirements.',funder:'Funding scenario',eligibility:'Verify with the funder',fit:'Program alignment',amount:'To confirm',term:'Confirm against the notice.',get deadline(){return sampleDate(21,closeoutDue());}},
 {id:'spaces',name:'Youth transition support',area:'Independent living',description:'Support for young people preparing for independent living.',reason:'Support for young people preparing for independent living.',check:'Confirm the service area and transition support costs with the program team.',funder:'Funding scenario',eligibility:'Verify with the funder',fit:'Program alignment',amount:'To confirm',term:'Confirm against the notice.',get deadline(){return sampleDate(32,closeoutDue());}}
];
const readiness=[{id:'profile',title:'Organisation details',description:'Your mission, contact details, and the community you serve.',done:true},{id:'status',title:'Nonprofit status or fiscal sponsor',description:'Confirm the legal route you will use to receive funding.',done:true},{id:'brief',title:'A clear programme brief',description:'What you’ll do, who it’s for, and the difference it will make.',done:true},{id:'budget',title:'A current programme budget',description:'Check costs, funding requested, and any other contributions.',done:false},{id:'documents',title:'Supporting documents',description:'Have your registration letter and latest financial statement ready.',done:false},{id:'reviewer',title:'Application reviewer',description:'The grants team will review the application before submission.',done:true}];
const defaults=()=>({saved:[],applications:{},readiness:Object.fromEntries(readiness.map(r=>[r.id,r.done])),report:{due:sampleDate(4),summary:'Review the transition support delivered during the reporting period.',impact:'Confirm participation and follow-up outcomes with the program team.',spent:11250,awarded:12000,checked:false,approved:false},tasks:[{id:'team',title:'Team review',date:sampleDate(2),type:'task',done:false}],name:'Grants team',org:'Upbring'});
let state;try{state=JSON.parse(localStorage.getItem('centring-lantern-workspace-v1'))}catch{}if(!state||!state.report||!state.readiness||!state.tasks)state=defaults();
let selectedDate=pacificDate(),month=Number(selectedDate.slice(5,7))-1,year=Number(selectedDate.slice(0,4)),filter='all',mobileOpen=false,toastTimer;
let sharedWorkspace=null,cloudMessage='Connecting cloud…',legacyWorkspace=null,cloudInitPromise=null;
const persist=()=>{sharedWorkspace?.changed();try{localStorage.setItem('centring-lantern-workspace-v1',JSON.stringify(state))}catch{toast('Browser storage is unavailable. Changes last for this visit.')}};
const noticeReader=createNoticeReader({esc,onSelect:()=>{if(chatOpen){chatOpen=false;refreshChat();}}});
const research=createFundingLibrary({reader:noticeReader,esc,render,mark:beedyMark,format:value=>renderChatMarkdown(value),readStream:(...args)=>readBeedyResponse(...args),getProjects:()=>profileMemory?.projects||[],getSaved:()=>state.savedResearch||[],save:rows=>savePersonalState({...state,savedResearch:rows}),showDialog,fitControls,startDraft:startOpportunityDraft,openFederal:id=>federal.open(id),dateLabel:date=>dateLabel(date,{day:'numeric',month:'short',year:'numeric'})});
const federal=createGrantBrowser({reader:noticeReader,research,savedOpportunityRows,esc,heading,fitControls,showDialog,closeDialog,render,getSaved:()=>Array.isArray(state.federalGrants)?state.federalGrants:[],save:items=>savePersonalState({...state,federalGrants:items}),toast,getDocumentId:id=>studioDocuments.find(d=>d.importedGrantId===String(id))?.id,openDocument:id=>{studioTab='insights';go('studio/'+id);},importGrant:async grant=>{const doc=await saveGrantNotice(grant,null);closeDialog();studioFilter='notice';studioStarred=false;studioSearch='';go('library');toast('Notice filed in Saved opportunities.');return doc;},startDraft:grant=>startOpportunityDraft(grant),calendar:date=>{selectedDate=date;year=Number(date.slice(0,4));month=Number(date.slice(5,7))-1;go('calendar');}});
const dateLabel=(date,opts={day:'numeric',month:'short'})=>new Date(date+'T12:00:00').toLocaleDateString('en-GB',opts);
const iso=(y,m,d)=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
function pacificDate(now=new Date()){
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
 const part=type=>parts.find(p=>p.type===type).value;
 return `${part('year')}-${part('month')}-${part('day')}`;
}
function weekStart(day=pacificDate()){const d=new Date(day+'T12:00:00');return plusDays(day,-((d.getDay()+6)%7));}
function selectToday(){selectedDate=pacificDate();year=Number(selectedDate.slice(0,4));month=Number(selectedDate.slice(5,7))-1;}
const route=()=>location.hash.slice(1)||'today';
const go=r=>{if(route()===r)render();else location.hash=r;};
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3300)}
function navLink(href,label,ic){let current=route().split('/')[0];if(current==='connections')current='plugins';if(current==='studio')current='library';return `<a title="${label}" href="#${href}" class="${current===href||(href==='today'&&['calendar','timeline','readiness'].includes(current))?'active':''}" ${current===href?'aria-current="page"':''}>${icon(ic)}<span class="nav-label">${label}</span></a>`}
function beedyMark(){
 return '<svg class="beedy-mark" aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3 13.5 8 4.8h3.1L6 13.5H3Zm5.2 1.7 6-10.4h2.9l-6 10.4H8.2Z" fill="currentColor"/></svg>';
}
function syncNeedsAttention(message){return /conflict|retry|unavailable|offline|not connected|local changes|sync needed|backup is full|team updates available/i.test(message);}
function renderBase(){const r=route();document.title=`${r.startsWith('discussions')?'Team discussion':r.split('/')[0]==='settings'?'Settings':r==='connections'||r==='plugins'?'Plugins':r.startsWith('studio')?'Grant studio':r==='library'?'Your documents':r.startsWith('opportunities')?'Opportunities':r.startsWith('reports')?'Awards & reports':r==='calendar'?'Calendar':r==='readiness'?'Readiness':r.startsWith('applications')?'Applications':r.startsWith('tasks')?'Team tasks':r==='timeline'?'Timeline':workspacePageName(r)} · Centring`;$('#app').innerHTML=`<aside id="workspace-navigation" class="sidebar ${mobileOpen?'open':''}" aria-label="Main navigation">${workspaceNavigation()}<div class="sidebar-foot"><nav class="nav">${navLink('settings','Settings','settings')}<a href="#help">${icon('help')}Help & next steps</a></nav><a class="person person-link" aria-label="Your profile" href="#settings/profile">${personAvatar()}<span><strong>${esc(state.name)}</strong><small>${esc(state.profileRole||'Grant coordination')}</small></span></a></div></aside><header class="topbar"><button class="iconbtn mobile-toggle" data-action="menu" aria-label="${mobileOpen?'Close':'Open'} navigation" aria-expanded="${mobileOpen}">${icon(mobileOpen?'close':'menu')}</button><div class="workspace-path">${workspaceIdentity()}${r==='today'?'':`<span class="workspace-crumb" aria-hidden="true">/</span><span class="workspace-crumb">${esc(workspacePageName(r))}</span>`}</div><div class="topright"><button type="button" class="sync-attention" data-action="cloud-settings" title="${esc(cloudMessage)}" ${syncNeedsAttention(cloudMessage)?'':'hidden'}>Check sync</button>${notificationBell()}<details class="account-menu"><summary aria-label="Open account menu">${personAvatar()}<span aria-hidden="true">⌄</span></summary><nav aria-label="Account menu"><span>${esc(state.name)}</span><a href="#settings/profile">Your profile</a><a href="#discussions">Team discussion</a><a href="#settings/connectors">Connectors</a><button type="button" class="account-storage" data-action="cloud-settings">Workspace storage<small data-storage-status>${esc(cloudMessage)}</small></button><button type="button" class="textlink" data-demo-signout ${agentConnection==='ready'&&agentSignInMethod==='demo'?'':'hidden'}>Sign out</button></nav></details></div></header><div class="shell"><main id="main" tabindex="-1">${page(r)}</main><footer class="footer">${r==='library'||r.startsWith('studio/')?'Documents · Shared workspace':r==='opportunities'?'Centring · Funding research':'Centring · Your grant workspace'}</footer></div><button type="button" class="beedy-launch" aria-label="Ask Beedy" ${r==='opportunities'?'':'aria-haspopup="dialog"'} aria-controls="beedy-panel" data-action="chat-toggle" aria-expanded="${chatOpen}"><span class="launcher-mark">${beedyMark()}</span><span>Ask Beedy</span></button>`;}
function heading(title,sub=''){return `<div class="page-heading"><h1>${title}</h1>${sub}</div>`}
function todayTabs(active){return `<nav class="tabs" aria-label="Workspace views">${[['today','Overview'],['calendar','Calendar'],['timeline','Timeline'],['readiness','Readiness']].map(([id,label])=>`<a href="#${id}" class="${active===id?'active':''}" ${active===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav>`}
function page(r){if(r==='projects'||r.startsWith('projects/'))return projectsPage(r.split('/')[1]);if(r.startsWith('studio/'))return documentWorkspace(r.split('/')[1]);if(r==='plugins')return pluginsPage();if(r==='discussions'||r.startsWith('discussions/'))return discussionsPage(r.split('/')[1]);if(r==='tasks')return tasksPage();if(r.startsWith('tasks/'))return taskPage(r.split('/')[1]);if(r==='timeline')return timelinePage();if(r==='today')return overview();if(r==='calendar')return calendar();if(r==='readiness')return readinessPage();if(r==='opportunities')return oppPage();if(r==='applications')return applications();if(r==='applications/earlier')return applications();if(r.startsWith('applications/'))return application(r.split('/')[1]);if(r==='reports')return reports();if(r==='reports/demo/portfolio')return demoPortfolio();if(r==='reports/demo'||r==='reports/demo/transition'||r.startsWith('reports/award/'))return awardPage();if(r==='reports/community-arts')return report();if(r==='library')return documentLibrary();if(r==='settings'||r.startsWith('settings/'))return personalSettings(r.split('/')[1]);if(r==='connections')return personalSettings('connectors');if(r==='help')return help();return heading('Page not found')+'<a href="#today" class="btn">Back to today</a>'}
document.addEventListener('click',event=>{
 if(event.target.closest('[data-resume-draft]'))studioTab='application';
 if(event.target.closest('[data-open-support]')){studioTab='source';sourceMode='original';}
});
function oppPage(){return federal.page();}
function opportunity(id){if(id?.startsWith('federal-')){void federal.open(id.slice(8));return;}const o=opportunities.find(x=>x.id===id);if(!o)return;const display=(title,body)=>{if(!noticeReader.show(id,o.funder,o.name,()=>body))showDialog(title,body);};display(`<h2 id="dialog-title">${o.name}</h2>`,`<p class="muted">${o.funder} · ${o.area}</p><p>${o.description}</p><div class="facts"><div><small>Funding range</small><strong>${o.amount}</strong></div><div><small>Application deadline</small><strong>${dateLabel(o.deadline,{day:'numeric',month:'long',year:'numeric'})}</strong></div></div><h3>Why it may fit</h3><p>${o.reason}</p><h3>Before you apply</h3><p>${o.check}</p><p class="small muted">${o.term}</p><p class="inline-message">${state.saved.includes(id)?'Saved to your shortlist. The deadline is on your calendar.':'Save this opportunity to add its deadline to your calendar.'}</p><div class="dialog-actions"><button class="btn primary" data-action="start-application" data-id="${id}">Open application</button><button class="btn" data-action="save-opportunity" data-id="${id}">${state.saved.includes(id)?'Remove from saved':'Save opportunity'}</button></div><p class="note">Example opportunity. Submit applications through the funder’s portal.</p>`)}
function calendar(){const first=new Date(year,month,1);const offset=(first.getDay()+6)%7;const start=new Date(year,month,1-offset);const all=events().filter(e=>filter==='all'||e.type===filter);return heading('Your next steps')+todayTabs('calendar')+`<div class="month-heading"><div><h2>${first.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h2><p class="calendar-zone">Today is ${dateLabel(pacificDate(),{day:'numeric',month:'long'})} · Pacific time</p></div><div class="controls"><button class="btn" data-action="prev-month" aria-label="Previous month">‹</button><button class="btn" data-action="this-month">Today</button><button class="btn" data-action="next-month" aria-label="Next month">›</button></div></div><div class="toolbar"><label for="event-filter" class="small muted">Show</label><select id="event-filter"><option value="all" ${filter==='all'?'selected':''}>All events</option><option value="task" ${filter==='task'?'selected':''}>Team tasks</option><option value="report" ${filter==='report'?'selected':''}>Report deadlines</option><option value="opportunity" ${filter==='opportunity'?'selected':''}>Grant deadlines</option><option value="funding" ${filter==='funding'?'selected':''}>Funding dates</option><option value="decision" ${filter==='decision'?'selected':''}>Decisions & follow-ups</option></select><span class="small muted">Hover or select a day to see its events.</span></div><div class="calendar"><div class="calendar-labels">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div>${d}</div>`).join('')}</div><div class="calendar-grid">${Array.from({length:Math.ceil((offset+new Date(year,month+1,0).getDate())/7)*7},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);const key=iso(d.getFullYear(),d.getMonth(),d.getDate());const ev=all.filter(e=>e.date===key);return `<button class="calday ${d.getMonth()!==month?'outside':''} ${key===selectedDate?'selected':''}" data-action="select-date" data-date="${key}" ${key===pacificDate()?'aria-current="date"':''} aria-pressed="${key===selectedDate}" aria-label="${dateLabel(key,{day:'numeric',month:'long'})}, ${ev.length} events"><span class="daynum ${key===pacificDate()?'todaynum':''}">${d.getDate()}</span>${ev.slice(0,2).map(e=>`<span class="cal-event ${e.done?'done':''}">${esc(e.title)}</span>`).join('')}${ev.length>2?`<span class="small">+${ev.length-2} more</span>`:''}</button>`}).join('')}</div></div><section class="agenda"><div class="sectionhead"><h2>${dateLabel(selectedDate,{weekday:'long',day:'numeric',month:'long'})}</h2><button class="textlink" data-action="add-task" data-date="${selectedDate}">Add task for this day</button></div>${all.filter(e=>e.date===selectedDate).map(eventRow).join('')||'<p class="muted small">No events scheduled.</p>'}</section>`}
function readinessPage(){const complete=readiness.filter(r=>state.readiness[r.id]).length;const next=readiness.find(r=>!state.readiness[r.id]);return heading('Your next steps')+todayTabs('readiness')+`<div class="readiness-top"><h2>${next?'Prepare your application':'Preparation checklist complete'}</h2><p class="intro">${next?`Next up: ${next.title.toLowerCase()}. Check each item when your team has it ready.`:'You have the basics ready. Each funder may still ask for something specific.'}</p><span class="small muted">${complete} of ${readiness.length} essentials ready</span><div class="progress" role="progressbar" aria-valuenow="${complete}" aria-valuemin="0" aria-valuemax="6" aria-label="Readiness essentials"><span style="width:${complete/6*100}%"></span></div></div>${readiness.map(r=>`<div class="checkrow"><input type="checkbox" id="ready-${r.id}" data-ready="${r.id}" ${state.readiness[r.id]?'checked':''}><label for="ready-${r.id}"><strong>${r.title}</strong><p>${r.id==='reviewer'?esc(state.name)+' will review the application before submission.':r.description}</p></label><span class="status">${state.readiness[r.id]?'Ready':'To prepare'}</span></div>`).join('')}<p class="note">This is your team’s checklist, not an eligibility decision. Ticking an item doesn’t upload or verify a document.</p><div class="report-actions"><a href="#opportunities" class="btn ${complete===6?'primary':''}">Explore opportunities</a><a href="#library" class="textlink">View preparation templates</a></div>`}
function report(){const r=state.report;return `<a class="textlink back" href="#reports">← Awards & reports</a>`+heading('Youth transition support')+`<p class="intro">Closeout record · Funding scenario</p><div class="report-sheet"><div class="reportmeta"><div><span>Due</span>${dateLabel(closeoutDue(),{day:'numeric',month:'long',year:'numeric'})}</div><div><span>Award</span>${money(r.awarded)}</div><div><span>Reviewer</span>${esc(state.name)}</div><div><span>Status</span>${closeoutStatus()}</div></div><form id="report-form"><label class="field">What did you deliver?<textarea name="summary" required ${r.sentOn?'readonly':''}>${esc(r.summary)}</textarea></label><label class="field">What difference did it make?<textarea name="impact" required ${r.sentOn?'readonly':''}>${esc(r.impact)}</textarea></label><div class="money-inputs"><label class="field">Total spent ($)<input type="number" name="spent" min="0" max="${r.awarded}" step="0.01" required ${r.sentOn?'readonly':''} value="${r.spent}"></label><div><span class="small muted">Remaining award balance</span><p id="balance" style="font-size:23px;margin-top:12px">${money(r.awarded-r.spent)}</p></div></div><p class="small muted">Confirm with your funder how any unspent funds should be handled.</p><div class="approval" ${r.sentOn?'hidden':''}><label><input type="checkbox" name="checked" ${r.checked?'checked':''}>I have checked the programme summary and spending figures.</label></div><div class="report-actions"><button class="btn primary" type="submit" name="action" value="approve" ${r.sentOn?'hidden':''}>${r.approved?'Confirm review':'Mark reviewed'}</button><button class="btn" type="submit" name="action" value="save" ${r.sentOn?'hidden':''}>Save changes</button><button class="textlink" type="submit" name="action" value="download">Export record</button></div></form><section class="section"><h3>Submission record</h3>${r.sentOn?`<p>Sent to the funder on ${dateLabel(r.sentOn,{day:'numeric',month:'long',year:'numeric'})}.</p>`:`<p class="small muted">After sending the report through the funder’s portal, record the date here.</p><form id="report-sent-form"><label class="field">Date sent<input type="date" name="sentOn" required max="${pacificDate()}" value="${pacificDate()}" ${r.approved?'':'disabled'}></label><button class="btn" ${r.approved?'':'disabled'}>Record as sent</button>${r.approved?'':'<p class="note">Review the figures first.</p>'}</form>`}</section></div>`}
function money(n){return Number(n).toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})}
function library(){return heading('Library')+'<p class="intro">Simple starting points for your team. Download a template and make it your own.</p>'+[['brief','Programme brief','Outline your idea, people, activities, and intended impact.'],['budget','Budget worksheet','List your costs, contributions, and funding request.'],['closeout','Closeout checklist','Gather the outcomes and figures for your final report.']].map(([id,title,desc])=>`<div class="simple-row"><div class="row-main"><h3>${title}</h3><p class="small muted">${desc}</p></div><button class="btn" data-action="template" data-id="${id}">Download</button></div>`).join('')+'<p class="note">Templates are text or CSV files. No organisation documents have been uploaded.</p>'}
function legacySettings(){return heading('Settings')+`<div class="settings"><form id="settings-form"><label class="field">Organisation name<input name="org" value="${esc(state.org)}" required maxlength="80"></label><label class="field">Reviewer name<input name="name" value="${esc(state.name)}" required maxlength="60"></label><button class="btn primary">Save details</button></form><section><h3>Workspace settings</h3><p class="muted small">Workspace changes sync to the cloud. Example records are included. Submit applications through the funder’s portal.</p><button class="btn danger" data-action="reset">Reset workspace</button></section></div>`}
function help(){return heading('Help & next steps')+`<p class="intro">Find grants, manage applications, and review documents. Your work syncs to your signed-in workspace.</p><div class="simple-row"><div class="row-main"><h3>Find something that fits</h3><p class="small muted">Open a grant, check the fit, and save it. Its deadline will appear in Calendar.</p></div><a class="btn" href="#opportunities">Opportunities</a></div><div class="simple-row"><div class="row-main"><h3>Get your essentials ready</h3><p class="small muted">Work through a practical six-item checklist before starting a proposal.</p></div><a class="btn" href="#readiness">Readiness</a></div><div class="simple-row"><div class="row-main"><h3>Review a report</h3><p class="small muted">Record what the award delivered, how much was spent, and when your team sent the report.</p></div><a class="btn" href="#reports/community-arts">Review report</a></div><button class="btn" type="button" data-guidance-practice>Open practice space</button>`}
let priorFocus;
// A reminder remains outstanding until its work is completed or it is explicitly addressed.
function notificationKey(event){return JSON.stringify([event.type,event.id,event.date,event.title]);}
function notificationItems(today=new Date()){
 const until=plusDays(pacificDate(today),7);
 const addressed=state.addressedNotifications||{};
 return events().filter(e=>!e.done&&e.status!=='done'&&e.date<=until).map(e=>({...e,key:notificationKey(e),addressed:!!addressed[notificationKey(e)]}));
}
function setNotificationAddressed(key,value,today=new Date()){
 if(!notificationItems(today).some(e=>e.key===key))return false;
 const addressed={...state.addressedNotifications};
 if(value)addressed[key]=true;else delete addressed[key];
 return savePersonalState({...state,addressedNotifications:addressed});
}
function notificationBell(){
 const count=notificationItems().filter(e=>!e.addressed).length;
 return `<button class="iconbtn notification-bell" data-action="notifications" aria-label="Notifications, ${count} outstanding" title="${count} outstanding notifications">${icon('bell')}<span class="notification-count ${count?'':'is-empty'}" aria-hidden="true">${count>99?'99+':count}</span></button>`;
}
function refreshNotificationBell(){const bell=document.querySelector('.notification-bell');if(bell){const restoreFocus=priorFocus===bell;bell.outerHTML=notificationBell();if(restoreFocus)priorFocus=document.querySelector('.notification-bell');}}
function showNotifications(tab='pending'){
 const items=notificationItems(),pending=items.filter(e=>!e.addressed),addressed=items.filter(e=>e.addressed),shown=tab==='addressed'?addressed:pending;
 showDialog('<h2 id="dialog-title">Notifications</h2>',`<div class="notification-centre"><p class="muted small">Overdue items and dates in the next seven days.</p><div class="pilltabs notification-tabs"><button data-action="notification-tab" data-id="pending" aria-pressed="${tab==='pending'}" class="${tab==='pending'?'active':''}">Outstanding <span>${pending.length}</span></button><button data-action="notification-tab" data-id="addressed" aria-pressed="${tab==='addressed'}" class="${tab==='addressed'?'active':''}">Addressed <span>${addressed.length}</span></button></div><div class="notification-list">${shown.length?shown.map(e=>`<article class="notification-item"><div class="notification-symbol">${icon(e.type==='task'?'today':e.type==='report'?'file':'bell')}</div><div class="notification-content"><h3>${esc(e.title)}</h3><p>${dateLabel(e.date,{day:'numeric',month:'long',year:'numeric'})}</p><div class="notification-actions"><button class="textlink" data-action="reminder-day" data-date="${esc(e.date)}" aria-label="View ${esc(e.title)}">View in calendar</button><button class="btn" data-action="${e.addressed?'notification-restore':'notification-address'}" data-key="${esc(e.key)}" aria-label="${e.addressed?'Restore':'Mark addressed:'} ${esc(e.title)}">${e.addressed?'Restore':'Mark addressed'}</button></div></div></article>`).join(''):`<div class="notification-empty">${icon('bell')}<h3>${tab==='addressed'?'No addressed notifications':'You’re all caught up'}</h3><p>${tab==='addressed'?'Items you mark addressed will appear here.':'New reminders will appear as dates approach.'}</p></div>`}</div><p class="notification-footnote">Addressing a reminder clears it from the bell. It doesn’t complete the task or change its deadline.</p></div>`);
 document.querySelector(`.notification-tabs [data-id="${tab}"]`)?.focus();
}
function showDialog(title,body){const d=$('#detail');if(!d.open)priorFocus=document.activeElement;d.innerHTML=`<div class="dialoghead">${title}<button class="iconbtn close" data-action="close-dialog" aria-label="Close dialog">${icon('close')}</button></div>${body}`;if(!d.open)d.showModal();}
function closeDialog(){$('#detail').close();priorFocus?.isConnected&&priorFocus.focus()}
function download(name,text,type='text/plain'){const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);toast('Download ready')}
document.addEventListener('click',e=>{if(e.target.closest('.skip')){e.preventDefault();$('#main').focus();return}const b=e.target.closest('[data-action]');if(!b)return;const id=b.dataset.id;switch(b.dataset.action){case'menu':mobileOpen=!mobileOpen;render();break;case'close-dialog':closeDialog();break;case'opportunity':opportunity(id);break;case'save-opportunity':state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];persist();render();opportunity(id);break;case'start-application':if(!state.applications[id]){state.applications[id]=newApplication(id);if(!state.saved.includes(id))state.saved.push(id);persist()}closeDialog();go('applications/'+id);break;case'day':selectedDate=b.dataset.date;year=Number(selectedDate.slice(0,4));month=Number(selectedDate.slice(5,7))-1;go('calendar');break;case'select-date':selectedDate=b.dataset.date;render();document.querySelector('.agenda')?.scrollIntoView({block:'nearest',behavior:'auto'});break;case'prev-month':month--;if(month<0){month=11;year--}selectedDate=iso(year,month,1);render();break;case'next-month':month++;if(month>11){month=0;year++}selectedDate=iso(year,month,1);render();break;case'this-month':selectToday();render();break;case'add-task':addTask({date:b.dataset.date});break;case'toggle-task':{const t=state.tasks.find(t=>t.id===id);if(t&&myTask(t)){taskUpdateStamp(t);t.done=!t.done;t.status=t.done?'done':'todo';t.checks=(t.checks||[]).map(c=>({...c,done:t.done}));persist();render()}break;}case'delete-task':showDialog('<h2 id="dialog-title">Remove this task?</h2>',`<p>This removes it from your calendar.</p><div class="dialog-actions"><button class="btn" data-action="close-dialog">Keep task</button><button class="btn danger" data-action="confirm-delete-task" data-id="${id}">Remove task</button></div>`);break;case'confirm-delete-task':state.tasks=state.tasks.filter(t=>t.id!==id);persist();closeDialog();render();toast('Task removed');break;case'open-report':closeDialog();go('reports/community-arts');break;case'notifications':showNotifications();break;case'notification-tab':showNotifications(b.dataset.id);break;case'notification-address':if(setNotificationAddressed(b.dataset.key,true)){refreshNotificationBell();showNotifications();}break;case'notification-restore':if(setNotificationAddressed(b.dataset.key,false)){refreshNotificationBell();showNotifications('addressed');}break;case'reminder-day':closeDialog();selectedDate=b.dataset.date;year=Number(selectedDate.slice(0,4));month=Number(selectedDate.slice(5,7))-1;go('calendar');break;case'template':if(id==='budget')download('Centring-budget-template.csv','Item,Quantity,Unit cost,Total cost,Notes\nProgram staffing,,,,\nMaterials,,,,\nVenue,,,,\nAccessibility support,,,,\nOther contributions,,,,','text/csv');else download('Centring-'+id+'-template.txt',id==='brief'?'PROGRAMME BRIEF\n\nProgramme name:\n\nPeople and place:\n\nWhat will you do?\n\nWhat difference will it make?\n\nActivities and timeline:\n\nFunding requested:\n\nTeam reviewer:\n':'CLOSEOUT CHECKLIST\n\n[ ] Confirm delivered activities\n[ ] Gather participant feedback\n[ ] Reconcile spending against budget\n[ ] Check remaining funds with the funder\n[ ] Review supporting evidence\n[ ] Get final team approval\n[ ] Submit through the funder portal\n[ ] Keep a copy of the confirmation\n');break;case'reset':showDialog('<h2 id="dialog-title">Start fresh?</h2>','<p>This clears your saved opportunities, application drafts, tasks, discussions, and checklist changes. Uploaded documents and their drafts are kept in your document library.</p><div class="dialog-actions"><button class="btn" data-action="close-dialog">Keep my changes</button><button class="btn danger" data-action="confirm-reset">Reset workspace</button></div>');break;case'confirm-reset':state=defaults();migrateDemo();persist();closeDialog();go('today');toast('Workspace reset');break;}});
document.addEventListener('input',e=>{if(e.target.name==='spent'&&$('#balance'))$('#balance').textContent=money(state.report.awarded-Number(e.target.value));if(e.target.closest('#report-form')&&e.target.name!=='checked')$('#report-form [name=checked]').checked=false;});
document.addEventListener('change',e=>{if(e.target.dataset.ready){state.readiness[e.target.dataset.ready]=e.target.checked;persist();const id=e.target.id;render();document.getElementById(id)?.focus();}if(e.target.id==='event-filter'){filter=e.target.value;render()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=new FormData(f);if(f.id==='task-form'){const title=String(d.get('title')).trim();if(!title){f.elements.title.setCustomValidity('Give your task a name.');f.elements.title.reportValidity();f.elements.title.oninput=()=>f.elements.title.setCustomValidity('');return}state.tasks.push({id:crypto.randomUUID(),title,date:String(d.get('date')),type:'task',done:false});selectedDate=String(d.get('date'));year=Number(selectedDate.slice(0,4));month=Number(selectedDate.slice(5,7))-1;persist();closeDialog();render();toast('Task added to your calendar')}if(f.id==='application-form-legacy'){const id=f.dataset.id;state.applications[id]={title:String(d.get('title')).trim(),description:String(d.get('description')).trim(),amount:Number(d.get('amount')),status:e.submitter?.value==='review'?'review':'draft'};persist();render();toast(e.submitter?.value==='review'?'Draft ready for your team to review':'Draft saved')}if(f.id==='report-sent-form'){
 const sentOn=String(d.get('sentOn')||'');
 if(!state.report.approved||state.report.sentOn||!/^\d{4}-\d{2}-\d{2}$/.test(sentOn)||sentOn>pacificDate())return;
 state.report.sentOn=sentOn;persist();render();toast('Report submission recorded');return;
}if(f.id==='report-form'){const action=e.submitter?.value||'save';if(state.report.sentOn&&action!=='download')return;const checked=d.get('checked')==='on';if(action==='approve'&&!checked){toast('Check the summary and spending figures before approving.');f.elements.checked.focus();return}const changed=state.report.summary!==d.get('summary')||state.report.impact!==d.get('impact')||state.report.spent!==Number(d.get('spent'));state.report={...state.report,summary:String(d.get('summary')),impact:String(d.get('impact')),spent:Number(d.get('spent')),checked,approved:action==='approve'||(!changed&&checked&&state.report.approved)};persist();if(action==='download'){const r=state.report;download('Welcoming-Spaces-closeout.txt',`WELCOMING SPACES CLOSEOUT RECORD\nSample data\n\nOrganisation: ${state.org}\nReviewer: ${state.name}\nStatus: ${closeoutStatus()}\nDue: ${dateLabel(closeoutDue())}\n\nWHAT WE DELIVERED\n${r.summary}\n\nTHE DIFFERENCE IT MADE\n${r.impact}\n\nAward: ${money(r.awarded)}\nSpent: ${money(r.spent)}\nRemaining: ${money(r.awarded-r.spent)}\n\nReport sent: ${r.sentOn||'Not recorded'}\n`)}else toast(action==='approve'?'Closeout figures reviewed.':'Report saved');render()}if(f.id==='settings-form'){state.org=String(d.get('org')).trim()||defaults().org;state.name=String(d.get('name')).trim()||defaults().name;persist();render();toast('Details saved')}});
window.addEventListener('hashchange',()=>{generalChat=false;pinnedDocumentId=null;excludedDocumentId=null;mobileOpen=false;if($('#detail').open)closeDialog();render();window.scrollTo(0,0);$('#main').focus({preventScroll:true})});
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeDialog()}});

// Connected demo workspace: real UI state, sample records, no external submissions.
const members=[{id:'sarah',name:()=>state.name,role:'Grant coordination'},{id:'alex',name:()=> 'Finance team',role:'Budget review'},{id:'jordan',name:()=> 'Program team',role:'Program delivery'}];
const prepSteps=['Programme brief','Budget checked','Eligibility confirmed','Supporting documents','Final team review'];
const stages={draft:'Draft in progress',review:'Ready for review',submitted:'Submitted',awarded:'Award confirmed',received:'Funding received',declined:'Not awarded'};
const taskStates={todo:'To do',doing:'In progress',done:'Complete'};
let chatExpanded=false,chatOpen=false,floatingChat=false,taskOwner='all',taskFilter='active',appFilter='all',timelineStart=weekStart(),chatDraft='',taskEditId=null;
const ownerName=id=>members.find(m=>m.id===id)?.name()||'Unassigned';
function newApplication(id){return {title:'Caregiver Resource Navigation',description:'Help caregivers identify local services, plan referrals, and follow up with participating families.',amount:15000,status:'draft',owner:'sarah',start:pacificDate(),deadline:opportunities.find(o=>o.id===id)?.deadline||sampleDate(21),checks:prepSteps.map((name,i)=>({name,done:i===0})),history:[]};}
const starterTaskChanges = {
 "Check the workshop budget": "Review caregiver navigation costs",
 "Confirm artist fees and accessibility costs before Sarah gives the final OK.": "Confirm navigation, interpretation and transportation costs with the grants team.",
 "Check artist fees": "Check navigation costs",
 "Confirm venue costs": "Confirm travel costs",
 "Review accessibility costs": "Review interpretation costs",
 "Confirm accessible venue dates": "Confirm transition planning appointments",
 "Hold the next workshop dates with the community centre.": "Coordinate appointment availability with the transition support team.",
 "Check availability": "Check appointment availability",
 "Confirm access arrangements": "Confirm travel arrangements"
};
const starterReportChanges = {
 "We fitted adjustable worktables and installed a portable ramp at the community studio.": "Review the transition support delivered during the reporting period.",
 "Families can use the same entrance and join sessions at tables that adjust to their needs.": "Confirm participation and follow-up outcomes with the program team."
};
const starterApplications = {
 creative: ['Open Studio Saturdays','Caregiver Resource Navigation','Help caregivers identify local services, plan referrals, and follow up with participating families.'],
 heritage: ['Neighbourhood Stories','Head Start Family Engagement','Coordinate family engagement and referrals with participating early childhood centers.'],
 spaces: ['A More Welcoming Studio','Independent Living Transition Support','Support transition planning and access to practical resources for young people leaving foster care.']
};
function adoptUpbringContext(workspace){
 function replaceSuppliedText(record,fields,changes){
  for(const field of fields){
   const value=record?.[field];
   if(typeof value==='string' && Object.hasOwn(changes,value))record[field]=changes[value];
  }
 }
 if(workspace.name==='Sarah Holmes')workspace.name='Grants team';
 if(fromRetiredWorkspace(workspace.org))workspace.org='Upbring';
 if(Array.isArray(workspace.chat))workspace.chat=activeChatTurns(workspace.chat);
 for(const [id,[oldTitle,title,description]] of Object.entries(starterApplications)){
  const record=workspace.applications?.[id];
  if(record?.title===oldTitle)record.title=title;
  if(record?.description==='Free weekend art workshops for young people in our neighbourhood.')record.description=description;
 }
 for(const task of workspace.tasks||[]){
  if(!['budget','venue'].includes(task.id))continue;
  replaceSuppliedText(task,['title','notes'],starterTaskChanges);
  for(const check of task.checks||[])replaceSuppliedText(check,['name'],starterTaskChanges);
 }
 replaceSuppliedText(workspace.report,['summary','impact'],starterReportChanges);
 refreshStarterDiscussions(workspace.discussions);
 return workspace;
}
function migrateDemo(){
 if(state.version!==2){
  const seeds={creative:{...newApplication('creative'),checks:prepSteps.map((name,i)=>({name,done:i<3}))},heritage:{...newApplication('heritage'),title:'Head Start Family Engagement',description:'Coordinate family engagement and referrals with participating early childhood centers.',round:'Community round',deadline:sampleDate(-3),start:sampleDate(-21),amount:30000,status:'submitted',submitted:sampleDate(-3),reference:'LCF-2026-041',decisionDate:sampleDate(25),followup:sampleDate(11),acknowledged:true,checks:prepSteps.map(name=>({name,done:true})),history:[{label:'Submission recorded',date:sampleDate(-3)},{label:'Receipt confirmed by funder',date:sampleDate(-2)}]},spaces:{...newApplication('spaces'),title:'Independent Living Transition Support',description:'Support transition planning and access to practical resources for young people leaving foster care.',round:'Community round',deadline:sampleDate(-10),start:sampleDate(-28),amount:12000,status:'awarded',owner:'alex',submitted:sampleDate(-12),reference:'NF-2026-118',decisionDate:sampleDate(-4),fundingDate:sampleDate(11),acknowledged:true,checks:prepSteps.map(name=>({name,done:true})),history:[{label:'Submission recorded',date:sampleDate(-12)},{label:'Award confirmed',date:sampleDate(-4)}]}};
  state.applications={...seeds,...state.applications};
  for(const [id,a] of Object.entries(state.applications)){state.applications[id]={...newApplication(id),...a,checks:a.checks||prepSteps.map((name,i)=>({name,done:a.status==='review'||i<2})),history:a.history||[]};}
  state.tasks=state.tasks.map(t=>({...t,owner:'sarah',start:sampleDate(0),status:t.done?'done':'todo',related:t.id==='team'?'creative':'',notes:'',checks:[{name:'Complete the review',done:!!t.done}]}));
  state.tasks.push({id:'budget',title:'Review caregiver navigation costs',owner:'alex',start:sampleDate(0),date:sampleDate(3),status:'doing',done:false,type:'task',related:'creative',notes:'Confirm navigation, interpretation and transportation costs with the grants team.',checks:[{name:'Check navigation costs',done:true},{name:'Confirm travel costs',done:true},{name:'Review interpretation costs',done:false}]},{id:'funding-setup',title:'Prepare for the funding arrival',owner:'alex',start:sampleDate(7),date:sampleDate(11),status:'todo',done:false,type:'task',related:'spaces',notes:'Check the award agreement and confirm the expected payment with the funder. Record the receipt only after funds land.',checks:[{name:'Check the signed agreement',done:false},{name:'Confirm the payment date',done:false},{name:'Set up a project budget code',done:false}]},{id:'venue',title:'Confirm transition planning appointments',owner:'jordan',start:sampleDate(1),date:sampleDate(9),status:'todo',done:false,type:'task',related:'spaces',notes:'Coordinate appointment availability with the transition support team.',checks:[{name:'Check appointment availability',done:false},{name:'Confirm travel arrangements',done:false}]});
  state.version=2;state.chat=[];
 }
 state.chat=state.chat||[];
 if(!Array.isArray(state.discussions))state.discussions=seedDiscussions(pacificDate());
 state.discussionDrafts=state.discussionDrafts||{};
}
migrateDemo();adoptUpbringContext(state);persist();
function mountDocumentVoice(){const d=studioDoc();if(!d)return;const target=document.querySelector('.studio-tabs')||document.querySelector('[aria-label="Document views"]');target?.append(voiceButton(()=>{const edits=d.review?.edits||[];if(!edits.length)return null;return {kind:'edits',total:edits.length,edits:edits.slice(0,12).map(e=>({status:e.status||'suggested',before:String(e.before||'').slice(0,500),after:String(e.after||e.suggested||'').slice(0,500),reason:String(e.reason||'').slice(0,300)}))};}));}

function projectReadingPosition(){
 const pane=document.querySelector('.project-thread');
 if(!pane||!pane.dataset)return ()=>{};
 const mode=pane.dataset.mode;
 const listTop=document.querySelector('.project-work .opportunity-list')?.scrollTop||0;
 const transcriptTop=pane.querySelector('.project-transcript').scrollTop;
 const active=document.activeElement;
 const input=pane.contains(active)&&active.tagName==='TEXTAREA'?{id:active.id,start:active.selectionStart,end:active.selectionEnd}:null;
 return ()=>{
  const next=document.querySelector('.project-thread');
  if(next?.dataset.mode!==mode)return;
  next.querySelector('.project-transcript').scrollTop=transcriptTop;
  document.querySelector('.project-work .opportunity-list').scrollTop=listTop;
  if(input?.id){const field=document.getElementById(input.id);if(field&&!field.disabled){field.focus({preventScroll:true});field.setSelectionRange(input.start,input.end);}}
 };
}
function render(){resumeWrittenDraft();const restoreProject=projectReadingPosition();const chatPosition=chatReadingPosition();const activePrompt=document.activeElement?.id==='home-prompt'?[document.activeElement.selectionStart,document.activeElement.selectionEnd]:null;document.body.classList.toggle('nav-pinned',navigationPinned);document.body.classList.toggle('today-view',route()==='today');hideDayPreview();syncBeedyDocument();stopSourceViewer();renderBase();restoreProject();if(route()==='opportunities'){const heading=$('.funding-heading'),launcher=$('.beedy-launch');if(heading&&launcher)heading.append(launcher);}if(activePrompt){const input=document.querySelector('#home-prompt');if(input){input.focus({preventScroll:true});input.setSelectionRange(...activePrompt);}}document.querySelectorAll('[data-organisation-banner]').forEach(blendOrganisationBanner);federal.mount();if(route().startsWith('studio/'))mountDocumentVoice();placeChatPanel(chatPosition);if(route().startsWith('studio/')&&shouldMountSourceViewer(studioDoc(),studioTab,sourceMode))mountSourceViewer(studioDoc(),studioTab==='review'?{review:true,mode:reviewMode,onSelect:selectReviewSuggestion}:{});}
function daysBetween(a,b){return Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000)}
function plusDays(d,n){const date=new Date(d+'T12:00:00');date.setDate(date.getDate()+n);return iso(date.getFullYear(),date.getMonth(),date.getDate())}
function taskProgress(t){return t.done?100:t.checks?.length?Math.round(t.checks.filter(c=>c.done).length/t.checks.length*100):0}
function applicationProgress(a){if(['submitted','awarded','received','declined'].includes(a.status))return {value:a.status==='received'||a.status==='declined'?100:a.status==='awarded'?67:a.acknowledged?33:0,label:'Follow-up milestones',detail:a.status==='declined'?'Decision recorded · Application closed':`${Number(!!a.acknowledged)+Number(['awarded','received'].includes(a.status))+Number(a.status==='received')} of 3 milestones recorded`};const n=a.checks.filter(c=>c.done).length;return {value:Math.round(n/a.checks.length*100),label:'Preparation',detail:`${n} of ${a.checks.length} steps complete`};}
function progressHTML(p){return `<div class="work-progress"><div><span>${p.label}</span><strong>${p.value}%</strong></div><div class="progress" role="progressbar" aria-label="${p.label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.value}"><span style="width:${p.value}%"></span></div><small>${p.detail}</small></div>`}
function grant(id){return opportunities.find(o=>o.id===id)}
function ownerSelect(value,name='owner'){return `<select name="${name}"><option value="">Unassigned</option>${members.map(m=>`<option value="${m.id}" ${value===m.id?'selected':''}>${esc(m.name())} · ${m.role}</option>`).join('')}</select>`}
function relatedSelect(value){
 const choices=[...Object.keys(state.applications).map(id=>[id,state.applications[id].title]),...studioDocuments.filter(d=>d.applicationDraft&&!d.legacyCase).map(d=>[d.id,d.applicationDraft.title])];
 return `<select name="related"><option value="">General team task</option>${choices.map(([id,label])=>`<option value="${esc(id)}" ${value===id?'selected':''}>${esc(label)}</option>`).join('')}</select>`;
}
// The personal profile is the first workspace member; other entries are assignment targets.
function myTask(t){return t.owner===members[0].id;}
function taskUpdateStamp(t){
 t.progressUpdate={by:state.name,at:new Date().toISOString()};
}
function taskDiscussionLinks(t){
 const threads=state.discussions.filter(thread=>thread.id===t.discussionId||thread.related==='tasks/'+t.id);
 return `<section><h2>Team discussion</h2>${threads.length?threads.map(thread=>`<a class="case-file" href="#discussions/${esc(thread.id)}">${icon('chat')}${esc(thread.title)} · ${thread.messages.length} messages</a>`).join(''):`<button class="textlink" data-action="task-discuss" data-id="${esc(t.id)}">Start a discussion</button>`}</section>`;
}
function taskRow(t){
 return `<div class="work-line">${myTask(t)?`<button class="work-check" data-action="toggle-task" data-id="${esc(t.id)}" aria-label="${t.done?'Reopen':'Complete'} ${esc(t.title)}" aria-pressed="${!!t.done}">${t.done?'✓':''}</button>`:`<span class="work-check" aria-label="${t.done?'Complete':'Open'}">${t.done?'✓':''}</span>`}<a href="#tasks/${esc(t.id)}" class="work-name"><strong>${esc(t.title)}</strong>${linkedTaskContext(t)?'<small>'+esc(linkedTaskContext(t))+'</small>':''}</a><span class="work-person">${personAvatar(t.owner)}<span>${esc(ownerName(t.owner))}</span></span><time datetime="${esc(t.date)}">${dateLabel(t.date)}</time><span class="work-state">${esc(taskStates[t.status]||'To do')}</span></div>`;
}
function tasksPage(){
 const visible=state.tasks.filter(t=>(taskOwner==='all'||t.owner===taskOwner)&&(taskFilter==='all'||(taskFilter==='complete'?t.done:taskFilter==='active'?!t.done:t.status===taskFilter))).sort((a,b)=>a.date.localeCompare(b.date));
 const groups=[['doing','In progress'],['todo','To do'],['done','Completed']];
 const earlier=visible.filter(t=>t.related&&state.applications[t.related]&&!caseDocument(t.related));
 const current=visible.filter(t=>!earlier.includes(t));
 return `<div class="matter-room"><header class="matter-head"><h1>Team tasks</h1><button class="btn primary" data-action="add-task">+ New task</button></header><div class="task-controls"><div class="desk-tabs">${[['active','Open'],['complete','Completed'],['all','All tasks']].map(([key,label])=>`<button data-work-filter="${key}" aria-pressed="${taskFilter===key}">${label}</button>`).join('')}</div><label>Assignee <select id="task-owner"><option value="all">Everyone</option>${members.map(m=>`<option value="${m.id}" ${taskOwner===m.id?'selected':''}>${esc(m.name())}</option>`).join('')}<option value="" ${taskOwner===''?'selected':''}>Unassigned</option></select></label></div>
 ${groups.map(([key,label])=>{const rows=current.filter(t=>(t.done?'done':t.status||'todo')===key);return rows.length?`<section class="work-group"><header><i class="work-dot ${key}"></i><h2>${label}</h2><small>${rows.length}</small></header>${rows.map(taskRow).join('')}</section>`:'';}).join('')}${earlier.length?`<details class="earlier-records" ${current.length?'':'open'}><summary>Earlier project tasks · ${earlier.length}</summary>${earlier.map(taskRow).join('')}</details>`:''}${visible.length?'':'<p class="desk-empty">No tasks in this view.</p>'}</div>`;
}
function taskPage(id){
 const t=state.tasks.find(t=>t.id===id);if(!t)return heading('Task unavailable');
 const label=linkedTaskContext(t),parent=taskCase(t);
 return `<div class="matter-room"><a href="#tasks" class="matter-back">← Team tasks</a><header class="matter-head"><div><p class="matter-kicker">${esc(taskStates[t.status]||'To do')}</p><h1>${esc(t.title)}</h1><p class="matter-byline">Assigned to ${esc(ownerName(t.owner))}</p></div><button class="btn" data-work-edit="${esc(id)}">Edit task</button></header><div class="matter-layout"><section class="matter-main"><div class="desk-section-head"><h2>${myTask(t)?'Your checklist':'Assigned checklist'}</h2>${myTask(t)?`<button class="textlink" data-work-edit="${esc(id)}">Add step</button>`:`<button class="textlink" data-action="record-task-progress" data-id="${esc(id)}">Record progress</button>`}</div>${(t.checks||[]).map((c,i)=>`<button class="check-line" ${myTask(t)?`data-work-step="${i}" data-id="${esc(id)}"`:'disabled'} aria-pressed="${!!c.done}"><i>${c.done?'✓':''}</i><span>${esc(c.name)}</span></button>`).join('')||'<p class="desk-empty">No checklist steps.</p>'}<div class="desk-section-head"><h2>Notes</h2></div><p class="work-notes">${esc(t.notes||'No notes yet.')}</p></section><aside class="matter-aside"><section><h2>Task details</h2><dl><dt>Starts</dt><dd>${dateLabel(t.start||t.date)}</dd><dt>Due</dt><dd>${dateLabel(t.date)}</dd></dl>${progressHTML({label:'Checklist',value:taskProgress(t),detail:(t.checks||[]).filter(c=>c.done).length+' of '+(t.checks||[]).length+' steps complete'})}${t.progressUpdate?`<p class="desk-empty">Updated by ${esc(t.progressUpdate.by)} · ${esc(discussionTime(t.progressUpdate.at))}</p>`:''}</section>${taskDiscussionLinks(t)}
 ${label||t.documentId?`<section><h2>Related work</h2>${parent?'<a class="case-file" href="#applications/'+esc(parent.id)+'">'+esc(label)+' <i class=direction-arrow aria-hidden=true></i></a>':esc(label)}${t.documentId?'<a class="case-file" href="#studio/'+esc(t.documentId)+'">Open source document <i class=direction-arrow aria-hidden=true></i></a>':''}</section>`:''}</aside></div></div>`;
}
function taskFields(t,fit){
 return `<label class="field">Task<input name="title" maxlength="120" required placeholder="What needs doing?" value="${esc(t.title||'')}"></label><div class="work-fields"><label class="field">Assignee${ownerSelect(t.owner)}</label><label class="field">Due<input type="date" name="date" required value="${esc(t.date)}"></label></div>
 ${fit?`<p class="task-context">Opportunity · ${esc(fit.title)}</p>`:''}<details class="task-options"><summary>Details and scheduling</summary><label class="field">Start date<input type="date" name="start" required value="${esc(t.start)}"></label><label class="field">Related application${relatedSelect(t.related)}</label><label class="field">Notes<textarea name="notes" maxlength="6000" rows="3">${esc(t.notes||'')}</textarea></label></details>`;
}
function addTask(context={}){
 const date=context.date||pacificDate();
 const linked=context.caseId||((route().startsWith('applications/')||route().startsWith('studio/'))?route().split('/')[1]:'');
 caseDialog('New task',`<form id="new-team-task" class="work-form" data-return-research="${esc(context.returnNotice?.research)}" data-return-live="${esc(context.returnNotice?.live)}" data-opportunity="${esc(context.key||'')}" data-title="${esc(context.title||'')}">${taskFields({owner:'sarah',related:linked,start:date,date},context.key?context:null)}<button class="btn primary">Create task</button></form>`);
}
function recordTaskProgress(id){
 const task=state.tasks.find(t=>t.id===id);if(!task)return;
 caseDialog('Record progress',`<form id="task-progress-form" class="work-form" data-id="${esc(id)}"><p>${esc(task.title)} · Assigned to ${esc(ownerName(task.owner))}</p>${task.checks.length?task.checks.map((c,i)=>`<label class="step-check"><input type="checkbox" name="step-${i}" ${c.done?'checked':''}>${esc(c.name)}</label>`).join(''):`<label class="step-check"><input type="checkbox" name="done" ${task.done?'checked':''}>Task complete</label>`}<small>Recording as ${esc(state.name)}</small><button class="btn primary">Save progress</button></form>`);
}
function editTaskDialog(id){
 const t=state.tasks.find(t=>t.id===id);if(!t)return;
 caseDialog('Edit task',`<form id="task-edit-form" data-id="${esc(id)}" class="work-form">${taskFields(t,t.opportunityKey?{title:t.opportunityTitle}:null)}<label class="field">Status<select name="status">${Object.entries(taskStates).map(([key,label])=>`<option value="${key}" ${t.status===key?'selected':''}>${label}</option>`).join('')}</select></label><div>${(t.checks||[]).map((step,i)=>`<label class="step-check"><input type="checkbox" name="step-${i}" ${step.done?'checked':''}>${esc(step.name)}</label>`).join('')}</div><label class="field">Add step<input name="newstep" maxlength="100"></label><div class="dialog-actions"><button class="btn primary" value="save">Save task</button><button class="btn" value="complete">Mark complete</button></div></form>`);
}
document.addEventListener('click',event=>{
 const filter=event.target.closest('[data-work-filter]');if(filter){taskFilter=filter.dataset.workFilter;render();}
});
const applicationStages={draft:'Drafting',ready:'Ready for review',review:'In review',reviewed:'Reviewed',submitted:'Submitted',awarded:'Awarded',declined:'Declined'};
function caseDocument(id){
 return studioDocuments.find(d=>d.applicationDraft&&(d.id===id||d.legacyCase===id));
}
function caseIdFor(doc){return doc.legacyCase||doc.id;}
function legacyNarrative(a){
 return {title:a.title,sections:[{question:'Project overview',answer:a.description||''},{question:'Funding requested',answer:money(a.amount)}]};
}
function caseInfo(id){
 const legacy=state.applications[id],doc=caseDocument(id);
 if(!legacy&&!doc)return null;
 const draft=doc?.applicationDraft,notice=legacy?grant(id):doc.opportunity||draft.grant;
 const submitted=legacy?.submissionCopy||doc?.submissionCopy||
  (id==='heritage'&&legacy?.reference==='LCF-2026-041'?{...heritageExample,date:legacy.submitted,reference:legacy.reference,example:true}:null);
 const key=opportunityKey({...notice,researchId:draft?.researchId||notice?.researchId});
 const tasks=state.tasks.filter(t=>t.related===id||(!t.related&&key&&t.opportunityKey===key));
 const checks=legacy?legacy.checks.map(c=>c.done):(draft?.sections||[]).map(s=>s.status==='approved');
 return {id,legacy,doc,notice,submitted,tasks,key,title:draft?.title||legacy?.title,stage:applicationStage(doc,legacy),
  agency:notice?.agency||notice?.funder||draft?.sources?.find(s=>s.role==='notice')?.name||'',
  copy:draft?narrativeCopy(draft):legacyNarrative(legacy),progress:submitted?.preparation||recordProgress(checks,tasks)};
}
function resumeWrittenDraft(){
 const [view,id]=route().split('/');
 if(!id||!['studio','applications'].includes(view))return;
 const doc=view==='studio'?studioDoc(id):caseDocument(id);
 if(doc?.applicationDraft?.preparation!=='fresh'||doc.applicationDraft.sections.some(s=>s.answer.trim()))return;
 const current=caseInfo(caseIdFor(doc));
 if(!current?.key||!preparingStage(current.stage))return;
 const candidates=studioDocuments.filter(d=>{
  if(!d.applicationDraft?.sections.some(s=>s.answer.trim()))return false;
  const other=caseInfo(caseIdFor(d));
  return other.key===current.key&&preparingStage(other.stage)&&documentProject(d)===documentProject(doc);
 });
 if(!candidates.length)return;
 candidates.sort((a,b)=>String(b.updatedAt).localeCompare(String(a.updatedAt)));
 const saved=candidates[0];
 history.replaceState(history.state,'','#'+view+'/'+(view==='studio'?saved.id:caseIdFor(saved)));
 if(pinnedDocumentId===doc.id)pinnedDocumentId=saved.id;
}
function caseFiles(c){
 const ids=new Set([...(c.legacy?.linkedFiles||c.doc?.linkedFiles||[]),c.doc?.referenceSource?.id,c.doc?.applicationTemplate?.id]);
 return studioDocuments.filter(d=>d.id!==c.doc?.id&&(ids.has(d.id)||d.application===c.id||(d.importedGrantId&&opportunityKey({id:d.importedGrantId})===c.key)));
}
function stageLabel(stage){return applicationStages[stage]||stages[stage]||stage;}
function stageTag(stage){return `<span class="case-stage stage-${esc(stage)}"><i></i>${esc(stageLabel(stage))}</span>`;}
function applications(){
 const ids=[...studioDocuments.filter(d=>d.applicationDraft&&!d.legacyCase).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)).map(d=>d.id),...Object.keys(state.applications)];
 const records=ids.map(caseInfo).filter(Boolean);
 const visible=records.filter(c=>appFilter==='all'||(appFilter==='active'?preparingStage(c.stage):appFilter==='waiting'?c.stage==='submitted':['awarded','received','declined'].includes(c.stage)));
 const earlier=visible.filter(c=>c.legacy&&!c.doc);
 const current=visible.filter(c=>!earlier.includes(c));
 const row=c=>`<a class="register-row" href="#applications/${esc(c.id)}"><span class="register-name"><i>${icon('file')}</i><span><strong>${esc(c.title)}</strong><small>${esc(c.agency)}</small></span></span>${stageTag(c.stage)}<span class="register-end">${c.tasks.filter(t=>!t.done).length} ${icon('arrow')}</span></a>`;
 return `<div class="matter-room"><header class="matter-head"><div><h1>Applications</h1></div><a class="btn primary" href="#opportunities">Find opportunities ${icon('arrow')}</a></header>
 <div class="desk-tabs">${[['all','All applications'],['active','In preparation'],['waiting','Submitted'],['awards','Decisions']].map(([id,label])=>`<button data-case-filter="${id}" aria-pressed="${appFilter===id}">${label}</button>`).join('')}</div>
 <div class="case-register"><div class="register-labels"><span>Application / funder</span><span>Status</span><span>Open tasks</span></div>
 ${current.map(row).join('')}${earlier.length?`<details class="earlier-records" ${current.length?'':'open'}><summary>Earlier application records · ${earlier.length}</summary>${earlier.map(row).join('')}</details>`:''}${visible.length?'':'<p class="desk-empty">No applications in this view.</p>'}</div></div>`;
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-reader-section]');
 for(const menu of document.querySelectorAll('.section-picker[open]')){
  if(!menu.contains(event.target)||button)menu.open=false;
 }
 if(!button)return;
 const section=button.closest('.case-paper').querySelectorAll('.reader-section')[Number(button.dataset.readerSection)];
 if(section){section.focus({preventScroll:true});section.scrollIntoView({block:'start'});}
});
document.addEventListener('keydown',event=>{
 const menu=event.target.closest('.section-picker[open]');
 if(!menu)return;
 if(event.key==='Escape'){
  event.preventDefault();menu.open=false;menu.querySelector('summary').focus();return;
 }
 const buttons=[...menu.querySelectorAll('button')];
 const i=buttons.indexOf(event.target);
 const index={ArrowDown:(i+1)%buttons.length,ArrowUp:i<=0?buttons.length-1:i-1,Home:0,End:buttons.length-1}[event.key];
 if(index!==undefined){event.preventDefault();buttons[index].focus();}
});
function application(id){
 const c=caseInfo(id);
 if(!c)return heading(studioLoaded?'Application unavailable':'Opening application…')+'<a href="#applications">All applications</a>';
 const active=preparingStage(c.stage), files=caseFiles(c), archived=c.submitted;
 const button=(action,label,primary=false)=>`<button class="btn ${primary?'primary':''}" data-case-action="${action}" data-id="${esc(id)}">${label}</button>`;
 const url=c.notice?.url||c.doc?.applicationDraft.sources.find(s=>s.role==='notice')?.url;
 const sourceLink=/^https?:\/\//i.test(url||'')?`<a class="textlink" href="${esc(url)}" rel="noopener noreferrer" target="_blank">Open funder portal <i class=direction-arrow aria-hidden=true></i></a>`:'';
 const copy=active?c.copy:archived||c.copy;
 const savedFit=state.fitReviews?.[c.key];
 const review=savedFit?.beedy||savedFit;
 return `<div class="matter-room"><a class="matter-back" href="#applications">← Applications</a><header class="matter-head"><div><p class="matter-kicker">${esc(c.notice?.name||c.agency)}</p><h1>${esc(c.title)}</h1><p class="matter-byline">${esc(c.agency)} ${stageTag(c.stage)}</p></div>
 ${active?button('write','Edit draft',true):archived?button('read','View submitted copy',true):''}</header>
 <div class="matter-layout"><section class="matter-main"><div class="desk-section-head"><h2>Application document</h2>${active?button('submit','Record submission'):''}</div>
 ${documentSheet(copy,{draft:active?c.doc?.applicationDraft:null,label:active?'Working draft':archived?(archived.example?'Illustrative submitted copy':'Submitted copy'):'Saved application details',action:archived&&!active?`<small>${dateLabel(archived.date)}</small>`:''})}
 <div class="desk-section-head"><h2>Assigned tasks <small>${c.tasks.length}</small></h2>${button('task','+ Add task')}</div>${c.tasks.map(taskRow).join('')||'<p class="desk-empty">No tasks assigned to this application.</p>'}</section>
 <aside class="matter-aside"><section><h2>Application details</h2><dl><dt>Status</dt><dd>${esc(stageLabel(c.stage))}</dd>${c.legacy?`<dt>Owner</dt><dd>${esc(ownerName(c.legacy.owner))}</dd><dt>Requested</dt><dd>${esc(money(c.legacy.amount))}</dd>`:''}${(c.legacy?.deadline||c.notice?.deadline)?'<dt>Deadline</dt><dd>'+dateLabel(c.legacy?.deadline||c.notice.deadline)+'</dd>':''}${archived?'<dt>Submitted</dt><dd>'+dateLabel(archived.date)+'</dd>':''}${archived?.reference?'<dt>Reference</dt><dd>'+esc(archived.reference)+'</dd>':''}${c.doc?.funderDecision?.date?'<dt>Decision date</dt><dd>'+dateLabel(c.doc.funderDecision.date)+'</dd>':''}${review?'<dt>'+ (savedFit?.beedy?'Beedy fit review':'Previous team review')+'</dt><dd>'+esc(review.decision)+'</dd>':''}</dl>${review?.note?'<p class="desk-empty">'+esc(review.note)+'</p>':''}${sourceLink}
 ${['awarded','received'].includes(c.stage)?`<a class="btn" href="#${id==='spaces'?'reports/community-arts':'reports/award/'+encodeURIComponent(id)}">Open award record</a>`:''}
 ${c.legacy?button('details',active?'Manage preparation':'Manage follow-up'):c.stage==='submitted'?button('decision','Record funder decision'):''}</section>
 <section><div class="desk-section-head"><h2>Related documents</h2>${button('link','+ Link')}</div>${files.map(d=>`<a class="case-file" data-open-support href="#studio/${esc(d.id)}">${icon('file')}<span>${esc(d.name)}</span></a>`).join('')||'<p class="desk-empty">No documents linked.</p>'}</section></aside></div></div>`;
}
function returnToNotice(form){
 if(form.dataset.returnResearch)research.open(form.dataset.returnResearch);
 else if(form.dataset.returnLive)federal.resumeNotice(form.dataset.returnLive);
}
function caseDialog(title,body){showDialog('<h2 id="dialog-title">'+esc(title)+'</h2>',body);}
async function openCaseDraft(c){
 if(!studioLoaded){await initStudio();c=caseInfo(c.id);}
 if(c.doc){closeDialog();openApplicationDraft(c.doc,true);return;}
 const copy=c.submitted||c.copy;
 const draft={title:copy.title,organisation:state.org,form_status:'working_outline',grant:c.notice,
  fit:{assessment:'uncertain',summary:c.notice?.check||'Review the funder requirements.',eligibility_checks:[]},
  sources:[{id:'notice',role:'notice',name:c.notice.name,text:c.notice.description}],
  sections:copy.sections.map((s,i)=>({...s,id:'answer-'+i,status:'draft',evidence:[],missing:[],verifiedQuestion:false}))};
 const doc=await saveApplicationDraft(draft,{legacyCase:c.id});closeDialog();openApplicationDraft(doc);
}
function saveCaseFields(c,fields){
 if(c.legacy){return savePersonalState({...state,applications:{...state.applications,[c.id]:{...c.legacy,...fields}}});}
 return saveStudioDocument({...c.doc,...fields});
}
function taskCase(task){
 if(task.related)return caseInfo(task.related);
 if(!task.opportunityKey)return null;
 const doc=studioDocuments.find(d=>d.applicationDraft&&opportunityKey(d.applicationDraft.researchId?{researchId:d.applicationDraft.researchId}:d.opportunity)===task.opportunityKey);
 return doc?caseInfo(caseIdFor(doc)):null;
}
function linkedTaskContext(task){
 const record=taskCase(task);
 return record?.title||task.opportunityTitle||'';
}
const fitRequests=new Map();
function fitReviewBody(key){
 const record=state.fitReviews?.[key];
 const current=fitRequests.get(key);
 const review=current?.result||record?.beedy;
 const retry='<button type="button" class="textlink" data-refresh-fit="'+esc(key)+'">Retry review</button>';
 if(current?.busy)return '<p role="status">Comparing the notice with your organisation’s programmes and eligibility.</p>';
 if(current?.error)return '<p role="status">'+esc(current.error)+'</p>'+retry;
 if(!review)return '<p role="status">Opening fit review…</p>';
 const source=/^https?:\/\//i.test(review.url||'')?'<a class="textlink" href="'+esc(review.url)+'" target="_blank" rel="noopener noreferrer">'+esc(review.source)+' <i class=direction-arrow aria-hidden=true></i></a>':esc(review.source);
 const preview=noticePreview(review.note,310);
 return '<h4>'+esc(review.decision)+'</h4><p>'+esc(preview)+'</p>'+(preview!==review.note?'<details><summary>Full fit assessment</summary><p>'+esc(review.note)+'</p></details>':'')+'<details><summary>Applicant eligibility</summary><p>'+esc(review.eligibility)+'</p></details><footer>'+source+' · '+esc(dateLabel(review.reviewedAt.slice(0,10)))+'</footer>'+
  (review.kind==='screen'?'<p class="note">Preliminary programme screen. The AI connection is required for a full review.</p>'+retry:'<button type="button" class="textlink" data-refresh-fit="'+esc(key)+'">Refresh review</button>');
}
function updateFitReview(key){
 for(const el of document.querySelectorAll('[data-fit-result]'))if(el.dataset.fitResult===key)el.innerHTML=fitReviewBody(key);
}
async function runFitReview(key,refresh=false){
 const current=fitRequests.get(key);
 const saved=current?.result||state.fitReviews?.[key]?.beedy;
 if(current?.busy||(!refresh&&(current?.error||Date.now()-Date.parse(saved?.reviewedAt)<86400000)))return;
 fitRequests.set(key,{busy:true});updateFitReview(key);
 try{
  const res=await fetch('/api/beedy/fit?'+new URLSearchParams({key}),{method:'POST',signal:AbortSignal.timeout(90000)});
  const result=await res.json();if(!res.ok)throw Error(result.error||'The review is unavailable.');
  fitRequests.set(key,{result});
  savePersonalState({...state,fitReviews:{...state.fitReviews,[key]:{...state.fitReviews?.[key],beedy:result}}});
 }catch(error){fitRequests.set(key,{error:error.name==='TimeoutError'?'The review took too long. Please retry.':error.message});}
 updateFitReview(key);
}
function fitControls(grant){
 const key=opportunityKey(grant),previous=state.fitReviews?.[key];
 queueMicrotask(()=>runFitReview(key));
 return '<section class="beedy-fit"><h3>Beedy fit review</h3><div data-fit-result="'+esc(key)+'" aria-live="polite">'+fitReviewBody(key)+'</div>'+
  (previous?.decision?'<details><summary>Previous team review</summary><p>'+esc(previous.decision)+' · '+esc(previous.note||'')+'</p></details>':'')+'</section>';
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-case-action],[data-case-filter],[data-refresh-fit],[data-work-edit],[data-work-step]');
 if(!button)return;
 try{
 if(button.dataset.caseFilter){appFilter=button.dataset.caseFilter;render();return;}
 if(button.dataset.refreshFit){await runFitReview(button.dataset.refreshFit,true);return;}
 if(button.dataset.workEdit){editTaskDialog(button.dataset.workEdit);return;}
 if(button.dataset.workStep!==undefined){
  const task=state.tasks.find(t=>t.id===button.dataset.id),check=task?.checks[Number(button.dataset.workStep)];
  if(check&&myTask(task)){taskUpdateStamp(task);check.done=!check.done;task.done=task.checks.every(s=>s.done);task.status=task.done?'done':task.checks.some(s=>s.done)?'doing':'todo';persist();render();}
  return;
 }
 const c=caseInfo(button.dataset.id);if(!c)return;
 switch(button.dataset.caseAction){
 case 'write':button.disabled=true;await openCaseDraft(c);break;
 case 'task':addTask({caseId:c.id});break;
 case 'details':caseDialog(c.title,preparingStage(c.stage)?applicationEditor(c.id,c.legacy):submissionTracking(c.id,c.legacy));break;
 case 'read':if(c.submitted)caseDialog('Submitted application',documentSheet(c.submitted,{label:c.submitted.example?'Illustrative submitted copy':'Submitted copy',full:true})+`<div class="dialog-actions"><button class="btn" data-case-action="download" data-id="${esc(c.id)}">Download submitted copy</button><button class="btn" data-case-action="write" data-id="${esc(c.id)}">Open working draft</button></div>`);break;
 case 'download':{
  if(!c.submitted)break;
  const file=await newDraftDocx([c.submitted.title,...c.submitted.sections.map(s=>s.question+'\n'+s.answer)].join('\n\n'));
  const url=URL.createObjectURL(file),link=document.createElement('a');link.href=url;link.download=c.submitted.title+' — submitted.docx';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);break;
 }
 case 'link':{
  const available=studioDocuments.filter(d=>d.id!==c.doc?.id&&!caseFiles(c).some(link=>link.id===d.id));
  caseDialog('Link a document',available.length?`<form class="work-form" id="case-link-form" data-id="${esc(c.id)}"><label class="field">File from Documents<select name="file">${available.map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select></label><button class="btn primary">Link document</button></form>`:'<p>All available files are linked.</p><a class="btn" href="#library">Open Documents</a>');break;
 }
 case 'submit':{
  if(!preparingStage(c.stage))break;
  if(c.legacy){recordSubmission(c.id);break;}
  caseDialog('Record submission',`<form id="case-submission-form" data-id="${esc(c.id)}" class="work-form"><p>Save a copy of the application sent to the funder.</p><label class="field">Submission date<input type="date" name="date" required value="${pacificDate()}" max="${pacificDate()}"></label><label class="field">Funder reference (optional)<input name="ref" maxlength="160"></label><button class="btn primary">Confirm submission</button></form>`);break;
 }
 case 'decision':{
  if(c.stage!=='submitted')break;
  caseDialog('Record funder decision',`<form id="case-decision-form" data-id="${esc(c.id)}" class="work-form"><label class="field">Decision date<input type="date" name="date" required value="${pacificDate()}" min="${esc(c.submitted?.date||'')}" max="${pacificDate()}"></label><label class="field">Confirmed award in USD (if known)<input name="awardAmount" type="number" step=".01" min=".01" max="9999999999.99"></label><div class="dialog-actions"><button name="outcome" value="awarded" class="btn">Confirm award</button><button name="outcome" value="declined" class="btn">Confirm decline</button></div></form>`);break;
 }
 }
 }catch(error){toast(error.message);button.disabled=false;}
});
document.addEventListener('submit',async e=>{
 const f=e.target;if(!['case-link-form','case-submission-form','case-decision-form'].includes(f.id))return;
 e.preventDefault();const values=new FormData(f),buttons=f.querySelectorAll('button');
 if(f.dataset.saving)return;f.dataset.saving='true';buttons.forEach(b=>b.disabled=true);
 try{
 let ok;
  const c=caseInfo(f.dataset.id);if(!c)throw Error('Application unavailable.');
  if(f.id==='case-link-form'){
   const id=String(values.get('file'));if(!studioDoc(id))throw Error('File unavailable.');
   ok=await saveCaseFields(c,{linkedFiles:[...new Set([...(c.legacy?.linkedFiles||c.doc?.linkedFiles||[]),id])]});
  }else if(f.id==='case-submission-form'){
   if(!preparingStage(c.stage))throw Error('This application already has a submission or decision.');
   const date=String(values.get('date')||'');
   if(!date||date>pacificDate())throw Error('Choose the date you submitted.');
   ok=await saveCaseFields(c,{submissionCopy:{...narrativeCopy(c.doc.applicationDraft),preparation:c.progress,date,reference:String(values.get('ref')||'').trim()}});
  }else{
   const outcome=e.submitter?.value,date=String(values.get('date')||'');
   if(c.stage!=='submitted'||!['awarded','declined'].includes(outcome))throw Error('Choose the confirmed funder decision.');
   if(!date||date>pacificDate()||(c.submitted?.date&&date<c.submitted.date))throw Error('Check the decision date.');
   const amount=values.get('awardAmount');
   ok=await saveCaseFields(c,{funderDecision:{outcome,date,...(outcome==='awarded'&&amount?{amount:cents(amount)/100}:{})}});
  }
 if(ok){
  closeDialog();render();returnToNotice(f);
  toast('Saved');
 }
 }catch(error){toast(error.message);}finally{delete f.dataset.saving;buttons.forEach(b=>b.disabled=false);}
});
function applicationEditor(id,a){return `<form id="working-application" data-id="${esc(id)}" class="work-form"><div class="money-inputs"><label class="field">Funding requested ($)<input name="amount" type="number" min="1" max="1000000" value="${a.amount}" required></label><label class="field">Application owner${ownerSelect(a.owner)}</label></div><h3>Preparation checklist</h3>${a.checks.map((c,i)=>`<label class="step-check"><input name="prep-${i}" type="checkbox" ${c.done?'checked':''}><span>${c.name}</span></label>`).join('')}<div class="report-actions"><button class="btn primary" name="action" value="save">Save progress</button><button class="btn" name="action" value="review">Ask for review</button></div></form>`;}

function submissionTracking(id,a){const p=applicationProgress(a);return `<div class="report-sheet"><div class="milestones">${[['Receipt confirmed',a.acknowledged],['Decision recorded',['awarded','received','declined'].includes(a.status)],['Funding received',a.status==='received']].map(([l,done])=>`<div><span class="circle ${done?'complete':''}">${done?'✓':''}</span><span>${l}${a.status==='declined'&&l==='Funding received'?' · Not applicable':''}</span></div>`).join('')}</div><div class="reportmeta"><div><span>Submitted</span>${dateLabel(a.submitted)}</div><div><span>Reference</span>${esc(a.reference||'Not recorded')}</div><div><span>${a.status==='submitted'?'Expected decision':'Decision recorded'}</span>${a.decisionDate?dateLabel(a.decisionDate):'Not recorded'}</div>${a.status==='awarded'||a.status==='received'?`<div><span>${a.status==='received'?'Received':'Expected funding'}</span>${dateLabel(a.status==='received'?a.receivedDate:a.fundingDate)}</div>`:''}</div><form id="tracking-form" data-id="${id}"><label class="field">Owner${ownerSelect(a.owner)}</label><div class="money-inputs"><label class="field">${a.status==='submitted'?'Expected decision date':'Decision date'}<input name="decisionDate" type="date" value="${a.decisionDate||''}" required min="${a.submitted}" ${a.status!=='submitted'?'readonly':''}></label><label class="field">Next follow-up date<input name="followup" type="date" value="${a.followup||''}" min="${a.submitted}"></label></div>${a.status==='awarded'?`<label class="field">Expected funding date<input type="date" name="fundingDate" value="${a.fundingDate}" min="${a.submitted}" required></label>`:''}<label class="step-check"><input type="checkbox" name="acknowledged" ${a.acknowledged?'checked':''} ${a.status!=='submitted'?'disabled':''}><span>We have confirmation that the funder received our application.</span></label><label class="field extra-step">Follow-up notes<textarea name="trackingNotes">${esc(a.trackingNotes||'')}</textarea></label><button class="btn" type="submit">Save tracking details</button></form><div class="report-actions">${a.status==='submitted'?`<button class="btn primary" data-action="record-decision" data-id="${id}">Record a decision</button>`:a.status==='awarded'?`<button class="btn primary" data-action="record-funding" data-id="${id}">Record funding received</button>`:''}</div><p class="note">Expected dates are planning estimates. Updating this tracker doesn’t contact the funder or move money.</p><h3 style="margin-top:30px">Activity</h3><div class="activity">${[...(a.history||[])].reverse().map(h=>`<p><span>${dateLabel(h.date)}</span>${esc(h.label)}</p>`).join('')}</div></div>`}
function awardReportEvents(){
 return Object.entries(state.awardBooks||{}).flatMap(([awardId,b])=>(b.reports||[]).map(r=>({id:r.id,awardId,title:r.title,date:r.due,type:'report',done:!!r.filed})));
}
function events(){const list=[...awardReportEvents(),...federal.events(),{id:'report',title:'Final report due',date:closeoutDue(),type:'report',done:!!state.report.sentOn},...state.tasks];for(const o of opportunities){const a=state.applications[o.id];if(a){list.push({id:o.id,title:o.name,date:a.deadline,type:'opportunity',done:!['draft','review'].includes(a.status),application:true});if(['submitted','awarded'].includes(a.status)){if(a.followup)list.push({id:o.id,title:'Follow up: '+o.name,date:a.followup,type:'decision',application:true});if(a.status==='submitted'&&a.decisionDate)list.push({id:o.id,title:'Expected decision: '+o.name,date:a.decisionDate,type:'decision',application:true})}if(['awarded','received'].includes(a.status))list.push({id:o.id,title:(a.status==='received'?'Received: ':'Funding expected: ')+o.name,date:a.status==='received'?a.receivedDate:a.fundingDate,type:'funding',done:a.status==='received',application:true})}else if(state.saved.includes(o.id))list.push({id:o.id,title:o.name,date:o.deadline,type:'opportunity',done:false});}return list.filter(e=>e.date).sort((a,b)=>a.date.localeCompare(b.date))}
function eventRow(e){return `<div class="simple-row"><span class="circle ${e.done?'complete':''}">${e.done?'✓':''}</span><div class="row-main"><h3>${esc(e.title)}</h3><p class="small muted">${e.type==='task'?esc(ownerName(e.owner))+' · '+taskStates[e.status]:e.type==='funding'?(e.done?'Funds recorded as received':'Expected date · Not yet received'):e.type==='decision'?'Planning date':e.type==='report'?'Report deadline':e.label?esc(e.label):e.forecast?'Forecast date · Not confirmed':'Application deadline'}</p></div>${e.type==='task'?`<a class="btn" href="#tasks/${e.id}">Open task</a>`:e.awardId?`<a class="btn" href="#reports/award/${encodeURIComponent(e.awardId)}">Open award</a>`:e.application?`<a class="btn" href="#applications/${e.id}">Open application</a>`:`<button class="btn" data-action="${e.type==='report'?'open-report':'opportunity'}" data-id="${e.id}">Open ${e.type==='report'?'report':'opportunity'}</button>`}</div>`}
let awardExample,transitionExample;
function demoBooks(){
 awardExample??=familyDemo();transitionExample??=transitionDemo();
 return [awardExample,transitionExample];
}
function demoPortfolio(){
 return `<div class="aw-center"><header class="aw-head"><div><div class="aw-kicker">Upbring / Illustrative portfolio</div><h1>Award portfolio</h1></div><a href="#reports">Workspace awards <i class=direction-arrow aria-hidden=true></i></a></header>
 <div class="aw-title"><div><h2>Funded programs</h2><p>Two modeled awards · Through Nov 20, 2026</p></div></div>${portfolioAnalytics(demoBooks(),demoDay,b=>b.id==='family-demo'?'#reports/demo':'#reports/demo/transition')}
 <p class="aw-foot">All amounts, transactions, award terms and outcomes in this walkthrough are illustrative.</p></div>`;
}
function awardCases(){
 const ids=new Set([...Object.keys(state.applications),...studioDocuments.filter(d=>d.applicationDraft).map(caseIdFor)]);
 return [...ids].map(caseInfo).filter(c=>c&&['awarded','received'].includes(c.stage));
}
function bookFor(c){
 const stored=state.awardBooks?.[c.id]||{};
 return {id:c.id,title:c.title,agency:c.agency,example:!!(c.doc?.sample||grant(c.id)),knownAmount:c.legacy?.amount??c.doc?.funderDecision?.amount,
  terms:stored.terms||null,entries:stored.entries||[],reports:stored.reports||[]};
}
function currentAward(){
 const r=route();
 if(r==='reports/demo'||r==='reports/demo/transition')return {book:demoBooks()[r==='reports/demo'?0:1],asOf:demoDay};
 if(!r.startsWith('reports/award/'))return null;
 const c=awardCases().find(c=>'reports/award/'+encodeURIComponent(c.id)===r);
 return c&&c.id!=='spaces'?{book:bookFor(c),asOf:pacificDate()}:null;
}
function awardAgentContext(){
 const ctx=currentAward();
 if(route()==='reports/demo/portfolio')return {view:'Illustrative portfolio',asOf:demoDay,amountUnit:'integer cents',awards:demoBooks().map(b=>({title:b.title,awarded:b.terms.amount,spent:balances(b,demoDay).spent,remaining:balances(b,demoDay).remaining}))};
 if(!ctx)return {view:'Award portfolio',awards:awardCases().slice(0,80).map(c=>{
  const b=bookFor(c);return {title:b.title,illustrative:b.example,confirmedAwardUSD:b.terms?b.terms.amount/100:b.knownAmount??null,
  recordedSpendUSD:b.terms?balances(b,pacificDate()).spent/100:c.id==='spaces'?state.report.spent:null};
 })};
 const {book,asOf}=ctx;
 if(!book.terms)return {title:book.title,illustrative:book.example,status:'Awaiting confirmed terms'};
 const summary=balances(book,asOf);
 return {title:book.title,illustrative:book.example,asOf,currency:'USD',amountUnit:'integer cents',terms:book.terms,
  spent:summary.spent,remaining:summary.remaining,owners:summary.owners,categories:summary.categories,
  latestEntries:summary.entries.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,40),entryCount:summary.entries.length,
  reports:book.reports.slice().sort((a,b)=>Number(!!a.filed)-Number(!!b.filed)||a.due.localeCompare(b.due)).slice(0,20).map(({filed,...r})=>{
   if(filed)return {title:r.title,start:r.start,end:r.end,filed:{date:filed.date,reference:filed.reference},filedCopy:filed.text.slice(0,2500)};
   const cutoff=r.end<asOf?r.end:asOf, ledger=balances(book,cutoff);
   return {...r,cutoff,periodSpent:ledger.entries.filter(e=>e.date>=r.start).reduce((sum,e)=>sum+e.amount,0),cumulativeSpent:ledger.spent,remainingAtCutoff:ledger.remaining};
  })};
}
function awardPage(){
 const ctx=currentAward();
 if(!ctx)return heading(studioLoaded?'Award unavailable':'Opening award…')+'<a href="#reports">Award portfolio</a>';
 const {book}=ctx;
 const source=book.id==='transition-demo'?'<a href="#reports/community-arts">Example closeout <i class=direction-arrow aria-hidden=true></i></a>':book.id==='family-demo'?'<a href="#studio/family-navigation-budget-example">Pilot budget note <i class=direction-arrow aria-hidden=true></i></a>':`<a href="#applications/${esc(book.id)}">Application record <i class=direction-arrow aria-hidden=true></i></a>`;
 return awardView(book,{...ctx,org:state.org,back:route().startsWith('reports/demo')?'<a href="#reports/demo/portfolio">Demo portfolio <i class=direction-arrow aria-hidden=true></i></a>':'<a href="#reports">Award portfolio <i class=direction-arrow aria-hidden=true></i></a>',source,ask:true});
}
function reports(){
 const cases=awardCases();
 const client=cases.filter(c=>!bookFor(c).example), examples=cases.filter(c=>bookFor(c).example);
 const complete=client.map(bookFor).filter(b=>b.terms);

 const row=c=>{const b=bookFor(c);return `<div class="aw-row"><div><a href="#${c.id==='spaces'?'reports/community-arts':'reports/award/'+encodeURIComponent(c.id)}">${esc(c.title)} <i class=direction-arrow aria-hidden=true></i></a><small>${esc(c.agency)} · ${c.stage==='received'?'Funding received':'Award confirmed'}${c.legacy?.fundingDate&&c.stage!=='received'?' · Payment expected '+dateLabel(c.legacy.fundingDate):''}</small></div><strong>${b.terms?usd(b.terms.amount):b.knownAmount?money(b.knownAmount):'Terms needed'}</strong></div>`};
 return `<div class="aw-center"><header class="aw-head"><div><div class="aw-kicker">${esc(state.org)} / Awards &amp; reports</div><h1>Award portfolio</h1></div><a href="#reports/demo">Open client demo <i class=direction-arrow aria-hidden=true></i></a></header>
 ${complete.length?`${portfolioAnalytics(complete,pacificDate(),b=>'#reports/award/'+encodeURIComponent(b.id))}<p class="aw-muted">Totals cover ${complete.length} of ${client.length} client awards with confirmed terms.</p>`:''}
 <section class="aw-list aw-card"><h3>Client awards</h3>${client.map(row).join('')||'<p class="aw-muted">Confirm a funder decision in Applications to open its award record here.</p>'}</section>
 <section class="aw-list aw-card"><h3>Illustrative funding scenarios</h3><div class="aw-row"><div><a href="#reports/demo">Family Navigation Pilot · command center <i class=direction-arrow aria-hidden=true></i></a><small>Six-month modeled award · Client walkthrough</small></div><strong>$30,000</strong></div>${examples.map(row).join('')}${examples.some(c=>c.id==='spaces')?'':'<a href="#reports/community-arts">Youth transition closeout</a>'}</section></div>`;
}
function startAwardActions(){
 bindAwardActions({current:currentAward,save:book=>{
  if(route()==='reports/demo'){awardExample=book;return true;}
  if(route()==='reports/demo/transition'){transitionExample=book;return true;}
  const {terms,entries,reports}=book;
  return savePersonalState({...state,awardBooks:{...state.awardBooks,[book.id]:{terms,entries,reports}}});
 },dialog:caseDialog,close:closeDialog,render,download,ask:async()=>{
  floatingChat=true;chatOpen=true;refreshChat();await checkAgentConnection();
  await replyToBeedy('Brief me on this award. Inspect its ledger, identify what needs attention, and tell me which figures and evidence belong in the next report.');
 }});
}
function timelinePage(){const end=plusDays(timelineStart,41);const rows=[...Object.entries(state.applications).map(([id,a])=>({id,title:grant(id).name,owner:a.owner,start:a.start,end:['draft','review'].includes(a.status)?a.deadline:a.status==='submitted'?a.decisionDate:a.status==='received'?a.receivedDate:a.fundingDate||a.decisionDate,type:'application',progress:applicationProgress(a).value,funding:a.status==='awarded'?a.fundingDate:null})),...state.tasks.map(t=>({id:t.id,title:t.title,owner:t.owner,start:t.start,end:t.date,type:'task',progress:taskProgress(t)}))].filter(r=>r.end>=timelineStart&&r.start<=end);return heading('Your next steps')+todayTabs('timeline')+`<div class="month-heading"><div><h2>The work ahead</h2><p class="small muted">${dateLabel(timelineStart)} – ${dateLabel(end,{day:'numeric',month:'short',year:'numeric'})}</p></div><div class="controls"><button class="btn" data-action="timeline-prev" aria-label="Previous six weeks">‹</button><button class="btn" data-action="timeline-now">This period</button><button class="btn" data-action="timeline-next" aria-label="Next six weeks">›</button></div></div><p class="small muted">Open a bar to see its tasks or application. ◆ marks an expected funding date.</p><div class="gantt-scroll"><div class="gantt"><div class="gantt-head"><span>Work & owner</span><div class="gantt-weeks">${Array.from({length:6},(_,i)=>`<span>${dateLabel(plusDays(timelineStart,i*7))}</span>`).join('')}</div></div>${rows.map(r=>{const left=Math.max(0,daysBetween(timelineStart,r.start))/42*100;const right=Math.min(42,daysBetween(timelineStart,r.end)+1)/42*100;const funding=r.funding&&r.funding>=timelineStart&&r.funding<=end?Math.min(98,daysBetween(timelineStart,r.funding)/42*100):null;return `<div class="gantt-row"><a class="gantt-label" href="#${r.type==='task'?'tasks':'applications'}/${r.id}"><strong>${esc(r.title)}</strong><span>${esc(ownerName(r.owner))} · ${dateLabel(r.end)}</span></a><div class="gantt-track"><a href="#${r.type==='task'?'tasks':'applications'}/${r.id}" class="gantt-bar ${r.type}" style="left:${left}%;width:${Math.max(1.5,right-left)}%" aria-label="${esc(r.title)}, ${dateLabel(r.start)} to ${dateLabel(r.end)}, ${r.progress}%"><span style="width:${r.progress}%"></span><b>${r.progress}%</b></a>${funding!==null?`<a class="funding-diamond" href="#applications/${r.id}" style="left:${funding}%" aria-label="Expected funding for ${esc(r.title)} on ${dateLabel(r.funding)}">◆</a>`:''}</div></div>`}).join('')||'<div class="empty">No work scheduled in this period.</div>'}</div></div><p class="note">Application bars show preparation or follow-up windows. You can edit task dates and expected decision or funding dates in their details.</p>`}
function chatContext(){const r=route();if(r.startsWith('projects/')){const p=profileMemory?.projects.find(x=>x.id===r.split('/')[1]);if(p)return {kind:'project',id:p.id,title:p.name};}if(r.startsWith('discussions')){const t=discussionById(r.split('/')[1])||discussionResults()[0];if(t)return {kind:'discussion',id:t.id,title:t.title,related:t.related};}if(r.startsWith('studio/')){const d=studioDoc();if(d)return {kind:'document',id:d.id,title:d.name,related:d.application||'',owner:'sarah',date:''};}if(r.startsWith('tasks/')){const t=state.tasks.find(t=>t.id===r.split('/')[1]);if(t)return {kind:'task',id:t.id,title:t.title,related:t.related,owner:t.owner,date:t.date};}if(r.startsWith('applications/')){const id=r.split('/')[1],a=state.applications[id];if(a)return {kind:'application',id,title:a.title,related:id,owner:a.owner,date:a.followup||a.fundingDate||a.deadline};const doc=caseDocument(id);if(doc)return {kind:'application',id,title:doc.applicationDraft.title,related:id,date:doc.opportunity?.deadline||''};}if(r==='reports'||r.startsWith('reports/demo')||r.startsWith('reports/award/')){const ctx=currentAward();return {kind:'award',id:ctx?.book.id||'portfolio',title:ctx?.book.title||'Award portfolio',related:'',date:ctx?.asOf||pacificDate()};}if(r.startsWith('reports'))return {kind:'report',id:'report',title:'Youth transition support',date:closeoutDue(),owner:'sarah',related:''};return {kind:'workspace',id:r,title:({today:'Workspace home',calendar:'Your calendar',timeline:'Your timeline',readiness:'Grant readiness',tasks:'Team tasks',applications:'Your applications',opportunities:'Grant opportunities',library:'Your documents',plugins:'Your plugins',connections:'Your connections',settings:'Your profile',help:'Help & next steps'})[r]||'Your workspace',date:pacificDate(),owner:'sarah',related:''};}
function fitChatMessage(){
 const input=$('#beedy-message');
 if(!chatOpen||!input?.clientWidth)return;
 const scroll=input.scrollTop;
 input.style.overflowY='hidden';
 input.style.height='auto';
 const minimum=input.offsetHeight;
 input.style.height=input.scrollHeight+'px';
 input.style.overflowY=input.scrollHeight>input.clientHeight?'auto':'hidden';
 input.scrollTop=scroll;
 document.body.style.setProperty('--composer-growth',(input.offsetHeight-minimum)+'px');
}
window.addEventListener('resize',fitChatMessage);
document.fonts?.addEventListener('loadingdone',fitChatMessage);
// A null position follows the conversation. A pixel offset keeps earlier messages in view.
function chatReadingPosition(){
 const log=$('#beedy-panel.is-open .chat-messages');
 if(!log || log.scrollHeight-log.clientHeight-log.scrollTop<=24)return null;
 return log.scrollTop;
}
function positionChatLog(position=null){
 const log=$('#beedy-panel.is-open .chat-messages');
 if(log)log.scrollTo({top:position??log.scrollHeight,behavior:'instant'});
}
function placeChatPanel(position){
 if(document.querySelector('.project-split'))chatOpen=false;
 const opportunitySlot=chatOpen&&route()==='opportunities'?$('#opportunity-chat-slot'):null;
 const openInPage=chatOpen&&!floatingChat&&!opportunitySlot;
 const inline=openInPage&&route()==='today';
 document.body.classList.toggle('chat-open',openInPage&&!inline);
 document.body.classList.toggle('home-conversation',inline);
 document.body.classList.toggle('chat-expanded',openInPage&&chatExpanded);
 document.body.classList.toggle('beedy-wide',chatOpen&&floatingChat&&chatExpanded);
 document.body.classList.toggle('beedy-floating',chatOpen&&floatingChat&&!opportunitySlot);
 const parent=opportunitySlot||(inline?$('#home-conversation-slot'):$('#app'));
 parent.insertAdjacentHTML('beforeend',chatPanel());
 document.body.style.removeProperty('--composer-growth');
 fitChatMessage();
 positionChatLog(position);
}
function refreshChat(){const chatPosition=chatReadingPosition();const input=$('#beedy-message');const selection=input&&input===document.activeElement?[input.selectionStart,input.selectionEnd]:null;const wasDocked=document.body.classList.contains('chat-open');const readingPosition=wasDocked?($('.shell')?.scrollTop||0):window.scrollY;const opening=chatOpen&&!$('#beedy-panel')?.classList.contains('is-open');syncBeedyDocument();$('#beedy-panel')?.remove();placeChatPanel(chatPosition);document.querySelectorAll('.beedy-launch').forEach(b=>b.setAttribute('aria-expanded',String(chatOpen)));if(selection&&chatOpen){const next=$('#beedy-message');next.focus({preventScroll:true});next.setSelectionRange(...selection);}const docked=document.body.classList.contains('chat-open');if(wasDocked!==docked){if(docked){$('.shell').scrollTop=readingPosition;}else{window.scrollTo({top:readingPosition,behavior:'instant'});}}if(opening)$('#beedy-panel')?.classList.add('is-entering');}
function recordSubmission(id){showDialog('<h2 id="dialog-title">Record your submission</h2>',`<p class="small muted">Use this after submitting through the funder’s portal. This updates your application record.</p><form id="submission-form" data-id="${id}"><label class="field">Submission date<input type="date" name="submitted" value="${pacificDate()}" max="${pacificDate()}" required></label><label class="field">Confirmation reference<input name="reference" placeholder="Optional reference from the funder" maxlength="100"></label><label class="field">Expected decision date<input name="decisionDate" type="date" value="${plusDays(pacificDate(),30)}" min="${pacificDate()}" required></label><label class="step-check"><input name="acknowledged" type="checkbox"><span>We have a submission receipt.</span></label><button class="btn primary">Save submission record</button></form>`)}
function recordDecision(id){showDialog('<h2 id="dialog-title">Record the funder’s decision</h2>',`<form id="decision-form" data-id="${id}"><fieldset><legend>Funder decision</legend><label class="step-check"><input type="radio" name="outcome" value="awarded" required> Award confirmed</label><label class="step-check"><input type="radio" name="outcome" value="declined" required> Not awarded</label></fieldset><label class="field">Decision date<input name="date" type="date" value="${pacificDate()}" min="${state.applications[id].submitted}" max="${pacificDate()}" required></label><div id="award-fields"><label class="field">Award amount ($)<input name="amount" type="number" min="1" max="1000000" value="${state.applications[id].amount}" required></label><label class="field">Expected funding date<input name="fundingDate" type="date" min="${pacificDate()}" required></label></div><button class="btn primary">Save decision</button><p class="note">Record a confirmed decision, not a prediction.</p></form>`)}
function recordFunding(id){showDialog('<h2 id="dialog-title">Have the funds arrived?</h2>',`<p>${money(state.applications[id].amount)} · ${grant(id).name}</p><form id="funding-form" data-id="${id}"><label class="field">Date received<input type="date" name="receivedDate" value="${pacificDate()}" min="${state.applications[id].decisionDate}" max="${pacificDate()}" required></label><label class="step-check"><input type="checkbox" required><span>I have confirmed receipt of the full award.</span></label><button class="btn primary">Record receipt</button><p class="note">This records a status only. It does not move money.</p></form>`)}
function createAwardTasks(id,a){
 if(state.tasks.some(t=>t.related===id&&t.awardSetup))return;
 state.tasks.push({id:crypto.randomUUID(),title:'Set up the award budget',owner:'alex',start:pacificDate(),date:a.fundingDate,status:'todo',done:false,type:'task',related:id,awardSetup:true,notes:'Check the award agreement and confirm the expected payment date.',checks:[{name:'Review award conditions',done:false},{name:'Create the budget code',done:false}]},{id:crypto.randomUUID(),title:'Plan the funded programme kickoff',owner:'jordan',start:a.fundingDate,date:plusDays(a.fundingDate,7),status:'todo',done:false,type:'task',related:id,awardSetup:true,notes:'Coordinate delivery after the expected funding date. Confirm funds have arrived before committing costs.',checks:[{name:'Confirm delivery dates',done:false},{name:'Brief the programme team',done:false}]});
}
// Additional interactions are explicit user actions; Beedy never silently changes records.
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;const id=b.dataset.id;switch(b.dataset.action){case'chat-clear':clearBeedyChat();break;case'chat-undo-clear':undoClearBeedyChat();break;case'chat-expand':{chatExpanded=!chatExpanded;refreshChat();$('.chat-expand')?.focus({preventScroll:true});break;}case'chat-upload':$('#beedy-upload')?.click();break;case'ask-project-matches':floatingChat=true;chatOpen=true;refreshChat();checkAgentConnection();$('#beedy-message')?.focus();break;case'chat-toggle':floatingChat=true;chatOpen=!chatOpen;refreshChat();if(chatOpen){checkAgentConnection();$('#beedy-message').focus()}break;case'chat-close':chatOpen=false;refreshChat();$('.beedy-launch')?.focus();break;case'chat-prompt':replyToBeedy(b.dataset.prompt);break;case'chat-create-task':{const m=state.chat.find(m=>m.id===id);if(!m?.suggestion)return;const t=m.suggestion;showDialog('<h2 id="dialog-title">Review Beedy’s suggested task</h2>',`<form id="new-team-task"><label class="field">Task name<input name="title" value="${esc(t.title)}" maxlength="120" required></label><label class="field">Assigned to${ownerSelect(t.owner)}</label><div class="money-inputs"><label class="field">Start date<input type="date" name="start" value="${pacificDate()}" required></label><label class="field">Due date<input name="date" type="date" value="${t.date}" min="${pacificDate()}" required></label></div><label class="field">Related application${relatedSelect(t.related)}</label><label class="field">Notes<textarea name="notes">${esc(t.notes)}</textarea></label><button class="btn primary">Create task</button></form>`);break;}case'application-filter':appFilter=id;render();break;case'record-submission':recordSubmission(id);break;case'record-decision':recordDecision(id);break;case'record-funding':recordFunding(id);break;case'timeline-prev':timelineStart=plusDays(timelineStart,-42);render();break;case'timeline-next':timelineStart=plusDays(timelineStart,42);render();break;case'timeline-now':timelineStart=weekStart();render();break;}});
document.addEventListener('change',e=>{if(e.target.id==='task-owner'){taskOwner=e.target.value;render()}if(e.target.id==='task-filter'){taskFilter=e.target.value;render()}if(e.target.matches('#decision-form [name=outcome]')){const hide=e.target.value==='declined';$('#award-fields').hidden=hide;$('#award-fields').querySelectorAll('input').forEach(i=>{i.disabled=hide;i.required=!hide})}});
document.addEventListener('input',e=>{if(e.target.id==='beedy-message'){chatDraft=e.target.value;fitChatMessage();}if(e.target.name==='start'&&e.target.form?.elements.date)e.target.form.elements.date.min=e.target.value;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&chatOpen&&!$('#detail').open){chatOpen=false;refreshChat();$('.beedy-launch')?.focus()}if(e.target.id==='beedy-message'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();if(chatDraft.trim())replyToBeedy(chatDraft.trim())}});
document.addEventListener('submit',e=>{const f=e.target,d=new FormData(f),id=f.dataset.id;let message='';
 if(f.id==='beedy-chat-form'){e.preventDefault();const q=String(d.get('message')).trim();if(q)replyToBeedy(q);return}
 if(f.id==='new-team-task'){const title=String(d.get('title')).trim();if(!title){toast('Give your task a name.');return}if(d.get('date')<d.get('start')){toast('The due date must be on or after the start date.');return}const task={id:crypto.randomUUID(),title,owner:String(d.get('owner')),start:String(d.get('start')),date:String(d.get('date')),related:String(d.get('related')||''),opportunityKey:f.dataset.opportunity||'',opportunityTitle:f.dataset.title||'',notes:String(d.get('notes')||''),status:'todo',done:false,type:'task',checks:[{name:'Complete the task',done:false}]};state.tasks.push(task);persist();closeDialog();if(route()==='tasks')go('tasks/'+task.id);else render();returnToNotice(f);toast('Task created');return}
 if(f.id==='task-progress-form'){
  e.preventDefault();const t=state.tasks.find(t=>t.id===id);if(!t)return;
  t.checks.forEach((c,i)=>{c.done=d.has('step-'+i);});
  t.done=t.checks.length?t.checks.every(c=>c.done):d.has('done');
  t.status=t.done?'done':t.checks.some(c=>c.done)?'doing':'todo';
  taskUpdateStamp(t);persist();closeDialog();render();toast('Progress recorded');return;
 }
 if(f.id==='task-edit-form'){const t=state.tasks.find(t=>t.id===id);if(d.get('date')<d.get('start')){toast('The due date must be on or after the start date.');return}let status=String(d.get('status'));let checks=t.checks.map((c,i)=>({...c,done:d.get('step-'+i)==='on'}));const extra=String(d.get('newstep')).trim();if(extra)checks.push({name:extra,done:false});if(e.submitter?.value==='complete'){status='done';checks=checks.map(c=>({...c,done:true}))}else if(status==='done'&&checks.some(c=>!c.done))status='doing';else if(checks.length&&checks.every(c=>c.done))status='done';else if(checks.some(c=>c.done))status='doing';if(status!==t.status||checks.some((c,i)=>c.done!==!!t.checks[i]?.done))taskUpdateStamp(t);Object.assign(t,{title:String(d.get('title')).trim()||t.title,owner:String(d.get('owner')),start:String(d.get('start')),date:String(d.get('date')),related:String(d.get('related')),notes:String(d.get('notes')),status,done:status==='done',checks});if(t.related){delete t.opportunityKey;delete t.opportunityTitle;}closeDialog();message='Task updated';}
 if(f.id==='working-application'){const a=state.applications[id];const checks=a.checks.map((c,i)=>({...c,done:d.get('prep-'+i)==='on'}));Object.assign(a,{amount:Number(d.get('amount')),owner:String(d.get('owner')),checks,status:checks.every(c=>c.done)&&e.submitter?.value==='review'?'review':'draft'});message=e.submitter?.value==='review'&&a.status!=='review'?'Progress saved. Complete all five steps before team review.':'Application progress saved';}
 if(f.id==='submission-form'){const a=state.applications[id],c=caseInfo(id);if(!a.submissionCopy)a.submissionCopy={...c.copy,preparation:c.progress,date:String(d.get('submitted')),reference:String(d.get('reference')||'')};Object.assign(a,{status:'submitted',submitted:String(d.get('submitted')),reference:String(d.get('reference')),decisionDate:String(d.get('decisionDate')),acknowledged:d.get('acknowledged')==='on',followup:plusDays(String(d.get('submitted')),14)});a.history.push({label:'Submission recorded',date:a.submitted});message='Submission recorded. Nothing was sent.';closeDialog();}
 if(f.id==='tracking-form'){const a=state.applications[id];Object.assign(a,{owner:String(d.get('owner')),decisionDate:String(d.get('decisionDate')),followup:String(d.get('followup')),trackingNotes:String(d.get('trackingNotes')),acknowledged:a.status==='submitted'?d.get('acknowledged')==='on':a.acknowledged});if(d.get('fundingDate'))a.fundingDate=String(d.get('fundingDate'));message='Tracking details saved';}
 if(f.id==='decision-form'){const a=state.applications[id];a.status=String(d.get('outcome'));a.decisionDate=String(d.get('date'));a.acknowledged=true;if(a.status==='awarded'){a.amount=Number(d.get('amount'));a.fundingDate=String(d.get('fundingDate'));createAwardTasks(id,a);}a.history.push({label:a.status==='awarded'?'Award confirmed':'Not awarded; decision recorded',date:a.decisionDate});message='Decision recorded';closeDialog();}
 if(f.id==='funding-form'){const a=state.applications[id];a.status='received';a.receivedDate=String(d.get('receivedDate'));a.history.push({label:'Full award received',date:a.receivedDate});message='Funding receipt recorded';closeDialog();}
 if(message){persist();if(f.id==='working-application'||f.id==='tracking-form')closeDialog();render();toast(message)}
});

// Live agent and dashboard insights are loaded after the core workspace definitions.
let agentConnection='checking',agentSignInMethod='demo',agentBusy=false,agentError='',insightSelected=null;
// Start a fresh conversation when moving away from the guided demo engine.
if(state.agentVersion!==3){state.chat=[];state.agentVersion=3;state.appliedChanges=[];persist();}
function isClearChatRequest(text){return /^(?:(?:can|could|would) you\s+)?(?:please\s+)?(?:clear|reset|delete)\s+(?:(?:all|this|the|my|current|our)\s+)*(?:chat(?:\s+(?:session|history|conversation))?|conversation)(?:\s+(?:please|now))?[.!?]*$/i.test(text.trim());}
function conversationMessages(document=beedyDocument){
 const scope=chatScopeId(document);
 const result=[];
 let turn=[];
 function includeTurn(){
  if(!turn.length)return;
  const tagged=turn.find(message=>Object.hasOwn(message,'chatDocumentId'));
  if(tagged){
   if(tagged.chatDocumentId===scope)result.push(...turn);
   return;
  }
  // Earlier replies recorded the filename, but no document ID.
  const name=turn.find(message=>message.role==='assistant'&&message.documentName)?.documentName;
  if(name?document?.name===name&&studioDocuments.filter(file=>file.name===name).length===1:scope===null)result.push(...turn);
 }
 for(const message of activeChatTurns(state.chat)){
  if(message.role==='user'){includeTurn();turn=[];}
  turn.push(message);
 }
 includeTurn();
 return result;
}
function currentChatUndo(){
 const backup=state.chatUndo;
 return backup && (backup.documentId??null)===chatScopeId(beedyDocument)?backup:null;
}
function clearBeedyChat(){
 if(agentBusy||applicationGenerating){toast('Wait for Beedy to finish, then clear the chat.');return false;}
 const messages=conversationMessages();
 if(!messages.length&&!chatDraft&&!agentError){toast('This chat is already empty.');return false;}
 const next={...state,chat:state.chat.filter(message=>!messages.includes(message)),chatUndo:{messages,documentId:chatScopeId(beedyDocument),draft:isClearChatRequest(chatDraft)?'':chatDraft,at:Date.now()}};
 if(!savePersonalState(next))return false;
 chatDraft='';agentError='';if(currentRun?.state!=='active')currentRun=null;refreshChat();$('#beedy-message')?.focus();toast('Chat cleared. Your documents and work are unchanged.');return true;
}
function undoClearBeedyChat(){
 if(agentBusy||conversationMessages().length||!Array.isArray(currentChatUndo()?.messages))return false;
 const backup=state.chatUndo,next={...state,chat:[...state.chat,...activeChatTurns(backup.messages)]};delete next.chatUndo;
 if(!savePersonalState(next))return false;
 chatDraft=backup.draft||'';agentError='';refreshChat();toast('Chat restored.');return true;
}
function pageDocument(){
 const page=route();
 if(page.startsWith('applications/'))return caseDocument(page.split('/')[1]);
 if(page.startsWith('studio/'))return studioDoc();
 return null;
}
function syncBeedyDocument(){
 const d=generalChat?null:studioDoc(pinnedDocumentId)||pageDocument();
 beedyDocument=documentContext(d);
}
function chatScopeId(doc){
 if(doc)return doc.id;
 if(generalChat)return 'chat:general';
 const page=route();return page==='today'?null:'page:'+page;
}
function currentPageContext(){if(generalChat)return {kind:'workspace',id:'general',title:'General chat'};return {...chatContext(),selectedNotice:route()==='opportunities'?noticeReader.context():null,projectSearch:route()==='opportunities'?federal.projectContext():null,route:route(),attachedDocument:beedyDocument?{id:beedyDocument.id,name:beedyDocument.name}:null,documentTab:route().startsWith('studio/')?studioTab:null,selectedDate:route()==='calendar'?selectedDate:null,calendarMonth:route()==='calendar'?`${year}-${month+1}`:null,timelineStart:route()==='timeline'?timelineStart:null,taskFilters:route()==='tasks'?{status:taskFilter,owner:taskOwner}:null,applicationFilter:route()==='applications'?appFilter:null,discussionId:route().startsWith('discussions')?(discussionById(route().split('/')[1])||discussionResults()[0])?.id:null};}
function agentSnapshot(){syncBeedyDocument();const page=currentPageContext();return {documents:beedyDocument?[beedyDocument]:[],documentLibrary:studioDocuments.slice(0,100).map(d=>({id:d.id,name:d.name,words:wordCount(d.text),attached:d.id===beedyDocument?.id})),currentPage:page,awards:awardAgentContext(),organisationProfile,profile:{name:state.name,organisation:state.org,mission:state.mission||'',role:state.profileRole||'Grant coordination'},plugins:{mode:'Workflow previews only; no mailbox access',preferences:state.connectionPlans||{}},discussions:discussionContextSnapshot(state.discussions||[],page.discussionId),demoDate:pacificDate(),currentDate:pacificDate(),timeZone:'America/Los_Angeles',organisation:state.org,tasks:state.tasks,applications:{...state.applications,...Object.fromEntries(studioDocuments.filter(d=>d.applicationDraft).slice(0,50).map(d=>[d.id,{title:d.applicationDraft.title,status:applicationStage(d,state.applications[caseIdFor(d)]),updatedAt:d.updatedAt,documentId:d.id}]))},opportunities:federal.context(),calendar:events(),readiness:state.readiness,report:state.report,team:members.map(m=>({id:m.id,name:m.name(),role:m.id==='sarah'?(state.profileRole||m.role):m.role}))};}
async function checkAgentConnection(){try{const r=await fetch('/api/beedy/status',{cache:'no-store'});if(!r.ok)throw new Error();const d=await r.json();agentConnection=connectionState(d);agentSignInMethod=d.signInMethod||'demo';document.querySelectorAll('[data-demo-signout]').forEach(b=>b.hidden=!(d.authenticated&&agentSignInMethod==='demo'));}catch{agentConnection='unavailable'}refreshChat();}
function chatMessage(m,isLatest=false){
 const assistant=m.role==='assistant';
 return `<article class="chat-message ${assistant?'assistant':'user'}">${assistant?`<div class="answer-byline">${beedyMark()}<span>Beedy</span>${m.elapsed?`<small>${m.elapsed}s</small>`:''}</div>`:''}<div class="answer-body">${assistant?(renderSavedGrantText(m.text)+renderGrantResults(m.grantResults)):`<p>${esc(m.text).replace(/\n/g,'<br>')}</p>`}</div>${assistant&&isLatest&&Array.isArray(m.choices)&&m.choices.length?`<div class="discovery-replies conversation-replies" role="group" aria-label="Reply to Beedy">${m.choices.slice(0,4).map(c=>`<button type="button" data-action="chat-prompt" data-prompt="${esc(c)}" ${agentBusy||applicationGenerating||agentConnection!=='ready'?'disabled':''}>${esc(c)}</button>`).join('')}</div>`:''}${(m.proposals||[]).map(p=>proposalCard(p,m.id)).join('')}${(m.grantActions||[]).map(a=>grantImportCard(a)).join('')}${(m.applicationActions||[]).map(a=>`<section class="grant-import-card"><h3>Draft your application</h3><p>${esc(a.title)}</p><p class="small muted">Open a working draft for this application.</p><button class="btn primary" data-action="chat-application-start" data-id="${esc(a.id)}">Open application draft</button></section>`).join('')}${m.insightDocumentId?`<a class="review-chat-link" href="#studio/${esc(m.insightDocumentId)}" data-action="grant-insights-open" data-id="${esc(m.insightDocumentId)}">Open saved grant analysis ${icon('arrow')}</a>`:''}${m.editDocumentId?`<a class="review-chat-link" href="#studio/${esc(m.editDocumentId)}" data-action="open-edit-review" data-id="${esc(m.editDocumentId)}"><span>${m.editCount} suggested edits<small>Compare wording and accept each change</small></span>${icon('arrow')}</a>`:''}${assistant&&m.activity?activityPanel(m.activity,true):''}${assistant?`<div class="answer-tools"><button class="iconbtn" data-action="answer-copy" data-id="${esc(m.id)}" aria-label="Copy answer" title="Copy answer">${icon('copy')}</button><button class="iconbtn" data-action="answer-download" data-id="${esc(m.id)}" aria-label="Download answer" title="Download answer">${icon('download')}</button>${m.documentName?`<span class="answer-source" title="${esc(m.documentName)}">${icon('file')}<span>${esc(m.documentName)}</span></span>`:''}</div>`:''}</article>`;
}
let currentRun=null;
const activityHeaders={'Content-Type':'application/json',Accept:'application/x-ndjson'};
function visibleRun(){
 const view=route();
 if(currentRun&&(currentRun.state==='active'||currentRun.view===view||view==='studio/'+currentRun.output?.id))return currentRun;
 return null;
}
function completedDraftRun(run){
 return {title:run.title,state:'done',steps:run.steps.map(step=>({...step,state:step.state==='active'?'done':step.state}))};
}
function activityPanel(run,compact=false){
 if(!run)return '';
 const labels={active:'In progress',done:'Complete',failed:'Stopped',unavailable:'Unavailable'};
 const steps=run.steps.map(step=>`<li class="run-step is-${esc(step.state)}"><span class="run-marker" aria-label="${labels[step.state]}">${step.state==='done'?'✓':step.state==='active'?'':'!'}</span><div><strong>${run.state==='active'?thinkingLabel(step.label):esc(step.label)}</strong>${step.detail?`<small>${esc(step.detail)}</small>`:''}</div></li>`).join('');
 const active=run.state==='active';
 const current=run.steps.at(-1);
 const summary=active?`<span class="beedy-progress"><img class="kiwi-thinking" src="/assets/kiwi-thinking.png" width="24" height="24" alt="">${thinkingLabel(current?.label)}</span>`:'<span>Beedy activity</span>';
 return `<details class="run-card ${active?'is-working':''}" ${compact||(active&&!run.cancel)?'':'open'}><summary>${summary}<small>${labels[run.state]}</small></summary><div class="run-content"><h3>${esc(run.title)}</h3><ol>${steps}</ol>${run.error?`<p role="alert">${esc(run.error)}</p>`:''}${run.output?`<a class="run-output" href="#studio/${esc(run.output.id)}">${icon('file')}<span>${esc(run.output.name)}</span>${icon('arrow')}</a>`:''}${run.cancel&&run.state==='active'?'<button type="button" class="textlink" data-cancel-draft>Cancel draft</button>':''}</div></details>`;
}
function updateActivity(){
 const host=document.querySelector('[data-run-live]');
 if(!host)return;
 const position=chatReadingPosition();
 const previous=host.querySelector('details'),open=previous?.open;
 host.innerHTML=activityPanel(visibleRun());
 if(previous&&host.firstElementChild)host.firstElementChild.open=open;
 positionChatLog(position);
}
function startRun(title,{split=false,cancel=null}={}){
 const run={title,view:route(),steps:[],state:'active',cancel};currentRun=run;
 if(split){positionChatLog();floatingChat=false;chatOpen=true;chatExpanded=false;refreshChat();}
 updateActivity();
 return run;
}
function advanceRun(run,label,detail='',state='active'){
 const previous=run.steps.at(-1);
 if(previous?.state==='active')previous.state=state==='unavailable'?'unavailable':'done';
 if(label)run.steps.push({label,detail:String(detail||'').slice(0,280),state:'active'});
 updateActivity();
}
function finishRun(run,error='',output=null){
 run.state=error?'failed':'done';run.error=error;run.cancel=null;
 if(output)run.output={id:output.id,name:output.name};
 if(run.steps.at(-1)?.state==='active')run.steps.at(-1).state=run.state;
 updateActivity();
}
document.addEventListener('click',event=>{if(event.target.closest('[data-cancel-draft]'))currentRun?.cancel?.();});
function chatStarters(disabled){
 const matches=route()==='opportunities'&&federal.projectContext()?.matches?.length;
 const starters=matches?[['layers','Compare the matches','Compare the displayed project matches by award, timing and fit in a short table.'],['check','Check eligibility','Which eligibility condition should we verify first for the strongest displayed match?']]:
  beedyDocument?[['file','Summarise this document','Summarise the attached document and cite the relevant sections.'],['check','Find missing details','Which missing details in this document should our team confirm first?']]:
  [['search','Find relevant grants','Find funding for an Upbring project. Ask which project or funding need to use.'],['calendar','Review deadlines','Which upcoming deadlines need our attention this week?']];
 return `<div class="beedy-start"><h3>${matches?'Explore your matches':beedyDocument?'Work with this document':'How can I help?'}</h3><div class="beedy-starters">${starters.map(([glyph,label,prompt])=>`<button data-action="chat-prompt" data-prompt="${esc(prompt)}" ${disabled?'disabled':''}>${icon(glyph)}${label}</button>`).join('')}</div></div>`;
}
function chatPanel(){const c=generalChat?{title:'General chat'}:chatContext(),messages=conversationMessages();const pastDraft=!generalChat&&!visibleRun()&&route().startsWith('studio/')?studioDoc()?.draftActivity:null;const disabled=agentBusy||applicationGenerating||agentConnection!=='ready';return `<aside id="beedy-panel" class="beedy-panel ${visibleRun()?'has-activity':''} ${applicationGenerating?'drafting-now':''} ${messages.length?'has-conversation':''} ${agentConnection==='signin'?'auth-required':''} ${chatOpen?'is-open':''}" ${floatingChat&&route()!=='opportunities'?'role="dialog" aria-label="Ask Beedy"':'aria-label="Beedy assistant"'} ${chatOpen?'':'inert'}>
 <header class="beedy-head"><div class="assistant-emblem">${beedyMark()}</div><div class="beedy-title"><h2>${floatingChat?'Ask Beedy':'Beedy'}</h2><span>${floatingChat?esc(state.org):agentConnection==='ready'?'Grants, documents, and team tasks':agentConnection==='signin'?'Sign in to start chatting':agentConnection==='checking'?'Checking connection…':agentConnection==='missing'?'Awaiting AI connection':'Connection unavailable'}</span></div><button class="iconbtn chat-expand" data-action="chat-expand" aria-label="${chatExpanded?'Narrow':'Expand'} Beedy" aria-pressed="${chatExpanded}" title="${chatExpanded?'Narrow':'Expand'} chat">${icon(chatExpanded?'contract':'expand')}</button><button class="iconbtn" data-action="chat-close" aria-label="Close Beedy">${icon('close')}</button></header>
 <div class="beedy-context">${icon('layers')}<span>Your workspace</span><span aria-hidden="true">/</span><strong>${esc(generalChat?'General chat':beedyDocument?.name||profileMemory?.projects.find(p=>p.id===selectedChatProject())?.name||c.title)}</strong><button type="button" class="chat-clear" data-action="chat-clear" ${agentBusy||(!messages.length&&!chatDraft&&!agentError)?'disabled':''} title="${agentBusy?'Wait for Beedy to finish':'Clear this conversation; keep your documents and work'}">Clear chat</button></div>${currentChatUndo()&&!messages.length?'<div class="chat-cleared" role="status"><span>Chat cleared</span><button type="button" data-action="chat-undo-clear">Undo</button></div>':''}
 <div class="chat-reading-area"><div class="chat-messages" role="log" aria-label="Conversation with Beedy">${!messages.length&&!visibleRun()&&!pastDraft?chatStarters(disabled):''}${pastDraft?activityPanel(pastDraft,true):''}${messages.map((m,i)=>chatMessage(m,i===messages.length-1)).join('')}<div data-run-live aria-live="polite">${activityPanel(visibleRun())}</div>${agentError&&visibleRun()?.error!==agentError?`<div class="agent-error" role="alert">${esc(agentError)}</div>`:''}</div>
 ${agentConnection==='signin'?`<div class="connection-note beedy-signin"><strong>Welcome to your workspace</strong><p>Sign in to continue. Your uploads and question stay in this browser.</p><a class="btn primary" data-action="beedy-signin" href="${esc(signInPath(route(),agentSignInMethod))}" target="_top">Sign in to Centring</a><button class="textlink" data-action="agent-recheck">Check sign-in status</button></div>`:''}${agentConnection==='unavailable'?'<div class="connection-note"><p>Couldn’t check your connection.</p><button class="textlink" data-action="agent-recheck">Try again</button></div>':''}${agentConnection==='missing'&&floatingChat?'<div class="connection-note compact-connection"><span>AI connection required</span><button class="textlink" data-action="agent-recheck">Check connection</button></div>':agentConnection==='missing'?'<div class="connection-note"><strong>Ready to connect</strong><p>Enable the secure AI connection to start a conversation.</p><button class="textlink" data-action="agent-recheck">Check connection</button></div>':''}
 </div><div class="chat-bottom"><input type="file" id="beedy-upload" hidden accept=".pdf,.docx,.txt,.md,.png,.jpg,.jpeg" aria-label="Upload a document to Beedy"><form id="beedy-chat-form"><div class="chat-compose">${documentSelector()}<label class="sr-only" for="beedy-message">Message Beedy</label><textarea id="beedy-message" name="message" placeholder="Ask Beedy…" rows="1" maxlength="4000" required>${esc(chatDraft)}</textarea><div class="composer-controls"><button type="button" class="iconbtn" data-action="chat-upload" aria-label="Upload a document" title="Upload a document">${icon('upload')}</button><span>${generalChat?'General chat':beedyDocument?'Document + workspace':'Workspace context'}</span><button class="iconbtn send-message" type="submit" aria-label="Send message" ${disabled?'disabled':''}>${icon('send')}</button></div></div></form>
 <p class="chat-disclosure">${agentConnection==='ready'?'Check facts and sources before using AI suggestions.':agentConnection==='signin'?'Sign in to start chatting. Your files stay in your workspace.':'Your workspace is available while AI connects.'}</p></div></aside>`;}
function contextFileRows(query='',projectId=selectedChatProject()){
 const page=pageDocument(),context=chatContext();
 const related=context.kind==='application'?caseFiles(caseInfo(context.id)):[];
 const project=page?documentProject(page):projectId;
 const rank=d=>related.some(f=>f.id===d.id)||(project&&documentProject(d)===project)||(page?.opportunity&&opportunityKey(page.opportunity)&&opportunityKey(d.opportunity)===opportunityKey(page.opportunity))?1:0;
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const rows=studioDocuments.filter(d=>d.id!==page?.id&&terms.every(t=>(d.name+' '+(d.applicationDraft?'application':d.importedGrantId?'grant notice':'document')).toLowerCase().includes(t)))
 .sort((a,b)=>rank(b)-rank(a)||String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
 return rows.slice(0,terms.length?30:4).map(d=>`<button type="button" data-context-file="${esc(d.id)}"><span>${esc(d.applicationDraft?.title||d.opportunity?.name||d.name)}</span><small>${d.applicationDraft?'Application':d.importedGrantId?'Grant notice':'Document'}</small></button>`).join('')||'<p>No matching documents.</p>';
}
function documentSelector(){
 const page=pageDocument(),automatic=!generalChat&&!pinnedDocumentId;
 const title=generalChat?'General chat':beedyDocument?.applicationDraft?'Application':beedyDocument?'Document':chatContext().title;
 return `<details class="chat-context-picker"><summary aria-label="Choose chat context" title="${esc(beedyDocument?.name||title)}">${icon(beedyDocument?'file':'layers')}<span>${esc(title)}</span>${icon('chevron')}</summary><div class="context-picker-body context-choices">
 <button type="button" data-context-mode="page" aria-pressed="${automatic}"><span>Use this page</span><small>${esc(page?.applicationDraft?.title||page?.name||chatContext().title)}</small></button>
 <button type="button" data-context-mode="general" aria-pressed="${generalChat}">Just chat</button>
 <input type="search" data-context-search aria-label="Search documents and applications" placeholder="Find a document or application">
 <div class="context-files">${contextFileRows()}</div></div></details>`;
}
document.addEventListener('input',e=>{
 if(e.target.hasAttribute('data-context-search'))e.target.nextElementSibling.innerHTML=contextFileRows(e.target.value,e.target.closest('#home-context-form')?.elements.project.value||selectedChatProject());
});
document.addEventListener('click',e=>{
 const choice=e.target.closest('[data-context-mode],[data-context-file]');
 if(!choice)return;
 const form=choice.closest('#home-context-form');
 if(form){
  form.elements.document.value=choice.dataset.contextFile||'';
  form.querySelector('[data-home-file-name]').textContent=studioDoc(form.elements.document.value)?.name||'Choose a document';
  form.querySelector('details').open=false;return;
 }
 generalChat=choice.dataset.contextMode==='general';pinnedDocumentId=choice.dataset.contextFile||null;excludedDocumentId=null;
 refreshChat();document.querySelector('#beedy-message')?.focus();
});
function localTarget(change){return changeTarget(change,state)}
function proposalLabel(p){const c=p.change;const labels={task_create:'Create a task',task_update:'Update task',application_update:'Update application',readiness_update:'Update readiness'};return labels[c.kind]||'Suggested change';}
function patchLabel(key,value){const labels={owner:'Assigned to',start:'Start date',date:'Due date',deadline:'Application deadline',decisionDate:'Expected decision',fundingDate:'Expected funding',followup:'Follow-up date',trackingNotes:'Notes',related:'Related application',ready:'Ready',status:'Status',title:'Task',notes:'Notes'};return {label:labels[key]||key,value:key==='owner'?ownerName(value):key==='status'?taskStates[value]:key==='related'?(grant(value)?.name||'General team task'):key==='ready'?(value?'Yes':'No'):String(value)};}
function proposalCard(p,messageId){const target=localTarget(p.change),patch=p.change.patch;const title=patch.title||target?.title||(p.change.kind==='application_update'?grant(p.change.id)?.name:'')||proposalLabel(p);const details=Object.entries(patch).map(([key,value])=>{const label=patchLabel(key,value);return `<div><dt>${label.label}</dt><dd>${esc(label.value)}</dd></div>`}).join('');return `<div class="proposal-card"><div class="proposal-topline">${icon(p.applied?'check':'file')}<span>${p.applied?'Applied in your workspace':p.undone?'Change undone':proposalLabel(p)}</span><span class="proposal-state">${p.applied?'Done':p.undone?'Undone':'For review'}</span></div><h3>${esc(title)}</h3><p>${patch.owner?esc(ownerName(patch.owner))+' · ':''}${patch.date?'Due '+esc(dateLabel(patch.date,{day:'numeric',month:'short',year:'numeric'})):p.applied?'Updated in this workspace.':'Review the details before applying.'}</p><details class="proposal-details"><summary>View change details ${icon('chevron')}</summary><dl>${details}</dl></details>${p.applied?`<button class="textlink" data-action="agent-undo" data-message="${esc(messageId)}" data-id="${esc(p.id)}">Undo change</button>`:p.undone?'<span class="small muted">Ask Beedy for a fresh proposal.</span>':`<button class="btn primary" data-action="agent-apply" data-message="${esc(messageId)}" data-id="${esc(p.id)}">Apply change ${icon('arrow')}</button>`}</div>`;}
async function replyToBeedy(question,{insightDocumentId=null,insightGrantId=null,displayQuestion=question}={}){if(agentBusy||applicationGenerating||!question.trim())return;if(isClearChatRequest(question)){clearBeedyChat();return;}if(agentConnection!=='ready'){agentError=agentConnection==='signin'?'Use Sign in to Centring below. Your question hasn’t been sent.':agentConnection==='missing'?'Beedy is waiting for the secure AI connection. Your message hasn’t been sent.':'The AI connection is unavailable. Check the connection and try again.';chatDraft=question;refreshChat();return;}positionChatLog();agentBusy=true;agentError='';const run=startRun('Respond to your request');advanceRun(run,'Prepare workspace context',beedyDocument?.name||state.org);const started=Date.now();const requestWorkspace=generalChat?{documents:[],tasks:[],applications:{},readiness:{},opportunities:[],calendar:[],team:[],currentPage:currentPageContext(),organisation:state.org,profile:{name:state.name,organisation:state.org}}:agentSnapshot(),attached=requestWorkspace.documents[0],chatDocumentId=chatScopeId(attached);const sourceName=attached?.name||'',requestProject=generalChat?'':selectedChatProject(),requestView=generalChat?'General chat':attached?.name||chatContext().title;const history=conversationMessages(attached).slice(-12).map(m=>({role:m.role,content:m.text+(m.grantResults?.length?'\nDisplayed opportunities in order: ' + m.grantResults.map(g=>g.id+' '+g.name).join('\n'):'')}));state.chat.push({id:crypto.randomUUID(),role:'user',chatDocumentId,text:displayQuestion});chatDraft='';persist();if(route().startsWith('studio/')&&studioTab==='review')render();else refreshChat();try{if(attached){try{const reviewed=await ensureDocumentReview(attached.id);if(reviewed)requestWorkspace.documents=[documentContext(reviewed)];}catch{/* Reading still works when a file cannot support safe editing. */}}const r=await fetch('/api/beedy/chat',{method:'POST',headers:activityHeaders,body:JSON.stringify({message:question,projectId:requestProject||undefined,history,workspace:requestWorkspace,context:requestView}),signal:AbortSignal.timeout(120000)});const d=await readBeedyResponse(r,(...event)=>advanceRun(run,...event));if(!r.ok){if(d.code==='connection_required')agentConnection='missing';if(r.status===401||d.code==='sign_in_required')agentConnection='signin';throw new Error(d.error||'Beedy could not complete this request.')}if(d.source!=='openai'||typeof d.answer!=='string'||!Array.isArray(d.proposals))throw new Error('Beedy returned an unexpected response.');for(const p of d.proposals){validateChange(p.change,state);if(typeof p.id!=='string'||typeof p.before!=='string')throw new Error('Beedy returned an invalid change.');}let editDocumentId=null;const incoming=d.documentEdits||[];if(incoming.length){const docId=incoming[0].documentId;const source=requestWorkspace.documents.find(x=>x.id===docId);validateDocumentEdits({document_id:docId,edits:incoming.map(e=>({block_id:e.blockId,before:e.before,after:e.after,reason:e.reason}))},source);const doc=studioDoc(docId);if(!doc)throw new Error('The document is no longer available.');const next={...doc,review:{...doc.review,edits:[...doc.review.edits,...incoming]}};if(!await saveStudioDocument(next))throw new Error('The suggestions could not be saved. Try again.');editDocumentId=docId;}const applicationActions=(d.applicationActions||[]).slice(0,1);for(const a of applicationActions){if(!a||typeof a.id!=='string'||typeof a.title!=='string'||(a.documentId&&!requestWorkspace.documents.some(x=>x.id===a.documentId))||(a.grant&&(!/^\d{1,10}$/.test(a.grant.id)||a.grant.url!=='https://www.grants.gov/search-results-detail/'+a.grant.id)))throw new Error('Beedy returned an invalid application setup.');}const grantActions=(d.grantActions||[]).slice(0,2);for(const action of grantActions){if(!action?.grant||!/^\d{1,10}$/.test(action.grant.id)||action.grant.url!=='https://www.grants.gov/search-results-detail/'+action.grant.id)throw new Error('Beedy returned an invalid opportunity.');if(action.documentId&&!requestWorkspace.documents.some(x=>x.id===action.documentId))throw new Error('The linked document was not attached.');}let insightSaved=false;if(insightDocumentId){const target=studioDoc(insightDocumentId);if(!target||target.opportunity?.id!==insightGrantId)throw new Error('The linked opportunity changed. Run the analysis again.');insightSaved=await saveStudioDocument({...target,opportunityInsights:{text:d.answer,grantId:insightGrantId,createdAt:new Date().toISOString()}});if(!insightSaved)throw new Error('Could not save the grant analysis. Try again.');}finishRun(run);currentRun=null;state.chat.push({id:crypto.randomUUID(),role:'assistant',chatDocumentId,activity:run,text:d.answer,choices:Array.isArray(d.choices)?d.choices.filter(c=>typeof c==='string'&&c.length<=90).slice(0,4):[],grantResults:d.grantResults||[],grantActions,applicationActions,insightDocumentId:insightSaved?insightDocumentId:null,proposals:d.proposals,editDocumentId,editCount:incoming.length,elapsed:Math.max(1,Math.round((Date.now()-started)/1000)),documentName:sourceName});state.chat=state.chat.slice(-40);persist();}catch(error){agentError=error.name==='TimeoutError'?'Beedy took too long. Please try again.':error.message;finishRun(run,agentError);chatDraft=question;}finally{agentBusy=false;if(route().startsWith('studio/')&&['review','insights'].includes(studioTab))render();else refreshChat();}}
function findProposal(button){return state.chat.find(m=>m.id===button.dataset.message)?.proposals?.find(p=>p.id===button.dataset.id)}
function applyAgentProposal(p){if(!p||p.applied||p.undone||(state.appliedChanges||[]).includes(p.id))return;try{validateChange(p.change,state);const current=localTarget(p.change);if(fingerprint(current)!==p.before)throw new Error('This record changed after Beedy’s suggestion. Ask for a fresh proposal.');p.undo=structuredClone(current);p.appliedId=applyChange(p.change,state,crypto.randomUUID());p.after=fingerprint(p.change.kind==='task_create'?state.tasks.find(t=>t.id===p.appliedId):localTarget(p.change));p.applied=true;state.appliedChanges=(state.appliedChanges||[]).concat(p.id).slice(-200);persist();render();toast('Change applied to your workspace');}catch(error){toast(error.message)}}
function undoAgentProposal(p){if(!p?.applied)return;const current=p.change.kind==='task_create'?state.tasks.find(t=>t.id===p.appliedId):localTarget(p.change);if(fingerprint(current)!==p.after){toast('This item has changed since then. Edit it directly to keep your newer work.');return;}if(p.change.kind==='task_create')state.tasks=state.tasks.filter(t=>t.id!==p.appliedId);else if(p.change.kind==='task_update'){const i=state.tasks.findIndex(t=>t.id===p.change.id);state.tasks[i]=p.undo;}else if(p.change.kind==='application_update')state.applications[p.change.id]=p.undo;else state.readiness[p.change.id]=p.undo;p.applied=false;p.undone=true;persist();render();toast('Change undone');}
let navigationPinned=localStorage.getItem('centring-navigation-pinned')!=='false';
let homeQuestion='',homeProjectId='',homeTab='documents';

function workspacePageName(path){
 const names={today:'Home',calendar:'Calendar',readiness:'Readiness',timeline:'Timeline',library:'Documents',studio:'Documents',projects:'Projects',opportunities:'Opportunities',applications:'Applications',tasks:'Team tasks',discussions:'Discussions',reports:'Awards & reports',settings:'Settings',plugins:'Plugins',help:'Help'};
 return names[path.split('/')[0]]||'Workspace';
}
function workspaceNavigation(){
 const group=(label,items)=>`<nav class="nav work-nav" aria-label="${label}"><div class="nav-group"><span>${label}</span></div>${items.map(item=>navLink(...item)).join('')}</nav>`;
 return `<div class="rail-heading"><a href="#today" class="rail-brand" aria-label="Centring"><span class="centring-mark" aria-hidden="true">C</span><span class="nav-label">Centring</span></a><button type="button" class="rail-pin" data-home-action="pin" aria-pressed="${navigationPinned}" aria-label="${navigationPinned?'Unpin navigation':'Keep navigation open'}" title="${navigationPinned?'Unpin navigation':'Keep navigation open'}">${icon('rail')}</button><button class="rail-dismiss" type="button" data-action="menu" aria-label="Close navigation">${icon('close')}</button></div>
 ${group('Workspace',[['today','Home','home'],['opportunities','Opportunities','search'],['library','Documents','book'],['applications','Applications','file']])}
 ${group('Organisation',[['projects','Projects','folder'],['tasks','Team tasks','check'],['reports','Awards & reports','layers']])}
 `;
}

function homeDocumentRow(d){
 const title=d.applicationDraft?.title||d.name;
 const kind=d.applicationDraft?'Application draft':d.importedGrantId?'Funding notice':(d.name.split('.').length>1?d.name.split('.').pop().toUpperCase()+' document':'Document');
 return `<a class="home-row" href="#studio/${esc(d.id)}"><span class="row-glyph">${icon('file')}</span><span><strong>${esc(title)}</strong><small>${esc(kind)}</small></span><span class="row-end">${icon('arrow')}</span></a>`;
}
function homeProjectRow(p){
 const count=studioDocuments.filter(d=>documentProject(d)===p.id).length;
 return `<a class="home-row" href="#projects/${esc(p.id)}"><span class="row-glyph">${icon('folder')}</span><span><strong>${esc(p.name)}</strong><small>${count} linked document${count===1?'':'s'}</small></span><span class="row-end">${icon('arrow')}</span></a>`;
}
function selectedChatProject(){
 if(generalChat)return '';
 if(route().startsWith('projects/'))return route().split('/')[1];
 if(route()==='today')return homeProjectId;
 const attached=studioDocuments.find(doc=>doc.id===beedyDocument?.id);
 return attached?documentProject(attached):'';
}
function documentProject(d){return d.applicationDraft?.projectId||d.workspaceProjectId||'';}
function overview(){
 const docs=[...studioDocuments].sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
 const projects=profileMemory?.projects||[];
 const project=projects.find(p=>p.id===homeProjectId);
 const tab=(key,label)=>`<button type="button" data-home-tab="${key}" aria-pressed="${homeTab===key}">${label}</button>`;
 const lists={
  documents:docs.filter(d=>libraryKind(d)==='support').slice(0,3).map(homeDocumentRow).join('')||`<a class="home-empty" href="#library">${studioLoaded?'Add your first document':'Open documents'} <i class=direction-arrow aria-hidden=true></i></a>`,
  projects:projects.slice(0,3).map(homeProjectRow).join('')||'<button class="home-empty" data-home-action="new-project">Create a project <i class=direction-arrow aria-hidden=true></i></button>',
  team:members.map(m=>`<a class="home-row" href="#tasks" data-home-action="member-tasks" data-member="${esc(m.id)}"><span class="row-glyph member-initial">${esc(m.name().split(/\s+/).map(n=>n[0]).slice(0,2).join(''))}</span><span><strong>${esc(m.name())}</strong><small>${esc(m.role)}</small></span></a>`).join('')
 };
 return `<div class="today-room">
 <section class="home-hero" aria-labelledby="home-title">
 <h1 id="home-title">What would you like to fund?</h1>
 <form id="home-question" class="home-composer"><label for="home-prompt" class="sr-only">Ask Beedy a question</label><textarea id="home-prompt" name="question" placeholder="Ask about a funder, a document, or your next deadline…" rows="2" maxlength="4000" required>${esc(homeQuestion)}</textarea>
 <div class="home-composer-foot"><button type="button" data-home-action="context" class="home-context" title="Choose project and document context">${icon('layers')}<span>${esc(project?.name||state.org)}</span>${icon('chevron')}</button>${beedyDocument?`<button type="button" class="home-attachment" data-home-action="context">${icon('file')}<span>${esc(beedyDocument.name)}</span></button>`:'<button type="button" class="home-attachment" data-home-action="context">+ Add context</button>'}<button type="submit" class="home-send" aria-label="Ask Beedy" ${agentBusy?'disabled':''}>${icon('send')}</button></div></form>
 <div class="home-shortcuts"><a href="#opportunities">${icon('search')}Find matching grants</a><a href="#applications">${icon('file')}Track applications</a><a href="#calendar">${icon('today')}View calendar</a></div></section>
 <div id="home-conversation-slot"></div><div class="home-shelves"><section class="home-shelf"><header><h2>Your workspace</h2><a href="#${homeTab==='documents'?'library':homeTab==='team'?'tasks':'projects'}">View all ${icon('arrow')}</a></header>
 <div class="home-switch" aria-label="Workspace collection">${tab('documents','Documents')}${tab('projects','Projects')}${tab('team','Team')}</div>${lists[homeTab]}</section>
 </div></div>`;
}

function projectsPage(id){
 const projects=profileMemory?.projects||[];
 const project=projects.find(p=>p.id===id);
 if(id&&!project)return heading('Projects')+'<p class="home-empty">This project is unavailable. <a href="#projects">All projects <i class=direction-arrow aria-hidden=true></i></a></p>';
 if(!project)return `<div class="project-room"><header class="project-heading"><h1>Projects</h1><button class="btn" data-home-action="new-project">+ New project</button></header>${projects.map(homeProjectRow).join('')||'<p class="home-empty">Create a project to keep its documents and confirmed details together.</p>'}</div>`;
 const docs=studioDocuments.filter(d=>documentProject(d)===id);
 const facts=(profileMemory?.facts||[]).filter(f=>f.scope==='project'&&f.projectId===id);
 return `<div class="project-room"><a class="home-back" href="#projects">← Projects</a><header class="project-heading"><h1>${esc(project.name)}</h1><button class="btn" data-home-action="ask-project" data-project="${esc(id)}">Ask Beedy</button></header>
 <section class="home-shelf"><header><h2>Project documents</h2><button data-home-action="link-doc" data-project="${esc(id)}">Link document +</button></header>${docs.map(d=>d.workspaceProjectId&&!d.applicationDraft?.projectId?`<div class="project-document">${homeDocumentRow(d)}<button type="button" class="unlink-document" data-home-action="unlink-doc" data-document="${esc(d.id)}" aria-label="Unlink ${esc(d.name)} from this project">Unlink</button></div>`:homeDocumentRow(d)).join('')||'<p class="home-empty">No documents linked yet.</p>'}</section><section class="home-shelf"><header><h2>Confirmed details</h2></header>${facts.map(f=>`<details class="project-fact"><summary>${esc(f.question)}</summary><p>${esc(f.answer)}</p></details>`).join('')||'<p class="home-empty">Project details confirmed during drafting appear here.</p>'}</section></div>`;
}

document.addEventListener('change',e=>{if(e.target.matches('#home-context-form [name=project]')){const form=e.target.form;form.querySelector('.context-files').innerHTML=contextFileRows(form.querySelector('[data-context-search]').value,e.target.value);}});
function homeContextDialog(){
 const options=(items,id,label)=>items.map(x=>`<option value="${esc(x.id)}" ${x.id===id?'selected':''}>${esc(label(x))}</option>`).join('');
 showDialog('<h2 id="dialog-title">Workspace context</h2>',`<form class="room-form" id="home-context-form"><p>${esc(state.org)}’s profile is included. Choose the project details and document to use with your question.</p><label class="field">Project<select name="project"><option value="">Organisation only</option>${options(profileMemory?.projects||[],homeProjectId,x=>x.name)}</select></label><input type="hidden" name="document" value="${esc(beedyDocument?.id||'')}"><details class="home-file-picker"><summary data-home-file-name>${esc(beedyDocument?.name||'Choose a document')}</summary><div class="context-choices"><button type="button" data-context-file="">No document</button><input type="search" data-context-search aria-label="Search documents and applications" placeholder="Find a document or application"><div class="context-files">${contextFileRows()}</div></div></details><button class="btn primary">Use this context</button></form>`);
}
document.addEventListener('keydown',e=>{if(e.target.id==='home-prompt'&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();e.target.form.requestSubmit();}});
document.addEventListener('input',e=>{if(e.target.id==='home-prompt')homeQuestion=e.target.value;});
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-home-action],[data-home-tab]');if(!b)return;
 if(b.dataset.homeTab){homeTab=b.dataset.homeTab;render();document.querySelector('[data-home-tab="'+homeTab+'"]')?.focus();return;}
 switch(b.dataset.homeAction){
 case 'pin':
  navigationPinned=!navigationPinned;
  try{localStorage.setItem('centring-navigation-pinned',String(navigationPinned));}catch{}
  document.body.classList.toggle('nav-pinned',navigationPinned);
  b.setAttribute('aria-pressed',String(navigationPinned));b.title=navigationPinned?'Unpin navigation':'Keep navigation open';b.setAttribute('aria-label',b.title);break;
 case 'member-tasks':taskOwner=b.dataset.member;taskFilter='active';break;
 case 'context':homeContextDialog();break;
 case 'draft':startOpportunityDraft();break;
 case 'ask-project':chatOpen=false;homeProjectId=b.dataset.project;pinnedDocumentId=null;go('today');requestAnimationFrame(()=>document.querySelector('#home-prompt')?.focus());break;
 case 'new-project':
  showDialog('<h2 id="dialog-title">New project</h2>','<form class="room-form" id="home-new-project"><label class="field">Project name<input name="name" maxlength="180" required autofocus></label><p role="alert"></p><button class="btn primary">Create project</button></form>');break;
 case 'unlink-doc':{
  const doc=studioDoc(b.dataset.document);
  if(!doc||doc.workspaceProjectId!==route().split('/')[1])return;
  b.disabled=true;
  if(await saveStudioDocument({...doc,workspaceProjectId:null}))render();else b.disabled=false;
  break;
 }
 case 'link-doc':{
  const docs=studioDocuments.filter(d=>!documentProject(d));
  showDialog('<h2 id="dialog-title">Link a document</h2>',docs.length?`<form class="room-form" id="home-link-doc" data-project="${esc(b.dataset.project)}"><label class="field">Workspace document<select name="doc">${docs.map(d=>`<option value="${esc(d.id)}">${esc(d.name)}</option>`).join('')}</select></label><p role="alert"></p><button class="btn primary">Link document</button></form>`:'<p>No unassigned documents. <a class="textlink" data-action="close-dialog" href="#library">Open Documents <i class=direction-arrow aria-hidden=true></i></a></p>');break;}
 }
});
document.addEventListener('submit',async e=>{
 const form=e.target;
 if(!['home-question','home-context-form','home-new-project','home-link-doc'].includes(form.id))return;
 e.preventDefault();const data=new FormData(form);
 if(form.id==='home-question'){
  const q=String(data.get('question')).trim();if(!q||agentBusy)return;
  floatingChat=false;chatOpen=true;chatDraft=q;homeQuestion='';form.reset();refreshChat();await replyToBeedy(q);return;
 }
 if(form.id==='home-context-form'){
  homeProjectId=String(data.get('project'));generalChat=false;pinnedDocumentId=String(data.get('document'))||null;excludedDocumentId=null;
  closeDialog();render();document.querySelector('#home-prompt')?.focus();return;
 }
 const button=form.querySelector('button');button.disabled=true;
 try{
  if(form.id==='home-new-project'){
   const memory=await refreshProfileMemory();const project={id:crypto.randomUUID(),name:String(data.get('name')).trim()};
   if(!project.name)throw new Error('Enter a project name.');
   await persistProfileMemory({...memory,projects:[...memory.projects,project]});closeDialog();go('projects/'+project.id);
  }else{
   const doc=studioDoc(String(data.get('doc')));if(!doc||documentProject(doc))throw new Error('Choose an unassigned document.');
   if(!await saveStudioDocument({...doc,workspaceProjectId:form.dataset.project}))throw new Error('The link could not be saved.');
   closeDialog();render();
  }
 }catch(error){form.querySelector('[role=alert]').textContent=error.message;button.disabled=false;}
});

function highlightInsight(id){const category={todo:'To do',doing:'In progress',done:'Complete'}[id];const tasks=state.tasks.filter(t=>t.status===id);if(!$('#ring-value'))return;$('#ring-value').textContent=tasks.length;$('#ring-label').textContent=category;$('#ring-detail').textContent=`${state.tasks.length?Math.round(tasks.length/state.tasks.length*100):0}% of your team’s tasks. ${tasks.length?tasks.slice(0,2).map(t=>t.title).join(' · '):'Nothing here yet.'}`;document.querySelectorAll('.ring-segment').forEach(el=>el.classList.toggle('highlighted',el.dataset.insight===id));}
function resetInsight(){if(!$('#ring-value'))return;$('#ring-value').textContent=state.tasks.length;$('#ring-label').textContent='team tasks';$('#ring-detail').textContent='Hover for a closer look. Tap to open the tasks.';document.querySelectorAll('.ring-segment').forEach(el=>el.classList.remove('highlighted'));}
document.addEventListener('pointerover',e=>{const target=e.target.closest('[data-insight]');if(target)highlightInsight(target.dataset.insight)});
document.addEventListener('pointerout',e=>{if(e.target.closest('[data-insight]')&&!e.relatedTarget?.closest?.('[data-insight]'))resetInsight()});
document.addEventListener('focusin',e=>{const target=e.target.closest('[data-insight]');if(target)highlightInsight(target.dataset.insight)});
document.addEventListener('focusout',e=>{if(e.target.closest('[data-insight]'))resetInsight()});
document.addEventListener('keydown',e=>{if(e.target.matches('.ring-segment')&&['Enter',' '].includes(e.key)){e.preventDefault();taskFilter=e.target.dataset.id==='done'?'complete':e.target.dataset.id;taskOwner='all';go('tasks')}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;switch(b.dataset.action){case'agent-recheck':checkAgentConnection();break;case'agent-apply':applyAgentProposal(findProposal(b));break;case'agent-undo':undoAgentProposal(findProposal(b));break;case'insight-tasks':taskFilter=b.dataset.id==='done'?'complete':b.dataset.id;taskOwner='all';go('tasks');break;case'insight-funding':appFilter=b.dataset.id;go('applications');break;}});
// Personal profile and connection preferences stay in this browser workspace.
const toolOptions={
 outlook:{name:'Outlook',category:'Communication',description:'Keep grant mail and important dates close together.',workflow:'Grant correspondence and deadlines',detail:'Plan a view of grant-related correspondence and calendar dates from your Outlook account. Choose a folder to start with.',field:'Preferred mail folder',placeholder:'Grant correspondence',preview:'A clearer week ahead',message:'Review funder messages beside the application timeline. Confirm any proposed calendar dates before adding them.'},
 paypal:{name:'PayPal',category:'Fundraising',description:'Keep donation activity in view as you plan.',workflow:'Review donation activity',detail:'Plan a read-only view of donation activity for your fundraising work. No payments, refunds or transfers would be initiated from this view.',field:'Fundraising campaign label',placeholder:'Community arts appeal',preview:'Giving, with a little more context',message:'A donation summary would help your team reconcile its campaign records. No money is moved and no transactions are shown in this preview.'},
 blackbaud:{name:'Blackbaud',category:'Fundraising',description:'Bring your fundraising relationships into the picture.',workflow:'Review fundraising context',detail:'Plan which fundraising context your team would like beside its grant work. The exact available records will depend on your Blackbaud product and permissions.',field:'Product or team workspace',placeholder:'Raiser’s Edge NXT · Development team',preview:'People behind the support',message:'Keep useful relationship context close to the next application. Your team decides which records may be read.'},
 eventbrite:{name:'Eventbrite',category:'Events',description:'Keep community events close to your programme plans.',workflow:'Review event activity',detail:'Plan a view of selected events and attendance summaries to help your team prepare programme reports. Start with the organiser or event you care about.',field:'Organiser or event label',placeholder:'Caregiver Resource Navigation',preview:'From a gathering to a story',message:'Event details and attendance summaries could support your programme review. No attendee records are loaded in this preview.'},
 salesforce:{name:'Salesforce',category:'Fundraising',description:'Keep relationships and programme work connected.',workflow:'Review relationship context',detail:'Plan a view of the relationship and programme records your team needs. The exact fields depend on your Salesforce setup and account permissions.',field:'Team workspace or list label',placeholder:'Nonprofit team · Grant partners',preview:'One team, a little more context',message:'Bring selected partner and programme context beside your grants. Review any future changes before writing back to Salesforce.'},

 slack:{name:'Slack',category:'Communication',headline:'Keep the team in the loop.',description:'A quiet place for deadline reminders and team updates.',workflow:'Weekly deadline roundup',detail:'A short roundup of approaching application and reporting deadlines, ready for your team’s Slack channel.',field:'Preferred channel',placeholder:'#funding-team',preview:'Weekly funding deadlines',message:'Team review is coming up. Check your programme brief and give the budget a final look.'},
 gmail:{name:'Gmail',category:'Communication',headline:'Give grant conversations a home.',description:'Keep funder conversations close to the work.',workflow:'Organise grant conversations',detail:'Group relevant funder conversations with their applications so your next follow-up is easy to find.',field:'Preferred label',placeholder:'Centring / Grants',preview:'Your grant conversations',message:'Application updates, funder questions and follow-ups would appear alongside the relevant grant.'},
 jira:{name:'Jira',category:'Teamwork',headline:'A clear next step for everyone.',description:'Bring application tasks into your team’s workflow.',workflow:'Review tasks before handoff',detail:'Choose which grant tasks should become Jira issues, with an owner and due date reviewed before sending.',field:'Project key',placeholder:'GRANTS',preview:'Ready for the team',message:'Review caregiver navigation costs · Finance team · Due 12 Nov. Review the task before creating an issue.'}
};
function initials(name){return String(name||'').trim().split(/\s+/).slice(0,2).map(n=>Array.from(n)[0]||'').join('').toUpperCase()||'You';}
function profileSource(){const p=state.profilePhoto;if(p===null)return '';if(typeof p==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p)&&p.length<750000)return p;return '';}
function personAvatar(id='sarah',size=''){const name=ownerName(id),src=id==='sarah'?profileSource():'';return `<span class="person-avatar ${size} avatar-${esc(id||'none')}" title="${esc(name)}">${src?`<img src="${src}" alt="${esc(name)}" decoding="async">`:`<span aria-hidden="true">${esc(initials(name))}</span>`}</span>`;}
function toolMark(id){const letterMarks={outlook:'O',paypal:'P',blackbaud:'bb',eventbrite:'e',salesforce:'salesforce'};if(Object.hasOwn(letterMarks,id))return `<span class="tool-mark tool-${id} brand-letter" aria-hidden="true">${letterMarks[id]}</span>`;const paths={slack:'<path stroke="#36c5f0" d="M7 4v5M4 9h5"/><path stroke="#2eb67d" d="M15 4v5M15 9h5"/><path stroke="#e01e5a" d="M4 15h5M9 15v5"/><path stroke="#ecb22e" d="M15 15h5M15 15v5"/>',gmail:'<path stroke="#4285f4" d="M3 19V6"/><path stroke="#34a853" d="M21 19V6"/><path stroke="#ea4335" d="m3 6 9 7 9-7"/><path stroke="#fbbc04" d="M21 6v5"/>',jira:'<path fill="#2684ff" stroke="none" d="M3 3h8a7 7 0 0 1 7 7v3h-5v-3a2 2 0 0 0-2-2H3Z"/><path fill="#0052cc" stroke="none" d="M7 9h7a7 7 0 0 1 7 7v5h-5v-5a2 2 0 0 0-2-2H7Z"/>'};return `<span class="tool-mark tool-${id}"><svg viewBox="0 0 24 24" fill="none" stroke-width="4" stroke-linecap="round" aria-hidden="true">${paths[id]||''}</svg></span>`;}
function organisationBanner(){return `<div class="organisation-banner"><img data-organisation-banner src="${photoSource('workspace')}" alt="${esc(state.org)} banner" fetchpriority="high"></div>`;}
// Extend the artwork's edge colour without stretching or cropping its content.
const bannerColours=new Map();
function blendOrganisationBanner(img){
 if(!img?.matches?.('[data-organisation-banner]')||!img.complete||!img.naturalWidth)return;
 const parent=img.closest('.organisation-banner');if(!parent)return;
 if(bannerColours.has(img.src)){parent.style.backgroundColor=bannerColours.get(img.src);return;}
 try{const canvas=document.createElement('canvas');canvas.width=canvas.height=3;const ctx=canvas.getContext('2d',{willReadFrequently:true});[[0,0,0,0],[img.naturalWidth-1,0,2,0],[0,img.naturalHeight-1,0,2],[img.naturalWidth-1,img.naturalHeight-1,2,2]].forEach(([sx,sy,dx,dy])=>ctx.drawImage(img,sx,sy,1,1,dx,dy,1,1));const pixels=ctx.getImageData(0,0,3,3).data;const colours=[0,2,6,8].map(i=>Array.from(pixels.slice(i*4,i*4+3)));const rgb=[0,1,2].map(channel=>colours.map(c=>c[channel]).sort((a,b)=>a-b)[1]);const colour=`rgb(${rgb.join(',')})`;bannerColours.set(img.src,colour);parent.style.backgroundColor=colour;}catch{/* Neutral fallback for an unavailable image. */}
}
document.addEventListener('load',e=>blendOrganisationBanner(e.target),true);

function toolsStrip(){return `<section class="tools-strip"><div><h2>App connections</h2><p>Explore available plugins.</p></div><a class="tool-stack" href="#plugins" aria-label="Explore your app connections">${['slack','outlook','salesforce'].map(toolMark).join('')}<span>Explore connections ${icon('arrow')}</span></a></section>`;}
function settingsTabs(active){return `<nav class="tabs" aria-label="Settings views"><a href="#settings" class="${active==='profile'?'active':''}" ${active==='profile'?'aria-current="page"':''}>Your profile</a><a href="#plugins" class="${active==='connections'?'active':''}" ${active==='connections'?'aria-current="page"':''}>Plugins</a></nav>`;}
function personalSettings(section='organisation'){
 const tabs=[['organisation','Organisation'],['profile','My profile'],['connectors','Connectors'],['preferences','Preferences']];
 const selected=tabs.some(([id])=>id===section)?section:'profile';
 const panels={profile:personalProfilePane,organisation:organisationSettingsPane,connectors:connectionsPage,preferences:workspacePreferencesPane};
 return `<div class="settings-desk">${heading('Settings')}<nav class="settings-tabs" aria-label="Settings sections">${tabs.map(([id,label])=>`<a href="#settings${id==='organisation'?'':'/'+id}" ${id===selected?'aria-current="page"':''}>${label}</a>`).join('')}</nav>${panels[selected]()}</div>`;
}
function settingsBanner(){
 return validPhotoData(state.workspacePhoto)?organisationBanner():`<div class="settings-imprint" aria-hidden="true"><span>${esc(state.org)}</span></div>`;
}
function settingsPeople(){
 return `<ul class="settings-people">${members.map(m=>`<li>${personAvatar(m.id)}<div><strong>${esc(m.name())}${m.id==='sarah'?' <small>(you)</small>':''}</strong><span>${esc(m.id==='sarah'?(state.profileRole||m.role):m.role)}</span></div></li>`).join('')}</ul>`;
}
function personalProfilePane(){
 const hasPhoto=Boolean(profileSource());
 return `<div class="settings-grid"><section class="settings-personal" aria-label="Personal profile">
 <div class="settings-identity">${personAvatar('sarah','settings-portrait')}<div><h2>${esc(state.name)}</h2><p>${esc(state.profileRole||'Grant coordination')}</p></div></div>
 <div class="settings-section-title"><h3>Personal details</h3><button class="settings-action" data-action="edit-profile">Edit details</button></div>
 <dl class="settings-values"><div><dt>Display name</dt><dd>${esc(state.name)}</dd></div><div><dt>Role</dt><dd>${esc(state.profileRole||'Grant coordination')}</dd></div></dl>
 <div class="settings-section-title"><h3>Profile photo</h3></div>
 <div class="settings-photo-row"><div><p>JPG, PNG or WebP</p><small>Up to 5 MB</small></div><div class="settings-photo-controls">${uploadControl('profile',hasPhoto?'Change photo':'Add photo','Upload profile photo')}
 ${hasPhoto||state.profilePhoto!==undefined?`<details class="photo-options"><summary aria-label="More photo options">•••</summary><div>${hasPhoto?'<button data-action="photo-adjust" data-target="profile">Adjust photo</button><button data-action="photo-remove">Use initials</button>':''}${state.profilePhoto!==undefined?'<button data-action="photo-demo">Restore default photo</button>':''}</div></details>`:''}</div></div></section>
 <aside class="settings-team"><div class="settings-imprint"><span>${workspaceIdentity()}</span></div><div class="settings-team-content"><div class="settings-section-title"><h3>Assignment roles</h3><span>Upbring</span></div>${settingsPeople()}<a class="settings-link" href="#settings/organisation">Organisation settings ${icon('arrow')}</a></div></aside></div>`;
}
function workspaceIdentity(){
 return validPhotoData(state.workspaceLogo)
  ? `<img class="workspace-logo" alt="${esc(state.org)}" src="${state.workspaceLogo}">`
  : `<span class="org">${esc(state.org)}</span>`;
}
function organisationLogoSettings(){
 const hasLogo=validPhotoData(state.workspaceLogo);
 return `<section class="settings-team settings-team-content settings-logo"><h3>Organisation logo</h3><div class="settings-logo-preview">${workspaceIdentity()}</div>
 <div class="settings-banner-controls"><label class="btn photo-upload">${hasLogo?'Change logo':'Upload logo'}<input type="file" aria-label="Upload organisation logo" data-org-logo accept="image/png,image/webp,image/jpeg,image/svg+xml"></label>${hasLogo?'<button class="settings-action" data-remove-org-logo>Remove logo</button>':''}</div><small>SVG, PNG, JPG or WebP · Up to 5 MB</small></section>`;
}
let logoSelection=0;
document.addEventListener('change',async event=>{
 const input=event.target;if(!input.matches('[data-org-logo]'))return;
 const file=input.files?.[0];input.value='';if(!file)return;
 const selection=++logoSelection;
 if(!['image/png','image/webp','image/jpeg','image/svg+xml'].includes(file.type)||file.size>5*1024*1024){toast('Choose an SVG, PNG, JPG or WebP under 5 MB.');return;}
 const url=URL.createObjectURL(file);
 try{
  const img=await loadPhoto(url),canvas=document.createElement('canvas');
  const scale=Math.min(1,512/img.naturalWidth,256/img.naturalHeight);
  canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
  const logo=canvas.toDataURL('image/png');
  if(!validPhotoData(logo))throw new Error('Choose a smaller image.');
  if(selection===logoSelection&&savePersonalState({...state,workspaceLogo:logo})){render();toast('Organisation logo updated');}
 }catch{if(selection===logoSelection)toast('Could not read this logo. Try a PNG or WebP export.');}
 finally{URL.revokeObjectURL(url);}
});
document.addEventListener('click',event=>{
 if(!event.target.closest('[data-remove-org-logo]'))return;
 logoSelection++;if(savePersonalState({...state,workspaceLogo:null})){render();toast('Organisation logo removed');}
});
function organisationSettingsPane(){
 const hasBanner=validPhotoData(state.workspacePhoto);
 return `<div class="settings-grid"><div class="settings-context">${organisationProfile?organisationProfilePanel():`<section class="organisation-profile"><div class="settings-section-title"><h2>${esc(state.org)}</h2><button class="settings-action" data-action="edit-organisation">Edit details</button></div><p>${esc(state.mission||'')}</p></section>`}${rememberedProfilePanel(profileMemory)}</div>
 <aside class="settings-branding">${organisationLogoSettings()}<details class="settings-team"><summary class="settings-setting">Organisation banner</summary>${settingsBanner()}<div class="settings-team-content"><p class="settings-hint">A shared image for ${esc(state.org)}. The full image stays in view.</p><div class="settings-banner-controls">${uploadControl('workspace',hasBanner?'Change banner':'Upload banner','Upload organisation banner')}${hasBanner?'<button class="settings-action" data-action="photo-adjust" data-target="workspace">Adjust</button><button class="settings-action" data-action="photo-restore" data-target="workspace">Remove</button>':''}</div><small>JPG, PNG or WebP · Up to 5 MB</small></div></details></aside></div>`;
}
function workspacePreferencesPane(){
 return `<div class="settings-preferences"><section><h2>Workspace management</h2><button class="settings-setting" data-action="cloud-settings"><span>Workspace storage</span>${icon('arrow')}</button><a class="settings-setting" href="#plugins"><span>Plugins</span>${icon('arrow')}</a><button class="settings-setting" data-action="reset"><span>Reset workspace</span>${icon('arrow')}</button></section></div>`;
}
function editSettingsIdentity(organisation=false){
 const fields=organisation?`<label class="field">Organisation name<input name="org" value="${esc(state.org)}" maxlength="80" required autocomplete="organization"></label><label class="field">Mission<textarea name="mission" maxlength="3000" rows="4">${esc(state.mission||'')}</textarea></label>`:`<label class="field">Display name<input name="name" value="${esc(state.name)}" maxlength="60" required autocomplete="name" autofocus></label><label class="field">Role<input name="role" value="${esc(state.profileRole||'Grant coordination')}" maxlength="60" autocomplete="organization-title"></label>`;
 showDialog(`<h2 id="dialog-title">Edit ${organisation?'organisation':'profile'}</h2>`,`<form id="${organisation?'organisation-form':'profile-form'}" class="settings-edit">${fields}<div><button type="button" class="btn" data-action="close-dialog">Cancel</button><button class="btn primary">Save changes</button></div></form>`);
}
let connectorCategory='All';
const researchConnectors={
 pharos:{name:'Pharos',description:'Search the grant corpus for funding that fits your programmes.'},
 arachne:{name:'Arachne',description:'Explore foundation opportunities and their original funder listings.'},
 federal:{name:'Grants.gov',description:'Read current federal notices and retrieve application materials.'}
};
function connectionsPage(){
 const categories=['All','Funding research',...new Set(Object.values(toolOptions).map(t=>t.category))];
 const cards=[];
 if(['All','Funding research'].includes(connectorCategory)){
  for(const [id,item] of Object.entries(researchConnectors))cards.push(`<button class="connector-tile" data-connector-source="${id}"><span class="connector-mark">${icon('search')}</span><span class="connector-meta">Funding research</span><strong>${item.name}</strong><span class="connector-desc">${item.description}</span><span class="connector-link">Open source ${icon('arrow')}</span></button>`);
 }
 for(const [id,item] of Object.entries(toolOptions)){
  if(connectorCategory!=='All'&&connectorCategory!==item.category)continue;
  cards.push(`<button class="connector-tile" data-action="tool-preview" data-id="${id}">${toolMark(id)}<span class="connector-meta">${item.category}</span><strong>${item.name}</strong><span class="connector-desc">${item.description}</span><span class="connector-link">${state.connectionPlans?.[id]?'Edit setup preference':'Preview setup'} ${icon('arrow')}</span></button>`);
 }
 return `<section class="connector-library"><h2>Connector library</h2><div class="connector-filters" aria-label="Connector categories">${categories.map(c=>`<button data-connector-category="${esc(c)}" aria-pressed="${connectorCategory===c}">${c}</button>`).join('')}</div><div class="connector-grid">${cards.join('')}</div></section>`;
}
document.addEventListener('click',event=>{
 const filter=event.target.closest('[data-connector-category]');
 if(filter){connectorCategory=filter.dataset.connectorCategory;render();document.querySelector('[data-connector-category="'+CSS.escape(connectorCategory)+'"]')?.focus();return;}
 const source=event.target.closest('[data-connector-source]')?.dataset.connectorSource;
 if(source&&Object.hasOwn(researchConnectors,source)){federal.selectSource(source);go('opportunities');}
});
function previewTool(id){const t=toolOptions[id];if(!t)return;const plan=state.connectionPlans?.[id];showDialog(`<div class="tool-dialog-title">${toolMark(id)}<h2 id="dialog-title">${t.name} setup</h2></div>`,`<p>${t.detail}</p><div class="connection-preview"><span>Workflow preview · sample content</span><h3>${t.preview}</h3><p>${t.message}</p></div><form id="connection-plan" data-tool="${id}"><label class="field">${t.field}<input name="target" value="${esc(plan?.target||'')}" placeholder="${t.placeholder}" required maxlength="80"></label><label class="connection-check"><input type="checkbox" name="review" checked disabled>Review before anything is shared</label><p class="note">Live ${t.name} authorization isn’t available yet. This saves your preferred setup only. Nothing is read or sent.</p><div class="dialog-actions"><button class="btn primary">Save preference</button><button type="button" class="btn" data-action="close-dialog">Cancel</button>${plan?`<button type="button" class="textlink" data-action="tool-clear" data-id="${id}">Clear preference</button>`:''}</div></form>`);}
function savePersonalState(next){try{localStorage.setItem('centring-lantern-workspace-v1',JSON.stringify(next));state=next;sharedWorkspace?.changed();return true;}catch{toast('There isn’t enough browser storage. Your previous saved changes are unchanged.');return false;}}
// Photos are saved locally and kept separate from records sent to the AI.
let photoSession=null,photoLoading=false;
function validPhotoData(p){return typeof p==='string'&&p.length<750000&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p);}
function validPhotoTarget(target){return target==='profile'||target==='workspace'||(target.startsWith('app:')&&Object.hasOwn(state.applications,target.slice(4)));}
function photoValue(target){return target==='profile'?state.profilePhoto:target==='workspace'?state.workspacePhoto:state.applicationPhotos?.[target.slice(4)];}
function photoSource(target){const edit=state.photoEdits?.[target];if(target==='workspace'&&edit?.fit!=='contain'&&validPhotoData(edit?.source))return edit.source;const p=photoValue(target);return validPhotoData(p)?p:'';}
function uploadControl(target,label,accessible=label){return `<label class="btn photo-upload">${label}<input type="file" data-photo-target="${esc(target)}" accept="image/jpeg,image/png,image/webp" aria-label="${esc(accessible)}"></label>`;}
function applicationPhoto(id){const target='app:'+id;if(!validPhotoData(photoValue(target)))return uploadControl(target,'Add project photo','Upload project photo');return `<section class="application-photo" aria-label="Project photo"><img src="${photoSource(target)}" alt="${validPhotoData(photoValue(target))?'Project photo for '+esc(state.applications[id].title):'Illustrative community workshop. Upload your project photo to replace it.'}"><div class="project-photo-controls">${uploadControl(target,'Upload photo','Upload project photo')}<button class="btn" data-action="photo-adjust" data-target="${target}">Adjust photo</button>${validPhotoData(photoValue(target))?`<button class="btn" data-action="photo-restore" data-target="${target}">Restore default</button>`:''}</div></section>`;}
function capturePhotoDrafts(){return Array.from(document.querySelectorAll('#profile-form,#working-application,#tracking-form')).map(f=>({id:f.id,record:f.dataset.id,fields:Array.from(f.elements).filter(el=>el.name&&el.type!=='file').map(el=>({name:el.name,type:el.type,value:el.value,checked:el.checked}))}));}
function renderWithPhotoDrafts(drafts){render();for(const saved of drafts){const form=document.getElementById(saved.id);if(!form||form.dataset.id!==saved.record)continue;for(const item of saved.fields){const input=Array.from(form.elements).find(el=>el.name===item.name);if(input){if(item.type==='checkbox'||item.type==='radio')input.checked=item.checked;else input.value=item.value;}}}}
async function loadPhoto(source){const img=new Image();img.src=source;await img.decode();if(!img.width||img.width*img.height>40000000)throw new Error('Choose a smaller image.');return img;}
function normalizePhoto(img){const scale=Math.min(1,2048/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));const ctx=c.getContext('2d');ctx.fillStyle='#f4f7ef';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);let src=c.toDataURL('image/jpeg',.84);if(src.length>700000)src=c.toDataURL('image/jpeg',.65);if(src.length>700000)throw new Error('Choose a smaller image.');return src;}
async function startPhotoEditor(target,file){if(photoLoading||!validPhotoTarget(target))return;if(file&&(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)){toast('Choose a JPG, PNG or WebP under 5 MB.');return;}photoLoading=true;const originRoute=route();let objectUrl;try{const old=state.photoEdits?.[target];let source=file?(objectUrl=URL.createObjectURL(file)):(validPhotoData(old?.source)||['assets/demo-profile.jpg','assets/community-studio.jpg'].includes(old?.source))?old.source:photoSource(target);let img=await loadPhoto(source);if(file){source=normalizePhoto(img);img=await loadPhoto(source);}if(route()!==originRoute)return;const setting=(key,def,min,max)=>!file&&Number.isFinite(old?.[key])?Math.max(min,Math.min(max,old[key])):def;photoSession={target,source,img,zoom:setting('zoom',1,1,3),x:setting('x',50,0,100),y:setting('y',50,0,100),light:setting('light',100,75,125),drafts:capturePhotoDrafts()};const label=target==='profile'?'profile photo':target==='workspace'?'cover photo':'project photo';showDialog(`<h2 id="dialog-title">Edit photo</h2>`,`<p class="muted small">${target==='workspace'?'Your full image stays visible. Adjust the brightness below.':'Adjust the crop and light. Your original framing stays available to edit again.'}</p><div class="photo-editor-preview ${target==='profile'?'round-preview':''}"><canvas id="photo-preview" width="${target==='profile'?384:960}" height="${photoPreviewHeight(target)}" role="img" aria-label="${label} crop preview"></canvas></div><form id="photo-editor-form"><div class="crop-sliders">${(target==='workspace'?[['light','Brightness',75,125,1]]:[['zoom','Zoom',1,3,.05],['x','Horizontal position',0,100,1],['y','Vertical position',0,100,1],['light','Brightness',75,125,1]]).map(([key,name,min,max,step])=>`<label for="crop-${key}"><span>${name}<output id="crop-value-${key}">${cropLabel(key,photoSession[key])}</output></span><input id="crop-${key}" type="range" data-crop="${key}" min="${min}" max="${max}" step="${step}" value="${photoSession[key]}"></label>`).join('')}</div><div class="dialog-actions"><button type="submit" class="btn primary">Save photo</button><button type="button" class="btn" data-action="close-dialog">Cancel</button><button type="button" class="textlink" data-action="crop-reset">Reset adjustments</button></div><p class="note">Only saved when you choose Save photo. Stored in this browser, not shared with a funder.</p></form>`);$('#detail').classList.add('photo-editor-dialog');drawPhotoPreview();}catch{toast('We couldn’t open that photo. Try a smaller JPG, PNG or WebP.');}finally{if(objectUrl)URL.revokeObjectURL(objectUrl);photoLoading=false;}}
function photoPreviewHeight(target){if(target==='profile')return 384;if(target==='workspace')return 240;const region=document.querySelector(target==='workspace'?'.profile-cover':'.application-photo');const rect=region?.getBoundingClientRect();return rect?.width&&rect?.height?Math.max(150,Math.min(650,Math.round(960*rect.height/rect.width))):360;}
function cropLabel(key,value){return key==='zoom'?Number(value).toFixed(2)+'×':Math.round(value)+'%';}
function drawPhotoPreview(){const p=photoSession,c=$('#photo-preview');if(!p||!c)return;const ctx=c.getContext('2d');if(p.target==='workspace'){const scale=Math.min(c.width/p.img.width,c.height/p.img.height),w=p.img.width*scale,h=p.img.height*scale;ctx.filter='none';ctx.fillStyle='#f6f7f3';ctx.fillRect(0,0,c.width,c.height);ctx.filter=`brightness(${p.light}%)`;ctx.drawImage(p.img,(c.width-w)/2,(c.height-h)/2,w,h);ctx.filter='none';return;}const scale=Math.max(c.width/p.img.width,c.height/p.img.height)*p.zoom;const sw=c.width/scale,sh=c.height/scale,sx=(p.img.width-sw)*p.x/100,sy=(p.img.height-sh)*p.y/100;ctx.filter='none';ctx.fillStyle='#f4f7ef';ctx.fillRect(0,0,c.width,c.height);ctx.filter=`brightness(${p.light}%)`;ctx.drawImage(p.img,sx,sy,sw,sh,0,0,c.width,c.height);ctx.filter='none';}
function saveEditedPhoto(){const p=photoSession;if(!p||!validPhotoTarget(p.target))return;let canvas=$('#photo-preview');if(p.target==='workspace'){canvas=document.createElement('canvas');canvas.width=p.img.width;canvas.height=p.img.height;const ctx=canvas.getContext('2d');ctx.filter=`brightness(${p.light}%)`;ctx.drawImage(p.img,0,0);}let result=canvas.toDataURL('image/jpeg',.88);if(result.length>700000)result=canvas.toDataURL('image/jpeg',.7);if(!validPhotoData(result)){toast('This photo is too large to save. Try a smaller image.');return;}const edit={source:p.source,zoom:p.zoom,x:p.x,y:p.y,light:p.light,...(p.target==='workspace'?{fit:'contain'}:{})};const next={...state,photoEdits:{...state.photoEdits,[p.target]:edit}};if(p.target==='profile')next.profilePhoto=result;else if(p.target==='workspace')next.workspacePhoto=result;else next.applicationPhotos={...state.applicationPhotos,[p.target.slice(4)]:result};if(savePersonalState(next)){const drafts=p.drafts;closeDialog();renderWithPhotoDrafts(drafts);toast('Photo saved. You can adjust it again anytime.');}}
function restoreDemoPhoto(target){if(!validPhotoTarget(target))return;const drafts=capturePhotoDrafts(),next={...state,photoEdits:{...state.photoEdits}};delete next.photoEdits[target];if(target==='profile')delete next.profilePhoto;else if(target==='workspace')delete next.workspacePhoto;else{next.applicationPhotos={...state.applicationPhotos};delete next.applicationPhotos[target.slice(4)];}if(savePersonalState(next)){renderWithPhotoDrafts(drafts);toast('Default photo restored');}}
document.addEventListener('change',e=>{const input=e.target;if(input.dataset.photoTarget){const file=input.files?.[0];input.value='';if(file)startPhotoEditor(input.dataset.photoTarget,file);}});
document.addEventListener('input',e=>{const key=e.target.dataset.crop;if(!photoSession||!['zoom','x','y','light'].includes(key))return;photoSession[key]=Number(e.target.value);$('#crop-value-'+key).textContent=cropLabel(key,photoSession[key]);drawPhotoPreview();});
document.addEventListener('submit',e=>{if(e.target.id==='photo-editor-form'){e.preventDefault();saveEditedPhoto();}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;if(b.dataset.action==='photo-adjust')startPhotoEditor(b.dataset.target);if(b.dataset.action==='photo-restore')restoreDemoPhoto(b.dataset.target);if(b.dataset.action==='crop-reset'&&photoSession){Object.assign(photoSession,{zoom:1,x:50,y:50,light:100});for(const key of ['zoom','x','y','light']){const input=$('#crop-'+key),output=$('#crop-value-'+key);if(input)input.value=photoSession[key];if(output)output.textContent=cropLabel(key,photoSession[key]);}drawPhotoPreview();}});
$('#detail').addEventListener('close',()=>{photoSession=null;$('#detail').classList.remove('photo-editor-dialog');});

document.addEventListener('submit',e=>{const f=e.target;if(f.id==='profile-form'||f.id==='organisation-form'){
 e.preventDefault();
 const values=new FormData(f),personal=f.id==='profile-form';
 if(!personal&&organisationProfile){closeDialog();render();return;}
 const nameField=f.elements.namedItem(personal?'name':'org');
 if(!nameField.value.trim()){nameField.value='';nameField.reportValidity();return;}
 const changes=personal?{name:nameField.value.trim(),profileRole:values.get('role').trim()}:{org:nameField.value.trim(),mission:values.get('mission').trim()};
 if(savePersonalState({...state,...changes})){closeDialog();render();document.querySelector(personal?'[data-action="edit-profile"]':'[data-action="edit-organisation"]')?.focus();toast(personal?'Profile saved':'Organisation saved');}
}if(f.id==='connection-plan'){e.preventDefault();const id=f.dataset.tool;if(!Object.hasOwn(toolOptions,id))return;const d=new FormData(f);if(savePersonalState({...state,connectionPlans:{...state.connectionPlans,[id]:{target:String(d.get('target')).trim().slice(0,80),review:true}}})){closeDialog();render();toast('Preference saved. '+toolOptions[id].name+' is not connected yet.');}}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b)return;switch(b.dataset.action){case'edit-profile':editSettingsIdentity();break;case'edit-organisation':if(!organisationProfile)editSettingsIdentity(true);break;case'photo-remove':if(savePersonalState({...state,profilePhoto:null})){render();toast('Using your initials');}break;case'photo-demo':restoreDemoPhoto('profile');break;case'tool-preview':previewTool(b.dataset.id);break;case'tool-clear':{const plans={...state.connectionPlans};delete plans[b.dataset.id];if(savePersonalState({...state,connectionPlans:plans})){closeDialog();render();toast('Preference cleared');}break;}}});

let discussionQuery='',discussionFilter='open';
function discussionById(id){return state.discussions.find(t=>t.id===id);}
function discussionTime(at){const d=new Date(at);return Number.isNaN(+d)?'':d.toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});}
function discussionContext(value){
 const [kind,id]=String(value||'').split('/');
 if(kind==='applications'&&state.applications[id])return {label:grant(id).name,href:value};
 if(kind==='tasks'){const task=state.tasks.find(t=>t.id===id);if(task)return {label:task.title,href:value};}
 if(value==='reports/community-arts')return {label:'Youth transition support report',href:value};
 return null;
}
function discussionResults(){return state.discussions.filter(t=>(discussionFilter==='resolved'?t.resolved:!t.resolved)&&[t.title,...t.messages.map(m=>m.body),...t.people.map(ownerName)].join(' ').toLowerCase().includes(discussionQuery.toLowerCase())).sort((a,b)=>new Date(b.messages.at(-1)?.at||0)-new Date(a.messages.at(-1)?.at||0));}
function discussionList(selected){const threads=discussionResults();return threads.map(t=>{const last=t.messages.at(-1);return `<a class="discussion-item ${selected===t.id?'selected':''}" href="#discussions/${esc(t.id)}" ${selected===t.id?'aria-current="page"':''}><div class="discussion-item-top"><span>${t.people.length>2?'Team conversation':esc(ownerName(t.people.find(p=>p!=='sarah')))}</span><span>${t.messages.length} ${t.messages.length===1?'message':'messages'}</span></div><h3>${esc(t.title)}</h3><p>${last?esc(ownerName(last.author).split(' ')[0]+': '+last.body):'Start the conversation.'}</p><div class="discussion-item-foot"><span class="avatar-stack">${t.people.map(p=>personAvatar(p)).join('')}</span><span>${t.resolved?'Resolved':t.related?'Linked to your work':'General discussion'}</span></div></a>`;}).join('')||`<div class="discussion-empty"><h3>${discussionQuery?'No matching discussions':discussionFilter==='resolved'?'Nothing resolved yet':'No discussions yet'}</h3><p>${discussionQuery?'Try a name, topic or message.':'Start a conversation, or choose another view.'}</p></div>`;}
function discussionsPage(id){
 const thread=id?discussionById(id):discussionResults()[0];
 return heading('Team discussion','<button class="btn primary" data-action="discussion-new">+ New discussion</button>')+`<p class="intro">Discuss applications, share updates, and follow up with your team.</p><div class="discussion-demo-note">Conversations are saved in this browser. Messages aren’t delivered to teammates.</div><div class="discussion-layout ${id?'has-thread':''}"><aside class="discussion-index" aria-label="Conversations"><div class="discussion-search search">${icon('search')}<input type="search" id="discussion-search" aria-label="Search discussions" placeholder="Find a conversation" value="${esc(discussionQuery)}"></div><div class="discussion-filters" aria-label="Discussion status">${['open','resolved'].map(f=>`<button data-action="discussion-filter" data-id="${f}" class="${discussionFilter===f?'active':''}" aria-pressed="${discussionFilter===f}">${f==='open'?'Open':'Resolved'} <span>${state.discussions.filter(t=>f==='resolved'?t.resolved:!t.resolved).length}</span></button>`).join('')}</div><div id="discussion-list">${discussionList(thread?.id)}</div></aside><section class="discussion-conversation" aria-label="${thread?esc(thread.title):'Conversation'}">${thread?discussionThread(thread):`<div class="discussion-empty"><h2>${id?'Discussion not found':'Team discussions'}</h2><p>${id?'This discussion may have been removed when the workspace was reset.':'Choose a discussion or start one with your team.'}</p><a class="textlink" href="#discussions">All discussions</a></div>`}</section></div>`;
}
function discussionThread(t){
 const context=discussionContext(t.related),followups=state.tasks.filter(task=>task.discussionId===t.id);
 return `<header class="discussion-thread-head"><a class="textlink discussion-back" href="#discussions">← All discussions</a><div class="discussion-thread-title"><div><h2>${esc(t.title)}</h2><p>${t.people.map(p=>esc(ownerName(p))).join(' · ')}</p></div><button class="btn discussion-resolve" data-action="discussion-resolve" data-id="${esc(t.id)}">${t.resolved?'Reopen':'Mark resolved'}</button></div>${context?`<a class="discussion-context" href="#${esc(context.href)}">${icon('file')}<span>${esc(context.label)}</span>${icon('arrow')}</a>`:''}</header><div class="discussion-messages" id="discussion-messages" role="log" aria-label="Messages" aria-live="polite">${t.messages.map(m=>`<article class="discussion-message ${m.author==='sarah'?'own':''}">${personAvatar(m.author)}<div class="discussion-message-content"><div class="discussion-byline"><strong>${esc(ownerName(m.author))}</strong>${m.author==='sarah'?'<span>You</span>':''}<time datetime="${esc(m.at)}">${discussionTime(m.at)}</time></div><p>${esc(m.body)}</p></div></article>`).join('')}</div>${followups.length?`<div class="discussion-followups"><span>Follow-ups</span>${followups.map(task=>`<a href="#tasks/${esc(task.id)}"><span class="circle ${task.done?'complete':''}">${task.done?'✓':''}</span><span><strong>${esc(task.title)}</strong><small>${esc(ownerName(task.owner))} · ${dateLabel(task.date)}</small></span>${icon('arrow')}</a>`).join('')}</div>`:''}${t.resolved?'<div class="discussion-resolved">✓ Resolved for now. Reopen whenever there’s more to talk about.</div>':`<form id="discussion-reply" data-id="${esc(t.id)}" class="discussion-composer"><label for="discussion-message">Your reply</label><textarea id="discussion-message" name="message" maxlength="2000" rows="3" placeholder="Share an update or ask your team a question…" required>${esc(state.discussionDrafts[t.id]||'')}</textarea><div class="discussion-compose-actions"><button class="textlink" type="button" data-action="discussion-followup" data-id="${esc(t.id)}">+ Add a follow-up task</button><div><span>⌘ / Ctrl + Enter</span><button class="btn primary" type="submit">Post reply ${icon('arrow')}</button></div></div><span class="discussion-save-state" id="discussion-save-state" role="status">${state.discussionDrafts[t.id]?'Draft saved in this browser':'Posting as '+esc(state.name)}</span></form>`}`;
}
function newDiscussion(task=null){showDialog('<h2 id="dialog-title">New discussion</h2>',`<p class="muted">Choose team members and link the discussion to an application or task.</p><form id="discussion-create"><label class="field">What’s on your mind?<input name="title" required maxlength="100" value="${esc(task?.title.slice(0,100)||'')}" placeholder="Discussion topic"></label><label class="field">Who’s it for?<select name="people"><option value="team">Whole team</option><option value="alex" ${task?.owner==='alex'?'selected':''}>${esc(ownerName('alex'))}</option><option value="jordan" ${task?.owner==='jordan'?'selected':''}>${esc(ownerName('jordan'))}</option></select></label><label class="field">Link to your work<select name="related"><option value="">General discussion</option><optgroup label="Applications">${Object.keys(state.applications).map(id=>`<option value="applications/${esc(id)}">${esc(grant(id).name)}</option>`).join('')}</optgroup><optgroup label="Team tasks">${state.tasks.map(t=>`<option value="tasks/${esc(t.id)}" ${t.id===task?.id?'selected':''}>${esc(t.title)}</option>`).join('')}</optgroup><option value="reports/community-arts">Youth transition support report</option></select></label><label class="field">First message<textarea name="message" required maxlength="2000" rows="3" placeholder="A little context goes a long way."></textarea></label><p class="note">Replies stay with the linked work. Posting does not send a notification.</p><button class="btn primary">Start discussion</button></form>`);}
function newDiscussionFollowup(id){const t=discussionById(id);if(!t||t.resolved)return;const day=pacificDate();showDialog('<h2 id="dialog-title">Create a follow-up task</h2>',`<p class="muted small">From “${esc(t.title)}”</p><form id="discussion-task" data-id="${esc(id)}"><label class="field">Follow-up task<input name="title" required maxlength="120" placeholder="What needs to happen next?"></label><label class="field">Assigned to${ownerSelect('sarah')}</label><div class="money-inputs"><label class="field">Start date<input name="start" type="date" required value="${day}"></label><label class="field">Due date<input name="date" type="date" required value="${day}"></label></div><p class="note">Saved to Team tasks and your calendar.</p><button class="btn primary">Create follow-up</button></form>`);}
function replyToDiscussion(id,body){const t=discussionById(id);try{const updated=addDiscussionMessage(t,body,{id:crypto.randomUUID(),at:new Date().toISOString()});const drafts={...state.discussionDrafts};delete drafts[id];return savePersonalState({...state,discussionDrafts:drafts,discussions:state.discussions.map(x=>x.id===id?updated:x)});}catch(error){toast(error.message);return false;}}
function createDiscussionTask(id,fields){const t=discussionById(id);try{const task=discussionFollowup(t,{...fields,id:crypto.randomUUID()},members.map(m=>m.id));if(t.related.startsWith('tasks/'))task.related=state.tasks.find(x=>x.id===t.related.split('/')[1])?.related||'';return savePersonalState({...state,tasks:[...state.tasks,task]});}catch(error){toast(error.message);return false;}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b){const id=b.dataset.id;switch(b.dataset.action){case'task-discuss':{const task=state.tasks.find(t=>t.id===id);if(task)newDiscussion(task);break;}case'record-task-progress':recordTaskProgress(id);break;case'discussion-new':newDiscussion();break;case'discussion-filter':discussionFilter=id;go('discussions');break;case'discussion-resolve':{const t=discussionById(id);if(t&&savePersonalState({...state,discussions:state.discussions.map(x=>x.id===id?{...x,resolved:!x.resolved}:x)})){render();toast(t.resolved?'Discussion reopened':'Discussion marked resolved');}break;}case'discussion-followup':newDiscussionFollowup(id);break;}}if(!e.target.closest('.account-menu'))$('.account-menu')?.removeAttribute('open');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('.account-menu')?.removeAttribute('open');if(e.target.id==='discussion-message'&&(e.metaKey||e.ctrlKey)&&e.key==='Enter'){e.preventDefault();e.target.form.requestSubmit();}});
document.addEventListener('input',e=>{if(e.target.id==='discussion-search'){discussionQuery=e.target.value;$('#discussion-list').innerHTML=discussionList(route().split('/')[1]);}if(e.target.id==='discussion-message'){const id=e.target.form.dataset.id;const ok=savePersonalState({...state,discussionDrafts:{...state.discussionDrafts,[id]:e.target.value}});$('#discussion-save-state').textContent=ok?'Draft saved in this browser':'Draft not saved: browser storage is full.';}});
document.addEventListener('submit',e=>{const f=e.target;if(!['discussion-reply','discussion-create','discussion-task'].includes(f.id))return;e.preventDefault();const d=new FormData(f);if(f.id==='discussion-reply'){if(replyToDiscussion(f.dataset.id,d.get('message'))){render();const log=$('#discussion-messages');if(log)log.scrollTop=log.scrollHeight;$('#discussion-message')?.focus();toast('Reply saved');}}if(f.id==='discussion-create'){const title=String(d.get('title')).trim(),body=String(d.get('message')).trim(),target=d.get('people'),related=String(d.get('related'));if(!title||!body||title.length>100||body.length>2000){toast('Add a topic and a message to start.');return;}if(!['team','alex','jordan'].includes(target)||(related&&!discussionContext(related)))return;const t={id:crypto.randomUUID(),title,people:target==='team'?members.map(m=>m.id):['sarah',target],related,resolved:false,messages:[]};const thread=addDiscussionMessage(t,body,{id:crypto.randomUUID(),at:new Date().toISOString()});if(savePersonalState({...state,discussions:[thread,...state.discussions]})){discussionFilter='open';discussionQuery='';closeDialog();go('discussions/'+thread.id);toast('Discussion saved');}}if(f.id==='discussion-task'&&createDiscussionTask(f.dataset.id,{title:d.get('title'),owner:d.get('owner'),date:d.get('date'),start:d.get('start')})){closeDialog();render();toast('Follow-up added to Team tasks and calendar');}});

function pluginsPage(){return heading('Plugins')+`<p class="intro">Tools included in your grant workspace.</p><section class="builtin-plugins">${[['search','Federal grant finder','Search live Grants.gov opportunities, check the official notice, and save deadlines to your calendar.','Find opportunities','#opportunities'],['book','Document reader','Bring your guidelines, briefs and reports. Keep original layouts and read scanned pages with on-device OCR.','Open documents','#library'],['file','Grant outline','Shape your own programme details into a clear, editable first outline.','Start a draft','#library'],['today','Preparation planner','Give the next step an owner and a date, right beside your document.','Open grant studio','#library']].map(([ic,title,desc,action,href])=>`<a class="builtin-plugin glass-panel" href="${href}"><span class="plugin-icon">${icon(ic)}</span><span class="plugin-available">Included</span><h2>${title}</h2><p>${desc}</p><span class="plugin-link">${action} ${icon('arrow')}</span></a>`).join('')}</section>`;}

let generalChat=false;
let studioDocuments=[],studioLoaded=false,studioError='',studioBusy=false,studioSearch='',studioFilter='support',studioStarred=false,studioTab='source',beedyDocument=null,pinnedDocumentId=null,excludedDocumentId=null,sourceMode='original',readingController=null,readingMessage='';
let documentSaveQueue=Promise.resolve(),documentSaveRevision=0;
function studioDoc(id=route().split('/')[1]){return studioDocuments.find(d=>d.id===id);}
function studioDate(){return pacificDate();}
function documentUploadButton(label='Upload document'){return `<label class="btn primary document-upload">${icon('upload')} ${label}<input type="file" id="document-upload" accept=".pdf,.docx,.txt,.md,.png,.jpg,.jpeg" aria-label="Upload document" ${studioBusy?'disabled':''}></label>`;}
function documentKind(doc){return doc.name.split('.').pop().toUpperCase();}
function documentIcon(doc){return `<span class="document-type type-${documentKind(doc).toLowerCase()}">${icon('file')}<small>${esc(documentKind(doc))}</small></span>`;}
function studioLaunchCard(){return `<section class="studio-launch glass-panel ${route()==='today'?'dashboard-document-action':''}"><div class="studio-launch-copy"><h2>Prepare your grant application</h2><p>Use your organisation’s profile and project documents to answer the funder’s questions.</p><div class="studio-launch-actions">${route()==='library'?`<button class="btn primary" data-action="document-pick">${icon('upload')} Upload a document</button>`:`<a href="#library" class="btn primary">${icon('upload')} Work with a document</a>`}<a href="#plugins" class="textlink">Explore plugins ${icon('arrow')}</a></div></div><div class="studio-launch-art" aria-hidden="true"><span class="floating-sheet">Programme brief<i></i><i></i><i></i><b>Programme details</b></span></div></section>`;}
function libraryKind(doc){return doc.applicationDraft?'draft':doc.importedGrantId?'notice':'support';}
function savedOpportunityRows(query='',excludeFederal=false){
 const rows=new Map();
 for(const g of state.federalGrants||[])rows.set('federal-'+g.id,{name:g.name,source:g.agency,date:g.deadline,action:'federal-open',id:g.id});
 for(const r of state.savedResearch||[]){
  const federalId=r.id.match(/^pharos-grants_gov\/(\d+)$/)?.[1];
  rows.set(federalId?'federal-'+federalId:r.id,{name:r.title,source:r.funder,date:r.date,action:'saved-research-open',id:r.id});
 }
 for(const id of state.saved||[]){
  const g=grant(id);
  if(g)rows.set('legacy-'+id,{name:g.name,source:g.funder,date:g.deadline,action:'opportunity',id});
 }
 for(const doc of studioDocuments.filter(d=>libraryKind(d)==='notice')){
  rows.set('federal-'+doc.importedGrantId,{name:doc.opportunity?.name||doc.name,source:doc.opportunity?.agency,date:doc.opportunity?.deadline,action:'document-open',id:doc.id});
 }
 if(excludeFederal)for(const g of state.federalGrants||[])rows.delete('federal-'+g.id);
 const visible=[...rows.values()].filter(r=>[r.name,r.source].join(' ').toLowerCase().includes(query.toLowerCase()));
 return visible.map(r=>`<div class="document-row"><button class="document-open" data-action="${r.action}" data-id="${esc(r.id)}"><span class="document-type">${icon('search')}</span><span><strong>${esc(r.name)}</strong><small>${esc(r.source||'Funder notice')}</small></span></button>${r.date?`<time datetime="${esc(r.date)}">${dateLabel(r.date)}</time>`:''}</div>`).join('')||(excludeFederal?'':`<p class="desk-empty">${query?'No matching saved opportunities.':'No saved opportunities yet.'} <a class="textlink" href="#opportunities">Find opportunities</a></p>`);
}
function documentRows(){
 if(studioFilter==='notice')return savedOpportunityRows(studioSearch);
 const kinds={support:'Supporting document',notice:'Funding notice',draft:'Application document'};
 const docs=studioDocuments.filter(doc=>studioFilter===libraryKind(doc)&&(!studioStarred||doc.starred)&&doc.name.toLowerCase().includes(studioSearch.toLowerCase())).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
 return docs.map(d=>`<div class="document-row"><button class="document-open" data-action="document-open" data-id="${esc(d.id)}">${documentIcon(d)}<span><strong>${esc(d.name)}</strong><small>${esc(kinds[libraryKind(d)])}${d.sample?' · Example':''}</small></span></button><span class="document-status">${d.applicationDraft?`<a class="textlink" href="#applications/${esc(caseIdFor(d))}" aria-label="Application record for ${esc(d.name)}">${esc(stageLabel(applicationStage(d,state.applications[caseIdFor(d)])))} · View record</a>`:esc(profileMemory?.projects?.find(p=>p.id===documentProject(d))?.name||'Organisation')}</span><time>${dateLabel(d.updatedAt.slice(0,10))}</time><button class="iconbtn document-star" data-action="document-star" data-id="${esc(d.id)}" aria-label="Star ${esc(d.name)}" aria-pressed="${!!d.starred}">${d.starred?'★':'☆'}</button></div>`).join('')||`<div class="flow-empty"><h3>${studioSearch?'No matching files':'No files in this view'}</h3><p>${studioSearch?'Try another file name.':studioFilter==='draft'?'Drafts you start from Opportunities appear here.':studioFilter==='notice'?'Save a funder notice from Opportunities to reference it here.':'Add a programme brief, budget or evaluation to use when drafting.'}</p></div>`;
}
function documentLibrary(){
 const filters=[['support','Organisation files'],['notice','Saved opportunities'],['draft','Application documents']];
 return heading('Documents',documentUploadButton())+`<p class="flow-intro">${studioFilter==='notice'?'Funder notices saved for review.':studioFilter==='draft'?'Open a working document here. Track submissions and decisions in <a class="textlink" href="#applications">Applications</a>.':'Briefs, budgets and evidence your team can reuse across grants.'}</p><section class="document-library" id="document-dropzone"><div class="document-toolbar"><div class="pilltabs">${filters.map(([key,label])=>`<button data-action="document-filter" data-id="${key}" class="${studioFilter===key?'active':''}" aria-pressed="${studioFilter===key}">${label}</button>`).join('')}</div>${studioFilter==='notice'?'':'<button type="button" class="textlink" data-action="library-starred" aria-pressed="'+studioStarred+'">'+(studioStarred?'★':'☆')+' Starred only</button>'}<div class="search">${icon('search')}<input type="search" id="document-search" placeholder="Find a file" aria-label="Search documents" value="${esc(studioSearch)}"></div></div>${studioFilter==='notice'?'':'<div class="document-table-head"><span>File</span><span>Workspace</span><span>Updated</span><span></span></div>'}<div id="document-rows">${studioLoaded?documentRows():'<p role="status">Opening documents…</p>'}</div><div class="upload-note" role="status" id="upload-status">${studioBusy?'Reading your document…':studioError?esc(studioError):'Drop a file here · PDF, DOCX, text or image · 10 MB maximum'}</div></section>`;
}
function sourcePanel(d){if(d.applicationDraft)return `<div class="source-preview" id="source-preview"><p role="status" aria-live="polite">Opening the initial draft…</p></div><p class="source-reading-note">This is the first generated version. Application answers contains your current saved changes; Download application exports them.</p>`;const ext=d.name.split('.').pop().toLowerCase();const pages=d.sourcePages||[{number:1,text:d.text,method:'text',warning:d.extractionVersion!==2?'Refresh the reading layer to add page references.':''}];const scanned=pages.filter(p=>p.method==='ocr').length;return `<div class="source-mode-bar"><div class="pilltabs"><button data-action="source-mode" data-id="original" class="${sourceMode==='original'?'active':''}" aria-pressed="${sourceMode==='original'}">Original layout</button><button data-action="source-mode" data-id="text" class="${sourceMode==='text'?'active':''}" aria-pressed="${sourceMode==='text'}">Text for Beedy</button></div><span class="small muted">${scanned?scanned+' OCR '+(scanned===1?'section':'sections'):'Original unchanged'}</span></div>${sourceMode==='original'?`<div class="source-preview" id="source-preview"><p role="status">Opening your original…</p></div>${ext==='docx'?'<p class="source-reading-note">Word preview keeps document styles, tables, and images. Pagination and unavailable fonts may differ; use a PDF for exact page appearance.</p>':''}`:`<p class="source-reading-note">A separate reading layer for search and Beedy. English OCR runs on this device. Check uncertain wording, figures, and tables against Original layout.</p><div class="source-text-pages">${pages.map(p=>`<section class="source-text-page"><h3>${esc(p.label||(d.sourcePages?'Page '+p.number:'Document text'))}${p.method==='ocr'?' · OCR'+(p.confidence!==null?' · '+p.confidence+'% recognition confidence':''):''}</h3>${p.warning?`<p class="source-warning">${esc(p.warning)}</p>`:''}<pre>${esc(p.text||'No readable text detected. The original is still available.')}</pre></section>`).join('')}</div>`}<div class="source-refresh"><button class="textlink" data-action="document-read" data-id="${d.id}" ${studioBusy?'disabled':''}>Refresh text & OCR</button>${['pdf','docx','png','jpg','jpeg'].includes(ext)?`<button class="textlink" data-action="document-ocr" data-id="${d.id}" ${studioBusy?'disabled':''}>Read again with OCR</button>`:''}<span id="source-read-status" role="status">${studioBusy?esc(readingMessage):'Reading does not change your original or draft.'}</span></div>`;}

function previousSubmission(doc){
 const current=caseInfo(caseIdFor(doc));
 if(!current?.key)return null;
 const ids=new Set([...Object.keys(state.applications),...studioDocuments.filter(d=>d.applicationDraft).map(caseIdFor)]);
 return [...ids].filter(id=>id!==current.id).map(caseInfo)
  .filter(c=>c?.key===current.key&&(c.submitted||['submitted','awarded','received','declined'].includes(c.stage)))
  .sort((a,b)=>String(b.submitted?.date||b.legacy?.submitted||'').localeCompare(String(a.submitted?.date||a.legacy?.submitted||'')))[0];
}
function freshDraftWorkspace(doc){
 const draft=doc.applicationDraft;
 const first=draft.sections[0];
 const previous=previousSubmission(doc);
 return `<div class="studio-breadcrumb"><a href="#applications/${esc(caseIdFor(doc))}">Application record</a></div>
 <div class="studio-heading"><h1>${esc(draft.title)}</h1></div>
 <section class="blank-application glass-panel"><h2>Start your draft</h2>
 <button class="btn primary" data-action="fresh-generate" data-id="${esc(doc.id)}">Draft with Beedy</button>
 ${first?`<details><summary>Write it myself</summary>
 <form class="work-form" data-first-passage="${esc(doc.id)}" data-section="${esc(first.id)}">
 <label class="field">${esc(first.question)}<textarea name="answer" rows="6" maxlength="16000" required></textarea></label>
 <button class="btn">Save draft</button><p role="alert"></p></form></details>`:''}
 ${previous?`<a class="textlink previous-submission" href="#applications/${esc(previous.id)}">View previous submission</a>`:''}</section>`;
}
document.addEventListener('submit',async event=>{
 const form=event.target.closest('form[data-first-passage]');
 if(!form)return;
 event.preventDefault();
 const doc=studioDoc(form.dataset.firstPassage),answer=form.elements.answer.value.trim();
 const section=doc?.applicationDraft?.sections.find(s=>s.id===form.dataset.section);
 const message=form.querySelector('[role="alert"]');
 if(!answer){message.textContent='Enter some text to save your draft.';return;}
 if(!section||section.answer.trim()){message.textContent='This draft has changed. Reopen it before saving.';return;}
 const application=updateApplicationAnswer(doc.applicationDraft,section.id,answer);
 form.querySelector('button').disabled=true;
 if(await saveStudioDocument({...doc,applicationDraft:application,text:applicationText(application)})){render();toast('Draft saved');}
 else{form.querySelector('button').disabled=false;message.textContent='Could not save your draft.';}
});
function documentWorkspace(id){const d=studioDoc(id);if(!d)return heading('Grant studio')+`<div class="glass-panel studio-not-found"><h2>${studioLoaded?'This document could not be opened.':'Opening your document…'}</h2><p>Open Documents to refresh your shared library or import files saved on this device.</p><a class="btn" href="#library">Your documents</a></div>`;if(d.applicationDraft?.preparation==='fresh'&&d.applicationDraft.sections.every(s=>!s.answer.trim())&&studioTab!=='plan')return freshDraftWorkspace(d);if(d.applicationDraft&&!['application','plan'].includes(studioTab))studioTab='application';if(studioTab==='draft')studioTab='source';if(d.importedGrantId&&studioTab==='review')studioTab='insights';return `<div class="studio-breadcrumb">${d.applicationDraft?'<a href="#applications/'+esc(caseIdFor(d))+'">Application record</a>':'<a href="#library">Documents</a>'}<span>/</span><span>${esc(d.name)}</span></div><div class="studio-heading"><div><h1>${d.applicationDraft?esc(d.applicationDraft.title):d.importedGrantId?'Grant requirements':'Document studio'}</h1></div><div class="studio-heading-actions">${d.applicationDraft?`<a class="btn" href="#applications/${esc(caseIdFor(d))}">Application record <i class=direction-arrow aria-hidden=true></i></a><button class="btn" data-action="application-download" data-id="${d.id}">Download ↓</button>`:''}${d.review?.edits.some(e=>e.status==='accepted')?`<button class="btn primary" data-action="review-download" data-id="${d.id}">${icon('download')} ${d.review.format==='docx'?'Download edited Word file':'Download revised text'}</button>`:''}${!d.applicationDraft?`<button class="btn" data-action="document-original" data-id="${d.id}" aria-label="Download original document">${icon('download')} Original</button>`:''}${!d.applicationDraft&&d.draft?.text?`<button class="btn" data-action="draft-download" data-id="${d.id}" ${!d.draft?.text?'disabled':''}>Export saved notes ↓</button>`:''}</div></div><div class="studio-layout"><section class="writing-surface glass-panel"><div class="writing-toolbar"><nav class="writing-tabs" aria-label="Document views">${(d.applicationDraft?['application','plan']:['source',...(d.opportunity?['insights']:[]),...(!d.importedGrantId?['review']:[]),'plan']).map(t=>`<button data-action="studio-tab" data-id="${t}" class="${studioTab===t?'active':''}" aria-pressed="${studioTab===t}">${{application:'Draft',draft:'Draft notes',source:'Original',insights:'Grant analysis',review:'Review edits',plan:'Tasks'}[t]}</button>`).join('')}</nav><span class="writing-status" id="writing-status" role="status">${cloudAccount()?'Shared workspace':'Saved locally'}</span></div>${studioTab==='application'&&d.applicationDraft?applicationPanel(d)+memoryPanel(d,profileMemory) :studioTab==='insights'?grantInsightsPanel(d):studioTab==='source'?sourcePanel(d):studioTab==='review'?documentReviewPanel(d):studioPlan(d)}</section>${d.applicationDraft?applicationSidebar(d):`<aside class="studio-companion glass-panel"><div class="studio-beedy"><div><h2>Document tools</h2><span>Review, draft, and plan</span></div></div><div class="studio-context">${documentIcon(d)}<div><strong>${esc(d.name)}</strong><small>Source stays unchanged</small></div></div>${d.opportunity?`<div class="studio-opportunity"><strong>${esc(d.opportunity.name)}</strong><p>${esc(d.opportunity.agency||d.opportunity.funder||'')}</p><small>Listed deadline: ${esc(d.opportunity.deadline||'Not specified')}</small>${d.opportunity.url?`<a class="textlink" href="${esc(d.opportunity.url)}" target="_blank" rel="noopener noreferrer">Official notice <i class=direction-arrow aria-hidden=true></i></a>`:''}</div>`:''}<label class="studio-application">Related application<select id="studio-application" data-id="${d.id}"><option value="">Independent draft</option>${Object.entries(state.applications).map(([id,a])=>`<option value="${id}" ${d.application===id?'selected':''}>${esc(grant(id).name)}</option>`).join('')}</select></label><div class="studio-actions">${!d.applicationDraft?`<button data-action="application-start" data-id="${d.id}">${icon('file')} Draft application ${icon('arrow')}</button>`:''}${!d.importedGrantId&&!d.applicationDraft?`<button data-action="open-edit-review" data-id="${d.id}">${icon('file')} Review suggested edits ${icon('arrow')}</button>`:''}<button data-action="studio-tab" data-id="plan">${icon('today')} Plan the next steps ${icon('arrow')}</button></div><div class="studio-ai"><h3>Ask Beedy</h3><p>Ask Beedy to review this document, find gaps, or suggest clearer wording.</p><button class="btn" data-action="document-ask" data-id="${d.id}">Ask about this document ${icon('arrow')}</button><button class="textlink" data-action="document-find-grants" data-id="${d.id}">Find grants for this document <i class=direction-arrow aria-hidden=true></i></button><small>Your selected document is shared only when you send a message.</small></div></aside>`}</div>`;}
function studioPlan(d){const tasks=state.tasks.filter(t=>t.documentId===d.id);const done=tasks.filter(t=>t.done).length;const today=studioDate();return `<div class="studio-plan"><div class="plan-intro"><h2>Preparation tasks</h2><p>A starter checklist for your team. Review the owners and dates before adding tasks.</p></div>${tasks.length?`<div class="plan-progress"><span>${done} of ${tasks.length} tasks complete</span><div class="progress"><span style="width:${done/tasks.length*100}%"></span></div></div>`:''}<form id="studio-plan-form" data-id="${d.id}">${[['source','Read the source & check requirements','sarah',1],['budget','Confirm the programme budget','alex',2],['review','Give the draft a final review','sarah',3]].map(([key,label,owner,days])=>{const existing=tasks.find(t=>t.studioPlanId===d.id+':'+key);return `<div class="plan-step"><label class="plan-step-title"><input type="checkbox" name="include-${key}" ${existing?'disabled':'checked'}><strong>${label}</strong></label>${existing?`<a class="plan-task-link" href="#tasks/${existing.id}">${existing.done?'✓ Complete':'Open task'} · ${esc(ownerName(existing.owner))} · ${dateLabel(existing.date)} ${icon('arrow')}</a>`:`<div class="plan-fields"><label>Owner${ownerSelect(owner,'owner-'+key)}</label><label>Due date<input name="date-${key}" type="date" min="${today}" value="${plusDays(today,days)}" required></label></div>`}</div>`;}).join('')}<button class="btn primary" ${tasks.length>=3?'disabled':''}>Add selected tasks</button><p class="note">Tasks are added to your workspace and calendar. Dates above are suggested planning dates, not grant deadlines.</p></form></div>`;}
async function initStudio(){try{await initSharedStorage();studioDocuments=await allDocuments();await ensureFamilyBrief();await ensureSubmittedExample();await repairEmptyDrafts();if(studioDoc()?.applicationDraft)studioTab='application';studioError='';}catch(error){studioError=error.message;}finally{studioLoaded=true;restoreBeedySession();if(['today','projects','library','studio','opportunities','applications','tasks','reports'].includes(route().split('/')[0]))render();else refreshChat();}}
async function saveStudioDocument(doc,{notify=false}={}){const revision=++documentSaveRevision;const next={...doc,updatedAt:new Date().toISOString()};const previous=studioDoc(doc.id);studioDocuments=studioDocuments.map(d=>d.id===doc.id?next:d);documentSaveQueue=documentSaveQueue.catch(()=>{}).then(()=>putDocument(next));try{await documentSaveQueue;if(notify)toast('Document saved');const status=$('#writing-status');if(status&&studioDoc()?.id===doc.id&&revision===documentSaveRevision)status.textContent=cloudAccount()?'Saved to cloud':'Saved locally';return true;}catch(error){if(studioDoc(doc.id)===next)studioDocuments=studioDocuments.map(d=>d.id===doc.id?previous:d);studioError=error.message;const status=$('#writing-status');if(status)status.textContent='Not saved. Download your draft to keep a copy.';toast(error.message);return false;}}
function parseDocument(file,ext,extractImages=false,signal=readingController?.signal){return new Promise((resolve,reject)=>{let worker,timer,finished=false;const finish=(error,value)=>{if(finished)return;finished=true;clearTimeout(timer);signal?.removeEventListener('abort',abort);worker?.terminate();error?reject(error):resolve(value);};const abort=()=>finish(new DOMException('Reading cancelled.','AbortError'));try{if(signal?.aborted)return abort();signal?.addEventListener('abort',abort,{once:true});worker=new Worker('import-worker.js');timer=setTimeout(()=>finish(new Error('Reading took too long. Try a smaller document or a TXT export.')),45000);worker.onmessage=({data})=>finish(data.ok?null:new Error(data.error),data);worker.onerror=()=>finish(new Error('Could not read this file. Try exporting it as PDF or TXT.'));file.arrayBuffer().then(buffer=>{if(!finished)worker.postMessage({buffer,ext,extractImages},[buffer]);},error=>finish(error));}catch(error){finish(error);}});}
function updateReadingProgress(message){readingMessage=message;const status=$('#upload-status')||$('#source-read-status');if(status){status.replaceChildren(document.createTextNode(message+' '));const cancel=document.createElement('button');cancel.className='textlink';cancel.dataset.action='document-cancel';cancel.textContent='Cancel';status.append(cancel);}}
async function readDocumentFile(file,ext,options={}){const settings={signal:readingController?.signal,onProgress:updateReadingProgress,...options};if(ext==='pdf')return readPdf(file,settings);if(['png','jpg','jpeg'].includes(ext))return readImage(file,settings);const parsed=await parseDocument(file,ext,!!options.forceOcr,settings.signal);if(parsed.images?.length){const sourcePages=parsed.text.trim()?[{number:1,label:'Word document text',text:parsed.text,method:'text',warning:''}]:[];for(let i=0;i<parsed.images.length;i++){if(settings.signal?.aborted)throw new DOMException('Reading cancelled.','AbortError');const scan=parsed.images[i];updateReadingProgress('Reading Word image '+(i+1)+' of '+parsed.images.length+'…');try{const result=await readImage(new Blob([scan.buffer],{type:scan.type}),settings);sourcePages.push({...result.sourcePages[0],number:sourcePages.length+1,label:'Embedded image '+(i+1)});}catch(error){if(settings.signal?.aborted)throw error;sourcePages.push({number:sourcePages.length+1,label:'Embedded image '+(i+1),text:'',method:'unreadable',warning:error.message});}}return {text:sourceTextForContext(sourcePages,120000).text,sourcePages,extractionVersion:2};}delete parsed.images;return {...parsed,extractionVersion:2};}
async function importStudioDocument(file){if(studioBusy||!file)return;studioBusy=true;studioError='';readingController=new AbortController();updateReadingProgress('Reading '+file.name+'…');if($('#document-upload'))$('#document-upload').disabled=true;try{const ext=validateDocumentFile(file);const parsed=await readDocumentFile(file,ext);const text=String(parsed.text||'').replace(/\u0000/g,'').slice(0,120000);if(!text.trim()&&!parsed.sourcePages)throw new Error('No readable text or supported scan images found. Try a PDF export or a PNG/JPG scan.');const now=new Date().toISOString(),doc={id:crypto.randomUUID(),name:file.name.slice(0,180),type:file.type,size:file.size,...parsed,text,original:file,createdAt:now,updatedAt:now,draft:{text:'',fields:{}},application:'',starred:false};if(readingController.signal.aborted)throw new DOMException('Reading cancelled.','AbortError');await putDocument(doc);studioDocuments.unshift(doc);studioTab='source';sourceMode='original';go('studio/'+doc.id);toast('Original saved. Your document layout is preserved.');}catch(error){studioError=error.name==='AbortError'?'Import cancelled. No document was added.':error.message;if($('#upload-status'))$('#upload-status').textContent=studioError;toast(studioError);}finally{studioBusy=false;readingController=null;readingMessage='';if($('#document-upload'))$('#document-upload').disabled=false;}}
async function refreshDocumentReading(d,forceOcr=false){if(studioBusy||!d?.original)return false;studioBusy=true;readingController=new AbortController();updateReadingProgress('Reading your original document…');try{const ext=d.name.split('.').pop().toLowerCase();const parsed=await readDocumentFile(d.original,ext,{forceOcr});if(readingController.signal.aborted)return false;const latest=studioDoc(d.id);const saved=await saveStudioDocument({...latest,...parsed,text:String(parsed.text||'').slice(0,120000)});if(saved){toast('Reading layer updated. Your original and draft are unchanged.');}return saved;}catch(error){toast(error.name==='AbortError'?'Reading cancelled. Your existing text is unchanged.':error.message);return false;}finally{studioBusy=false;readingController=null;readingMessage='';render();}}
async function createFamilyBrief(){
 const text=briefHeading+'\n\n'+buildGrantOutline(briefFields);
 const original=await newDraftDocx(text),now=new Date().toISOString();
 return {id:briefId,name:briefName,type:original.type,size:original.size,text,original,createdAt:now,updatedAt:now,sample:true,starred:true,application:'',draft:{text,fields:{...briefFields}}};
}
const sampleCaseId='upbring-family-navigation-example';
async function ensureSubmittedExample(){
 const budgetId='family-navigation-budget-example',date=sampleDate(-3),now=new Date().toISOString();
 const title='Family Navigation Pilot',funder='Child and Family Services Fund';
 const budgetName='Family navigation budget note.docx';
 const budgetText='Illustrative project budget\n\nSix months of caregiver navigation\n\nNavigator time: $24,000\nTravel and interpretation: $4,000\nEvaluation: $2,000\nTotal request: $30,000.';
 const narrative={title,sections:[
  {question:'Programme summary',answer:'We propose a six-month pilot to help caregivers connect with family support services. A navigator would meet each participating family, agree on a referral plan and follow up after the first appointment.'},
  {question:'Outcomes and evaluation',answer:'We would track referrals completed, time to first appointment and feedback from participating caregivers. The team would review these measures monthly and adjust outreach where families encounter delays.'},
  {question:'Funding request',answer:'The proposed request is $30,000. Navigator time accounts for $24,000, travel and interpretation for $4,000, and evaluation for $2,000.'}
 ]};
 let created=false;
 for(const [id,name,text] of [[budgetId,budgetName,budgetText],[sampleCaseId,title+' — application.docx',narrative.sections.map(s=>s.question+'\n'+s.answer).join('\n\n')]]){
  if(studioDoc(id))continue;
  const original=await newDraftDocx(text);
  const doc={id,name,text,original,type:original.type,size:original.size,createdAt:now,updatedAt:now,extractionVersion:2,starred:false,sample:true,draft:{text:'',fields:{}}};
  if(id===sampleCaseId){
   const grant={id:'family-navigation-example',name:'Family services programme grant',agency:funder};
   doc.opportunity=grant;doc.referenceSource={id:budgetId,name:budgetName,text:budgetText};
   doc.trackingStage='submitted';doc.submissionCopy={...narrative,example:true,date,reference:'EXAMPLE-014',preparation:recordProgress([true,true,true],[])};
   doc.applicationDraft={title,organisation:'Upbring',grant,form_status:'working_outline',fit:{assessment:'uncertain',summary:'Illustrative funding scenario for a family support programme.',eligibility_checks:[]},
    sources:[{id:'support',name:budgetName,role:'support',text:budgetText}],sections:narrative.sections.map((s,i)=>({...s,id:'answer-'+i,status:'approved',evidence:i===2?[{source_id:'support',quote:'Total request: $30,000.'}]:[],missing:[]}))};
  }
  await createSampleIfMissing(doc);created=true;
 }
 if(created)studioDocuments=await allDocuments();
 if(state.familyNavigationTaskSeeded!==2){
  const task={id:'family-navigation-receipt',title:'Confirm receipt with the funder',related:sampleCaseId,owner:'alex',start:date,date:sampleDate(3),type:'task',status:'todo',done:false,notes:'Check the funder portal for the submission receipt and save the confirmation with the application.',checks:[{name:'Check the portal for a receipt',done:false},{name:'File the confirmation',done:false}]};
  const tasks=state.tasks.some(t=>t.id===task.id)?state.tasks:[...state.tasks,task];
  savePersonalState({...state,tasks,familyNavigationTaskSeeded:2});
 }
}

async function ensureFamilyBrief(){
 if(studioDocuments.some(d=>d.id===briefId))return;
 const doc=await createFamilyBrief();
 await createSampleIfMissing(doc);studioDocuments=await allDocuments();
}
async function addSampleDocument(){if(studioBusy)return;studioBusy=true;try{await ensureFamilyBrief();studioTab='source';go('studio/'+briefId);}catch(error){toast(error.message);}finally{studioBusy=false;}}
function downloadStudioBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function outlineDialog(d){showDialog('<h2 id="dialog-title">Create a grant outline</h2>',`<p class="muted small">Build an outline from the details you provide. Nothing is invented or automatically inferred from your source.</p><form id="studio-outline-form" data-id="${d.id}">${[['title','Programme name'],['purpose','Purpose and community need'],['people','People and place'],['activities','What will you do?'],['impact','What will change, and how will you measure it?'],['budget','Budget and funding request'],['timeline','Timeline']].map(([key,label])=>`<label class="field">${label}<textarea name="${key}" maxlength="3000" rows="2" style="min-height:80px">${esc(d.draft?.fields?.[key]||'')}</textarea></label>`).join('')}<p class="note">This replaces the working draft with an outline. Your original stays intact, and you can undo this replacement.</p><button class="btn primary">Build outline</button></form>`);}
function reviewStudioDraft(d){const r=draftReview(d.draft?.text||'');showDialog('<h2 id="dialog-title">Draft checklist</h2>',`<p class="muted small">A basic preparation check, not an AI or eligibility review.</p>${r.items.map(item=>`<div class="studio-review-row"><span class="circle ${item.ready?'complete':''}">${item.ready?'✓':''}</span><div><h3>${item.title}</h3><p>${esc(item.detail)}</p></div></div>`).join('')}<div class="dialog-actions"><button class="btn primary" data-action="studio-plan-open" data-id="${d.id}">Plan the next steps</button><button class="btn" data-action="close-dialog">Back to draft</button></div>`);}
async function askDocument(d){if(studioBusy){toast('Wait for document reading to finish, or cancel it first.');return;}if(d.original&&d.extractionVersion!==2&&!d.sample){if(!await refreshDocumentReading(d))return;d=studioDoc(d.id);}const context=documentContext(d);if(!context.text.trim()||d.sourcePages?.every(p=>!p.text.trim())){toast('No readable text yet. Open Text for Beedy and try OCR.');return;}generalChat=false;pinnedDocumentId=d.id;excludedDocumentId=null;beedyDocument=context;chatDraft='Review this grant document. What information should our team clarify before drafting? Cite the file and page where available, and flag uncertain OCR.';floatingChat=false;chatOpen=true;agentError='';refreshChat();$('#beedy-message')?.focus();}
document.addEventListener('change',e=>{if(['document-upload','beedy-upload'].includes(e.target.id)){const f=e.target.files?.[0];e.target.value='';importStudioDocument(f);}if(e.target.id==='studio-application'){const d=studioDoc(e.target.dataset.id);if(d)saveStudioDocument({...d,application:e.target.value});}});
document.addEventListener('input',e=>{if(e.target.id==='document-search'){studioSearch=e.target.value;$('#document-rows').innerHTML=documentRows();}if(e.target.id==='studio-draft'){const d=studioDoc(e.target.dataset.id);if(!d)return;$('#writing-status').textContent='Saving…';$('#draft-word-count').textContent=wordCount(e.target.value)+' words';const exportButton=document.querySelector('[data-action="draft-download"]');if(exportButton)exportButton.disabled=!e.target.value.trim();saveStudioDocument({...d,draft:{...d.draft,text:e.target.value}});}});
document.addEventListener('dragover',e=>{if(e.target.closest('#document-dropzone')){e.preventDefault();e.dataTransfer.dropEffect='copy';$('#document-dropzone').classList.add('dragging');}});
document.addEventListener('dragleave',e=>{if(e.target.id==='document-dropzone')e.target.classList.remove('dragging');});
document.addEventListener('drop',e=>{if(e.target.closest('#document-dropzone')){e.preventDefault();$('#document-dropzone').classList.remove('dragging');if(e.dataTransfer.files.length!==1){toast('Upload one document at a time.');return;}importStudioDocument(e.dataTransfer.files[0]);}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-action]');if(!b)return;const id=b.dataset.id,d=studioDoc(id);switch(b.dataset.action){case'saved-research-open':research.open(id);break;case'document-cancel':readingController?.abort();break;case'source-mode':sourceMode=id;render();break;case'document-read':if(d)await refreshDocumentReading(d);break;case'document-ocr':if(d)await refreshDocumentReading(d,true);break;case'document-pick':$('#document-upload')?.click();break;case'document-open':studioTab=d?.applicationDraft?'application':d?.importedGrantId?'insights':'source';sourceMode='original';go('studio/'+id);break;case'document-filter':studioFilter=id;studioStarred=false;studioSearch='';render();break;case'library-starred':studioStarred=!studioStarred;render();break;case'document-sample':addSampleDocument();break;case'document-star':if(d&&await saveStudioDocument({...d,starred:!d.starred}))render();break;case'studio-tab':studioTab=id;reviewPreview=false;if(id==='review'){try{await ensureDocumentReview(studioDoc()?.id);}catch(error){toast(error.message);}}render();break;case'document-original':if(d?.original)downloadStudioBlob(d.original,d.name);break;case'draft-download':if(d?.draft?.text)downloadStudioBlob(new Blob([d.draft.text],{type:'text/plain;charset=utf-8'}),d.name.replace(/\.[^.]+$/,'')+' — draft.txt');break;case'draft-outline':if(d)outlineDialog(d);break;case'draft-use-source':if(d)showDialog('<h2 id="dialog-title">Start with your source text?</h2>',`<p>The working draft will be replaced with the extracted text. Your original stays intact. You can undo this replacement.</p><button class="btn primary" data-action="draft-source-confirm" data-id="${id}">Use source text</button>`);break;case'draft-source-confirm':if(d&&await saveStudioDocument({...d,previousDraft:d.draft?.text||'',draft:{...d.draft,text:d.text}})){closeDialog();studioTab='draft';render();}break;case'draft-undo':if(d&&d.previousDraft!==undefined){const next={...d,draft:{...d.draft,text:d.previousDraft}};delete next.previousDraft;if(await saveStudioDocument(next))render();}break;case'draft-review':if(d)reviewStudioDraft(d);break;case'studio-plan-open':closeDialog();studioTab='plan';render();break;case'document-find-grants':if(d){await askDocument(d);chatDraft='Read the attached document and search live federal grants related to the programme. Use its mission and activities as search terms, not private names or contact details. Treat historical example dates as context, not current deadlines. Cite official notices and explain eligibility questions to check.';refreshChat();}break;case'document-ask':if(d)await askDocument(d);break;case'document-detach':excludedDocumentId=studioDoc()?.id||null;pinnedDocumentId=null;beedyDocument=null;refreshChat();break;}});
document.addEventListener('submit',async e=>{const form=e.target;if(!['studio-outline-form','studio-plan-form'].includes(form.id))return;e.preventDefault();const d=studioDoc(form.dataset.id);if(!d)return;const values=new FormData(form);if(form.id==='studio-outline-form'){const fields=Object.fromEntries(['title','purpose','people','activities','impact','budget','timeline'].map(key=>[key,String(values.get(key)||'').trim().slice(0,3000)]));if(await saveStudioDocument({...d,previousDraft:d.draft?.text||'',draft:{fields,text:buildGrantOutline(fields)}})){closeDialog();studioTab='draft';render();}}else{try{const rows=['source','budget','review'].map(key=>({key,selected:values.get('include-'+key)==='on',owner:String(values.get('owner-'+key)),date:String(values.get('date-'+key))}));const tasks=planTasksForDocument(d,rows,state.tasks,studioDate(),()=>crypto.randomUUID());if(!tasks.length){toast('Select a step that hasn’t been added yet.');return;}if(savePersonalState({...state,tasks:[...state.tasks,...tasks]})){render();toast(tasks.length+' preparation tasks added to your calendar');}}catch(error){toast(error.message);}}});

function restoreBeedySession(){try{const saved=JSON.parse(sessionStorage.getItem('lantern-signin-draft')||'null');if(saved&&Date.now()-saved.at<3600000){chatDraft=String(saved.question||'').slice(0,4000);pinnedDocumentId=saved.documentId||null;excludedDocumentId=saved.excludedId||null;chatOpen=true;}sessionStorage.removeItem('lantern-signin-draft');}catch{}}
document.addEventListener('click',e=>{if(e.target.closest('[data-action="beedy-signin"]')){try{sessionStorage.setItem('lantern-signin-draft',JSON.stringify({question:chatDraft,documentId:beedyDocument?.id||null,excludedId:excludedDocumentId,at:Date.now()}));}catch{}}});
document.addEventListener('change',e=>{if(e.target.id==='beedy-document-select'){pinnedDocumentId=e.target.value||null;excludedDocumentId=studioDoc()?.id!==pinnedDocumentId?studioDoc()?.id||null:null;refreshChat();}});
window.addEventListener('pageshow',()=>{if(chatOpen)checkAgentConnection();});

document.addEventListener('click',async e=>{if(e.target.closest('[data-demo-signout]')){try{const r=await fetch('/api/session/logout',{method:'POST'});if(!r.ok)throw new Error();location.assign('/signin');}catch{toast('Couldn’t sign out. Please try again.');}}});

document.addEventListener('click',async e=>{const b=e.target.closest('[data-action]');if(!b||!['answer-copy','answer-download'].includes(b.dataset.action))return;const m=state.chat.find(m=>m.id===b.dataset.id);if(!m||m.role!=='assistant')return;if(b.dataset.action==='answer-download'){download('Beedy-answer.md',m.text,'text/markdown;charset=utf-8');return;}try{await navigator.clipboard.writeText(m.text);b.setAttribute('aria-label','Answer copied');b.innerHTML=icon('check');toast('Answer copied');}catch{toast('Copy isn’t available here. Use Download answer instead.');}});



let reviewPreview=false,reviewActionBusy=false,draftOpportunity=null,reviewMode='suggestions',organisationProfile=null;
async function ensureDocumentReview(id){const d=studioDoc(id);if(!d)return null;if(d.applicationDraft)return d;const next=await prepareDocumentReview(d);if(next!==d&&!await saveStudioDocument(next))throw new Error('Could not prepare the document for review.');syncBeedyDocument();return studioDoc(id);}
function documentReviewPanel(d){
 const edits=d.review?.edits||[],pending=edits.filter(e=>e.status==='pending').length,accepted=edits.filter(e=>e.status==='accepted').length,word=d.review?.format==='docx';
 return `<div class="review-toolbar"><div><h2>Document review</h2><p>${pending} suggested · ${accepted} accepted</p></div><div class="review-toolbar-actions"><label class="sr-only" for="review-mode">Document preview</label><select id="review-mode"><option value="suggestions" ${reviewMode==='suggestions'?'selected':''}>Show suggestions</option><option value="clean" ${reviewMode==='clean'?'selected':''}>Preview accepted version</option></select><button class="btn primary" data-action="edits-accept-all" data-id="${d.id}" ${pending?'':'disabled'}>Accept all</button><button class="btn" data-action="edits-reject-all" data-id="${d.id}" ${pending?'':'disabled'}>Reject all</button></div></div><div class="review-caption">${word?'Working Word copy · Original unchanged. Browser pagination and unavailable fonts may differ.':'Text working copy · Your original file stays unchanged.'}${reviewMode==='clean'&&pending?' Preview includes pending suggestions; they are not saved until accepted.':''}</div><div class="inline-review-layout"><section class="inline-document" aria-label="Document with suggested edits">${word?'<div class="source-preview review-source" id="source-preview"><p role="status">Opening document…</p></div>':`<div class="review-paper">${d.review?reviewPaper(d,reviewMode):esc(d.text||'')}</div>`}</section><aside class="suggestion-rail" aria-label="Suggestions"><details class="review-request" ${edits.length?'':'open'}><summary>Ask Beedy for edits</summary><label class="sr-only" for="edit-instructions">What should Beedy improve?</label><textarea id="edit-instructions" maxlength="2500" placeholder="Clarify the programme description. Keep the facts and figures."></textarea><button class="btn" data-action="request-document-edits" data-id="${d.id}" ${agentBusy?'disabled':''}>${agentBusy?'Reviewing…':edits.length?'Suggest more edits':'Suggest edits'}</button></details>${edits.length?reviewCards(d):'<p class="review-empty-hint">Suggestions will be highlighted in the document. Select a highlight to review it here.</p>'}</aside></div>`;
}
async function storeEditDecision(id,editId,decision){if(reviewActionBusy)return;reviewActionBusy=true;try{const doc=studioDoc(id),next=editId?applyReviewedEdit(doc,editId,decision):reviewAll(doc,decision);next.workingCopy=await workingDocumentBlob(next);if(await saveStudioDocument(next)){render();toast(editId?(decision==='accept'?'Change accepted':decision==='undo'?'Acceptance undone':'Suggestion rejected'):(decision==='accept'?'All suggestions accepted':'All suggestions rejected'));}}catch(error){toast(error.message);}finally{reviewActionBusy=false;}}
let openingApplication=false;
async function startOpportunityDraft(g=null,sourceId='',actionId=''){
 if(openingApplication)return;
 openingApplication=true;
 try{
  if(!studioLoaded)await initStudio();
  studioDocuments=await allDocuments();
  const source=sourceId?studioDoc(sourceId):null;
  if(sourceId&&!source)throw new Error('This attachment is unavailable. Reopen it from Documents.');
  const opportunity=g||source?.opportunity;
  const key=opportunityKey(opportunity);
  const cases=[...new Set([...Object.keys(state.applications),...studioDocuments.filter(d=>d.applicationDraft).map(caseIdFor)])].map(caseInfo);
  const matches=c=>preparingStage(c.stage)&&(
   (source&&c.doc?.id===source.id)||(key&&c.key===key)||
   (source&&!key&&(c.doc?.applicationTemplate?.id===source.id||source.application===c.id||c.legacy?.linkedFiles?.includes(source.id)||c.doc?.linkedFiles?.includes(source.id)))
  );
  const existing=cases.find(c=>source&&c.doc?.id===source.id&&preparingStage(c.stage))||cases.find(c=>matches(c)&&c.doc?.applicationDraft?.sections.some(s=>s.answer.trim()))||cases.find(matches);
  if(existing){chatOpen=false;await openCaseDraft(existing);return;}
  const title=opportunity?.name||source?.name.replace(/(?: — application)?\.\w+$/i,'')||'Untitled application';
  const template=source&&!g&&!source.applicationDraft&&!source.importedGrantId?source:null;
  const support=g&&source&&!source.importedGrantId&&!source.applicationDraft?source:null;
  const draft={title,organisation:state.org,grant:opportunity||{name:title},researchId:opportunity?.researchId,
   preparation:'fresh',form_status:'working_outline',fit:{assessment:'uncertain',summary:'Check eligibility against the funder’s requirements.',eligibility_checks:[]},
   sources:template?[{id:'application',role:'application',name:template.name,text:template.text||''}]:[],
   sections:['Project summary','Community need','Approach and outcomes','Budget narrative'].map((question,i)=>({id:'answer-'+i,question,answer:'',status:'draft',verifiedQuestion:false,missing:[],evidence:[]}))};
  const identity=key||sourceId||actionId;
  let recordId=null;
  if(identity){
   const previous=cases.filter(c=>!preparingStage(c.stage)&&((key&&c.key===key)||(sourceId&&(c.doc?.applicationTemplate?.id===sourceId||c.id===sourceId)))).map(c=>c.id).sort();
   const bytes=new TextEncoder().encode(JSON.stringify([identity,previous]));
   const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
   recordId='application-'+Array.from(hash,b=>b.toString(16).padStart(2,'0')).join('');
  }
  const doc=await saveApplicationDraft(draft,{template,source:support,recordId});
  closeDialog();chatOpen=false;openApplicationDraft(doc);
 }catch(error){toast(error.message||'Could not open the application. Please try again.');}
 finally{openingApplication=false;}
}
function startApplicationForm(doc){
 draftOpportunity=doc.opportunity||{};
 const templateId=doc.applicationTemplate?.id,supportId=doc.referenceSource?.id;
 const files=studioDocuments.filter(d=>!d.importedGrantId&&!d.applicationDraft);
 const options=selected=>files.map(d=>`<option value="${esc(d.id)}" ${d.id===selected?'selected':''}>${esc(d.name)}</option>`).join('');
 showDialog('<h2 id="dialog-title">Draft an application</h2>',`<form id="opportunity-draft-form" data-draft="${esc(doc.id)}" class="work-form"><label class="field">Funder’s form<select name="template"><option value="">Choose a document</option>${options(templateId)}</select></label><p class="small muted">Beedy uses ${esc(state.org)}’s profile to draft responses to the funder’s questions.</p><details class="task-options"><summary>Additional context</summary><label class="field">Application questions<textarea name="questions" maxlength="60000" rows="3" placeholder="Paste questions if the form isn’t in Documents"></textarea></label><label class="field">Supporting document<select name="source"><option value="">Organisation profile</option>${options(supportId)}</select></label><label class="field">Project note<textarea name="programme" maxlength="12000" rows="2"></textarea></label></details><p role="alert" hidden></p><button class="btn primary" type="submit">Draft with Beedy</button></form>`);
}
let applicationGenerating=false;
document.addEventListener('submit',async e=>{
 if(e.target.id!=='opportunity-draft-form')return;e.preventDefault();if(applicationGenerating||agentBusy)return;
 let run;const form=e.target,button=form.querySelector('button[type="submit"]'),errorBox=form.querySelector('[role="alert"]');applicationGenerating=true;button.disabled=true;button.textContent='Writing your application…';errorBox.hidden=true;
 try{
 const values=new FormData(form),source=studioDoc(String(values.get('source')||'')),template=studioDoc(String(values.get('template')||''));
 const request={grantId:draftOpportunity?.id||null,researchId:draftOpportunity?.researchId,mission:organisationProfile?.mission||state.mission||'',programme:String(values.get('programme')||'').trim(),templateText:String(values.get('questions')||'').trim()||template?.text||'',templateName:String(values.get('questions')||'').trim()?'Pasted application questions':template?.name||''};
 if(source&&template?.id===source.id&&!String(values.get('questions')||'').trim())throw new Error('Choose separate files for the funder’s questions and your nonprofit’s supporting evidence.');
 if(!request.grantId&&!request.templateText)throw new Error('Choose an application form or paste its questions first.');
 if(template&&!request.templateText.trim())throw new Error('The selected form has no readable text. Run OCR in Original first.');
 closeDialog();run=startRun(request.templateName||'Application draft',{split:true});advanceRun(run,'Read the application form',request.templateName||draftOpportunity?.name);
 const workspace=agentSnapshot();workspace.documents=source?[documentContext(source)]:[];
 const response=await fetch('/api/beedy/chat',{method:'POST',headers:activityHeaders,body:JSON.stringify({message:'Generate an application from our nonprofit context and the funder’s requirements.',workspace,history:[],context:'Application drafting',applicationRequest:request}),signal:AbortSignal.timeout(180000)});
 const data=await readBeedyResponse(response,(...event)=>advanceRun(run,...event));if(!response.ok)throw new Error(data.error||'The application could not be generated.');if(data.source!=='openai'||!data.application?.sections?.length)throw new Error('No complete application was returned.');
 advanceRun(run,'Save the application in Documents');
 const current=studioDoc(form.dataset.draft);
 if(!current||current.applicationDraft?.preparation!=='fresh'||current.applicationDraft.sections.some(s=>s.answer.trim()))throw new Error('The draft has changed. Reopen it before generating answers.');
 const application={...data.application,grant:data.application.grant||current.opportunity,researchId:request.researchId};
 const doc={...current,applicationDraft:application,text:applicationText(application),draftActivity:completedDraftRun(run),applicationTemplate:template?{id:template.id,name:template.name}:current.applicationTemplate};
 if(!await saveStudioDocument(doc))throw new Error('Could not save the generated answers.');finishRun(run,'',doc);draftOpportunity=null;openApplicationDraft(doc);
 }catch(error){if(run){finishRun(run,error.message);if(form.isConnected&&!form.closest('dialog').open)form.closest('dialog').showModal();}errorBox.textContent=error.name==='TimeoutError'?'Beedy took too long. Your files are unchanged; please try again.':error.message;errorBox.hidden=false;button.disabled=false;button.textContent='Start draft';}finally{applicationGenerating=false;refreshChat();}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action="edit-passage"],[data-action="generate-full-draft"]');
 if(!b)return;
 const doc=studioDoc();if(!doc?.applicationDraft)return;
 if(b.dataset.action==='generate-full-draft'){void draftFromOpportunity(doc.opportunity||doc.applicationDraft.grant,doc.referenceSource?.id,doc);return;}
 const section=doc.applicationDraft.sections.find(s=>s.id===b.dataset.answer);if(!section)return;
 showDialog('<h2 id="dialog-title">'+esc(section.question)+'</h2>',`<form id="edit-draft-passage" class="work-form"><label class="field">Edit section<textarea autofocus class="application-answer-input" name="answer" maxlength="16000" rows="9">${esc(section.answer)}</textarea></label><div class="dialog-actions"><button class="btn" type="button" data-action="close-dialog">Cancel</button><button class="btn primary">Save changes</button></div><p role="alert"></p></form>`);
 $('#edit-draft-passage').onsubmit=async event=>{
  event.preventDefault();const form=event.currentTarget,latest=studioDoc(doc.id),current=latest?.applicationDraft.sections.find(s=>s.id===section.id);
  if(!current||current.answer!==section.answer){form.querySelector('[role="alert"]').textContent='This section has changed. Reopen it to see the latest wording.';return;}
  const application=updateApplicationAnswer(latest.applicationDraft,section.id,form.elements.answer.value);
  form.querySelector('button.btn.primary').disabled=true;
  if(await saveStudioDocument({...latest,applicationDraft:application,text:applicationText(application)})){closeDialog();render();document.querySelector('[data-action="edit-passage"][data-answer="'+section.id+'"]')?.focus();toast('Section saved');}
  else{form.querySelector('button.btn.primary').disabled=false;form.querySelector('[role="alert"]').textContent='Could not save your changes.';}
 };
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 if(b.dataset.action==='fresh-generate'){const doc=studioDoc(b.dataset.id);if(doc){if(opportunityKey(doc.opportunity)&&!doc.applicationTemplate)void draftFromOpportunity(doc.opportunity,doc.referenceSource?.id||'',doc);else {
 const template=doc.applicationTemplate?.id&&studioDoc(doc.applicationTemplate.id);
 startApplicationForm(doc);
 if(template?.text?.trim()&&template.id!==doc.referenceSource?.id)document.getElementById('opportunity-draft-form')?.requestSubmit();
}}return;}
 if(b.dataset.action==='application-start'){startOpportunityDraft(studioDoc(b.dataset.id)?.opportunity||null,b.dataset.id||'');return;}
 if(!['application-download','application-approve'].includes(b.dataset.action))return;
 const d=studioDoc(b.dataset.id);if(!d?.applicationDraft)return;
 try{
 if(b.dataset.action==='application-download'){const blob=await newDraftDocx(applicationText(d.applicationDraft));const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=d.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}
 const checked=document.querySelector(`[data-confirm-answer="${b.dataset.answer}"]`)?.checked;
 const application=approveApplicationAnswer(d.applicationDraft,b.dataset.answer,checked);
 if(await saveStudioDocument({...d,applicationDraft:application,text:applicationText(application)}))render();
 }catch(error){toast(error.message);}
});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-action]');if(!b)return;const id=b.dataset.id,d=studioDoc(id);switch(b.dataset.action){
 case'open-edit-review':e.preventDefault();studioTab='review';reviewPreview=false;go('studio/'+id);break;
 case'request-document-edits':if(d){try{await ensureDocumentReview(id);generalChat=false;pinnedDocumentId=id;excludedDocumentId=null;syncBeedyDocument();const instruction=$('#edit-instructions')?.value.trim();floatingChat=false;chatOpen=true;await checkAgentConnection();await replyToBeedy((d.opportunity?'Help draft this application for the attached opportunity. Read the mission, programme, optional supporting referenceSource, and current draft. ':'Review this document. ')+(instruction||'Improve clarity and remove vague promotional filler. Keep facts, figures, qualifications, and references unchanged.')+' Use propose_document_edits to suggest up to six exact paragraph replacements for review. Leave missing facts as placeholders.');}catch(error){toast(error.message);}}break;
 case'edits-accept-all':await storeEditDecision(id,null,'accept');break;
 case'edits-reject-all':await storeEditDecision(id,null,'reject');break;
 case'edit-accept':await storeEditDecision(id,b.dataset.edit,'accept');break;
 case'edit-reject':await storeEditDecision(id,b.dataset.edit,'reject');break;
 case'edit-undo':await storeEditDecision(id,b.dataset.edit,'undo');break;
 case'review-preview':reviewPreview=!reviewPreview;render();break;
 case'review-download':if(d?.review){try{const blob=await workingDocumentBlob(d);downloadStudioBlob(blob,d.name.replace(/\.[^.]+$/,'')+' — edited.'+(d.review.format==='docx'?'docx':'txt'));}catch(error){toast(error.message);}}break;
 case'review-export':if(d?.review){const text=d.review.edits.map((x,i)=>`Edit ${i+1} — ${x.status}${x.page?' — Page '+x.page:''}\n\nBefore\n${x.before}\n\nSuggested wording\n${x.after}\n\nReason\n${x.reason}`).join('\n\n---\n\n');downloadStudioBlob(new Blob([text],{type:'text/plain;charset=utf-8'}),d.name+' — review.txt');}break;
}});


async function saveGrantNotice(g,sourceId,actionId=null){
 if(!studioLoaded){studioDocuments=await allDocuments();studioLoaded=true;}
 const saved=state.federalGrants||[];if(saved.length>=30&&!saved.some(x=>x.id===g.id))throw new Error('Your saved opportunities hold 30 grants. Remove one before importing another.');
 const source=sourceId?studioDoc(sourceId):null;if(sourceId&&!source)throw new Error('The attached document is no longer on this device.');
 const existing=studioDoc('grant-notice-'+g.id),doc=await importedGrantDocument(g,source,existing,newDraftDocx);
 await putDocument(doc);
 const next=structuredClone(state);next.federalGrants=[g,...saved.filter(x=>x.id!==g.id)];
 for(const m of next.chat)for(const a of m.grantActions||[])if(a.id===actionId){a.status='imported';a.grant=g;a.sourceDocumentId=source?.id||null;a.documentId=doc.id;a.documentName=doc.name;a.noticeDocumentId=doc.id;}
 if(!savePersonalState(next)){if(existing)await putDocument(existing);else await deleteDocument(doc.id);throw new Error('The import could not be saved. Free some browser storage and try again.');}
 studioDocuments=existing?studioDocuments.map(d=>d.id===doc.id?doc:d):[doc,...studioDocuments];return doc;
}
function grantImportCard(a){const saved=a.status==='imported';return `<section class="grant-import-card"><div class="grant-import-meta">${icon('layers')}<span>${saved?(a.noticeDocumentId?'Saved in Documents':'Imported to shortlist'):'Grants.gov opportunity'}</span></div><h3>${esc(a.grant.name)}</h3><p>${esc(a.grant.agency||'')}</p><dl><div><dt>${a.grant.forecast?'Estimated deadline':'Listed deadline'}</dt><dd>${esc(a.grant.deadline||'Not specified')}</dd></div>${a.documentName?`<div><dt>Document</dt><dd>${esc(a.documentName)}</dd></div>`:''}</dl><a class="textlink" href="${esc(a.grant.url)}" target="_blank" rel="noopener noreferrer">Official notice <i class=direction-arrow aria-hidden=true></i></a><div class="grant-import-actions">${saved?`${!a.noticeDocumentId?`<button class="btn primary" data-action="grant-save-document" data-id="${esc(a.id)}">Save notice to Documents</button>`:''}${a.documentId?`<button class="btn primary" data-action="grant-insights-open" data-id="${esc(a.documentId)}">Open saved document</button>`:''}<button class="btn" data-action="grant-start" data-id="${esc(a.id)}">Start draft</button>`:`<p class="small muted">${a.documentId?'Saves a separate grant notice in Documents and uses your attached file for the analysis.':'Saves the notice in Documents and Saved opportunities, with its listed deadline on your calendar.'}</p><button class="btn primary" data-action="grant-import" data-id="${esc(a.id)}" ${agentBusy||grantImportBusy?'disabled':''}>${a.documentId?'Import and analyse':'Import opportunity'}</button>`}</div></section>`;}
function grantInsightsPanel(d){const g=d.opportunity;if(!g)return '';const insights=d.opportunityInsights?.grantId===g.id?d.opportunityInsights:null;return `<div class="grant-insights"><div class="grant-import-meta">${icon('layers')}<span>Linked opportunity</span></div><h2>${esc(g.name)}</h2><p>${esc(g.agency||'')}</p><div class="grant-context-facts"><span>${g.forecast?'Estimated deadline':'Listed deadline'}<strong>${esc(g.deadline||'Not specified')}</strong></span><a class="textlink" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">Read official notice <i class=direction-arrow aria-hidden=true></i></a></div>${g.deadlineNote?`<p class="small muted">${esc(g.deadlineNote)}</p>`:''}${d.referenceSource?`<p class="small muted">Supporting document: ${d.referenceSource.id?`<a class="textlink" href="#studio/${esc(d.referenceSource.id)}">${esc(d.referenceSource.name)}</a>`:esc(d.referenceSource.name)}</p>`:''}<div class="grant-import-actions"><button class="btn ${insights?'':'primary'}" data-action="grant-analyse" data-id="${d.id}" ${agentBusy?'disabled':''}>${agentBusy?'Analysing…':insights?'Refresh analysis':'Analyse with Beedy'}</button><button class="btn" data-action="grant-linked-draft" data-id="${d.id}">Start draft</button></div>${insights?`<div class="answer-body grant-analysis-body">${renderChatMarkdown(insights.text)}</div><p class="small muted">Analysis saved ${esc(new Date(insights.createdAt).toLocaleString())}. Review requirements against the official notice before applying.</p>`:`<div class="review-empty"><h3>Prepare an application for your organisation</h3><p>Start draft uses your nonprofit profile and project evidence to answer the funder’s questions. Grant analysis checks requirements and eligibility separately.</p></div>`}</div>`;}
let grantImportBusy=false;
function findGrantAction(id){return state.chat.flatMap(m=>m.grantActions||[]).find(a=>a.id===id);}
async function analyseLinkedGrant(id){const d=studioDoc(id);if(!d?.opportunity)throw new Error('Link an opportunity first.');generalChat=false;pinnedDocumentId=id;excludedDocumentId=null;syncBeedyDocument();floatingChat=false;chatOpen=true;studioTab='insights';go('studio/'+id);await checkAgentConnection();await replyToBeedy('Analyse the linked Grants.gov opportunity '+d.opportunity.id+' against my attached document. Refresh the official notice and inspect my document. If the attached document is an imported grant notice, use referenceSource as the programme evidence; do not compare the notice to itself or call the funder’s programme our mission. Use the account organisation profile for mission and organisation facts. If no project evidence is attached, assess thematic fit from the profile and flag project details and eligibility still needed. Write a grant working brief of at most 400 words, using clear Markdown headings and short bullets, with: fit and eligibility to confirm; requirements with evidence from the document or missing information; actual application deadlines and closing-time notes; mission and programme starting wording using only documented facts (mark missing facts); next steps. Cite official notice links and document page or paragraph references. Distinguish requirements from your recommendations. Do not treat old example dates in my document as this grant’s deadline. This answer will be saved under Grant analysis for this document. Do not import it again.',{insightDocumentId:id,insightGrantId:d.opportunity.id,displayQuestion:'Review '+d.opportunity.name+' against '+d.name+'. Find requirements, deadlines, and gaps, then draft a starting mission paragraph.'});}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-action]');if(!b||!['grant-import','grant-save-document','grant-start','grant-linked-draft','grant-insights-open','grant-analyse','grant-notes','grant-tailor'].includes(b.dataset.action))return;const id=b.dataset.id;try{
 if(b.dataset.action==='grant-insights-open'){studioTab='insights';go('studio/'+id);render();return;}
 if(b.dataset.action==='grant-start'){const a=findGrantAction(id);if(a)startOpportunityDraft(a.grant,a.documentId||'');return;}
 const d=studioDoc(id);
 if(b.dataset.action==='grant-linked-draft'){if(d?.opportunity)startOpportunityDraft(d.opportunity,id);return;}
 if(b.dataset.action==='grant-analyse'){if(!agentBusy)await analyseLinkedGrant(id);return;}
 if(b.dataset.action==='grant-tailor'){if(d?.importedGrantId){startOpportunityDraft(d.opportunity,id);return;}if(!agentBusy&&d){await askDocument(d);await replyToBeedy('Suggest substantive edits to this attached document for its linked opportunity '+d.opportunity.id+'. Inspect the current official notice and editable document paragraphs. Use propose_document_edits for grounded before and after changes. Keep factual statements and original voice; flag missing facts instead of inventing them.');studioTab='review';render();}return;}
 if(b.dataset.action==='grant-notes'){if(d?.opportunityInsights){const addition='GRANT ANALYSIS — '+d.opportunity.name+'\n\n'+d.opportunityInsights.text;const existing=d.draft?.text||'';if(existing.includes(addition)){toast('This analysis is already in your draft notes.');return;}if(existing.length+addition.length>120000)throw new Error('Draft notes are full. Download the analysis instead.');if(await saveStudioDocument({...d,previousDraft:existing,draft:{...d.draft,text:[existing,addition].filter(Boolean).join('\n\n')}})){studioTab='draft';render();toast('Added to draft notes. Original unchanged.');}}return;}
 if(grantImportBusy||agentBusy)return;const a=findGrantAction(id);if(!a||(a.status==='imported'&&b.dataset.action!=='grant-save-document'))return;grantImportBusy=true;b.disabled=true;b.textContent='Importing…';
 const response=await fetch('/api/grants/'+encodeURIComponent(a.grant.id));const g=await response.json();if(!response.ok)throw new Error(g.error||'Could not refresh this notice.');if(g.id!==a.grant.id)throw new Error('The notice does not match this import.');
 const imported=await saveGrantNotice(g,a.documentId,id);grantImportBusy=false;studioFilter='notice';studioStarred=false;studioSearch='';studioTab='insights';pinnedDocumentId=imported.id;excludedDocumentId=null;go('studio/'+imported.id);render();toast('Saved in Documents and Saved opportunities.');await analyseLinkedGrant(imported.id);
 }catch(error){toast(error.message);}finally{grantImportBusy=false;if(!agentBusy)refreshChat();}});


function organisationProfilePanel(){
 const p=organisationProfile;
 return `<section class="organisation-profile"><h2>${esc(p.name)}</h2><p class="org-review-date">Public profile · Updated ${esc(p.reviewedAt)}</p><p class="org-mission">${esc(p.mission)}</p>
 <details open><summary>Programs and focus</summary>${p.programmes.map(x=>`<p><strong>${esc(x.name)}</strong><br>${esc(x.description)}</p>`).join('')}<p>${esc(p.status)}</p></details>
 <details><summary>Details to confirm</summary><ul>${p.unknowns.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 <details><summary>Sources</summary><p>${esc(p.contextNote)}</p>${p.sources.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)} <i class=direction-arrow aria-hidden=true></i></a>`).join('')}</details></section>`;
}
async function loadOrganisationProfile(){refreshProfileMemory().then(()=>render()).catch(()=>{});try{const r=await fetch('/api/organisation',{cache:'no-store'});if(!r.ok)return;const data=await r.json();if(!data.profile)return;organisationProfile=data.profile;state.org=data.profile.name;state.mission=data.profile.mission;persist();render();}catch{}}
function selectReviewSuggestion(id){const card=document.getElementById('suggestion-'+id);if(!card)return;document.querySelectorAll('.suggestion-card').forEach(e=>e.classList.toggle('selected',e===card));card.scrollIntoView({block:'nearest',behavior:'auto'});}
document.addEventListener('change',e=>{if(e.target.id==='review-mode'){reviewMode=e.target.value;render();}});
document.addEventListener('click',e=>{const focus=e.target.closest('[data-review-focus]'),jump=e.target.closest('[data-review-jump]');if(focus)selectReviewSuggestion(focus.dataset.reviewFocus);if(jump){const id=jump.dataset.reviewJump;const frame=document.querySelector('.review-source iframe');if(frame)frame.contentWindow.postMessage({type:'review-focus',id},'*');else document.querySelector(`[data-review-focus="${CSS.escape(id)}"]`)?.scrollIntoView({block:'center'});selectReviewSuggestion(id);}});
document.addEventListener('keydown',e=>{if(e.target.matches('[data-review-focus]')&&['Enter',' '].includes(e.key)){e.preventDefault();selectReviewSuggestion(e.target.dataset.reviewFocus);}});

let dayPreviewAnchor=null,dayPreviewTimer;
function dayPreviewHTML(day){
 const list=events().filter(e=>e.date===day&&(route()!=='calendar'||filter==='all'||e.type===filter));
 const kinds={task:'Team task',report:'Report deadline',funding:'Funding',decision:'Decision / follow-up',opportunity:'Grant deadline'};
 return `<div class="day-preview-heading"><strong>${dateLabel(day,{weekday:'long',day:'numeric',month:'long'})}</strong><span>${list.length} ${list.length===1?'event':'events'}</span></div>${list.length?`<ul>${list.map(e=>`<li class="${e.done?'is-complete':''}"><span class="preview-dot">${e.done?'✓':''}</span><div><strong>${esc(e.title)}</strong><small>${esc(kinds[e.type]||'Event')}${e.owner?' · '+esc(ownerName(e.owner)):''} · ${e.done?'Completed':e.type==='task'?(taskStates[e.status]||'To do'):e.forecast?'Forecast':e.type==='decision'||e.type==='funding'?'Expected':'Scheduled'}</small></div></li>`).join('')}</ul>`:'<p class="day-preview-empty">No events scheduled for this day.</p>'}<div class="day-preview-hint">Select the day to open its agenda.</div>`;
}
function hideDayPreview(){clearTimeout(dayPreviewTimer);dayPreviewAnchor?.removeAttribute('aria-describedby');dayPreviewAnchor=null;document.querySelector('#calendar-day-preview')?.remove();}
function showDayPreview(anchor){
 if(dayPreviewAnchor===anchor){clearTimeout(dayPreviewTimer);return;}
 hideDayPreview();if(!anchor?.isConnected)return;
 dayPreviewAnchor=anchor;const panel=document.createElement('div');panel.id='calendar-day-preview';panel.className='calendar-day-preview';panel.setAttribute('role','tooltip');panel.innerHTML=dayPreviewHTML(anchor.dataset.date);document.body.append(panel);anchor.setAttribute('aria-describedby',panel.id);
 const rect=anchor.getBoundingClientRect(),width=panel.offsetWidth,height=panel.offsetHeight;
 panel.style.left=Math.max(12,Math.min(window.innerWidth-width-12,rect.left+rect.width/2-width/2))+'px';
 const below=rect.bottom+8;panel.style.top=Math.max(12,below+height<=window.innerHeight-12?below:rect.top-height-8)+'px';
}
function previewTarget(target){return target?.closest?.('.calday,.weekday');}
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const anchor=previewTarget(e.target);if(anchor)showDayPreview(anchor);else if(e.target.closest?.('#calendar-day-preview'))clearTimeout(dayPreviewTimer);});
document.addEventListener('pointerout',e=>{if(previewTarget(e.target)||e.target.closest?.('#calendar-day-preview')){if(e.relatedTarget?.closest?.('#calendar-day-preview')||previewTarget(e.relatedTarget)===dayPreviewAnchor)return;clearTimeout(dayPreviewTimer);dayPreviewTimer=setTimeout(hideDayPreview,140);}});
document.addEventListener('focusin',e=>{const anchor=previewTarget(e.target);if(anchor&&anchor.matches(':focus-visible'))showDayPreview(anchor);});
document.addEventListener('focusout',e=>{if(previewTarget(e.target))hideDayPreview();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dayPreviewAnchor){e.stopImmediatePropagation();hideDayPreview();}},true);
window.addEventListener('resize',hideDayPreview);window.addEventListener('scroll',e=>{if(!e.target?.closest?.('#calendar-day-preview'))hideDayPreview();},true);
function startCalendarClock(){
 let previous=pacificDate();
 const tick=()=>{const now=pacificDate();if(now===previous)return;if(document.hidden||document.querySelector('#detail')?.open||document.activeElement?.matches('input,textarea,select,[contenteditable]'))return;
 if(selectedDate===previous){if(year===Number(previous.slice(0,4))&&month===Number(previous.slice(5,7))-1){year=Number(now.slice(0,4));month=Number(now.slice(5,7))-1;}selectedDate=now;}
 if(timelineStart===weekStart(previous))timelineStart=weekStart(now);previous=now;
 if(['today','calendar','timeline'].includes(route()))render();else refreshNotificationBell();};
 window.setInterval(tick,30000);window.addEventListener('focus',tick);document.addEventListener('visibilitychange',tick);
}


function applicationSidebar(d){
 const c=caseInfo(caseIdFor(d));
 const taskLinks=c?.tasks.map(t=>'<a class="reference-file" href="#tasks/'+esc(t.id)+'">'+esc(t.title)+' · '+esc(ownerName(t.owner))+'</a>').join('');
 const a=d.applicationDraft;
 const citations=a.sections.flatMap((s,i)=>[
   ...(s.verifiedQuestion && s.question_quote ? [{source:s.questionSourceId,quote:s.question_quote,label:'Criterion',question:true}] : []),
   ...s.evidence.map((e,index)=>({source:e.source_id,quote:e.quote,label:'Evidence',index}))
 ].map(c=>({...c,section:s.id,number:i+1})));
 const eligibility=(a.fit.citations||[]).map((c,i)=>`<button type="button" class="source-result" data-fit-citation="${i}"><small>Eligibility</small><strong>${esc(c.check)}</strong><span>${esc(c.quote)}</span></button>`).join('');
 const rows=eligibility+citations.map(c=>`<button type="button" class="source-result" data-section="${esc(c.section)}" ${c.question?'data-question-source="'+esc(c.source||'')+'"':'data-evidence-index="'+c.index+'"'}><small>${c.label} · Answer ${c.number}</small><strong>${esc(c.quote)}</strong><span>${esc(a.sources.find(x=>x.id===c.source)?.name||'Funder’s questions')}</span></button>`).join('');
 const trace=(d.retrievedReferences||[]).map(r=>`<li>${/^https:\/\//i.test(r.url)?'<a target="_blank" rel="noopener noreferrer" href="'+esc(r.url)+'">'+esc(r.name)+'</a>':esc(r.name)} <small>${esc(r.status.replace(/_/g,' '))}</small></li>`).join('');
 return `<aside class="studio-companion application-sidebar"><div class="source-index"><header><span class="application-eyebrow">RESEARCH</span><h2>Sources &amp; criteria</h2></header><input ${rows?'':'hidden'} type="search" aria-label="Find citations" placeholder="Find a criterion or passage…"><div class="source-results">${rows}</div><p class="source-empty" ${rows?'hidden':''}>${rows?'No matching citations.':''}</p>${d.referenceSource?`<a class="reference-file" data-open-support href="#studio/${esc(d.referenceSource.id)}">Open ${esc(d.referenceSource.name)} <i class=direction-arrow aria-hidden=true></i></a>`:''}${/^https?:\/\//i.test(a.grant?.url||'')?`<a class="reference-file" href="${esc(a.grant.url)}" target="_blank" rel="noopener noreferrer">Read funder notice <i class=direction-arrow aria-hidden=true></i></a>`:''}<details><summary>Source activity</summary><ul>${trace||a.sources.map(x=>'<li>'+esc(x.name)+' <small>'+(x.text?'Saved text':'Reference only')+'</small></li>').join('')}</ul>${d.retrievalCheckedAt?'<p>Last checked '+esc(new Date(d.retrievalCheckedAt).toLocaleString())+'</p>':''}</details>${taskLinks?'<details><summary>Assigned tasks ('+c.tasks.length+')</summary>'+taskLinks+'</details>':''}<details><summary>Sections</summary><nav>${a.sections.map((s,i)=>'<a href="#application-'+esc(s.id)+'" data-action="application-jump" data-id="'+esc(s.id)+'">'+(i+1)+'. '+esc(s.question)+'</a>').join('')}</nav></details><button class="btn" data-action="document-ask" data-id="${esc(d.id)}">Ask Beedy about this draft</button></div></aside>`;
}
document.addEventListener('input',event=>{
 if(!event.target.matches('.source-index input'))return;
 const panel=event.target.closest('.source-index'), query=event.target.value.trim().toLowerCase();
 const rows=[...panel.querySelectorAll('.source-result')];
 for(const row of rows)row.hidden=!row.textContent.toLowerCase().includes(query);
 panel.querySelector('.source-empty').hidden=rows.some(row=>!row.hidden);
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-action="application-jump"]');if(!b)return;e.preventDefault();if(studioTab!=='application'){studioTab='application';render();}document.getElementById('application-'+b.dataset.id)?.scrollIntoView({block:'start',behavior:'smooth'});});

document.addEventListener('click',e=>{const b=e.target.closest('[data-action="chat-application-start"]');if(!b)return;const a=state.chat.flatMap(m=>m.applicationActions||[]).find(a=>a.id===b.dataset.id);if(a)startOpportunityDraft(a.grant,a.documentId||'',a.id);});
async function saveApplicationDraft(application,{source=null,template=null,references=[],originals={},checkedAt=null,legacyCase=null,draftActivity=null,recordId=null}={}){
 const text=applicationText(application),original=await newDraftDocx(text),now=new Date().toISOString();
 const doc={id:legacyCase?'case-draft-'+legacyCase:recordId||crypto.randomUUID(),legacyCase,draftActivity,name:(application.title||'Application').replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').slice(0,100)+' — application.docx',type:original.type,size:original.size,text,original,createdAt:now,updatedAt:now,extractionVersion:2,draft:{text:'',fields:{}},application:'',starred:true,applicationDraft:application,opportunity:application.grant||null,citationOriginals:originals,retrievalCheckedAt:checkedAt,retrievedReferences:references,applicationTemplate:template?{id:template.id,name:template.name}:null,referenceSource:source?{id:source.id,name:source.name,text:source.text.slice(0,60000)}:null};
 if(legacyCase||recordId){
  await createSampleIfMissing(doc);studioDocuments=await allDocuments();
  const saved=studioDoc(doc.id);if(saved)return saved;
  if(!recordId)throw new Error('Could not reopen the saved application.');
  doc.id=crypto.randomUUID();
 }
 await putDocument(doc);studioDocuments.unshift(doc);return doc;
}
function openApplicationDraft(doc,existing=false){studioTab='application';pinnedDocumentId=doc.id;excludedDocumentId=null;go('studio/'+doc.id);render();toast(existing?'Opened your saved application.':'Draft saved. Track its progress in Applications.');}
function savedDraftContext(grant,source,existing){
 const projectId=existing?.applicationDraft?.projectId||(source?documentProject(source):null);
 const facts=(profileMemory?.facts||[]).filter(f=>f.scope==='organisation'||(projectId&&f.projectId===projectId));
 return {grant,organisation:organisationProfile?.name||state.org,mission:organisationProfile?.mission||state.mission,
  programmes:organisationProfile?.programmes||[],source,projectId,facts};
}
async function repairEmptyDrafts(){
 for(const d of [...studioDocuments]){
  const a=d.applicationDraft;
  if(!a||d.submissionCopy||!['draft','review'].includes(d.trackingStage||'draft')||!a.grant||a.sections.map(s=>s.question).join('|')!=='Project summary|Community need|Approach and outcomes|Budget narrative'||!a.sections.every(s=>!s.answer.trim()&&s.status==='draft')||a.preparation)continue;
  const grant={...a.grant,researchId:a.researchId},source=studioDoc(d.referenceSource?.id)||d.referenceSource;
  const context=savedDraftContext(grant,source,d);
  if(a.organisation!==context.organisation)continue;
  const draft=sourceBasedDraft(context);
  await saveStudioDocument({...d,applicationDraft:draft,text:applicationText(draft)});
 }
}
async function draftFromOpportunity(grant,sourceId='',replaceDoc=null){
 if(applicationGenerating||agentBusy){toast('Beedy is already working.');return;}
 applicationGenerating=true;const controller=new AbortController();
 const selected=studioDoc(sourceId),source=selected?.importedGrantId?studioDoc(selected.referenceSource?.id):selected?.applicationDraft?null:selected;
 closeDialog();
 const run=startRun(grant.name,{split:true,cancel:()=>controller.abort()});
 advanceRun(run,'Load organisation context',source?.name||state.org);
 try{
 if(!organisationProfile)await loadOrganisationProfile();
 if(controller.signal.aborted)throw new DOMException('Cancelled','AbortError');
 const context=savedDraftContext(grant,source,replaceDoc);
 const signal=controller.signal;
 const configResponse=await fetch('/api/beedy/status',{signal,cache:'no-store'});
 if(!configResponse.ok)throw new Error('Could not check the drafting connection.');
 const config=await configResponse.json();
 let application,material={originals:{},sourceReferences:[]},checkedAt=null;
 if(!config.configured){
  if(replaceDoc)throw new Error('Live drafting is unavailable until the workspace AI connection is configured.');
  advanceRun(run,'Assemble a draft from saved sources',context.organisation);
  application=sourceBasedDraft(context);
 }else{
  const federalId=String(grant.id||grant.researchId||'').match(/^(?:pharos-grants_gov\/)?(\d+)$/)?.[1];
  const applicationRequest={mission:context.mission||'',programme:context.facts.map(f=>f.question+'\n'+f.answer).join('\n\n').slice(0,12000),projectId:context.projectId||undefined};
  if(federalId){
   advanceRun(run,'Retrieve application materials',grant.name);
   applicationRequest.grantId=federalId;
   const response=await fetch('/api/grants/'+federalId+'/materials',{signal:AbortSignal.any([signal,AbortSignal.timeout(65000)])});
   const packet=await response.json();if(!response.ok)throw new Error(packet.error||'Could not retrieve grant materials.');
   advanceRun(run,'Read the funder’s requirements',grant.name);
   material=await readOpportunityMaterials(packet,readDocumentFile,{signal,onProgress:text=>{run.steps.at(-1).detail=text;updateActivity();}});checkedAt=packet.checkedAt;
   Object.assign(applicationRequest,{retrievedSources:material.retrievedSources,retrievalWarnings:material.retrievalWarnings});
  }else{applicationRequest.researchId=grant.researchId||grant.id;}
  advanceRun(run,'Prepare drafting request',context.organisation);
  const workspace=agentSnapshot();workspace.documents=source?[documentContext(source)]:[];
  const response=await fetch('/api/beedy/chat',{method:'POST',headers:activityHeaders,body:JSON.stringify({message:'Write our grant application.',workspace,history:[],context:'Application drafting',applicationRequest}),signal:AbortSignal.any([signal,AbortSignal.timeout(180000)])});
  const result=await readBeedyResponse(response,(...event)=>advanceRun(run,...event));
  if(!response.ok||result.source!=='openai'||!result.application?.sections?.length||result.application.sections.some(s=>!s.answer?.trim()))throw new Error(result.error||'Beedy could not finish this draft. Please retry.');
  application={...result.application,grant:{...grant,...result.application.grant},researchId:grant.researchId};
 }
 signal.throwIfAborted();advanceRun(run,'Save the application in Documents',application.sections.length+' narrative sections');run.cancel=null;updateActivity();
 let doc;
 if(replaceDoc){
  const latest=studioDoc(replaceDoc.id);
  if(!latest||latest.applicationDraft!==replaceDoc.applicationDraft)throw new Error('The draft changed while Beedy was writing. Reopen the latest version.');
  doc={...latest,draftActivity:completedDraftRun(run),applicationDraft:application,text:applicationText(application),citationOriginals:material.originals,retrievedReferences:material.sourceReferences,retrievalCheckedAt:checkedAt};
  if(!await saveStudioDocument(doc))throw new Error('Could not save the updated draft.');
 }else{doc=await saveApplicationDraft(application,{source,references:material.sourceReferences,originals:material.originals,checkedAt,draftActivity:completedDraftRun(run)});}
 finishRun(run,'',doc);openApplicationDraft(doc);
 }catch(error){
 finishRun(run,controller.signal.aborted?'Draft cancelled.':error.message);
 if(controller.signal.aborted){toast('Draft cancelled.');return;}
 showDialog('<h2 id="dialog-title">Drafting unavailable</h2>',`<p role="alert">${esc(error.name==='TimeoutError'?'Reading the application took too long. Please try again.':error.message)}</p><p>Your saved documents are unchanged.</p><div class="dialog-actions"><button class="btn primary" data-action="opportunity-draft-retry">Try again</button><a class="btn" href="${esc(grant.url)}" target="_blank" rel="noopener noreferrer">Open official notice <i class=direction-arrow aria-hidden=true></i></a></div>`);
 $('#detail').querySelector('[data-action="opportunity-draft-retry"]').addEventListener('click',()=>void draftFromOpportunity(grant,sourceId,replaceDoc),{once:true});
 }finally{applicationGenerating=false;refreshChat();}
}



async function refreshProfileMemory(){try{const r=await fetch('/api/knowledge',{cache:'no-store'});const data=await r.json();if(!r.ok)throw new Error(data.error);profileMemory=data;return data;}catch(error){profileMemory=null;throw error;}}
async function persistProfileMemory(value){const r=await fetch('/api/knowledge',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(value)});const data=await r.json();if(!r.ok)throw new Error(data.error||'Could not save details.');profileMemory=data;return data;}

document.addEventListener('submit',async e=>{
 if(e.target.id!=='draft-details-form')return;e.preventDefault();const form=e.target,d=studioDoc(form.dataset.document);if(!d?.applicationDraft||!profileMemory)return;
 if(!Array.from(new FormData(form)).some(([k,v])=>k.startsWith('answer-')&&String(v).trim())){form.querySelector('.memory-status').textContent='Add a confirmed detail to revise this draft.';return;}
 const intent=e.submitter?.value||'save',status=form.querySelector('.memory-status'),buttons=form.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
 try{const {knowledge,projectId}=collectMemoryAnswers(profileMemory,d.applicationDraft,new FormData(form));status.textContent='Saving your details…';await persistProfileMemory(knowledge);
 let current=studioDoc(d.id),application={...current.applicationDraft,projectId};if(!await saveStudioDocument({...current,applicationDraft:application}))throw new Error('Your profile is saved, but this draft could not be saved on this device.');
 if(intent==='save'){status.textContent='Saved to your nonprofit profile.';render();toast('Details saved to your nonprofit profile.');return;}
 status.textContent='Saved. Beedy is filling in the unanswered sections…';const workspace=agentSnapshot();workspace.documents=[];
 const r=await fetch('/api/beedy/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Use our confirmed project details to complete the missing application answers.',context:'Application drafting',history:[],workspace,applicationCompletion:{projectId,sections:application.sections}}),signal:AbortSignal.timeout(180000)});const result=await r.json();if(!r.ok)throw new Error(result.error||'Could not update the draft.');
 current=studioDoc(d.id);application={...current.applicationDraft,proposedUpdates:result.updates};if(!await saveStudioDocument({...current,applicationDraft:application}))throw new Error('Could not save the proposed revision.');render();toast(result.updates.length?'Updated answers are ready for your review.':'Your details are saved. No additional answers could be completed yet.');
 }catch(error){status.textContent=error.message;status.setAttribute('role','alert');}finally{buttons.forEach(b=>b.disabled=false);}
});
document.addEventListener('change',e=>{if(e.target.matches('#draft-details-form [name="projectId"]')){const form=e.target.form;if(form.dataset.dirty==='true'&&!confirm('Switch projects and replace these unsaved answers with that project’s saved details?')){e.target.value=form.dataset.project||'';return;}form.dataset.dirty='false';form.dataset.project=e.target.value;const p=profileMemory?.projects.find(p=>p.id===e.target.value);form.querySelector('[name="projectName"]').disabled=!!p;const d=studioDoc(form.dataset.document);if(!d)return;const questions=missingQuestionsForForm(d);questions.forEach((q,i)=>{const f=profileMemory.facts.find(f=>f.question.toLowerCase()===q.toLowerCase()&&(f.scope==='organisation'||f.projectId===p?.id));form.elements['answer-'+i].value=f?.answer||'';form.elements['scope-'+i].value=f?.scope||'project';});}});
document.addEventListener('input',e=>{if(e.target.closest('#draft-details-form'))e.target.closest('form').dataset.dirty='true';});
function missingQuestionsForForm(d){return missingQuestions(d.applicationDraft);}

document.addEventListener('click',async e=>{const b=e.target.closest('[data-action]');if(!b)return;const action=b.dataset.action;if(!action.startsWith('memory-'))return;
 try{if(action==='memory-reload'){await refreshProfileMemory();render();return;}
 if(['memory-apply','memory-discard'].includes(action)){const d=studioDoc(b.dataset.id);if(!d)return;const application=action==='memory-apply'?applyRememberedUpdates(d.applicationDraft):{...d.applicationDraft,proposedUpdates:[]};if(await saveStudioDocument({...d,applicationDraft:application,text:applicationText(application)})){render();toast(action==='memory-apply'?'Updated answers saved. Review and approve when ready.':'Kept your current draft. Saved profile details are retained.');}return;}
 const fact=profileMemory?.facts.find(f=>f.id===b.dataset.id);if(!fact)return;
 if(action==='memory-remove'){const next=structuredClone(profileMemory);next.facts=next.facts.filter(f=>f.id!==fact.id);await persistProfileMemory(next);render();toast('Removed from saved details. Existing drafts are unchanged.');}
 if(action==='memory-edit'){showDialog('<h2 id="dialog-title">Edit saved answer</h2>',`<form id="memory-edit-form" data-id="${esc(fact.id)}"><label class="field">${esc(fact.question)}<textarea name="answer" required rows="5" maxlength="6000">${esc(fact.answer)}</textarea></label><p>Changes will be used in future drafting. Existing application answers stay unchanged.</p><button class="btn primary">Save answer</button><p role="status"></p></form>`);}
 }catch(error){toast(error.message);}
});
document.addEventListener('submit',async e=>{if(e.target.id!=='memory-edit-form')return;e.preventDefault();try{const next=structuredClone(profileMemory),fact=next.facts.find(f=>f.id===e.target.dataset.id);fact.answer=new FormData(e.target).get('answer').trim();await persistProfileMemory(next);$('#detail').close();render();toast('Saved answer updated.');}catch(error){e.target.querySelector('[role="status"]').textContent=error.message;}});
function updateCloudStatus(message){
 cloudMessage=message;
 const status=document.querySelector('[data-storage-status]'),attention=document.querySelector('.sync-attention');
 if(status)status.textContent=message;
 if(attention){attention.hidden=!syncNeedsAttention(message);attention.title=message;}
}
async function initSharedStorage(){if(cloudInitPromise)return cloudInitPromise;cloudInitPromise=(async()=>{
 try{
  const original=localStorage.getItem('centring-lantern-local-v1');legacyWorkspace=original?JSON.parse(original):structuredClone(state);
  if(!original)localStorage.setItem('centring-lantern-local-v1',JSON.stringify(legacyWorkspace));
  sharedWorkspace=createSharedWorkspace({getState:()=>state,apply:data=>{state=adoptUpbringContext({...state,awardBooks:{},...data,...(organisationProfile?{org:organisationProfile.name,mission:organisationProfile.mission}:{})});localStorage.setItem('centring-lantern-workspace-v1',JSON.stringify(state));},status:updateCloudStatus});
  await sharedWorkspace.start();if(sharedWorkspace.revision&&!sharedWorkspace.conflicts.length)await sharedWorkspace.flush();setInterval(()=>sharedWorkspace?.check(),20000);render();
 }catch(error){updateCloudStatus('Cloud unavailable; local copy kept');cloudInitPromise=null;throw error;}
})();return cloudInitPromise;}
window.addEventListener('cloud-status',e=>updateCloudStatus(e.detail));
window.addEventListener('online',()=>sharedWorkspace?.flush());
window.addEventListener('beforeunload',e=>{if(sharedWorkspace?.pending){e.preventDefault();e.returnValue='';}});
async function cloudSettings(){
 const docs=await localDocuments();const local=docs.filter(d=>!d._cloudOwner),pending=docs.filter(d=>d._cloudOwner===cloudAccount()&&d._cloudPending);
 showDialog('<h2 id="dialog-title">Shared workspace</h2>',`<p class="cloud-summary">${esc(cloudMessage)}</p><p>Everyone using this workspace sign-in can open the same saved documents, applications, tasks, and discussions. Your Beedy chat and personal photo stay on this device.</p><div class="cloud-actions"><button class="btn primary" data-action="cloud-refresh">Sync and refresh</button><button class="btn" data-action="cloud-export">Download backup</button></div><h3>Work saved on this device</h3><p>${local.length} documents are waiting to be uploaded. Importing keeps existing shared records and adds missing records from this device.</p><button class="btn" data-action="cloud-import">Upload this device’s work</button>${pending.length?`<h3>${pending.length} documents need syncing</h3><p>If someone has edited the same document, save your local edits as separate copies to keep both versions.</p><button class="btn" data-action="cloud-recover">Save local edits as copies</button>`:''}${sharedWorkspace?.conflicts.length?`<h3>Conflicting workspace changes</h3><p>${esc(sharedWorkspace.conflicts.join(', '))}</p><p>Download a backup first, then load the team’s version. Your backup retains your local changes for comparison.</p><button class="btn" data-action="cloud-use-team">Back up my changes and load team version</button>`:''}<p class="small muted">Earlier saved file versions are retained for recovery. This is a shared sign-in workspace; individual member accounts and permissions are not configured yet.</p>`);
}
async function exportCloudBackup(){
 const encode=async value=>{if(value instanceof Blob){const bytes=new Uint8Array(await value.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));return {fileBase64:btoa(binary),type:value.type};}if(Array.isArray(value))return Promise.all(value.map(encode));if(value&&typeof value==='object'){const out={};for(const [k,v]of Object.entries(value))out[k]=await encode(v);return out;}return value;};
 let knowledge=profileMemory,knowledgeStatus=knowledge?'cached':'unavailable';
 if(cloudAccount()){
  try{knowledge=await refreshProfileMemory();knowledgeStatus='current';}
  catch{/* An offline export can still recover the last loaded project details. */}
 }
 const backup=await encode({format:'centring-backup-v1',exportedAt:new Date().toISOString(),workspace:state,legacyWorkspace,organisationProfile,knowledge,knowledgeStatus,documents:(await localDocuments()).filter(d=>!d._cloudOwner||d._cloudOwner===cloudAccount())});download('Centring-workspace-backup.json',JSON.stringify(backup),'application/json');
}
document.addEventListener('click',async e=>{const action=e.target.closest('[data-action]')?.dataset.action;if(!action?.startsWith('cloud-'))return;const button=e.target.closest('button');if(button)button.disabled=true;try{
 if(action==='cloud-settings'){$('.account-menu')?.removeAttribute('open');await cloudSettings();return;}
 if(action==='cloud-export'){await exportCloudBackup();return;}
 if(!sharedWorkspace?.ready)await initSharedStorage();
 if(action==='cloud-import'){await migrateLocalDocuments();state={...state,...adoptUpbringContext(importMissing(sharedPart(state),sharedPart(legacyWorkspace||{})))};persist();await sharedWorkspace.flush();}
 if(action==='cloud-recover')await saveConflictedDocumentsAsCopies();
 if(action==='cloud-use-team'){await exportCloudBackup();await sharedWorkspace.useCloud();}
 if(action==='cloud-refresh'){await retryLocalDocuments();await sharedWorkspace.refresh();}
 studioDocuments=await allDocuments();closeDialog();render();toast(cloudMessage);
 }catch(error){toast(error.message);}finally{if(button)button.disabled=false;}});

document.addEventListener('click', event => {
  const marker = event.target.closest('[data-question-source], [data-evidence-index], [data-fit-citation]');
  if (!marker) return;
  const draft = studioDoc()?.applicationDraft;
  const section = draft?.sections.find(item => item.id === marker.dataset.section || 'application-' + item.id === marker.closest('.application-answer')?.id);
  const sidebar = document.querySelector('.application-sidebar');
  const fitCitation=draft?.fit.citations?.[marker.dataset.fitCitation];
  if ((!section && !fitCitation) || !sidebar) return;
  const evidence = fitCitation || section?.evidence?.[marker.dataset.evidenceIndex];
  const doc = studioDoc();
  const linkedFile = id => id==='support'?studioDoc(doc.referenceSource?.id || '__missing'):id==='application'?studioDoc(doc.applicationTemplate?.id || '__missing'):null;
  const sourceId = marker.dataset.questionSource || evidence?.source_id;
  const source = draft.sources.find(item => item.id === sourceId) || (!sourceId && draft.sources.find(item=>['application','notice'].includes(item.role) && (item.text || linkedFile(item.id)?.text || '').includes(section.question_quote)));
  if (!source) {toast('The source for this older quotation is unavailable.');return;}
  document.querySelectorAll('.source-marker[aria-pressed]').forEach(b=>b.removeAttribute('aria-pressed'));
  marker.setAttribute('aria-pressed','true');
  sidebar.querySelector('.citation-reader')?.remove();
  const reader = document.createElement('section');
  reader.className = 'citation-reader';
  reader.setAttribute('aria-labelledby', 'citation-title');
  const quote=evidence?.quote || section?.question_quote;
  const linked=linkedFile(source.id);
  const original=doc.citationOriginals?.[source.id] || linked?.original;
  reader.innerHTML = citationPanel({...source,text:source.text || linked?.text || (source.id==='support'?doc.referenceSource?.text:'')}, quote);
  sidebar.append(reader);
  if(marker.dataset.section && studioTab==='application')document.getElementById('application-'+section.id)?.scrollIntoView({block:'nearest'});
  showOriginal(reader,original,linked?.name||source.name,quote).catch(()=>{const note=reader.querySelector('.source-location');if(note)note.textContent='Original preview unavailable · saved text below';});
  const close = reader.querySelector('button');
  close.onclick = () => {reader.remove(); marker.removeAttribute('aria-pressed'); marker.focus();};
  reader.onkeydown = e => {if(e.key === 'Escape') close.click();};
  close.focus({preventScroll:true});
  const body = reader.querySelector('.citation-body');
  const highlight = body.querySelector('mark');
  if (highlight) body.scrollTop += highlight.getBoundingClientRect().top - body.getBoundingClientRect().top - 70;
  if (getComputedStyle(sidebar.parentElement).display==='flex' || matchMedia('(max-width:1000px)').matches) reader.scrollIntoView({block:'center'});
});

installPractice(showDialog);
removeRetiredClientBrief().catch(()=>{});
startAwardActions();
startCalendarClock();render();checkAgentConnection();initStudio();loadOrganisationProfile();
