const T=THREE,R=new T.WebGLRenderer({antialias:true}),S=new T.Scene,C=new T.OrthographicCamera(),V=T.Vector3
document.body.append(R.domElement);R.setPixelRatio(Math.min(devicePixelRatio,1.6))
S.background=new T.Color(0x101b32);S.fog=new T.FogExp2(0x142342,.022)
S.add(new T.HemisphereLight(0xcceaff,0x665077,1.65))
let sun=new T.DirectionalLight(0xffebcd,2);sun.position.set(6,10,-5);S.add(sun)
let fill=new T.DirectionalLight(0xffeddc,1.28);fill.position.set(3,6,9);S.add(fill)
let rim=new T.DirectionalLight(0x75beff,1.6);rim.position.set(-3,3,-6);S.add(rim)
const group=(p=S)=>{let g=new T.Group;p.add(g);return g},world=group(),geo={},mat={}
function mesh(p,g,c,x,y,z){let m=new T.Mesh(g,mat[c]??=c[0]=='#'?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,flatShading:true}));p.add(m);m.position.set(x,y,z);return m}
function box(p,c,x,y,z,w,h,d){let m=mesh(p,geo.b??=new T.BoxGeometry,c,x,y,z);m.scale.set(w,h,d);return m}
function cyl(p,c,x,y,z,a,b,h,n=12){return mesh(p,geo[[a,b,h,n]]??=new T.CylinderGeometry(a,b,h,n),c,x,y,z)}
function ring(p,c,r,y=.05){let m=mesh(p,geo[r]??=new T.RingGeometry(r-.04,r,80),c,0,y,0);m.rotation.x=-Math.PI/2;return m}
let gold=0xd59e50,black=0x111427,red=0x7c2431,cyan='#72fffe',colors=[0x178da4,0xb93a54,0x7750bf],roles=['Ảnh Vệ','Hồng Liên','Tử Vân'],role=0
function oval(a,c,x,y,z,w,h,d,tilt=0){
 let m=mesh(a,geo.oval??=new T.SphereGeometry(1,16,12),c,x,y,z)
 m.material.flatShading=false;m.scale.set(w,h,d);m.rotation.z=tilt;return m
}
function tip(a,c,x,y,z,r,h,angle=0){
 let m=mesh(a,geo.tip??=new T.ConeGeometry(1,1,10),c,x,y,z)
 m.scale.set(r,h,r);m.rotation.z=angle;return m
}
function actor(p,c,type,kind=0){
 let g=group(p),a=group(g);g.body=a;g.legs=[];g.kind=kind
 const boss=type===2,enemy=!!type,hair=0x100f22,skin=enemy?0x435065:0xffd1af
 const fire=boss?['#ff6646','#63f6ff','#c397ff','#ff3566','#ffd563'][stage]:enemy?['#ff8050','#55fff9','#de95ff','#fe495b'][kind]:['#6fffee','#ff92a6','#c6afff'][colors.indexOf(c)]||cyan
 if(enemy)c=boss?[0x7b2337,0x10558a,0x49316f,0xac153d,0x231737][stage]:[0x744033,0x145451,0x513266,0x732139][kind]
 oval(g,0x101224,0,.02,0,.52,.018,.39)
 if(type==1&&(kind===0||kind===3)){
  let spider=kind===3
  oval(a,c,0,.64,0,.43,.37,.76);oval(a,hair,0,.73,-.38,.48,.43,.49)
  oval(a,c,0,.89,.58,.36,.35,.4);oval(a,hair,0,.78,.92,.23,.17,.22)
  for(let s of [-1,1]){
   tip(a,c,s*.22,1.25,.52,.14,.45,-s*.29)
   oval(a,fire,s*.19,.97,.89,.094,.04,.04,s*.28)
   tip(a,0xf3dec0,s*.15,.65,1,.05,.25,3.14)
   for(let j=0;j<(spider?4:2);j++){
    let l=group(a);l.position.set(s*.29,.7,(j/(spider?3:1)-.5)*.94);g.legs.push(l)
    if(spider){oval(l,c,s*.35,.13,0,.48,.085,.09,s*.37);tip(l,hair,s*.84,-.19,0,.12,1.18,3.5*s)}
    else {oval(l,hair,0,-.28,0,.14,.4,.17);oval(l,c,0,-.59,.07,.13,.12,.19)}
   }
  }
  for(let j=0;j<4;j++)tip(a,j===0?fire:gold,0,1.15,.32-j*.22,.1,.47).rotation.x=-.6
  return g
 }
 for(let s of [-1,1]){
  let l=group(a);l.position.set(.135*s,.93,0);g.legs.push(l)
  oval(l,black,0,-.3,0,.124,.42,.132);cyl(l,hair,0,-.69,0,.11,.082,.4)
  cyl(l,gold,0,-.53,0,.114,.114,.035);oval(l,hair,0,-.84,.056,.103,.085,.174)
  let sleeve=group(a);sleeve.position.set(.29*s,1.45,0);sleeve.rotation.z=s*.24;sleeve.rotation.x=-.38
  oval(sleeve,c,0,-.19,0,.14,.28,.15);cyl(sleeve,c,0,-.42,0,.11,.165,.29)
  cyl(sleeve,gold,0,-.56,0,.166,.17,.044);oval(sleeve,skin,0,-.62,0,.074,.11,.082)
  for(let j=0;j<3;j++)oval(a,j==1?gold:black,s*(.31+j*.04),1.51-j*.038,0,.195,.073,.217,s*.16)
  oval(a,fire,s*.38,1.49,.18,.04,.045,.039)
  let tail=group(a);tail.position.set(s*.17,1.46,-.17);tail.rotation.x=.32;tail.rotation.z=.16*s
  oval(tail,c,0,-.67,0,.171,.78,.053);oval(tail,gold,s*.126,-.68,.015,.012,.56,.05)
 }
 cyl(a,c,0,1.29,0,.32,.195,.51,24);cyl(a,black,0,.77,0,.205,.36,.54,24)
 cyl(a,gold,0,.505,0,.356,.365,.028,24)
 for(let s of [-1,1]){
  oval(a,c,.194*s,.734,0,.147,.45,.274,s*.24)
  oval(a,0xf4e6d1,.087*s,1.36,.257,.054,.253,.04,s*.57)
  oval(a,gold,.125*s,1.35,.263,.022,.25,.037,s*.59)
  oval(a,hair,s*.19,1.34,.215,.05,.22,.036,s*.45)
  oval(a,gold,s*.139,.738,.244,.014,.316,.023,s*.182)
  oval(a,fire,s*.166,.514,.235,.026,.058,.032)
  oval(a,hair,s*.09,.854,.268,.038,.233,.035,s*.15)
  oval(a,gold,s*.095,.819,.299,.009,.199,.011,s*.15)
 }
 cyl(a,hair,0,1.064,0,.244,.249,.126);cyl(a,gold,0,1.124,0,.25,.25,.022)
 oval(a,gold,0,1.06,.248,.083,.086,.043);oval(a,fire,0,1.06,.287,.047,.055,.02)
 cyl(a,skin,0,1.56,0,.096,.093,.19)
 oval(a,skin,0,1.78,.016,.177,.225,.177)
 oval(a,hair,0,1.861,-.041,.208,.206,.207)
 oval(a,hair,0,1.55,-.182,.182,.444,.084)
 oval(a,hair,0,2.067,-.099,.115,.132,.12)
 cyl(a,gold,0,2,-.08,.118,.121,.052)
 oval(a,0xce806e,0,1.687,.177,.038,.007,.008)
 oval(a,skin,0,1.744,.19,.016,.033,.017)
 for(let s of [-1,1]){
  oval(a,enemy?fire:0x341927,s*.074,1.784,.176,.043,.014,.011,s*.16)
  oval(a,0xf6dabd,s*.072,1.785,.186,.033,.009,.006,s*.16)
  oval(a,0x291729,s*.069,1.785,.191,.012,.012,.006)
  oval(a,hair,s*.078,1.817,.169,.054,.008,.012,s*.23)
  oval(a,hair,s*.16,1.698,.096,.044,.248,.052,s*.08)
  oval(a,hair,s*.09,1.935,.104,.069,.134,.056,s*.84)
  tip(a,gold,s*.089,2.073,-.02,.032,.21,-s*.53)
  if(enemy){
   tip(a,gold,.222*s,2.04,0,.094,boss?.53:.32,-s*.53)
   oval(a,hair,0,1.681,.13,.148,.103,.096)
   if(boss||kind==2)for(let j=0;j<5;j++){
    let wing=oval(a,j%2?c:hair,s*(.62+j*.126),1.05+j*.167,-.28,.122,.69+j*.057,.068,-s*(1.04-j*.093))
    wing.rotation.x=-.28;oval(a,fire,s*(.62+j*.126),1.05+j*.167,-.199,.019,.63+j*.057,.028,-s*(1.04-j*.093))
   }
  }
 }
 if(boss){
  let wheel=mesh(a,geo.wheel??=new T.TorusGeometry(.86,.024,6,60),fire,0,1.42,-.47)
  for(let j=0;j<6+stage*2;j++){let a1=j*Math.PI*2/(6+stage*2);tip(a,gold,.91*Math.sin(a1),1.42+.91*Math.cos(a1),-.47,.07,.31,-a1)}
 }
 g.blade=group(a);g.blade.position.set(.452,.88,.28);g.blade.rotation.x=-.55;g.blade.rotation.y=.6
 box(g.blade,gold,0,0,.12,.36,.054,.06)
 box(g.blade,0xd3dfef,0,0,.72,.093,.044,1.15)
 box(g.blade,fire,0,.026,.73,.045,.02,1.16)
 tip(g.blade,fire,0,0,1.37,.055,.18).rotation.x=Math.PI/2
 return g
}
let hero=actor(S,colors[0],0),npc,enemies=[],effects=[],stage=0,mode='menu',nick='Dạ Ảnh',hp,mp,max,cd,keys={},target,time=0,ac
const maps=['Cổng sương','Sân chuông','Ngục đá','Đài huyết nguyệt','Điện vô minh'],lords=['Quỷ Diện','Lôi Hầu','Thiết Ngục','Xích Y','Dạ Vương']
let weather
const realms=['Rừng linh mộc','Núi băng','Hang thạch anh','Núi lửa','Rừng phong']
function biome(){
 const n=stage,forest=n===0||n===4,ice=n===1,lava=n===3
 const base=['#497347','#aacfe7','#4d406c','#43252d','#a86832'][n],accent=['#92bf66','#e2fcff','#ae7ee4','#ff661b','#ffad39'][n]
 if(!art['land'+n])paint('land'+n,x=>{
  x.fillStyle=base;x.fillRect(-512,-512,1024,1024)
  for(let i=0;i<1100;i++){
   let a=Math.random()*1024-512,b=Math.random()*1024-512,r=Math.random()*73+5
   let grad=x.createRadialGradient(a,b,0,a,b,r);grad.addColorStop(0,Math.random()<.52?accent+'60':'#09111b47');grad.addColorStop(1,'#00000000');x.fillStyle=grad;x.fillRect(a-r,b-r,r*2,r*2)
  }
  for(let i=0;i<12500;i++){
   let a=Math.random()*1024-512,b=Math.random()*1024-512
   x.fillStyle=i%2?accent+'75':'#09112433';x.fillRect(a,b,forest?2:4,Math.random()*5)
  }
  for(let j=0;j<(forest?680:36);j++){
   x.save();x.translate(Math.random()*1024-512,Math.random()*1024-512);x.rotate(Math.random()*6.28)
   if(forest){x.fillStyle=j%3?accent+'99':'#4b351c88';x.beginPath();x.ellipse(0,0,2,6,0,0,7);x.fill()}
   else{ x.beginPath();x.moveTo(0,0);for(let k=1;k<11;k++)x.lineTo(k*17,Math.random()*23)
    x.shadowBlur=lava?16:6;x.shadowColor=accent;x.lineWidth=lava?5:1.5;x.strokeStyle=accent;x.stroke()
    if(lava){x.lineWidth=1.7;x.strokeStyle='#ffdd64';x.stroke()}}
   x.restore()
  }
 },1024)
 let tex=art['land'+n];tex.colorSpace=T.SRGBColorSpace
 let ground=mesh(world,geo.land??=new T.PlaneGeometry(28,28),0xeeeef0+n,0,-.01,0)
 ground.material.map=tex;ground.rotation.x=-Math.PI/2
 for(let j=0;j<4;j++){
  let side=group(world);side.rotation.y=j*Math.PI/2
  for(let k=-6;k<=6;k++){
   let x=k*2.14+Math.sin(k*4)*.34,h=(j<2?1:(k%3===0?.54:.31))*(2+Math.random()*4)
   oval(side,ice?0x87bee2:lava?0x39212a:forest?0x574f39:0x493666,x,-.07,-13.4,1.52,.34+h*.16,1.44)
   if(!k&&!j)continue
   if(forest){
    if(j>=2&&k%2===0){for(let q=0;q<3;q++)tip(side,n?0xb03d11:0x296839,x,h*(.42+q*.25),-14,1.33-q*.3,h*.84);continue}
    cyl(side,0x59371f,x,h*.45,-14,.18,.34,h)
    for(let l=0;l<3;l++)oval(side,(n?[0xbf3c22,0xf5671b,0xffb132]:[0x19553a,0x338245,0x7baa34])[l],x+Math.sin(l*3+k)*.56,h*(.74+.19*l),-14,1.48-l*.21,h*.31,1.35)
    if(j>=2)for(let t=0;t<5;t++)tip(side,n?0xc55312:0x73a539,x+t*.23,.23,-12.04,.14,.75,Math.sin(t)*.6)
   }else{
    tip(side,lava?0x291a21:ice?0x6bb9dc:0x613d88,x,h*.39,-14,1.45,h*1.39)
    if(ice)tip(side,0xf2ffff,x,h*.854,-14,.518,h*.49)
    for(let t=0;t<2;t++)tip(side,lava?'#ff6911':ice?0xacf5ff:0xbb74ff,x+t*.55,h*.37,-12.5,.41,h*.94,.43-t*.76)
   }
  }
 }
 let pos=new Float32Array(900)
 for(let i=0;i<900;i++)pos[i]=i%3==1?Math.random()*10:Math.random()*28-14
 const buf=new T.BufferGeometry();buf.setAttribute('position',new T.BufferAttribute(pos,3))
 weather=new T.Points(buf,new T.PointsMaterial({color:ice?0xffffff:lava?0xff9526:forest?0xffdd64:0xd49bff,size:ice?.096:.072,transparent:true,opacity:.91}));world.add(weather)
}
function drift(){
 if(!weather)return
 let p=weather.geometry.attributes.position
 for(let i=0;i<p.count;i++){let y=p.getY(i)+dt*(stage===3?2:-1.15);p.setY(i,(y+10)%10)}
 p.needsUpdate=true;weather.position.x=Math.sin(time*.7)*.6
}
function build(){
 if(weather){weather.geometry.dispose();weather.material.dispose();weather=null}
 world.clear()
 if(mode!=='menu'){biome();return}
for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++)box(world,[0x35455a,0x405063,0x384659,0x435265][Math.random()*4|0],x*2,-.21,z*2,1.985,.4,1.985)
for(let j=0;j<4;j++){
let wall=group(world);wall.rotation.y=j*Math.PI/2
for(let i=-3;i<=3;i++){
let x=i*4,h=j==0||j==1?2.2:.48
box(wall,0x263447,x,h/2,-13,4,h,.6);box(wall,black,x,h,-13,4,.14,.9)
box(wall,red,x,h*.65,-12.7,.45,h*1.3,.45)
cyl(wall,gold,x,h*1.3,-12.7,.35,.37,.12,4)
if(i%2){cyl(wall,'#ff9742',x,h*1.3+.45,-12.7,.29,.29,.78);cyl(wall,black,x,h*1.3+.9,-12.7,.1,.46,.22)
let l=new T.PointLight([0xff6021,0x23ffd9,0x786aff,0xff2142,0xff9211][stage],19,7);l.position.set(x,1.6,-11.6);if(j<2)wall.add(l)}
}}
for(let x of [-9,0,9])for(let k=0;k<4;k++){
let y=k*2.4;box(world,red,x,y+1,-16,4-k*.6,2.5,4-k*.6)
for(let t=-1;t<=1;t++)box(world,'#ffc066',x+t*.8,y+1,-13.98-k*.3,.32,1,.04)
cyl(world,0x18253a,x,y+2.3,-16,1.7-k*.32,4.65-k*.55,1.1,4).rotation.y=.785
cyl(world,gold,x,y+1.8,-16,4.65-k*.55,4.65-k*.55,.09,4).rotation.y=.785}
for(let i=0;i<50;i++){let a=i*2.4;cyl(world,0x21334b,Math.sin(a)*35,-6,Math.cos(a)*35,1,8,12+Math.random()*34,6)}
for(let r of [3,3.2,5.9,6])ring(world,'#bf965c',r)
for(let j=0;j<12;j++){let g=group(world);g.rotation.y=j*Math.PI/6;box(g,gold,0,.03,4.5,.55,.02,.55).rotation.y=.785}
}
function resize(){R.setSize(innerWidth,innerHeight);let h=mode=='menu'?3.45:7.45,w=h*innerWidth/innerHeight;Object.assign(C,{left:-w,right:w,top:h,bottom:-h,near:.1,far:120});C.updateProjectionMatrix()}
onresize=resize
const tales=[
 ['Dấu chân biến mất','Lần theo tín hiệu của Linh Nhi','Trong rừng, bạn tìm thấy hai hàng dấu chân. Một hàng dừng trước Cổng Sương, hàng kia quay về đúng chỗ bạn đứng. Từ chiếc máy liên lạc vùi dưới lá, giọng em gái bạn vang lên rồi tắt.'],
 ['Tiếng chuông giả','Chặn lệnh sơ tán của Raven','Cuộn băng của Linh Nhi nhắc đến mật hiệu hai tiếng ngắn, một tiếng dài. Từ đỉnh núi, chuông lại đánh ba hồi dài. Đoàn người đang men theo sông băng về phía Hắc Môn.'],
 ['Người tù thứ bảy','Giải cứu người giữ chuông','Mật lệnh mang chữ ký Raven dẫn bạn tới ngục đá. Trong sáu buồng giam đầu tiên, mỗi viên thạch anh đều vọng lại giọng bạn. Đến buồng thứ bảy, có người gõ đúng mật hiệu của Linh Nhi.'],
 ['Lời thề trong lửa','Đuổi theo Xích Y để cứu Linh Nhi','Người giữ chuông chỉ bạn tới con đường xuyên qua núi lửa. Trên cầu đá, một bóng áo đỏ đang áp giải Linh Nhi. Cách hắn nghiêng vai tránh tàn lửa khiến bạn nhận ra đồng đội cũ.'],
 ['Mặt nạ Dạ Vương','Đoạt lại mảnh ấn cuối cùng','Linh Nhi buộc sợi dây đỏ quanh cổ tay bạn rồi chạy về tháp chuông. Giữa rừng phong, Raven đứng trước cánh cửa dẫn vào Điện Vô Minh. Từ sau cánh cửa, những đồng đội đã khuất lần lượt gọi tên bạn.']
]
function landscape(i){
 let palette=[['#74b394','#236556','#123c39'],['#acdff9','#5184ae','#1b416b'],['#cc9ffd','#684799','#2e254c'],['#ffb358','#b6392a','#4a1725'],['#ffcc94','#b64832','#502134']][i]
 let [sky,hill,tree]=palette
 const pine=(x,y,h)=>'<path fill="'+tree+'" d="M'+x+' '+y+'l-'+h*.24+' 0 '+h*.12+' -'+h*.38+'h-'+h*.06+'L'+x+' '+(y-h)+'l'+h*.18+' '+h*.62+'h-'+h*.06+'l'+h*.12+' '+h*.38+'Z"/>'
 return '<svg viewBox="0 0 180 114" preserveAspectRatio="xMidYMid slice"><rect width="180" height="114" fill="'+sky+'"/><circle cx="130" cy="36" r="22" fill="#fff1c9"/><path fill="'+hill+'" d="M0 65L33 37 57 59 92 17 120 59 150 42 180 66V114H0Z"/>'+
 [ '', '<path fill="white" d="M70 44L92 17 111 46 93 36 87 42 85 36Z"/>','<path fill="#ecceff" d="M60 99L43 34 74 67 81 92 102 34 114 79 143 57 120 105Z"/>','<path fill="#ffdc69" d="M92 17L78 54 95 42 88 75 103 45Z"/>','<path fill="'+tree+'" d="M55 97V58H40L89 33 139 58H124V97H110V63H68V97Z"/>'][i]+
 '<path fill="'+tree+'" d="M0 72Q86 116 180 68V114H0Z"/>'+[8,23,45,141,162,177].map((x,k)=>pine(x,95,[71,56,33,40,73,52][k])).join('')+'</svg>'
}
let pageFrom='menu',chosen=0
function showStages(source){
 pageFrom=source;chosen=stage
 if(source==='battle'){mode='wait';keys={};target=null;resetHand()}else menu.hidden=true
 paintStages()
}
function chooseSaved(){
 let s=readRun()
 if(!s)return choose(0)
 restorePlayer(s);showStages('home')
}
function paintStages(){
 dialog.innerHTML=`<section class="worldPage"><header><div><small>CHƯƠNG I　/　HẮC MÔN</small><h2>Chọn màn chơi</h2></div><button onclick="backStages()">Quay lại</button></header>
 <div class="worldList">${realms.map((r,i)=>`<button class="${chosen===i?'current':''}" onclick="chosen=${i};paintStages()">${landscape(i)}<span>1–${i+1}　${profile.done?.includes(i)?'✓':''}</span><strong>${r}</strong><em>${lords[i]}</em></button>`).join('')}</div>
 <div class="journey"><div><h2>${tales[chosen][0]}</h2><p>${tales[chosen][1]} · ${chosen+5} quái và 1 boss</p></div><button class="gold" onclick="launchStage()">Vào màn 1–${chosen+1}　›</button></div>
 <div class="mapinfo">Cấp ${profile.lv}　·　${profile.gold} vàng　·　${pageFrom==='battle'?'Đổi màn sẽ bắt đầu lại trận. Bạn giữ cấp và trang bị.':'Chọn bất kỳ màn nào. Dấu ✓ là màn đã vượt qua.'}</div></section>`
}
function backStages(){
 dialog.innerHTML=''
 if(pageFrom==='battle'){mode='play';resetHand();return}
 menu.hidden=false
 if(pageFrom==='new'){choose(role);alias.value=nick}else home()
}
function launchStage(){
 if(pageFrom==='new'&&readRun()&&!confirm('Chơi mới sẽ thay thế tiến độ hiện tại. Tiếp tục?'))return
 stage=chosen;dialog.innerHTML='';ac??=new AudioContext;ac.resume();start(stage===0)
}
function prologue(){storyCard(tales[stage][0],tales[stage][2],'Gặp '+chapters[stage][0],briefing)}
function actionPanel(){
 if(mode!=='play')return
 resetHand();keys={};target=null
 popup('Điều khiển','Chỉ ngón trỏ vào nút trong 0,8 giây để chọn. Khi chơi, duỗi sát ngón trỏ và giữa, đưa hai đầu ngón ra ngoài vòng tròn để đi. Tách thành chữ V để dùng Băng Trận.','Tiếp tục')
 let box=dialog.firstChild
 for(let [label,run] of [['Kho đồ',toggleBag],['Hồi máu ('+profile.qty[0]+')',()=>useItem(0)],['Hồi mana ('+profile.qty[1]+')',()=>useItem(1)],['Chọn màn',()=>showStages('battle')],...(gateReady?[['Tới cổng',enterGate]]:[])]){
 let b=document.createElement('button');b.textContent=label;b.onclick=()=>{dialog.innerHTML='';mode='play';run()};box.append(b)
 }
}

