const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:[]});const pg=await b.newPage({viewport:{width:500,height:300}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForFunction(()=>window.__game&&window.__game.S,null,{timeout:60000});
for(let i=0;i<15;i++){await pg.evaluate(i=>window.__game.go(i),i);await pg.waitForTimeout(300);
 console.log(i,await pg.evaluate(()=>{const G=window.__game,S=G.S,m=S.m,bad=[];const st=m.start;
  const pts=[['start',st],['exit',m.exit],...(m.intel||[]).map(p=>['intel',p]),...(m.relays||[]).map(p=>['relay',p]),m.hostage?['host',m.hostage]:null,m.term?['term',m.term]:null,...(m.reinf||[]).map(p=>['reinf',p]),...(m.waves||[]).flatMap((w,k)=>w.at.map(p=>['wave'+k,p]))].filter(Boolean);
  m.enemies.forEach((pa,k)=>pa.forEach((p,j)=>pts.push(['en'+k+'.'+j,p])));(m.hvt||[]).forEach(p=>pts.push(['hvt',p]));(m.unit?m.unit.pos:[]).forEach(p=>pts.push(['unit',p]));(m.elites||[]).forEach((pa,k)=>pa.forEach(p=>pts.push(['elite'+k,p])));(m.towers||[]).forEach(t=>pts.push(['ladder',[t[0],t[1]+48]]));(m.lampPts||[]).forEach(p=>pts.push(['lamp',p,1]));
  for(const [n,p,lamp] of pts){if(!lamp&&G.wallsAt(p[0],p[1],11))bad.push(n+'@wall');if(lamp)continue;if(n==='start')continue;const r=G.findPath(st[0],st[1],p[0],p[1]);if(!r)bad.push(n+'@nopath')}
  return m.name+' walls='+S.walls.length+' en='+S.enemies.length+' '+(bad.join(' ')||'OK')}));}
console.log('ERR',errs.slice(0,4));await b.close()})();
