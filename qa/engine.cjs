const vm=require('node:vm'),fs=require('fs')
module.exports=(file,raw=false,seed={})=>{
let source=fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0]
if(!raw)source=source.replace(/[a-zA-Z0-9+/=]{300,}/g,'_')
let db={...seed},D={},timers={},ctx=vm.createContext({btoa,document:{getElementById:k=>D[k]??={style:{}},body:{insertAdjacentHTML(){}},addEventListener(){}},localStorage:{setItem:(k,v)=>db[k]=v,getItem:k=>db[k]??null,removeItem:k=>delete db[k]},alert:()=>{},confirm:()=>true,setInterval:(f,m)=>timers[m]=f,console,setTimeout:()=>{},addEventListener(){}})
let run=s=>vm.runInContext(s,ctx);run(source);return {run,db,D,timers,ctx}
}
