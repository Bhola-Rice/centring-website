import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {opportunityKey,preparingStage} from '../web/application-record.mjs';

const source=readFileSync(new URL('../web/app.js',import.meta.url),'utf8');
const handler=source.slice(source.indexOf('let openingApplication='),source.indexOf('function startApplicationForm'));
test('setup carries the attached form into one fresh editable draft and resumes saved work',async()=>{
 const form={id:'form',name:'Opportunity.docx',text:'Describe your project.'};
 const docs=[form],opened=[];
 const context=vm.createContext({
  crypto,TextEncoder,studioLoaded:true,allDocuments:async()=>docs,studioDoc:id=>docs.find(d=>d.id===id),
  state:{org:'Example',applications:{}},opportunityKey,preparingStage,caseIdFor:d=>d.id,
  caseInfo:id=>({id,doc:docs.find(d=>d.id===id),stage:'draft'}),
  closeDialog(){},openApplicationDraft:d=>opened.push(d),openCaseDraft:c=>opened.push(c.doc),
  saveApplicationDraft:async(applicationDraft,{template,recordId})=>{
   const doc={id:recordId,applicationDraft,applicationTemplate:template};
   docs.push(doc);return doc;
  },toast:message=>assert.fail(message)
 });
 vm.runInContext(handler,context);
 await context.startOpportunityDraft(null,form.id,'card-1');
 const draft=opened[0];assert.equal(draft.applicationTemplate.id,form.id);
 assert.ok(draft.applicationDraft.sections.every(s=>s.answer===''));
 draft.applicationDraft.sections[0].answer='Saved team wording';
 await context.startOpportunityDraft(null,form.id,'card-2');
 await context.startOpportunityDraft(null,draft.id,'card-3');
 assert.equal(docs.length,2);assert.equal(opened[1],draft);assert.equal(opened[2],draft);
 assert.equal(draft.applicationDraft.sections[0].answer,'Saved team wording');
 assert.equal(form.text,'Describe your project.');
});

test('an empty editor link resumes written work only for the same active grant and project',()=>{
 const notice={url:'https://www.grants.gov/search-results-detail/362352'};
 const key=opportunityKey({...notice,researchId:'catalog-entry'});
 assert.equal(key,opportunityKey({id:'362352'}));
 const blank={id:'blank',project:'p',stage:'draft',key,applicationDraft:{preparation:'fresh',sections:[{answer:' ' }]}};
 const written={...blank,id:'saved',applicationDraft:{sections:[{answer:'Team wording'}]}};
 const docs=[blank];
 let target='';
 const context=vm.createContext({route:()=> 'studio/blank',studioDocuments:docs,studioDoc:id=>docs.find(d=>d.id===id),
  caseInfo:id=>docs.find(d=>d.id===id),caseIdFor:d=>d.id,documentProject:d=>d.project,preparingStage,
  pinnedDocumentId:null,history:{replaceState:(_state,_title,url)=>{target=url;}}});
 vm.runInContext(source.slice(source.indexOf('function resumeWrittenDraft'),source.indexOf('function caseFiles')),context);
 for(const change of [{project:'other'},{stage:'submitted'},{key:'other'},{}]){
  docs[1]={...written,...change};target='';context.resumeWrittenDraft();
  assert.equal(target,Object.keys(change).length?'':'#studio/saved');
 }
 docs.pop();target='';context.resumeWrittenDraft();assert.equal(target,'');
});
