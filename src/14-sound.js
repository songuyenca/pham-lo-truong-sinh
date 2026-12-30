// Short, synthesized impact sounds. AudioContext is unlocked by a user gesture.
let audio343,muted343=false,impact343=null
try{muted343=localStorage.getItem('mute343')==='1'}catch{}
function label343(){
 const b=$('audio343')
 b.textContent=muted343?'Âm tắt':'Âm bật'
 b.setAttribute?.('aria-pressed',String(!muted343))
}
function unlock343(){
 if(muted343||!globalThis.AudioContext&&!globalThis.webkitAudioContext)return
 try{
  audio343??=new (globalThis.AudioContext||globalThis.webkitAudioContext)()
  if(audio343.state==='suspended')audio343.resume().catch(()=>{})
 }catch{}
}
function soundToggle343(){
 muted343=!muted343
 try{localStorage.setItem('mute343',muted343?'1':'0')}catch{}
 label343()
 if(!muted343){unlock343();strike343(440)}
}
function strike343(hz){
 if(!audio343||muted343||audio343.state!=='running')return
 const a=audio343,t=a.currentTime,w=a.createOscillator(),g=a.createGain()
 w.type='triangle';w.frequency.setValueAtTime(hz,t);w.frequency.exponentialRampToValueAtTime(hz*.26,t+.13)
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.085,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+.16)
 w.connect(g);g.connect(a.destination);w.start(t);w.stop(t+.17)
}
label343()
document.addEventListener('click',unlock343,true)
function combatFx(out,hit){
 if(busy||!S||S.bot||!document.createElement)return
 if(out)impact343={out,hit:0}
 if(hit)impact343={out:impact343?.out||0,hit}
}
function paintFx343(){
 if(!impact343)return
 const {out,hit}=impact343;impact343=null
 const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 for(const [qty,enemy] of [[out,true],[hit,false]]){
  if(!qty)continue
  const node=document.createElement('b')
  node.className='damage343 '+(enemy?'gold343':'red343')
  node.textContent=(enemy?'Địch −':'Bạn −')+qty
  document.body.appendChild(node)
  setTimeout(()=>node.remove(),900)
  strike343(enemy?480:136)
 }
 if(hit&&!reduced){
  $('app').querySelector?.('.hud')?.animate?.([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],150)
  if(!muted343)globalThis.navigator?.vibrate?.(25)
 }
}
