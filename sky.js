(function(){
var c=document.getElementById("sky"),x=c.getContext("2d"),rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var w,h,d,mx=0,my=0,tx=0,ty=0,sh=null,last=performance.now();
var N=matchMedia("(max-width:760px)").matches?150:280,K=["255,255,255","190,200,255","255,170,230","150,235,255"];
var S=[];for(var i=0;i<N;i++)S.push({x:Math.random()*2-1,y:Math.random()*2-1,z:.12+Math.random()*.88,h:Math.random(),c:K[i%4]});
function rs(){d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)}
rs();addEventListener("resize",rs);
addEventListener("pointermove",function(e){tx=e.clientX/w-.5;ty=e.clientY/h-.5});
function frame(t){
 var dt=rm?0:Math.min(50,t-last);last=t;
 var warp=window.__warp&&t-window.__warp<1400;
 mx+=(tx-mx)*.04;my+=(ty-my)*.04;
 x.clearRect(0,0,w,h);
 var cx=w/2-mx*46,cy=h/2-my*46,f=Math.max(w,h)*.5;
 for(var i=0;i<N;i++){var s=S[i],pz=s.z;
  s.z-=dt*(warp?.0016:.00003)*(.4+s.h);
  if(s.z<=.05){s.z=1;s.x=Math.random()*2-1;s.y=Math.random()*2-1;pz=s.z}
  var sx=cx+s.x/s.z*f,sy=cy+s.y/s.z*f;
  if(sx<-20||sx>w+20||sy<-20||sy>h+20)continue;
  var a=.45+.55*Math.sin(t*.002+s.h*50);
  if(warp){var px=cx+s.x/pz*f,py=cy+s.y/pz*f;x.strokeStyle="rgba("+s.c+",.9)";x.lineWidth=1.4;x.beginPath();x.moveTo(px,py);x.lineTo(sx,sy);x.stroke()}
  else{x.fillStyle="rgba("+s.c+","+a.toFixed(2)+")";x.beginPath();x.arc(sx,sy,(1-s.z)*1.6+.4,0,6.3);x.fill()}
 }
 if(!rm){
  if(!sh&&Math.random()<.004)sh={x:Math.random()*w,y:Math.random()*h*.4,l:0};
  if(sh){sh.x-=dt*.9;sh.y+=dt*.45;sh.l+=dt;var g=x.createLinearGradient(sh.x,sh.y,sh.x+120,sh.y-60);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(1,"rgba(255,255,255,0)");x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(sh.x,sh.y);x.lineTo(sh.x+120,sh.y-60);x.stroke();if(sh.l>900)sh=null}
  requestAnimationFrame(frame)}
}
requestAnimationFrame(frame);
})();