function home(){mode='menu';hud.hidden=true;dialog.innerHTML='';menu.hidden=false;resize();hero.position.set(0,0,0);hero.scale.setScalar(2.25)
menu.innerHTML='<small>◆　MẬT LỆNH　 /　 CHƯƠNG I</small><h1>ĐẶC VỤ<br>BÓNG ĐÊM</h1><p>Linh Nhi đã mất tích. Manh mối duy nhất là một nhịp chuông mà chỉ hai anh em biết.</p><button class=gold onclick="choose(0)">Chơi ngay　›</button>'
let saved=readRun()
if(saved)menu.innerHTML='<small>◆　MẬT LỆNH　 /　 CHƯƠNG I</small><h1>ĐẶC VỤ<br>BÓNG ĐÊM</h1><p id="savedName"></p><button class="gold" onclick="resumeRun()">Tiếp tục · 1–'+(saved.stage+1)+'</button><button onclick="choose(0)">Chơi mới</button>'
if(saved)menu.insertAdjacentHTML('beforeend','<button onclick="chooseSaved()">Chọn màn</button>')
if(saved)el('savedName').textContent=saved.nick+' · Cấp '+saved.profile.lv+' · '+maps[saved.stage]
}
function choose(i){role=i;S.remove(hero);hero=actor(S,colors[i],0);hero.scale.setScalar(2.25)
menu.innerHTML='<small>◆　CHỌN ĐẶC VỤ</small><h2 style="font-size:50px">'+roles[i]+'</h2><p>'+['Hộ thể · Thêm 60 máu','Bạo kích · Tăng 25% sát thương','Linh lực · Hồi mana nhanh gấp đôi'][i]+'</p>'+roles.map((n,j)=>'<button class="'+(j==i?'on':'')+'" onclick="choose('+j+')">'+n+'</button>').join('')+'<p>Tên nhân vật<br><input id=alias maxlength=16 value="Dạ Ảnh"></p><button class=gold onclick="begin()">Chọn màn　›</button>'}
const saveKey='DaAnh.rpg.1', el=id=>document.getElementById(id)
const goods=[
 ['Huyết dược','Hồi 80 HP','#ff797f',0,0,'Thường'],
 ['Linh thủy','Hồi 50 MP','#69bcff',0,0,'Thường'],
 ['Kiếm bạc','+4 sát thương','#77e4c5',1,4,'Tinh xảo'],
 ['Giáp vảy','+35 HP tối đa','#77e4c5',2,35,'Tinh xảo'],
 ['Nguyệt nha','+8 sát thương','#81bbff',1,8,'Hiếm'],
 ['Lôi giáp','+65 HP tối đa','#81bbff',2,65,'Hiếm'],
 ['Hàn tinh','+13 sát thương','#cf97ff',1,13,'Sử thi'],
 ['Huyết bào','+100 HP tối đa','#cf97ff',2,100,'Sử thi'],
 ['Dạ minh','+20 sát thương','#ffca61',1,20,'Huyền thoại'],
 ['Nhẫn trúc','','#77e4c5',3,2,'Tinh xảo'],['Ngọc lam','','#81bbff',4,2,'Hiếm'],
 ['Nhẫn tinh hà','','#ab97ff',3,6,'Sử thi'],['Ngọc phượng','','#e497ff',4,4,'Sử thi'],
 ['Nhẫn thái hư','','#ffca61',3,10,'Huyền thoại'],['Ngọc thiên cơ','','#ffca61',4,6,'Huyền thoại'],
 ['Găng da','','#78e3a6',5,4,'Tinh xảo'],['Giày lữ hành','','#76bae9',6,18,'Hiếm'],
 ['Đai đồng','','#78e3a6',7,20,'Tinh xảo'],['Quần võ sinh','','#77bbef',8,24,'Hiếm'],
 ['Găng băng tâm','','#c49bff',5,9,'Sử thi'],['Giày vân du','','#ffd065',6,43,'Huyền thoại'],
 ['Đai hỏa long','','#ffbf58',7,50,'Huyền thoại'],['Quần dạ hành','','#bb93ff',8,38,'Sử thi']]
