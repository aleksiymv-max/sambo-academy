// Run with node --test tests/athlete-practice-id.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const window={};
vm.runInNewContext(fs.readFileSync(path.join(root,'athlete-applied-cases.js'),'utf8'),{window});
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const id of ["weigh-in-late","weigh-in-documents","bout-rights","mat-duties"]){
 test('stable practice '+id,()=>{
  assert.equal(html.split("appliedCaseId:'"+id+"'").length,2);
  const card=window.samboAthleteAppliedCaseCard;
  assert.ok(card({appliedCaseId:id,title:'Renamed lesson'},'athlete').includes('data-case-id="'+id+'"'));
  assert.equal(card({appliedCaseId:id},'judge'),'');
 });
}
test('unknown or absent ID does not select a practice by title',()=>{
 const card=window.samboAthleteAppliedCaseCard;
 const title=Object.keys(window.samboAthleteAppliedCases)[0];
 assert.equal(card({title},'athlete'),'');
 assert.equal(card({title,appliedCaseId:'unknown'},'athlete'),'');
});
