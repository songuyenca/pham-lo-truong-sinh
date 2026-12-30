const assert=require('node:assert/strict')
const {run}=require('./engine.cjs')(process.argv[2],true)
run("S=fresh('An',0,0,EL.slice());S.npc=[];S.hp=hpMax();draw();const panel342={open:false,lastElementChild:{childElementCount:0,innerHTML:''}}")
const yes=s=>assert(run(s),s)
yes("bag().includes('showCatalog342(this)')")
const before=run('JSON.stringify(S)')
run('showCatalog342(panel342)')
yes("!panel342.lastElementChild.innerHTML")
run('panel342.open=true;showCatalog342(panel342)')
const links=run("Array.from(panel342.lastElementChild.innerHTML.matchAll(/src=\"([^\"]+)\"/g),m=>m[1])")
assert.equal(new Set(links).size,18)
assert.equal(before,run('JSON.stringify(S)'))
for(const id of ["pill-tc","pill-ht","pill-ka","pill-04","pill-05","pill-06","pet-hun","pet-frost","pet-fox","pet-leopard","pet-beetle-02","pet-beetle-03","artifact-cauldron","artifact-wings","artifact-mountain","artifact-ruler","artifact-bottle","artifact-heaven-sword"]){
 const src=run("EXTRA['"+id+"']")
 assert(src&&links.includes(src),id)
 if(!src.startsWith('data:'))assert(require('fs').existsSync(src))
}
yes("Object.entries(itemArt342).every(([k,id])=>ic(k).includes(EXTRA[id]))")
yes("['tk','tc','ht','ka'].every(k=>oven().includes(EXTRA[itemArt342[k]]))&&farm().includes(EXTRA['artifact-bottle'])")
for(let i=1;i<=3;i++){
 run('reef().brood='+i)
 yes("reefUI().includes(EXTRA['"+(i===1?'swarm':'pet-beetle-0'+i)+"'])")
}
console.log('18 illustrations, item icons and 3 swarm stages passed')
