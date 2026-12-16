function tick(){
let p=hero.position,x=(keys.KeyD||0)-(keys.KeyA||0),z=(keys.KeyS||0)-(keys.KeyW||0)
if(x||z)target=null
playerStep(x,z)
cd=cd.map(a=>Math.max(0,a-dt));mp=Math.min(100,mp+dt*((role==2?15:7.5)+bonus(4)))
if((keys.Space||(camOn&&autoHit&&performance.now()-lastSeen<360))&&casting<.3)cast(0)
if(mode!='play')return
fight()
}
let dt,last=performance.now(),hudNext=0,radarNext=0
const focusPoint=new V();let focusStage=-1
function frame(now){requestAnimationFrame(frame);dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;if(camOn)measure(now)
if(mode=='menu'){focusStage=-1;C.position.set(1,3.2,17);C.lookAt(-2.6,2.48,0);hero.rotation.y=.38*Math.sin(time);hero.body.position.y=.04*Math.sin(time*3)}
else{
if(mode=='play')tick();lootFrame();if(now>=radarNext){radarFrame();radarNext=now+50}if(mode!=='bag')drift()
let p=hero.position.clone()
 if(enemies[0]?.b)p.lerp(enemies[0].position,.245)
 else if(gateReady)p.lerp(gatePos,.29)
 if(focusStage!==stage||focusPoint.distanceToSquared(p)>36||!camOn)focusPoint.copy(p)
 else focusPoint.lerp(p,1-Math.exp(-dt/.065))
 focusStage=stage
 C.position.set(focusPoint.x+12,focusPoint.y+13,focusPoint.z+12);C.lookAt(focusPoint)
updateFX()
if(now>=hudNext){hudNext=now+75;let statsHTML='<b id=player></b>　·　Cấp '+profile.lv+'<div style="font-size:13px;color:#ffcf60;margin-top:6px">'+progress()+'</div>'+bar(Math.max(0,hp),max,'#198568')+bar(mp,100,'#2366ab')+'<div style="font-size:12px;color:#ffda87">EXP　　◈ '+profile.gold+' vàng</div>'+bar(profile.xp,threshold(),'#9451bf')+'<button onclick="toggleBag()">Kho đồ [B]</button><button onclick="useItem(0)">Q ♥ '+profile.qty[0]+'</button><button onclick="useItem(1)">E ♦ '+profile.qty[1]+'</button>';if(stats.dataset.last!==statsHTML||el('player')?.textContent!==nick){stats.dataset.last=statsHTML;stats.innerHTML=statsHTML;el('player').textContent=nick}
quest.innerHTML='1–'+(stage+1)+'　◆　'+realms[stage]+'<br>'+ (gateReady?'Cổng đã mở':enemies[0]?.b?'Hạ thủ lĩnh':'Quái còn lại　'+enemies.length)
boss.innerHTML=enemies[0]?.b?lords[stage]+bar(enemies[0].hp,enemies[0].max,'#af3347'):''
Array.from(skills.children).forEach((b,j)=>{let i=j+1;b.style.opacity=mp<cost[i]?.5:1;b.innerHTML='<strong style="font-size:22px;color:'+tones[i]+'">'+(cd[i]?cd[i].toFixed(1):i)+'</strong><br>'+names[i]+'<br>'+cost[i]+' MP'})
}}R.render(S,C)}
paint('rock',x=>{
x.fillStyle='#424750';x.fillRect(-256,-256,512,512)
for(let j=0;j<4;j++)for(let k=-1;k<3;k++){
let a=k*256-256+j%2*128,b=j*128-256
let g=x.createLinearGradient(a,b,a+90,b+120);g.addColorStop(0,'#ebedeb');g.addColorStop(1,'#a9b1b1')
x.fillStyle=g;x.fillRect(a+2,b+2,252,124);x.fillStyle='#ffffff66';x.fillRect(a+2,b+2,250,3)
}
for(let j=0;j<33000;j++){x.fillStyle=j%2?'#ffffff34':'#00000033';x.fillRect(Math.random()*512-256,Math.random()*512-256,Math.random()*7,Math.random()*4)}
})
build();for(let c of [0x35455a,0x405063,0x384659,0x435265,0x263447])mat[c].map=art.rock
home();requestAnimationFrame(frame)
