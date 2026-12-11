(()=>{const me='peer-'+Math.random().toString(36).slice(2,8);
function join(name){const bc=new BroadcastChannel('room:'+name);const peers=new Map();let mine={};const subs=[];let alive=true;
 const snap=()=>[{peer:me,sameTab:true,presence:mine},...[...peers.values()].map(p=>({peer:p.peer,sameTab:false,presence:p.presence}))];
 const fire=(ch)=>subs.forEach(f=>f(ch));
 bc.onmessage=ev=>{const d=ev.data;if(d.t==='p'){const had=peers.has(d.peer);peers.set(d.peer,{peer:d.peer,presence:d.presence,ts:Date.now()});const q={peer:d.peer,sameTab:false,presence:d.presence};fire({joined:had?[]:[q],left:[],updated:had?[q]:[]});if(d.hello)send()}
   else if(d.t==='bye'){const p=peers.get(d.peer);if(p){peers.delete(d.peer);fire({joined:[],left:[{peer:d.peer,sameTab:false,presence:p.presence}],updated:[]})}}};
 const send=(hello)=>alive&&bc.postMessage({t:'p',peer:me,presence:mine,hello});
 let pend=null;
 const api={presence:async(patch)=>{for(const k in patch){if(patch[k]===null)delete mine[k];else mine[k]=patch[k]}mine=JSON.parse(JSON.stringify(mine));if(!pend)pend=setTimeout(()=>{pend=null;send()},33)},
  peers:()=>snap(),onPeers:(f,onClose)=>{subs.push(f);return()=>{}},leave:async()=>{alive=false;bc.postMessage({t:'bye',peer:me});bc.close()}};
 addEventListener('pagehide',()=>{try{bc.postMessage({t:'bye',peer:me})}catch(e){}});setTimeout(()=>send(true),10);setInterval(()=>send(),1000);return api}
window.claude={use:async n=>n==='room'?{join:async name=>join(name)}:null};})();
