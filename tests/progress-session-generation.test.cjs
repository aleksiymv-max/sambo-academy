// Run: node --test tests/progress-session-generation.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','progress.js'),'utf8');
function setup(){
 let resolve,reject,renders=0;
 const messages=[];
 const pending=new Promise((a,b)=>{resolve=a;reject=b;});
 const ctx={renderStudentDashboard:()=>renders++,authMessage:m=>messages.push(m),
 samboAuthClient:{from:()=>({upsert:()=>pending,select:()=>({eq:async()=>({data:[],error:null})})})}};
 ctx.window=ctx;
 vm.createContext(ctx);vm.runInContext(source,ctx);
 return {ctx,resolve,reject,messages,renders:()=>renders};
}
for(const [name,next] of [['relogin same account',{id:'a'}],['different account',{id:'b'}],['logout',null]]){
 for(const failure of [false,true]){
 test(name+' ignores stale '+(failure?'error':'success'),async()=>{
 const s=setup();await s.ctx.loadSamboProgress({id:'a'});
 const save=s.ctx.saveSamboProgress('judge',2201);
 if(name==='relogin same account')await s.ctx.loadSamboProgress(null);
 await s.ctx.loadSamboProgress(next);
 const before=s.renders();
 if(failure)s.reject(new Error('offline'));else s.resolve({error:null});
 assert.equal(await save,false);
 assert.equal(s.ctx.samboProgress.completed.size,0);
 assert.equal(s.messages.length,0);
 assert.equal(s.renders(),before);
 });
 }
}
test('current session saves normally',async()=>{
 const s=setup();await s.ctx.loadSamboProgress({id:'a'});
 const save=s.ctx.saveSamboProgress('judge',2201);s.resolve({error:null});
 assert.equal(await save,true);assert.equal(s.ctx.progressDone('judge',2201),true);
});
test('current session reports save failure',async()=>{
 const s=setup();await s.ctx.loadSamboProgress({id:'a'});
 const save=s.ctx.saveSamboProgress('judge',2201);s.reject(new Error('offline'));
 assert.equal(await save,false);assert.equal(s.messages.length,1);
});

test('same-account refresh does not invalidate pending save',async()=>{
 const s=setup();await s.ctx.loadSamboProgress({id:'a'});
 const save=s.ctx.saveSamboProgress('judge',2201);
 await s.ctx.loadSamboProgress({id:'a'});s.resolve({error:null});
 assert.equal(await save,true);assert.equal(s.ctx.progressDone('judge',2201),true);
});
