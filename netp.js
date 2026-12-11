const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--disable-features=WebRtcHideLocalIpsWithMdns']});
const ctx=await b.newContext({viewport:{width:900,height:560}});await ctx.addInitScript({content:"window.PEER_OPTS={host:'127.0.0.1',port:9000,path:'/myapp',secure:false,config:{iceServers:[]}}"});
const errs=[];const mk=async(tag)=>{const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(tag+': '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(tag+' c: '+m.text())});
 await pg.goto('http://127.0.0.1:8765/index.html');await pg.waitForFunction(()=>window.__game&&window.__game.S,null,{timeout:90000});await pg.waitForTimeout(800);return pg};
const A=await mk('A'),B=await mk('B');
await A.fill('#nNm','たかし');await A.click('#nNew');await A.waitForTimeout(500);
const code=await A.evaluate(()=>window.__game.NET.code);console.log('code',code);
await B.fill('#nNm','ゆうき');await B.fill('#nCode',code);await B.click("#nIn");await B.waitForFunction(()=>window.__game.NET.on,null,{timeout:40000});await B.waitForTimeout(1500);
console.log('A box:',(await A.textContent('#netBox')).slice(0,80));console.log('B box:',(await B.textContent('#netBox')).slice(0,80));
console.log('B go buttons disabled:',await B.evaluate(()=>document.querySelectorAll('[data-go]').length));
await A.evaluate(()=>window.__game.go(0));
await B.waitForFunction(()=>window.__game.S&&window.__game.S.net,null,{timeout:60000});await A.waitForTimeout(4000);
const st=async pg=>pg.evaluate(()=>{const S=window.__game.S;return {t:+S.t.toFixed(1),pl:S.players.map(p=>[p.name,p.remote?1:0,p.x|0,p.y|0,p.hp|0]),en:S.enemies.length,rd:S.radio.length}});
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
// B moves
await B.bringToFront();await B.evaluate(()=>{const p=window.__game.S.players[0];p.x+=120;});await B.waitForTimeout(3000);
console.log('after B move A sees',JSON.stringify((await st(A)).pl));
// B kills enemy 0 via hit queue (simulate playerShot hits)
const r=await B.evaluate(()=>{const G=window.__game,S=G.S,N=G.NET,e=S.enemies[0],i=S.allE.indexOf(e);for(let k=0;k<3;k++)N.hits.push([++N.hitN,i,200,1]);N.sh=[++N.shN,0,100,0,0];return [i,e.hp]});
await B.waitForTimeout(3000);
console.log('enemy',r,'A hp',await A.evaluate(i=>window.__game.S.allE[i].hp,r[0]),'B hp',await B.evaluate(i=>window.__game.S.allE[i].hp,r[0]),'A kills',await A.evaluate(()=>window.__game.S.kills),'B kills',await B.evaluate(()=>window.__game.S.kills));
// host shoots an enemy fx -> check B receives fx
await A.evaluate(()=>{const S=window.__game.S;S.enemies[1].st='alert';S.enemies[1].sus=1});await A.waitForTimeout(4000);
console.log('B lastFx',await B.evaluate(()=>window.__game.NET.lastFx),'B radio',await B.evaluate(()=>window.__game.S.radio.map(r=>r.txt).slice(-3)));
await B.screenshot({path:'net_B.png'});await A.screenshot({path:'net_A.png'});
await A.bringToFront();await A.mouse.move(450,280);await A.mouse.down();await A.waitForTimeout(500);await A.mouse.up();await A.evaluate(()=>{const G=window.__game;if(G.S.paused){}});await A.waitForTimeout(2500);console.log("after A fire, B lastFx",await B.evaluate(()=>window.__game.NET.lastFx),"A shots",await A.evaluate(()=>window.__game.S.shots));
// win
await A.evaluate(()=>{const S=window.__game.S;S.intel.forEach(i=>{i.got=true;if(i.g)i.g.visible=false});const p=S.players[0];p.x=S.exit.x;p.y=S.exit.y});await B.evaluate(()=>{const S=window.__game.S,p=S.players[0];p.x=S.exit.x;p.y=S.exit.y});
await A.waitForTimeout(6000);
console.log('A over',await A.evaluate(()=>[window.__game.S.over,document.querySelector('#ov').innerText.slice(0,40)]));
console.log('B over',await B.evaluate(()=>[window.__game.S.over,document.querySelector('#ov').innerText.slice(0,60)]));
// host restart same mission -> guest auto-joins
await A.evaluate(()=>window.__game.go(1));await B.waitForTimeout(6000);
console.log('B mission',await B.evaluate(()=>[window.__game.S.i,window.__game.S.net,window.__game.S.over,window.__game.S.players.length]));
// guest leaves
await B.close();await A.waitForTimeout(12000);
console.log('A players',await A.evaluate(()=>window.__game.S.players.map(p=>[p.name,!!p.gone,!!p.down])));
console.log('ERR',errs.slice(0,8));await b.close()})();
