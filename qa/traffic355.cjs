// Count SDK calls with a deterministic clock. No Firebase credentials or network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
async function run(old){
 const script=name=>fs.readFileSync((old?process.argv[3]:'src')+'/14-'+name+'.js','utf8')
 let now=1000,writes=0,partial=[],presence=0,intervals=[],state={}
 const S={name:'Đạo',m:1,l:1,q:0,stone:5,inventory:['x'],t:0}
 const auth={currentUser:{uid:'abc'}}
 const api={
  doc:()=>0,serverTimestamp:()=>now,deleteField:()=>null,
  runTransaction:(_,fn)=>fn({get:async()=>({exists:()=>!!writes,data:()=>state}),
   set:(_,v)=>{writes++;state=v},update:(_,p)=>{writes++;partial=Object.keys(p);for(const [k,v] of Object.entries(p))if(k.startsWith('save.')){if(v===null)delete state.save[k.slice(5)];else state.save[k.slice(5)]=v}else state[k]=v}})
 }
 const ctx=vm.createContext({DB:{},S,auto:1,crypto,Date:class extends Date{static now(){return now}},location:{protocol:'https:'},document:{addEventListener(){}},addEventListener(){},setInterval:(f,t)=>intervals.push([f,t]),localStorage:{getItem:()=>null,setItem(){},removeItem(){}},$:()=>null,navigator:{},syncLabel(){},rank352:{change(){}},authStub:auth,fsStub:api})
 const cloud=vm.runInContext(script('cloud').replace(' return {start,guest',` auth=authStub;api=fsStub;account={uid:'abc',queue:new Map(),revs:{},keys:{},signatures:{},milestones:{}}
 return {start,guest`)+ '\ncloud35',ctx)
 const save=async()=>{cloud.record(S);if(cloud.identity.sending)await cloud.identity.sending}
 await save()
 for(let i=1;i<=150;i++){
  now+=4000;S.m++;S.stone++;S.mind=i%15<3?{round:i%15+1}:null
  await save()
  for(const [fn,t] of intervals)if((i*4000)%t===0){fn();if(cloud.identity.sending)await cloud.identity.sending}
 }
 ctx.auto=0;await save()
 if(!old){
  assert.equal(writes,3)
  assert(!partial.includes('save.inventory'))
  assert.equal(JSON.parse(state.save.stone),155)
  S.at=now+1;await save();await cloud.flush();assert.equal(writes,3)
  delete S.inventory;await save();await cloud.flush();assert(!('inventory' in state.save))
 }
 const act=script('rank').split(' function activity(){')[1].split(' async function stop')[0]
 let pending
 const inc=async()=>{presence++}
 Object.assign(ctx,{state:{armed:true,connected:true,session:{},api:{update:inc,set:inc,serverTimestamp:()=>now}},render(){},F:null,skyDue:()=>false,tab:'map',clearTimeout(){pending=null},setTimeout(fn,t){pending={fn,due:now+t};return pending}})
 S.mind=null
 const activity=vm.runInContext((old?'':'function diff('+script('rank').split(' function diff(')[1].split(' // Reconcile')[0])+'function activity(){'+act+'\nactivity',ctx)
 for(let i=0;i<150;i++){ctx.F=i%2?{}:null;activity()
  const end=now+4000
  if(pending&&pending.due<=end){now=pending.due;pending.fn()}
  now=end}
 if(!old)assert(presence<=20)
 console.log(old?'35.4':'35.5',{writes:writes-(old?0:1),presence})
}
run(process.argv.includes('--legacy')).catch(e=>{console.error(e);process.exitCode=1})
