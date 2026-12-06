const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../progress.js'),'utf8');
function setup(storage){
  const messages=[]; let renders=0;
  const ctx=vm.createContext({localStorage:storage,authMessage:m=>messages.push(m),renderStudentDashboard:()=>renders++});
  ctx.window=ctx;
  vm.runInContext(source,ctx);
  return {ctx,messages,renders:()=>renders};
}
test('guest progress preserves existing storage key',async()=>{
  const data=new Map();
  const {ctx,renders}=setup({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)});
  assert.equal(await ctx.saveSamboProgress('judge',1306),true);
  assert.equal(data.get('sambo-demo-judge-1306'),'done');
  assert.equal(ctx.progressDone('judge',1306),true);
  assert.equal(renders(),1);
});
test('blocked guest storage read does not crash',()=>{
  const {ctx}=setup({getItem(){throw Error('SecurityError')}});
  assert.equal(ctx.progressDone('judge',1306),false);
  assert.equal(ctx.samboJudgeHistoricalCompletions(1306).length,0);
});
test('quota failure returns false and reports failure',async()=>{
  const {ctx,messages,renders}=setup({setItem(){throw Error('QuotaExceededError')}});
  assert.equal(await ctx.saveSamboProgress('athlete',1),false);
  assert.equal(messages.length,1);
  assert.equal(renders(),0);
});
