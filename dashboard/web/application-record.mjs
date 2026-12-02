import {reviewNarrative} from './narrative-review.mjs';
const escape=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

export const preparingStage=stage=>['draft','ready','review','reviewed'].includes(stage);

export function applicationStage(doc, legacy){
 const previous=legacy?.status||doc?.trackingStage;
 const decision=(legacy?.funderDecision||doc?.funderDecision)?.outcome;
 if(previous==='received')return previous;
 if(['awarded','declined'].includes(decision))return decision;
 if(['awarded','declined'].includes(previous))return previous;
 if(legacy?.submissionCopy||doc?.submissionCopy||legacy?.submitted||previous==='submitted')return 'submitted';
 const sections=doc?.applicationDraft?.sections||[];
 if(sections.length&&sections.every(s=>s.answer?.trim()&&s.status==='approved'))return 'reviewed';
 if(previous==='review'||sections.some(s=>s.answer?.trim()&&s.status==='approved'))return 'review';
 if(sections.length&&sections.every(s=>s.answer?.trim()))return 'ready';
 return 'draft';
}

export function narrativeCopy(draft){
 return {title:draft.title,sections:draft.sections.map(({question,answer})=>({question,answer}))};
}
export function recordProgress(checks,tasks){
 const done=checks.filter(Boolean).length+tasks.filter(task=>task.done).length;
 const total=checks.length+tasks.length;
 return {value:total?Math.round(100*done/total):0,label:'Preparation',detail:done+' of '+total+' items complete'};
}
export function opportunityKey(grant){
 const portal=String(grant?.url||'').match(/^https?:\/\/(?:www\.)?grants\.gov\/search-results-detail\/(\d+)\/?(?:[?#].*)?$/i);
 if(portal)return 'federal-'+portal[1];
 const id=String(grant?.researchId||grant?.id||'');
 const federal=id.match(/^(?:pharos-grants_gov\/)?(\d+)$/);
 return federal?'federal-'+federal[1]:id;
}
export function documentSheet(copy,{label,action='',draft=null}){
 const sections=copy.sections.map((section,index)=>{
  const answer=section.answer||'';
  const reviewed=draft?reviewNarrative(answer):{paragraphs:answer.split(/\r?\n/).filter(Boolean),pending:[]};
  const original=draft?.sections[index];
  const notes=[...new Set((original?.missing||[]).filter(Boolean))];
  const evidence=(original?.evidence||[]).map(item=>{
   const source=draft.sources?.find(s=>s.id===item.source_id);
   return source&&item.quote?{name:source.name,quote:item.quote}:null;
  }).filter(Boolean);
  const requirement=original?.verifiedQuestion&&draft.sources?.find(s=>s.id===original.questionSourceId);
  const wordLimit=original?.word_limit;
  const analysis=[
   requirement&&original.question_quote?`<div><strong>Funder’s question</strong><blockquote>${escape(original.question_quote)}<cite>${escape(requirement.name)}</cite></blockquote></div>`:'',
   wordLimit?`<div><strong>Answer length</strong><p>${reviewed.paragraphs.join(' ').split(/\s+/).filter(Boolean).length} words of ${escape(wordLimit)} allowed</p></div>`:'',
   reviewed.pending.length?`<div><strong>Wording awaiting confirmation</strong>${reviewed.pending.map(item=>'<blockquote>'+escape(item.sentence)+'</blockquote>').join('')}</div>`:'',
   notes.length?`<div><strong>Open questions</strong><ul>${notes.map(n=>'<li>'+escape(n)+'</li>').join('')}</ul></div>`:'',
   evidence.length?`<div><strong>Supporting passages</strong>${evidence.map(e=>'<blockquote>'+escape(e.quote)+'<cite>'+escape(e.name)+'</cite></blockquote>').join('')}</div>`:''
  ].join('');
  return `<section class="reader-section" tabindex="-1"><h4>${escape(section.question)}</h4>${reviewed.paragraphs.map(line=>'<p>'+escape(line)+'</p>').join('')||'<p class="reader-empty">'+(reviewed.pending.length?'Wording awaits confirmation.':'No answer recorded.')+'</p>'}${analysis?'<details class="reader-notes"><summary>'+(notes.length||reviewed.pending.length?'Review notes':'Section details')+'</summary>'+analysis+'</details>':''}</section>`;
 }).join('');
 const navigation=copy.sections.length>2?`<details class="section-picker"><summary aria-label="Jump to application section"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5h2m3 0h9M3 10h2m3 0h9M3 15h2m3 0h9"/></svg>Sections<span class="section-caret" aria-hidden="true"></span></summary><nav aria-label="Document sections">${copy.sections.map((s,i)=>'<button type="button" data-reader-section="'+i+'">'+escape(s.question)+'</button>').join('')}</nav></details>`:'';
 return `<article class="case-paper"><header><span>${escape(label)}</span>${navigation}${action}</header><div class="case-paper-body"><h3>${escape(copy.title)}</h3>${sections}</div></article>`;
}
export const heritageExample={title:'Head Start Family Engagement',sections:[
 {question:'Project summary',answer:'The proposed project would help families in participating early childhood programs connect with local services.'},
 {question:'Activities and access',answer:'Family engagement staff would coordinate referrals and review follow-up needs with caregivers.'},
 {question:'Funding request',answer:'This planning scenario requests $30,000 for family engagement staff time, interpretation and transportation.'}
]};
