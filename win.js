const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:[]});const pg=await b.newPage({viewport:{width:800,height:500}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForFunction(()=>window.__game&&window.__game.S,null,{timeout:60000});
for(let i=0;i<4;i++){await pg.evaluate(i=>window.__game.go(i),i);await pg.waitForTimeout(1500);
 await pg.evaluate(()=>{const S=window.__game.S;S.intel.forEach(x=>{x.got=true;x.g.visible=false});S.relays.forEach(r=>r.done=true);
  if(S.hostage){const p=S.players[0];p.x=S.hostage.x-30;p.y=S.hostage.y;p.in.act=true}
  if(S.hvt){S.hvt.hp=1;}});
 if(i===2){await pg.keyboard.down('KeyE');await pg.waitForTimeout(9000);await pg.keyboard.up('KeyE');}
 if(i===3){await pg.evaluate(()=>{const S=window.__game.S,p=S.players[0];p.x=S.hvt.x-60;p.y=S.hvt.y;p.yaw=0;p.pitch=0});await pg.mouse.move(400,250);await pg.evaluate(()=>{const S=window.__game.S,p=S.players[0];p.yaw=Math.atan2(S.hvt.y-p.y,S.hvt.x-p.x);p.pitch=-.05});await pg.mouse.down();await pg.waitForTimeout(400);await pg.mouse.up();await pg.waitForTimeout(600)}
 const st=await pg.evaluate(()=>{const S=window.__game.S;return {free:S.hostage&&S.hostage.free,en:S.enemies.length,res:S.reserve.length,hvt:S.hvt&&S.hvt.hp,done:null}});
 await pg.evaluate(()=>{const S=window.__game.S;if(S.hvt&&S.hvt.hp>0)S.hvt.hp=0;for(const p of S.players){p.x=S.exit.x;p.y=S.exit.y}if(S.hostage){S.hostage.x=S.exit.x;S.hostage.y=S.exit.y}});
 await pg.waitForTimeout(2500);const t=await pg.evaluate(()=>document.querySelector('#ov h2')&&document.querySelector('#ov h2').textContent);console.log(i,JSON.stringify(st),t)}
// HVT escape test
await pg.evaluate(()=>window.__game.go(3));await pg.waitForTimeout(1200);
await pg.evaluate(()=>{const S=window.__game.S;const h=S.hvt;h.st='alert';const es=S.m.escape;h.x=es[4][0];h.y=es[4][1];});
await pg.evaluate(()=>{const S=window.__game.S;S.hvt.flee=1;S.hvt.ei=5;});
await pg.waitForTimeout(16000);console.log('flee',await pg.evaluate(()=>{const S=window.__game.S;return [S.over,document.querySelector('#ov h2')&&document.querySelector('#ov h2').textContent,document.querySelector('#ov .lead')&&document.querySelector('#ov .lead').textContent].join('|')}));
console.log('ERR',errs.slice(0,6));await b.close()})();
