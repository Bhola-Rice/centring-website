import test from 'node:test';
import assert from 'node:assert/strict';
import {documentSheet} from '../web/application-record.mjs';
import {applicationText} from '../web/application-draft.mjs';
import {reviewNarrative} from '../web/narrative-review.mjs';
test('full reader keeps complete prose, relocates unfinished sentences, and discloses source passages',()=>{
 const copy={title:'Grant',sections:[{question:'Purpose',answer:'We serve families. We will work with [Confirm partner]. Families can request referrals.'},{question:'Need',answer:'Community need.'},{question:'Budget',answer:'Budget detail.'}]};
 const draft={...copy,sources:[{id:'a',name:'Brief'}],sections:copy.sections.map(s=>({...s,missing:['Which partner?'],evidence:[{source_id:'a',quote:'<Team record>'}]}))};
 const html=documentSheet(copy,{label:'Draft',draft});
 assert.match(html,/Budget detail/);assert.match(html,/We serve families. Families can request referrals./);
 assert.match(html,/<blockquote>We will work with \[Confirm partner\].<\/blockquote>/);
 assert.match(html,/&lt;Team record&gt;/);assert.match(html,/Which partner/);
 assert.match(documentSheet(copy,{label:'Filed'}),/We serve families. We will work with \[Confirm partner\]/);
 assert.doesNotMatch(applicationText(draft,{includeReview:false}),/\[Confirm/);
 assert.equal(reviewNarrative('Reference [12] supports this.').paragraphs[0],'Reference [12] supports this.');
});
