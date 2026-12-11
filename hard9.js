const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:[]});const pg=await b.newPage({viewport:{width:320,height:200}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForFunction(()=>window.__game&&window.__game.S,null,{timeout:60000});
await pg.evaluate(()=>{const s=document.querySelector('#oD');s.value='2';s.dispatchEvent(new Event('change'))});await pg.waitForTimeout(800);
await pg.evaluate(()=>{const q=document.querySelector('#oQ');q.value='low';q.dispatchEvent(new Event('change'))});await pg.waitForTimeout(800);
await pg.evaluate(()=>window.__game.go(8));
const gt=async(sec)=>{const t0=await pg.evaluate(()=>window.__game.S.t);await pg.waitForFunction(([t0,s])=>window.__game.S.t>=t0+s||window.__game.S.over,[t0,sec],{timeout:400000,polling:250})};
await pg.evaluate(()=>{const S=window.__game.S;S.wv.t=1});
for(let k=0;k<12;k++){await gt(10);const r=await pg.evaluate(()=>{const S=window.__game.S;S.players[0].hp=1e6;return `t=${S.t.toFixed(0)} wave=${S.wv.i} left=${S.wv.left} vip=${Math.round(S.hostage.hp)} allies=${S.allies.map(a=>a.down?'X':Math.round(a.hp)).join('/')} unit=${S.unit.map(a=>a.down?'X':Math.round(a.hp)).join('/')} kills=${S.kills} over=${S.over} done=${S.wv.done} diff=${document.querySelector('#obj')?1:0}`});console.log(r);if(r.includes('over=true')||r.includes('done=true'))break}
console.log('ERR',errs.slice(0,5));await b.close()})();