let profile,drops=[],pending=null,logItems=[],selected=0,storageOK=true
function fresh(){return {lv:1,xp:0,gold:0,kills:0,qty:goods.map((_,i)=>i===0?2:i===1?1:0),gear:Array(9).fill(null),up:goods.map(()=>0)}}
function threshold(){return 75+25*profile.lv}
function bonus(slot){return profile.gear[slot]?power(profile.gear[slot]):0}
function attackBonus(){return 3*(profile.lv-1)+bonus(1)+bonus(3)+bonus(5)+4*(rank()-1)}
function healthLimit(){return 200+(role==0?60:0)+15*(profile.lv-1)+bonus(2)+bonus(6)+bonus(7)+bonus(8)+25*(rank()-1)}
function saveRun(at=gateReady?(stage+1)%5:stage){
 try{localStorage.setItem(saveKey,JSON.stringify({profile,nick,role,stage:at}));storageOK=true}catch{storageOK=false}
}
function readRun(){try{return JSON.parse(localStorage.getItem(saveKey))}catch{return null}}
function resumeRun(){
 let s=readRun();if(!s)return
 restorePlayer(s);start()
}
function restorePlayer(s){
 choose(s.role);nick=s.nick;stage=s.stage;profile=s.profile;profile.kills??=0;while(profile.qty.length<goods.length)profile.qty.push(0);profile.up??=goods.map(()=>0);while(profile.gear.length<9)profile.gear.push(null);ac??=new AudioContext
}
function announce(msg,color='#ffe29a'){
 logItems.unshift({msg,color,life:3.4});logItems.length=Math.min(logItems.length,5)
}
function award(i,amount,xp){
 let before=rank(),oldMax=max,prior=grade(i)
 profile.kills++;profile.gold+=amount;profile.qty[i]++;profile.xp+=xp
 max=healthLimit();hp+=max-oldMax
 if(rank()>before)announce('Thăng sao · '+stars(rank())+' · +25 HP · +4 công','#ffd34e')
 if(i>=2&&grade(i)>prior)announce(goods[i][0]+' · '+stars(grade(i)),'#ffdb70')
 announce('+'+xp+' EXP　 +'+amount+' vàng　 '+goods[i][0],goods[i][2])
 while(profile.xp>=threshold()){
  profile.xp-=threshold();profile.lv++;max=healthLimit();hp=max;mp=100
  announce('◆ Lên cấp '+profile.lv+' · +15 HP · +3 sát thương','#76ffcf')
 }
 saveRun()
}
function dropEnemy(e){
 const i=e.b?stage+4:profile.kills+drops.length<4?15+profile.kills+drops.length:Math.random()<.36?15+Math.floor(Math.random()*Math.min(8,4+stage*2)):Math.random()<.38?9+Math.floor(Math.random()*Math.min(6,stage+2)):Math.random()<.38?2+Math.floor(Math.random()*2):Math.floor(Math.random()*2)
 const g=group(world),c=goods[i][2],a=Math.random()*Math.PI*2
 g.position.copy(e.position);ring(g,c,.43)
 const gem=relic(i);g.add(gem);gem.position.y=.88;gem.scale.setScalar(1.17);gem.rotation.set(-.5,.78,0,"YXZ")
 for(let n=0;n<3;n++)cyl(g,'#ffd371',.31,.12+n*.08,0,.15,.15,.06)
 drops.push({g,gem,i,t:0,origin:e.position.clone(),offset:new V(Math.cos(a),0,Math.sin(a)).multiplyScalar(1.65),gold:e.b?65+stage*10:8+Math.floor(Math.random()*8),xp:e.b?80+stage*15:20+stage*3})
 world.remove(e)
}
function lootFrame(){
 if(mode!='play'&&mode!='loot')return
 logItems=logItems.filter(l=>(l.life-=dt)>0)
 drops=drops.filter(d=>{
  d.t+=dt;let u=Math.min(1,d.t/.45),v=Math.max(0,(d.t-1.38)/.45)
  d.g.position.copy(d.origin).addScaledVector(d.offset,u).lerp(hero.position,Math.min(1,v*v))
  d.g.position.y=4*u*(1-u)*1.45+v;d.gem.rotation.y=.78+.43*Math.sin(d.t*4);d.gem.position.y=.93+.095*Math.sin(d.t*6)
  if(v<1)return true
  world.remove(d.g);award(d.i,d.gold,d.xp);return false
 })
 let feedHTML=logItems.map(l=>'<div style="color:'+l.color+'">'+l.msg+'</div>').join('')
 if(el('feed').innerHTML!==feedHTML)el('feed').innerHTML=feedHTML;
 if(mode=='loot'&&!drops.length){
  let b=pending;pending=null
  if(b){profile.done??=[];if(!profile.done.includes(stage))profile.done.push(stage);saveRun((stage+1)%5)}
  advanceStory(b)
  if(b)dialog.querySelector('p').insertAdjacentHTML('afterend','<p style="color:'+goods[stage+4][2]+'">◆ '+goods[stage+4][0]+' · '+stars(grade(stage+4))+' · '+statText(stage+4)+' · Đã vào kho</p>')
 }
}
function closeBag(){resetHand();dialog.innerHTML='';mode='play';keys={};target=null}
function toggleBag(){
 if(mode=='bag')return closeBag()
 if(mode!='play')return
 resetHand();mode='bag';keys={};target=null;pickTab(listFor(0).length?0:listFor(1).length?1:2)
}
function useItem(i){if(mode!="bag"&&mode!="play")return;
 let slot=goods[i][3]
 if(!profile.qty[i])return
 if(!slot){
  if(i===0){if(hp>=max)return;hp=Math.min(max,hp+80)}
  else{if(mp>=100)return;mp=Math.min(100,mp+50)}
  profile.qty[i]--
 }else{
  profile.gear[slot]=profile.gear[slot]===i?null:i
  max=healthLimit();hp=Math.min(max,hp)
 }
 saveRun();if(mode=='bag')drawBag()
}
function buyItem(i){
 const cost=i?20:25;if(profile.gold<cost)return
 profile.gold-=cost;profile.qty[i]++;selected=i;saveRun();drawBag()
}
const slotNames=['Tiêu hao','Kiếm','Áo giáp','Nhẫn','Dây chuyền','Găng tay','Giày','Đai lưng','Quần']
const equipOrder=[5,7,2,8,6,4,1,3]
const thumbnails=new Map()
function relic(i){
 const root=new T.Group,a=group(root),k=goods[i][3],trim=0xf8be56,dark=0x321b1d
 const leather=i>=19?0x253457:0x84422c,body=[0xb41b39,0x197bc9,0x4984b8,0x994326,0x21818c,0x316bbc,0x7930af,0xa92c55,0xc47419][i]||leather
 const stone=new T.Color(goods[i][2]).getHex()
 function loop(x,y,z,r,t,c){
  let m=mesh(a,geo['band'+r+':'+t]??=new T.TorusGeometry(r,t,10,32),c,x,y,z);return m
 }
 function crystal(x,y,z,w,h){let m=mesh(a,geo.jewel??=new T.OctahedronGeometry(1),stone,x,y,z);m.scale.set(w,h,w);return m}
 if(!k){
  oval(a,body,0,-.14,0,.53,.5,.51);cyl(a,body,0,.28,0,.19,.3,.34)
  cyl(a,trim,0,.43,0,.26,.26,.1);cyl(a,leather,0,.56,0,.16,.14,.19)
  loop(0,-.13,0,.508,.037,trim).rotation.x=1.57
  oval(a,0xfff6ce,-.22,.09,.41,.058,.12,.038,-.5)
  box(a,trim,0,-.15,.52,.27,.085,.03);box(a,trim,0,-.15,.52,.085,.27,.03);a.rotation.z=-.25
 }else if(k===1){
  a.rotation.z=-.72
  cyl(a,dark,0,-.57,0,.074,.074,.49);cyl(a,trim,0,-.79,0,.11,.105,.09)
  box(a,0xcce3ed,0,.19,0,.21,.99,.075);tip(a,0xcce3ed,0,.785,0,.127,.26)
  box(a,body,0,.16,.047,.072,.91,.035)
  for(let s of [-1,1])oval(a,trim,s*.18,-.304,0,.235,.072,.092,s*.37)
  crystal(0,-.3,.092,.12,.15)
 }else if(k===2){
  cyl(a,body,0,.04,0,.505,.312,.95,12);cyl(a,dark,0,.5,0,.286,.24,.09)
  for(let s of [-1,1]){
   oval(a,body,s*.45,.308,0,.225,.26,.33,s*.52)
   oval(a,trim,s*.474,.27,.04,.225,.057,.34,s*.52)
   oval(a,trim,s*.17,.153,.393,.045,.285,.06,-s*.8)
  }
  cyl(a,trim,0,-.44,0,.345,.353,.104);crystal(0,.036,.421,.112,.17)
 }else if(k===3){
  loop(0,-.089,0,.46,.092,trim);a.rotation.set(-.62,.4,-.51)
  oval(a,dark,0,.38,.04,.235,.14,.219);crystal(0,.44,.17,.223,.238)
 }else if(k===4){
  loop(.037,.17,0,.43,.034,leather);loop(0,-.2,.08,.122,.041,trim)
  loop(0,-.38,.115,.265,.063,trim);crystal(0,-.395,.125,.221,.266);a.rotation.z=-.46
 }else if(k===5){
  oval(a,leather,0,-.02,0,.332,.341,.166)
  for(let n=0;n<4;n++)oval(a,leather,(n-1.5)*.157,-.324,0,.085,.259-Math.abs(n-1.25)*.039,.083,(n-1.5)*.081)
  oval(a,leather,-.34,-.031,0,.114,.247, .114,-.56)
  cyl(a,leather,0,.391,0,.36,.285,.31);cyl(a,trim,0,.28,0,.318,.32,.05);crystal(0,.1,.171,.104,.125);a.rotation.z=-.62
 }else if(k===6){
  for(let s of [-1,1]){
   let b=group(a);b.position.set(s*.282,-s*.09,0)
   cyl(b,leather,0,.06,0,.258,.154,.847);cyl(b,dark,0,.49,0,.246,.255,.06)
   cyl(b,trim,0,.425,0,.27,.27,.061);oval(b,leather,0,-.328,.129,.201,.18,.367)
   oval(b,dark,0,-.439,.125,.203,.072,.376);cyl(b,trim,0,-.194,0,.21,.21,.055)
  }a.rotation.y=-.58
 }else if(k===7){
  mesh(a,geo.belt??=new T.CylinderGeometry(.599,.599,.25,32,1,true),leather,0,0,0).material.side=T.DoubleSide
  for(let s of [-1,1])loop(0,s*.117,0,.6,.021,trim).rotation.x=1.57
  box(a,trim,0,0,.59,.34,.302,.068);box(a,dark,0,0,.63,.237,.18,.04)
  for(let x of [-.43,-.31,.31,.43])oval(a,trim,x,0,Math.sqrt(.36-x*x),.04,.04,.04)
  a.rotation.z=-.31;a.rotation.x=.41
 }else{
  for(let s of [-1,1]){
   let leg=cyl(a,leather,s*.222,-.094,0,.239,.231,.831,16);leg.rotation.z=.117*s
   cyl(a,dark,s*.263,-.46,0,.229,.232,.092)
   oval(a,trim,s*.335,.04,.198,.018,.214,.018,s*.14)
  }
  cyl(a,leather,0,.297,0,.41,.455,.29);cyl(a,dark,0,.434,0,.427,.431,.109);box(a,trim,0,.438,.418,.201,.137,.041)
 }
 root.rotation.x=.14;return root
}
let studio
function portrait(i){
 const key=i<0?'role'+role:i
 if(thumbnails.has(key))return thumbnails.get(key)
 if(!studio){studio=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});studio.setClearColor(0,0)}
 const sc=new T.Scene(),person=i<0,obj=person?actor(sc,colors[role],0):relic(i)
 if(!person)sc.add(obj)
 const cam=new T.OrthographicCamera(-.91,.91,1.36,-1.36,.01,30)
 if(person){studio.setSize(328,490,false);obj.rotation.y=-.22;obj.blade.rotation.y=.43;obj.blade.rotation.x=-.84;cam.position.set(0,1.37,7);cam.lookAt(0,1.08,0)}
 else{studio.setSize(144,144,false);cam.top=.91;cam.bottom=-.91;cam.position.z=6;cam.updateProjectionMatrix()}
 sc.add(new T.HemisphereLight(0xfff6e9,0xffd9d0,1.85))
 const light=new T.DirectionalLight(0xfff0db,2.43);light.position.set(-4,6,4);sc.add(light)
 const edge=new T.DirectionalLight(0xd7faff,2);edge.position.set(3,3,-4);sc.add(edge)
 studio.render(sc,cam);const url=studio.domElement.toDataURL();thumbnails.set(key,url);return url
}
let tab=0
function listFor(n){return goods.map((_,i)=>i).filter(i=>n===2?i<2:profile.qty[i]&&(n===0?i>=2&&![3,4].includes(goods[i][3]):[3,4].includes(goods[i][3])))}
function pickTab(n){tab=n;selected=listFor(n)[0]??-1;drawBag()}
function pickGear(i){selected=i;tab=i<2?2:[3,4].includes(goods[i][3])?1:0;drawBag()}
function enhance(){
 let i=selected;if(i<2||!profile.qty[i]||grade(i)>=5)return
 let price=grade(i)*45;if(profile.gold<price)return
 profile.gold-=price;profile.up[i]++;max=healthLimit();saveRun();drawBag()
}
function tile(i,slot=0){
 if(i==null)return '<button class="emptyTile" onclick="pickTab('+([3,4].includes(slot)?1:0)+')">'+slotNames[slot]+'</button>'
 let g=goods[i],lv=i<2?0:grade(i),worn=profile.gear.includes(i)
 return `<button title="${g[0]}" class="itemTile ${selected===i?'marked':''}" style="--tint:${g[2]}" onclick="pickGear(${i})"><img alt="${g[0]}" src="${portrait(i)}"><span>${i<2?'×'+profile.qty[i]:'Lv'+lv}</span><strong>${i<2?'':slot?'+'+power(i):worn?'✓':'×'+profile.qty[i]}</strong>${lv?'<small>'+stars(lv)+'</small>':''}</button>`
}
function drawBag(){
 let p=profile,i=selected,g=goods[i],slot=g?.[3],lv=i>=2?grade(i):0,items=listFor(tab)
 let disabled=!g||!p.qty[i]||(!slot&&(i?mp>=100:hp>=max))
 dialog.innerHTML=`<section class="closet">
 <header><div id="closetName"></div><span>◈ ${p.gold} vàng</span><span>Cấp ${p.lv}　${stars(rank())}</span><button onclick="closeBag()">Đóng ×</button></header>
 <div class="displayRow"><div class="stand"><img src="${portrait(-1)}"><div>HP ${Math.ceil(hp)}/${max}　 MP ${Math.ceil(mp)}/100<br> Công +${attackBonus()}　${progress()}</div></div>
 <div class="worn">${equipOrder.map(k=>tile(p.gear[k],k)).join('')}</div>
 <div class="detail">${g?`<img src="${portrait(i)}"><h3>${g[0]}</h3>${slotNames[slot]} · ${g[5]}<p>${statText(i)} ${lv?'<br>'+stars(lv):''}</p>
 <button onclick="useItem(${i})" ${disabled?'disabled':''}>${slot?p.gear[slot]===i?'Tháo ra':'Trang bị':'Sử dụng'}</button>
 ${slot?`<button class="forge" onclick="enhance()" ${lv===5||p.gold<lv*45?'disabled':''}>${lv===5?'Tối đa 5 sao':'Cường hóa · '+lv*45+' vàng'}</button>`:`<button class="forge" onclick="buyItem(${i})" ${p.gold<(i?20:25)?'disabled':''}>Mua · ${i?20:25} vàng</button>`}`:'Hạ quái để thu thập vật phẩm.'}</div></div>
 <nav>${['Trang bị','Nhẫn & ngọc','Bình thuốc'].map((t,n)=>'<button class="'+(tab===n?'chosen':'')+'" onclick="pickTab('+n+')">'+t+'</button>').join('')}</nav>
 <div class="storegrid">${items.map(k=>tile(k)).join('')}${'<div></div>'.repeat(Math.max(0,6-items.length))}</div>
 <footer>${storageOK?'Mỗi 2 bản trùng tăng 1 sao. Dùng vàng để cường hóa ngay.':'Không thể lưu trên trình duyệt này.'}</footer></section>`
 el('closetName').textContent=nick
}
function begin(){
 
 profile=fresh();nick=alias.value.trim()||'Dạ Ảnh';ac??=new AudioContext;stage=0;showStages('new')}
