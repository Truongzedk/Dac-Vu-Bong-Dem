const handUI=document.getElementById('handUI'), camBtn=document.getElementById('camBtn'), cameraVideo=document.getElementById('camVideo'), scopeView=document.getElementById('camScope'), handText=document.getElementById('handText'), pen=scopeView.getContext('2d')
const moveHand=new V(),lastDir=new V(0,0,-1),dashDir=new V()
let dashLeft=0,dashWait=0,camOn=false,camToken=0,camTrack=null,tracker=null,camFrame=0,finger=-1,changeAt=0,latched=-1,lastSeen=0,camBusy=false,camNotice='',noticeUntil=0
function resetHand(){stopDrive();autoHit=false;
 moveHand.set(0,0,0);finger=latched=-1;lastSeen=noticeUntil=0
}
function dash(){
 if(mode!=='play'||dashWait>0)return false
 dashDir.copy(lastDir);dashLeft=.18;dashWait=1.15;target=null;return true
}
function playerStep(x,z){
 dashWait=Math.max(0,dashWait-dt)
 let d=new V(x+z,0,z-x)
 let pace=1
 if(camOn){
  const motion=smoothDrive(performance.now(),dt)
  if(!d.lengthSq()&&motion.lengthSq()){
   d.copy(motion);pace=Math.min(1,d.length())
  }
 }
 if(d.lengthSq())target=null
 else if(target)d.copy(target).sub(hero.position)
 if(dashLeft>0){
  let step=Math.min(dashLeft,dt);dashLeft-=step
  walk(hero,dashDir.clone().multiplyScalar(5),step*23)
  hero.body.rotation.x=.39
  if(hero.halo)hero.halo.scale.setScalar(1.55)
 }else{
  hero.body.rotation.x=0
  if(hero.halo)hero.halo.scale.setScalar(1)
  if(d.length()>.02)lastDir.copy(d).normalize()
  walk(hero,d,dt*6*pace)
 }
 hero.position.clampScalar(-11.7,11.7)
}
function countFingers(p){
 let dist=(a,b)=>Math.hypot((p[a].x-p[b].x)*4/3,p[a].y-p[b].y)
 let straight=(a,b,c)=>{
  let u=dist(a,b),v=dist(c,b)
  return (u*u+v*v-dist(a,c)**2)/(2*u*v+.000001)<-.65
 }
 let n=0
 for(let t of [8,12,16,20])if(straight(t-3,t-2,t)&&dist(t,0)>dist(t-2,0)*1.13)n++
 let thumb=straight(2,3,4)&&dist(4,5)>dist(3,5)*1.11&&dist(4,17)>dist(5,17)*1.13
 return n+(thumb?1:0)
}
const airDot=document.getElementById('airDot')
let aimButton=null,aimTime=0,blockedUntil=0,pointX=0,pointY=0,autoHit=false
function clearAim(){
 aimButton=null;airDot.hidden=true
}
function pointMenu(p,now){
 if(!p||now<blockedUntil){clearAim();return}
 let x=Math.max(1,Math.min(innerWidth-1,(.90-p[8].x)*innerWidth/.80))
 let y=Math.max(1,Math.min(innerHeight-1,(p[8].y-.07)*innerHeight/.79))
 if(airDot.hidden){pointX=x;pointY=y}
 pointX+=(x-pointX)*.45;pointY+=(y-pointY)*.45
 airDot.hidden=false;airDot.style.left=pointX+'px';airDot.style.top=pointY+'px'
 let elem=document.elementFromPoint(pointX,pointY)
 let scroll=elem?.closest('.storegrid,.closet,.worldPage,#menu')
 if(scroll){let r=scroll.getBoundingClientRect();if(pointY<r.top+17)scroll.scrollTop-=10;else if(pointY>r.bottom-17)scroll.scrollTop+=10}
 let b=elem?.closest('button')
 if(b?.disabled||!b?.closest('#dialog,#menu'))b=null
 if(b!==aimButton){aimButton=b;aimTime=now}
 let ratio=b?Math.min(1,(now-aimTime)/800):0
 airDot.style.setProperty('--hold',ratio*100+'%')
 if(b&&ratio===1){
  clearAim();blockedUntil=now+750;b.click()
 }
}
function poseCode(p){
 let d=(i,j)=>Math.hypot((p[i].x-p[j].x)*4/3,p[i].y-p[j].y)
 let width=Math.max(d(5,17),d(0,9)*.75,.01)
 const extended=t=>d(t,0)>d(t-2,0)*1.14&&d(t,t-3)>d(t-2,t-3)*1.25
 if(extended(16)&&extended(20)){
  if(d(4,8)<.31*width&&extended(12))return 6
  if(d(4,12)<.31*width&&extended(8))return 7
 }
 // Codes 8 and 5 mean steering and neutral, respectively.
 if(extended(8)&&extended(12)&&!extended(16)&&!extended(20)){
  const gap=d(8,12)/width
  if(gap<=.37)return 8
  if(gap<.46&&performance.now()-driveAt<150)return 8
  if(gap>=.48)return 2
  return 5
 }
 const digits=countFingers(p)
 return digits===2?5:digits
}
function drawHand(p,j){
 let X=i=>(1-p[i].x)*320,Y=i=>p[i].y*240
 pen.strokeStyle=j?'#ffb68c':'#73ffef'
 for(let line of [[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[0,17]]){
  pen.beginPath();for(let i of line)pen.lineTo(X(i),Y(i));pen.stroke()
 }
 for(let i=0;i<21;i++){pen.fillStyle='#fff';pen.beginPath();pen.arc(X(i),Y(i),3,0,7);pen.fill()}
 const n=poseCode(p), anchors=n===8?[8,12]:[0,5,9,13,17]
 const x=anchors.reduce((s,i)=>s+X(i),0)/anchors.length,y=anchors.reduce((s,i)=>s+Y(i),0)/anchors.length
 pen.fillStyle='#ffbf39';pen.beginPath();pen.arc(x,y,8,0,7);pen.fill()
 return {p,n,x:x/320,y:y/240}
}
const glide=new V()
let driveAt=-Infinity,driving=false,fxPos=.5,fyPos=.5
const sideBox=document.getElementById('stickSide'),liteBox=document.getElementById('liteCam'),ratesBox=document.getElementById('rates')
let gameFrames=0,handFrames=0,rateTime=0
function camQuality(){
 const maxPixels=liteBox.checked?640000:1350000
 R.setPixelRatio(Math.min(devicePixelRatio,1,Math.sqrt(maxPixels/Math.max(1,innerWidth*innerHeight))))
}
sideBox.onchange=()=>{stopDrive();sideBox.blur()}
liteBox.onchange=()=>{camQuality();liteBox.blur()}
window.addEventListener('resize',()=>{if(camOn)camQuality()})
function measure(now){
 if(!rateTime)rateTime=now
 gameFrames++
 if(now-rateTime<1000)return
 const k=1000/(now-rateTime)
 ratesBox.textContent='Game '+Math.round(gameFrames*k)+' FPS · Tay '+Math.round(handFrames*k)+'/s'
 gameFrames=handFrames=0;rateTime=now
}
function stopDrive(){
 driveAt=-Infinity;driving=false
 moveHand.set(0,0,0);glide.set(0,0,0)
}
function smoothDrive(now,step){
 if(now-driveAt>165){moveHand.set(0,0,0);driving=false}
 const tau=moveHand.lengthSq()?.048:.035
 glide.lerp(moveHand,1-Math.exp(-Math.max(0,step)/tau))
 if(!moveHand.lengthSq()&&glide.lengthSq()<.0004)glide.set(0,0,0)
 return glide
}
function gameHands(hands,now){
 if(!hands.length||now<blockedUntil){
  autoHit=false;if(now<blockedUntil)stopDrive()
  if(now-lastSeen>280)resetHand()
  handText.textContent='Đưa tay vào khung';return
 }
 lastSeen=now
 const center=Number(sideBox.value),edge=.077
 const open=hands.filter(h=>h.n===8).sort((a,b)=>Math.hypot(a.x-fxPos,a.y-fyPos)-Math.hypot(b.x-fxPos,b.y-fyPos))[0]
 pen.strokeStyle='#ffdf76';pen.lineWidth=2;pen.beginPath();pen.arc(center*320,120,edge*240,0,7);pen.stroke()
 if(open){
  const elapsed=now-driveAt,dist=Math.hypot(open.x-fxPos,open.y-fyPos)
  const alpha=elapsed>165?1:1-Math.exp(-elapsed/(dist>.065?17:49))
  fxPos+=(open.x-fxPos)*alpha;fyPos+=(open.y-fyPos)*alpha;driveAt=now
  const dx=(fxPos-center)*4/3,dy=fyPos-.5,r=Math.hypot(dx,dy)
  driving=r>(driving?.056:edge)
  if(driving){
   const t=Math.min(1,Math.max(0,(r-.056)/.177))
   const speed=t*(1.45-.45*t)
   moveHand.set(dx+dy,0,dy-dx).normalize().multiplyScalar(speed)
  }else moveHand.set(0,0,0)
 }else if(now-driveAt>105||hands.some(h=>h.n===0||h.n===5&&countFingers(h.p)===5)){
  driving=false;moveHand.set(0,0,0)
 }
 let act=hands.find(h=>h.n!==5&&h.n!==8),n=act?.n??5
 if(n!==finger){finger=n;changeAt=now;autoHit=false;return}
 if(now-changeAt<(n===7?550:n===5?90:n===0||n===6?145:215))return
 autoHit=n===6
 if(n===5)camNotice=moveHand.lengthSq()?'Di chuyển':open?'Đứng yên':'Chụm trỏ + giữa để đi'
 else if(n===6)camNotice='Đánh thường'
 else if(n!==latched){
  if(n===7){actionPanel();blockedUntil=now+500;return}
  if(n===0)camNotice=dash()?'Lướt':'Lướt đang hồi'
  else if(!enemies.length)camNotice='Đã hết quái'
  else if(cd[n]>0)camNotice=names[n]+' đang hồi'
  else if(mp<cost[n])camNotice='Thiếu mana'
  else {cast(n);camNotice=n+' · '+names[n]}
 }
 latched=n;handText.textContent=(moveHand.lengthSq()&&n!==5?'Di chuyển + ':'')+camNotice
}
function onHand(result){
 if(!camOn)return
 const now=performance.now()
 pen.clearRect(0,0,320,240);pen.lineWidth=2
 handFrames++
 const hands=(result.multiHandLandmarks||[]).map(drawHand)
 if(mode!=='play'){
  resetHand()
  const pointer=hands.find(h=>h.n===1&&h.p[8].y<h.p[6].y)
  pointMenu(pointer?.p,now)
  handText.textContent=pointer?'Giữ trên nút 0,8 giây':'Chỉ ngón trỏ để chọn nút'
  return
 }
 clearAim();gameHands(hands,now)
}
function stopCam(msg=''){
 clearAim();camOn=false;camToken++;if(cameraVideo.cancelVideoFrameCallback)cameraVideo.cancelVideoFrameCallback(camFrame);else cancelAnimationFrame(camFrame);lastCameraTime=-1;R.setPixelRatio(Math.min(devicePixelRatio,1.6))
 camTrack?.getTracks().forEach(t=>t.stop());camTrack=null;cameraVideo.srcObject=null
 resetHand();camBtn.textContent='Bật webcam';handText.textContent=msg;handUI.classList.remove('live')
 pen.clearRect(0,0,320,240)
}
let lastCameraTime=-1
async function cameraLoop(token,stamp=cameraVideo.currentTime){
 if(!camOn||token!==camToken)return
 camFrame=cameraVideo.requestVideoFrameCallback
  ?cameraVideo.requestVideoFrameCallback((_,meta)=>cameraLoop(token,meta.mediaTime))
  :requestAnimationFrame(()=>cameraLoop(token))
 if(!camBusy&&cameraVideo.readyState>=2&&(stamp<lastCameraTime||stamp-lastCameraTime>=(liteBox.checked?.048:.001))){
  lastCameraTime=stamp
  camBusy=true
  try{await tracker.send({image:cameraVideo})}
  catch(e){console.error(e);if(camToken===token)stopCam('Lỗi nhận diện · Thử mở lại Chrome')}
  finally{camBusy=false}
 }

}
async function toggleCam(){
 if(camOn){stopCam();return}
 if(!navigator.mediaDevices?.getUserMedia){handText.textContent='Mở tệp bằng Chrome trên máy';return}
 let token=++camToken;camOn=true;camBtn.textContent='Tắt webcam';handText.textContent='Cho phép Chrome dùng camera…'
 try{
  const stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:30,max:30},facingMode:'user'},audio:false})
  if(camToken!==token){stream.getTracks().forEach(t=>t.stop());return}
  camTrack=stream;cameraVideo.srcObject=stream;await cameraVideo.play()
  if(token!==camToken)return
  stream.getVideoTracks()[0].onended=()=>{if(token===camToken)stopCam('Camera đã ngắt')}
  handUI.classList.add('live');handText.textContent='Đang khởi động MediaPipe…'
  if(!tracker){
   tracker=new Hands({locateFile:handAsset})
   tracker.setOptions({maxNumHands:2,modelComplexity:0,minDetectionConfidence:.68,minTrackingConfidence:.62})
   tracker.onResults(onHand)
  }
  rateTime=gameFrames=handFrames=0;camQuality();cameraLoop(token)
 }catch(e){console.error(e);if(token===camToken)stopCam(e.name==='NotAllowedError'?'Chưa có quyền camera · Kiểm tra Chrome và macOS':'Không mở được camera · Kiểm tra ứng dụng đang dùng camera')}
}
window.addEventListener('pagehide',()=>stopCam())
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCam()})

