const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:[]});const pg=await b.newPage({viewport:{width:480,height:300}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForFunction(()=>window.__game&&window.__game.S,null,{timeout:60000});
const gt=async(sec)=>{const t0=await pg.evaluate(()=>window.__game.S.t);await pg.waitForFunction(([t0,s])=>window.__game.S.t>=t0+s||window.__game.S.over,[t0,sec],{timeout:240000,polling:100})};
// shoot over car
for(const crouch of [false,true]){
await pg.evaluate(()=>window.__game.go(8));await gt(.3);
await pg.evaluate((cr)=>{const S=window.__game.S,P=S.players[0];S.allies.forEach(a=>a.x=a.y=3000);S.unit.forEach(a=>{a.x=200;a.y=1500});P.x=740;P.y=640;P.yaw=P.a=-Math.PI/2;P.pitch=cr?.02:-.02;const e=S.waves[0].es[0];Object.assign(e,{x:763,y:420,path:[[763,420]],look:-Math.PI/2,a:-Math.PI/2,hp:1000});S.enemies.push(e);window.__e=e},crouch);
if(crouch){await pg.keyboard.press('c');}
await gt(.4);
await pg.keyboard.down('Space');await gt(.6);await pg.keyboard.up('Space');await gt(.2);
console.log(crouch?'crouch':'stand',await pg.evaluate(()=>{const S=window.__game.S;return 'enemyHp='+window.__e.hp+' shots='+S.shots+' hits='+S.hits+' sneak='+S.players[0].sneak}));
}
console.log("ERR",errs);await b.close();return;
// climb
await pg.evaluate(()=>window.__game.go(3));await gt(.3);
await pg.evaluate(()=>{const S=window.__game.S,P=S.players[0];P.x=880;P.y=608;});await gt(.1);
console.log('prompt',await pg.evaluate(()=>window.__game.S.players[0].cand&&window.__game.S.players[0].cand.l));
await pg.keyboard.down('e');await pg.waitForFunction(()=>window.__game.S.players[0].z>0,null,{timeout:60000,polling:100});await pg.keyboard.up('e');await gt(.2);
console.log('on tower',await pg.evaluate(()=>{const S=window.__game.S,P=S.players[0],c=window.__game.cams[0];return 'z='+P.z+' camY='+c.position.y.toFixed(2)+' cand='+(P.cand&&P.cand.l)}));
await pg.keyboard.press('e');await gt(.3);
console.log('sniper',await pg.evaluate(()=>{const S=window.__game.S;const sn=S.enemies.find(e=>e.sn&&Math.hypot(e.x-880,e.y-560)<5);return 'hp='+sn.hp+' tk='+S.tk}));
await pg.keyboard.down('w');await gt(1);await pg.keyboard.up('w');
console.log('clamped',await pg.evaluate(()=>{const P=window.__game.S.players[0];return P.x.toFixed(0)+','+P.y.toFixed(0)}));
await pg.screenshot({path:'./out/tower.png'});
await pg.keyboard.down('e');await pg.waitForFunction(()=>!window.__game.S.players[0].z,null,{timeout:60000,polling:100});await pg.keyboard.up('e');
console.log('down',await pg.evaluate(()=>{const P=window.__game.S.players[0];return P.x.toFixed(0)+','+P.y.toFixed(0)+' z='+P.z}));
console.log('ERR',errs.slice(0,5));await b.close()})();