function popup(title,msg,label,fn){resetHand();mode='wait';dialog.innerHTML='<div class=box><small>◆　ĐẶC VỤ BÓNG ĐÊM　◆</small><h2>'+title+'</h2><p>'+msg+'</p><button class=gold>'+label+'</button></div>';dialog.querySelector('button').onclick=()=>{dialog.innerHTML='';mode='play';fn?.()}}
let zones=[],gate=null,gateReady=false,gateActive=false,gatePos=new V(0,0,-9),spellClock=0
const arts=['Hỏa ngục liên hoàn','Thiên lôi thập tự','Địa ngục trấn','Huyết nguyệt truy hồn','Vạn tinh diệt thế']
const mobNames=['Hỏa lang','Thủy linh','Dực yêu','Huyết nhện']
const sky=[0x334965,0x085062,0x302048,0x58162e,0x342750]
function clearZones(){
 for(let z of zones){world.remove(z.obj);z.obj.traverse(m=>{if(m.material?.transparent)m.material.dispose()})}
 zones=[];el('warning').textContent=''
}
function arenaStart(){
 clearZones();gateReady=gateActive=false;spellClock=0;el('way').hidden=true
 S.background.setHex(sky[stage]);S.fog.color.setHex(sky[stage]);sun.color.setHex([0xffebcd,0x94ecff,0xb49cff,0xff9082,0xffdaa0][stage])
 const hue=['#ebbe74','#76f6fc','#c589ff','#ff446e','#ffdb64'][stage]
 let floorSeal=sheet(world,'seal',hue,6.48,.046);floorSeal.material.opacity=.17
 for(let k=0;k<4;k++){
  let sigil=sheet(world,'seal',hue,1.32,.05)
  sigil.position.set(k%2?8:-8,.05,k<2?8:-8);sigil.material.opacity=.38
 }
 gate=group(world);gate.position.copy(gatePos);gate.rotation.y=.785
 for(let s of [-1,1]){
  cyl(gate,red,s*1.68,1.92,0,.157,.21,3.84)
  for(let y of [.24,3.35,3.66])cyl(gate,gold,s*1.68,y,0,.26,.26,.13)
  cyl(gate,'#ffc665',s*2.06,3.16,0,.162,.162,.49)
  box(gate,gold,s*2.14,4.07,0,1.1,.13,.84).rotation.z=s*.36
 }
 box(gate,black,0,3.83,0,5,.38,.94);box(gate,gold,0,3.61,0,4.93,.075,.89)
 gate.disk=mesh(gate,geo.portal??=new T.TorusGeometry(1.48,.059,8,72),0x947343,0,1.72,0)
 gate.magic=sheet(gate,'seal',cyan,1.58,1.72);gate.magic.rotation.x=0;gate.magic.visible=false
 gate.glow=sheet(gate,'mist',cyan,2.12,1.72);gate.glow.rotation.x=0;gate.glow.visible=false
}
function unlockGate(){
 gateReady=true;gate.magic.visible=gate.glow.visible=true;gate.disk.material=mat[cyan];gate.disk.material.needsUpdate=true
 el('way').hidden=false;el('way').textContent='Đi tới cổng · '+(maps[stage+1]||'Kết cục')+' [F]';keys={};target=null
}
function enterGate(){
 if(!gateReady||mode!='play')return
 if(hero.position.distanceTo(gatePos)>1.65){keys={};target=gatePos.clone();return}
 gateReady=false;gateActive=true;el('way').hidden=true
 if(stage<4){stage++;start()}else conclusion()
}
function radarFrame(){
 let ctx=el('radar').getContext('2d')
 ctx.clearRect(0,0,182,154);ctx.save();ctx.translate(91,77);ctx.rotate(Math.PI/4)
 ctx.fillStyle='#182b3c';ctx.fillRect(-52,-52,104,104);ctx.strokeStyle='#b59a62';ctx.strokeRect(-52,-52,104,104)
 function dot(p,r,c){ctx.beginPath();ctx.arc(p.x*4,p.z*4,r,0,7);ctx.fillStyle=c;ctx.fill()}
 for(let z of zones)dot(z.obj.position,z.r*4,'#ff544850')
 dot(gatePos,6,gateReady?'#4dffde':'#aa8654')
 for(let e of enemies)dot(e.position,e.b?6:3,e.b?'#ffb04a':'#ff6464')
 dot(hero.position,4,'white');ctx.restore()
 if(gateReady){gate.magic.rotation.z=time;gate.glow.material.opacity=.65+.24*Math.sin(time*4)}
}
function danger(x,z,r,d,dmg,color,name){
 let obj=group(world);obj.position.set(x,.07,z)
 let area=new T.Mesh(geo.area??=new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0xff2727,transparent:true,opacity:.37,depthWrite:false}))
 area.rotation.x=-Math.PI/2;area.scale.setScalar(r);obj.add(area)
 ring(obj,'#ff6653',r,.04)
 let seal=sheet(obj,'seal',color,r*1.05,.06)
 zones.push({obj,area,seal,r,d,t:0,dmg,color,name})
}
function ultimate(e){
 let p=hero.position,a=arts[stage],color=['#ff702f','#6effff','#d686ff','#ff417f','#ffe087'][stage]
 let strike=(x,z,r,d)=>danger(x,z,r,d,34+stage*6,color,a)
 if(stage===0)for(let i=-1;i<=1;i++)strike(p.x+4*i,p.z,2.65,1.65+.24*Math.abs(i))
 if(stage===1)for(let i=-2;i<=2;i++){strike(p.x+i*3,p.z,1.94,1.7);if(i)strike(p.x,p.z+i*3,1.94,1.7)}
 if(stage===2)strike(e.position.x,e.position.z,5.6,2.12)
 if(stage===3)for(let i=0;i<7;i++)strike(p.x+Math.cos(i)*i*.86,p.z+Math.sin(i)*i*.86,2.4,1.48+i*.25)
 if(stage===4){strike(p.x,p.z,3.4,1.86);for(let i=0;i<8;i++)strike(p.x+5.6*Math.cos(i*.7854),p.z+5.6*Math.sin(i*.7854),1.71,2.35)}
}
function hazards(){
 spellClock=Math.max(0,spellClock-dt)
 let active=''
 zones=zones.filter(z=>{
  z.t+=dt;let v=z.t/z.d
  if(v<1){z.seal.rotation.z+=dt*2;z.area.material.opacity=.18+.33*v;z.seal.scale.setScalar(z.r*(.22+.84*v));active=z.name;return true}
  if(!z.fired){
   z.fired=true;shake=.21
   if(!spellClock&&z.obj.position.distanceTo(hero.position)<=z.r){hp-=z.dmg;spellClock=.48}
   z.beams=[]
   for(let j=0;j<6;j++){
    let beam=sheet(z.obj,j%2?'bolt':'mist',z.color,1,3,true)
    beam.position.x=Math.sin(j*2.1)*z.r*.55;beam.position.z=Math.cos(j*2.1)*z.r*.55;z.beams.push(beam)
   }
  }
  let k=(z.t-z.d)/.72
  for(let m of z.beams){m.quaternion.copy(C.quaternion);m.scale.set(z.r*.75,4+Math.sin(k*3)*3,1);m.material.opacity=Math.max(0,1-k)}
  if(k<1)return true
  world.remove(z.obj);z.obj.traverse(m=>{if(m.material?.transparent)m.material.dispose()});return false
 })
 el('warning').textContent=active?'⚠ '+active+' · Né vùng đỏ':''
}
function defeat(){clearZones();popup('Nhiệm vụ thất bại','Di chuyển khỏi vùng đỏ trước khi pháp trận phát nổ. Nhấn Q để hồi máu.','Thử lại',start)}
function fight(){
 if(gateReady){if(hero.position.distanceTo(gatePos)<1.65)enterGate();return}
 hazards();if(hp<=0){defeat();return}
 let p=hero.position
 for(let e of enemies){
  let d=p.clone().sub(e.position),r=d.length(),k=e.kind,reach=e.b?2:[1.5,6.7,2,4.5][k]
  e.ice=(e.ice||0)-dt;if(e.ice>0)continue
  e.spell-=dt
  if(e.b&&e.spell<=0){ultimate(e);e.spell=e.hp<e.max*.5?4.35:6.4;e.wind=1.55}
  e.wind=Math.max(0,e.wind-dt)
  for(let f of enemies)if(f!==e&&f.position.distanceTo(e.position)<1.25)e.position.addScaledVector(e.position.clone().sub(f.position).normalize(),dt*2)
  walk(e,d,r>reach&&!e.wind?dt*(e.b?2.35:[3.25,1.18,2.1,1.62][k]):0)
  if(r<=reach||e.wind)e.rotation.y=Math.atan2(d.x,d.z)
  if(k===2&&!e.b)e.body.position.y+=.37+.21*Math.sin(time*4)
  e.at-=dt
  if(r<=reach&&e.at<=0&&!e.wind){
   e.hit=.28;e.at=e.b?1.7:[1.3,3.35,1.85,3.1][k]
   if(!e.b&&(k==1||k==3))danger(p.x,p.z,k==1?1.36:1.98,1.32,9+stage*2,k==1?cyan:'#ff768e',mobNames[k])
   else{hp-=e.b?17+stage*2:[5,0,9,0][k];fx(e.position,5,.7)}
   if(hp<=0){defeat();return}
  }
 }
}

