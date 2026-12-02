// Keep incomplete sentences intact for review. Removing just a marker could
// turn an unconfirmed plan into a factual claim.
export function reviewNarrative(text) {
 const paragraphs=[],pending=[];
 const segmenter=new Intl.Segmenter('en',{granularity:'sentence'});
 for(const paragraph of String(text||'').split(/\r?\n/)){
  const complete=[];
  for(const {segment} of segmenter.segment(paragraph)){
   const markers=[...segment.matchAll(/\[(?:confirm|add|insert|provide|describe|specify|enter|TBD|TBC|placeholder)\b[^\]\n]*\]/gi)];
   if(markers.length)pending.push({sentence:segment.trim(),fields:markers.map(m=>m[0].slice(1,-1))});
   else complete.push(segment);
  }
  if(complete.join('').trim())paragraphs.push(complete.join('').trim());
 }
 return {paragraphs,pending};
}
