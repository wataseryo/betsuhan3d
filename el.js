const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:[]});const pg=await b.newPage({viewport:{width:900,height:520}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForFunction(()=>window.__game&&window.__game.S,null,{timeout:60000});
const gt=async(sec)=>{const t0=await pg.evaluate(()=>window.__game.S.t);await pg.waitForFunction(([t0,s])=>window.__game.S.t>=t0+s||window.__game.S.over,[t0,sec],{timeout:300000,polling:100})};
// elite fight vs allies
await pg.evaluate(()=>window.__game.go(11));await gt(.3);
await pg.evaluate(()=>{const S=window.__game.S,P=S.players[0];const e=S.enemies.find(e=>e.elite);window.__el=e;e.path=[[300,480]];e.x=300;e.y=480;P.x=60;P.y=480;P.hp=1e6;P.yaw=P.a=0;P.pitch=-.03;S.allies.forEach((a,k)=>{a.x=90;a.y=470+k*20});S.wf=true;e.st='alert';e.lx=60;e.ly=480});
await gt(1.2);await pg.screenshot({path:'/tmp/claude-0/s/267405709183/el_shot.png'});
const r0=await pg.evaluate(()=>window.__el.hp+'/'+window.__el.mh);await gt(8);
console.log('elite hp',r0,'->',await pg.evaluate(()=>{const S=window.__game.S;return window.__el.hp+' allies='+S.allies.map(a=>a.down?'X':Math.round(a.hp)).join('/')+' phit='+(1e6-S.players[0].hp).toFixed(0)}));
// win flows
for(const i of [11,12,13]){await pg.evaluate(i=>window.__game.go(i),i);await gt(.3);
 await pg.evaluate(()=>{const S=window.__game.S;for(const e of S.enemies)if(e.elite)e.hp=0;if(S.hostage)S.hostage.free=true;for(const r of S.relays)r.done=true});await gt(.3);
 const obj=await pg.evaluate(()=>document.querySelector('#obj').innerText.replace(/\n/g,' | '));
 await pg.evaluate(()=>{const S=window.__game.S;for(const q of [...S.players,...S.allies,S.hostage].filter(Boolean)){q.x=S.exit.x+(Math.random()-.5)*20;q.y=S.exit.y+(Math.random()-.5)*20}});
 await gt(.4);await pg.waitForTimeout(800);
 console.log(i,obj,'=>',await pg.evaluate(()=>window.__game.S.over+' '+document.querySelector('#ov').innerText.slice(0,20).replace(/\n/g,' ')))}
// screenshots
for(const [i,f] of [[12,()=>{const S=window.__game.S,P=S.players[0];P.x=1400;P.y=948;}],[13,()=>{const S=window.__game.S,P=S.players[0];P.x=1100;P.y=880;P.yaw=-1.2}]]){
 await pg.evaluate(i=>window.__game.go(i),i);await gt(.3);await pg.evaluate(f);await gt(.3);
 if(i===12){await pg.keyboard.down('e');await pg.waitForFunction(()=>window.__game.S.players[0].z>0,null,{timeout:60000,polling:100});await pg.keyboard.up('e');await pg.evaluate(()=>{const P=window.__game.S.players[0];P.yaw=0.1;P.pitch=-.15})}
 await gt(.6);await pg.screenshot({path:`/tmp/claude-0/s/267405709183/el_${i}.png`})}
console.log('ERR',errs.slice(0,5));await b.close()})();
