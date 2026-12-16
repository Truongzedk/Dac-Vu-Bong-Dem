const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../ai_cam/controls.js','utf8')
const code=src.slice(src.indexOf('function countFingers'),src.indexOf('const airDot'))+src.slice(src.indexOf('function poseCode'),src.indexOf('function drawHand'))
const poseCode=vm.runInNewContext(code+';poseCode',{performance:{now:()=>1000},driveAt:-Infinity})
function hand(k,gap=0.17){
 let p=Array.from({length:21},()=>({x:.5,y:.78}))
 function pt(i,x,y){p[i]={x:.5+x*.15,y:.8-y*.2}}
 for(let j=0;j<4;j++){
 let i=5+4*j,x=(j-1.5)/3
 pt(i,x,1);pt(i+1,x,1.35);pt(i+2,x,1.49)
 pt(i+3,j<2?(j-.5)*gap-1/3:x,j<k?2:1.12)
 }
 return p
}
for(let [k,g,n] of [[2,.16,8],[2,.40,5],[2,.8,2],[1,.33,1],[3,.33,3],[4,.33,4],[0,.33,0]])assert.equal(poseCode(hand(k,g)),n)
console.log('PASS')