const starSteps=[0,6,14,24,36]
function rank(){return starSteps.filter(x=>x<=profile.kills).length}
function grade(i){return Math.min(5,(i<4?1:i<9?i-3:[1,2,3,4,5,5,1,2,1,2,3,4,4,3][i-9])+(profile.up[i]||0)+Math.floor(Math.max(0,profile.qty[i]-1)/2))}
function stars(n){return '★'.repeat(n)+'☆'.repeat(5-n)}
function power(i){return goods[i][4]+(grade(i)-1)*[0,2,10,2,1,2,10,10,10][goods[i][3]]}
function statText(i){return i<2?goods[i][1]:'+'+power(i)+['',' sát thương',' HP tối đa',' sát thương',' MP/giây',' sát thương',' HP tối đa',' HP tối đa',' HP tối đa'][goods[i][3]]}
function progress(){return stars(rank())+' · '+(rank()==5?'Tối đa':profile.kills+'/'+starSteps[rank()]+' quái')}
function spawn(b){let n=b?1:5+stage;for(let i=0;i<n;i++){let k=b?0:(i+stage)%4,e=actor(world,0,b?2:1,k);e.wind=0;e.spell=1.25;e.position.set(Math.sin(i*6.28/n)*7,0,b?-4:Math.cos(i*6.28/n)*5-3);e.hp=e.max=b?490+stage*165:[66,56,98,74][k]+stage*15;e.b=b;e.at=1;e.scale.setScalar(b?1.63:k==0?1.15:.97);enemies.push(e)}}
function start(first=false){resetHand();dashLeft=dashWait=0;lastDir.set(0,0,-1);menu.hidden=true;hud.hidden=false;mode='play';resize();build();arenaStart();enemies=[];effects=[];casting=shake=0;target=null;cd=[0,0,0,0,0];mp=100;drops=[];logItems=[];pending=null;el("feed").innerHTML="";hp=max=healthLimit();saveRun();hero.scale.setScalar(1.25);hero.position.set(0,0,5);npc=actor(world,0xe6d09d,0);npc.position.set(-2,0,8);npc.rotation.y=2.3;if(!hero.halo)hero.halo=ring(hero,cyan,.65);spawn(false)
if(first===true)intro();else prologue()}
const chapters=[
 ['An Nhiên','Đội tìm kiếm vừa nhặt được máy liên lạc của Linh Nhi ngoài Cổng Sương. Quỷ Diện đang giữ cuộn băng bên trong. Đánh tan đội gác rồi lấy lại nó!','Em gái ngươi tự bước qua cổng. Nó còn dặn ta đừng để anh nó đi theo.','Cuộn băng của Linh Nhi','Anh còn nhớ hồi nhỏ mình gõ cửa thế nào không? Hai tiếng ngắn, một tiếng dài. Nếu nghe tiếng chuông khác đi, đừng tin lệnh của Shadow.'],
 ['An Nhiên','Chuông trên sân vừa phát lệnh sơ tán dân về phía Hắc Môn. Sai nhịp rồi! Hạ Lôi Hầu để ta ngắt tín hiệu.','Ta chỉ đánh chuông theo mật lệnh. Chữ ký của chỉ huy Raven đây, ngươi tự nhìn đi!','Mật lệnh thứ hai','Dưới dấu son của Raven còn một dòng chữ viết tay. “Giam người giữ chuông dưới Ngục Đá. Không để ông ta gặp đặc vụ Zero.”'],
 ['An Nhiên','Zero, người giữ chuông còn sống. Hạ Thiết Ngục để lấy chìa khóa. Ta sẽ đưa ông ấy ra bằng đường hầm.','Ngươi tưởng năm mảnh ấn dùng để đóng cửa sao? Cứ gom chúng lại đi. Chủ nhân ta đang chờ.','Người giữ chuông','Năm mảnh ấn là chìa khóa. Xoay sang trái thì đóng cửa, sang phải thì mở. Linh Nhi đã lấy trộm mảnh cuối, nhưng Xích Y bắt được con bé rồi.'],
 ['An Nhiên','Xích Y từng cùng chúng ta thề bảo vệ thành. Hôm nay hắn áp giải Linh Nhi lên Đài Huyết Nguyệt. Chặn hắn lại!','Raven hứa sẽ đưa cả đội chúng ta về từ cõi chết. Ngươi chưa từng muốn gặp lại họ sao, Zero?','Linh Nhi','Em đã thấy thứ ở phía bên kia. Chúng mang mặt đồng đội của anh, nhưng chẳng ai nhớ tên mình. Raven đã đeo mặt nạ Dạ Vương. Hắn đang giữ mảnh cuối.'],
 ['Linh Nhi','Em sẽ gõ chuông cho dân chạy khỏi điện. Anh đoạt lại mảnh ấn cuối từ Raven nhé. Hai tiếng ngắn, một tiếng dài. Nhớ đấy!','Ta đã mở Hắc Môn đêm đội ngươi chết. Giờ chỉ cần bóng tối trong ngươi, Abyss sẽ sống lại. Trả đồng đội về cho ta!','Tiếng chuông cuối','Mặt nạ Raven vỡ tan. Năm mảnh ấn khép thành một chiếc chìa khóa trong tay bạn. Hai tiếng ngắn, một tiếng dài. Linh Nhi vẫn chờ bên kia cánh cửa.']
]
function storyCard(title,message,label,next,alt,other){
 keys={};target=null
 popup(title,'',label,next)
 dialog.querySelector('p').textContent=message
 dialog.querySelector('small').textContent='1–'+(stage+1)+'  ◆  '+maps[stage].toUpperCase()
 if(alt){let btn=document.createElement('button');btn.textContent=alt;btn.onclick=other;dialog.firstChild.append(btn)}
}
function briefing(){let c=chapters[stage];storyCard(c[0]+' · '+realms[stage],c[1],'Nhận nhiệm vụ')}
function intro(){
 storyCard('2099 · Đêm Hắc Môn mở','Đêm ấy, cả đội Shadow mất liên lạc. Chỉ mình bạn trở về. Từ đó, mỗi lần nắm tay lại, bạn nghe tiếng đồng đội gọi tên mình từ trong bóng tối.','Tiếp tục',()=>{
 storyCard('Tín hiệu lúc 03 giờ 17',nick+', mật danh Zero. Ba ngày sau khi em gái bạn biến mất, máy liên lạc bỗng vang lên hai tiếng ngắn, một tiếng dài. Rồi giọng Linh Nhi thì thầm. “Anh ơi, đừng nghe lệnh sơ tán.”','Bắt liên lạc',prologue)
 },'Bỏ qua mở đầu',prologue)
}
function ending(dark){
 storyCard(dark?'Người gác Hắc Môn':'Bình minh trên thành',dark?'Bạn hút bóng tối vào người. Hắc Môn khép lại sau lưng. Từ bên kia, Linh Nhi gõ hai tiếng ngắn, một tiếng dài. Bạn gõ đáp. Trên ngai trống, chiếc mặt nạ bắt đầu liền lại.':'Bạn xoay chìa sang trái. Sức mạnh trong tay tan đi cùng tiếng gọi của đồng đội. Lần đầu sau nhiều đêm, thành phố im lặng. Rồi có tiếng gõ cửa quen thuộc. Linh Nhi đã về.','Về trang chủ',()=>{world.clear();stage=0;mode='menu';build();home()})
}
function advanceStory(b){
 let c=chapters[stage]
 if(!b){spawn(true);storyCard(lords[stage],c[2],'Giao chiến');return}
 storyCard(c[3],c[4],'Mở cổng dịch chuyển',unlockGate)
}
function conclusion(){
 let c=chapters[stage];storyCard(c[3],c[4],'Hy sinh sức mạnh',()=>ending(false),'Hấp thụ bóng tối',()=>ending(true))
}
const names=['Đánh','Nguyệt Trảm','Băng Trận','Liên Hoa','Thiên Phạt'],cost=[0,9,22,28,55],tones=[cyan,'#69ffeb','#71adff','#87ff97','#ffc752','#ff6147']
for(let i=1;i<=4;i++)skills.innerHTML+='<button onclick="cast('+i+')"></button>'
const plane=new T.PlaneGeometry(2,2),art={}
function paint(name,draw,n=512){
 const a=document.createElement('canvas');a.width=a.height=n;let x=a.getContext('2d');x.translate(n/2,n/2);x.strokeStyle=x.fillStyle='white';draw(x);art[name]=new T.CanvasTexture(a)
}
paint('mist',x=>{let g=x.createRadialGradient(0,0,0,0,0,128);[1,.6,.22,.06,0].forEach((v,i)=>g.addColorStop(i/4,'rgba(255,255,255,'+v+')'));x.fillStyle=g;x.fillRect(-128,-128,256,256)},256)
paint('seal',x=>{
 x.shadowBlur=7;x.shadowColor='white'
 for(let r of [110,113,188,209,214,240]){x.lineWidth=r==209?3:1.3;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}
 for(let j=0;j<48;j++){x.rotate(Math.PI/24);x.fillRect(-1,217,2,j%3?7:20)
 if(j%6==0){x.save();x.translate(0,198);x.rotate(.785);x.fillRect(-6,-6,12,12);x.restore()
 x.beginPath();x.moveTo(0,28);x.quadraticCurveTo(-61,89,0,182);x.quadraticCurveTo(61,89,0,28);x.stroke()
 for(let b=0;b<3;b++){let y=125+b*10;x.fillRect(-15,y,12,4);x.fillRect(j/6&(1<<b)?3:-4,y,j/6&(1<<b)?12:19,4)}
 }}
},512)
paint('slash',x=>{x.globalCompositeOperation='lighter'
 for(let j=0;j<110;j++){let r=200+(Math.random()-.5)*32;x.beginPath();x.lineWidth=j<8?4:Math.random()*2;x.globalAlpha=j<8?.75:.14;x.shadowBlur=j<8?15:4;x.shadowColor='white';x.arc(0,0,j<8?200+j:r,Math.random()*2,2.1+Math.random()*1.5);x.stroke()}
 for(let i=0;i<380;i++){x.rotate(.009);x.globalAlpha=Math.random();x.fillRect(178+Math.random()*60,0,1.8,Math.random()*9)}
})
paint('bolt',x=>{x.shadowColor='white';x.shadowBlur=9;x.beginPath();x.moveTo(0,-256);for(let i=1;i<32;i++)x.lineTo((Math.random()-.5)*112,i*16-256);x.lineTo(0,256);for(let w of [15,6,3]){x.globalAlpha=3/w;x.lineWidth=w;x.stroke()}})
function sheet(g,key,color,size,y,face=false){
 let m=new T.Mesh(plane,new T.MeshBasicMaterial({map:art[key],color,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}))
 m.position.y=y;m.scale.setScalar(size);m.userData.face=face;if(!face)m.rotation.x=-Math.PI/2;g.add(m);return m
}
let shake=0,casting=0,style=0
function fx(p,i,r){
 const g=group(world),c=tones[i],dur=[.42,.88,1.55,1.85,2.05,.36][i],anim=[]
 g.position.copy(p)
 let halo=sheet(g,'mist',c,3,1,true)
 if(i!=5){style=i;casting=dur;shake=i===4?.36:i===3?0:.1
 
 if(i>0){
 let seal=sheet(g,'seal',c,1,.08)
 anim.push(t=>{seal.scale.setScalar(Math.min(r,5.5)*Math.min(1,.15+t*4));seal.rotation.z=t*1.6;seal.material.opacity=.62*(1-t*t)})
 }
 if(i==0||i==1){
 for(let j=0;j<(i?7:1);j++){
 let pivot=group(g);pivot.rotation.y=j*1.047;let arc=sheet(pivot,'slash',j%2?cyan:'#b3ffff',1,.78)
 anim.push(t=>{let u=Math.min(1,t*1.6);pivot.rotation.y=j*1.047-4*t;arc.scale.setScalar(j?1.65:1+r*u);arc.position.x=j?r*u:0;arc.rotation.z=-5*t;arc.rotation.y=.27*Math.sin(j+t*7);arc.position.y=.85+.37*Math.cos(j+t*9)})
 }}
 if(i==2)for(let j=0;j<26;j++){
 let a=j*2.4,d=2.2+j%6*.67,h=1+j%4*.65,b=group(g);b.position.set(d*Math.cos(a),0,d*Math.sin(a));b.rotation.z=-.28*Math.cos(a);b.rotation.x=.28*Math.sin(a)
 cyl(b,0x50cfff,0,.5,0,0,.24,1,5);cyl(b,'#c9fcff',0,.5,.09,0,.052,.96,4)
 sheet(b,'mist',c,.86,.45,true);anim.push(t=>b.scale.y=h*Math.max(.001,Math.min(1,t*7-d*.35,(1-t)*4)))
 }
 if(i==3)for(let j=0;j<12;j++){
 let b=group(g);b.rotation.y=j*Math.PI/6;let petal=sheet(b,'mist',j%2?c:'#ffc9ea',1,1)
 anim.push(t=>{petal.position.z=.7+t*1.65;petal.rotation.x=-.38-t;petal.scale.set(.45,1.7,1);b.rotation.y=j*Math.PI/6+t*2;petal.position.y=.4+t*1.25})}
 if(i==4){
 let sky=sheet(g,'seal',c,3.3,5.4);anim.push(t=>{sky.rotation.z=-t*3;sky.material.opacity=.52*(1-t)})
 for(let j=0;j<18;j++){
 let a=j*2.4,d=1.6+j%7*.83,b=group(g);b.position.set(d*Math.cos(a),0,d*Math.sin(a))
 cyl(b,'#fff9cf',0,1.55,0,.105,0,3,4);box(b,gold,0,3,0,.92,.12,.15);box(b,gold,0,3.4,0,.11,.8,.11)
 let trail=sheet(b,'mist',c,1,2,true);trail.scale.set(.55,4,1)
 anim.push(t=>{let u=t-j*.018;b.position.y=Math.max(-.18,7-32*u);b.visible=u>0&&u<.69})
 }}
 }
 for(let e of enemies)if(i!=3&&i!=5&&p.distanceTo(e.position)<r){
 let b=group(g);b.position.copy(e.position).sub(p);sheet(b,'mist',c,1.45,1,true)
 if(i==4){let z=sheet(b,'bolt','#ffcd67',1,5,true);z.scale.set(2,6,1);anim.push(t=>z.material.opacity=.55+.45*Math.cos(t*80))}
 }
 let sparks=[]
 for(let j=0;j<(i==5||!i?14:76);j++){let m=sheet(g,'mist',j%3?c:'#ffffff',1,0,true),a=j*2.4,d=Math.random()*Math.min(7,r),v=Math.random()*3;sparks.push([m,a,d,v])}
 effects.push({g,t:0,dur,run(t){
 halo.scale.setScalar(1+Math.sin(t*Math.PI)*2);halo.material.opacity=.48*(1-t)
 for(let f of anim)f(t)
 for(let [m,a,d,v] of sparks){let k=d*(1-(1-t)**3);m.position.set(Math.cos(a+t)*k,.35+v*(i==3?t*1.5:Math.sin(Math.PI*t)),Math.sin(a+t)*k);m.scale.set(.063,.12+v*.06,1)}
 g.traverse(m=>{if(m.userData.face)m.quaternion.copy(C.quaternion);if(m.material?.transparent)m.material.opacity=Math.min(m.material.opacity,(1-t)*4)})
 }})
}
function updateFX(){
 casting=Math.max(0,casting-dt);shake=Math.max(0,shake-dt)
 C.position.x+=shake*Math.sin(time*91);C.position.y+=shake*.45*Math.cos(time*76)
 if(casting){let t=1-casting/[.42,.88,1.55,1.85,2.05][style];hero.body.rotation.y=(style==1?Math.PI*2:1.5)*Math.min(1,t*2)*(style==1?1:Math.sin(Math.PI*t));hero.body.position.y=Math.sin(t*Math.PI)*(style==4?1.45:.24);hero.blade.rotation.x=-.55-.9*Math.sin(t*6.28)}
 else hero.blade.rotation.x=-.55
 effects=effects.filter(f=>{f.t+=dt;f.run(Math.min(1,f.t/f.dur));if(f.t>=f.dur){world.remove(f.g);f.g.traverse(m=>{if(m.material?.transparent)m.material.dispose()});return false}return true})
}
function cast(i){if(!enemies.length||mode!='play'||cd[i]>0||mp<cost[i])return
let r=[2.6,4,6,3,18][i];cd[i]=[.45,1,4,7,10][i];mp-=cost[i];fx(hero.position,i,r)
let o=ac.createOscillator(),v=ac.createGain();o.connect(v);v.connect(ac.destination);o.frequency.value=300+90*i;o.frequency.exponentialRampToValueAtTime(65,ac.currentTime+.26);v.gain.value=.07;v.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.29);o.start();o.stop(ac.currentTime+.3)
if(i==3)hp=Math.min(max,hp+84)
hero.hit=.28
for(let e of enemies)if(e.position.distanceTo(hero.position)<r){e.hp-=([22,48,55,0,155][i]+(i==3?0:attackBonus()))*(role==1?1.25:1);if(i==2)e.ice=2;if(e.hp<=0)dropEnemy(e)}
let b=enemies[0].b;enemies=enemies.filter(e=>e.hp>0)
if(!enemies.length){clearZones();pending=b;mode='loot';keys={};target=null}}
function pause(){actionPanel()}
onkeydown=e=>{
 if(mode==='menu'||mode==='wait'||mode==='loot'||e.target===sideBox||e.target===liteBox)return
 if(e.code==='KeyM'&&mode==='play'){showStages('battle');return}
 if(e.code==='KeyF'&&gateReady&&mode==='play'){enterGate();return}
 if(e.code==='KeyB'||(mode==='bag'&&e.code==='Escape')){if(!e.repeat)toggleBag();return}
 if(mode==='bag')return
 if(e.code==='KeyQ'||e.code==='KeyE'){if(!e.repeat)useItem(e.code==='KeyQ'?0:1);return}
 if(e.code==='ShiftLeft'&&!e.repeat)dash();if(e.code==='Space')e.preventDefault()
 keys[e.code]=true;if(e.code=='Escape')pause();if(/^Digit[1-4]$/.test(e.code))cast(+e.key)}
onkeyup=e=>keys[e.code]=false;onblur=()=>{keys={};pause()}
R.domElement.onpointerdown=e=>{if(mode!='play')return;let ray=new T.Raycaster;ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},C);target=ray.ray.intersectPlane(new T.Plane(new V(0,1,0),0),new V)}
function walk(g,d,s){let a=Math.min(s,d.length());if(a>.00001){
 const angle=Math.atan2(d.x,d.z),diff=angle-g.rotation.y
 if(g===hero&&camOn&&dashLeft<=0)g.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt/.052))
 else g.rotation.y=angle
 g.position.addScaledVector(d.normalize(),a)}g.legs.forEach((l,i)=>l.rotation.x=a>.00001?Math.sin(time*13+i*Math.PI)*.65*Math.min(1,a/Math.max(.0001,dt*3)):0);g.body.position.y=.035*Math.sin(time*4);g.hit=Math.max(0,(g.hit||0)-dt);g.body.rotation.y=.68*Math.sin(g.hit*10)}
function bar(x,m,c){return '<i style="background:linear-gradient(90deg,'+c+' '+x/m*100+'%,#202639 0)">'+Math.ceil(x)+' / '+m+'</i>'}
