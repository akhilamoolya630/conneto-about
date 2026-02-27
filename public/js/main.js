// Navbar scroll
window.addEventListener('scroll',()=>document.getElementById('navbar').classList.toggle('scrolled',scrollY>60));

// Hamburger menu
const hamBtn=document.getElementById('hamBtn');
const mobMenu=document.getElementById('mobMenu');
if(hamBtn&&mobMenu){
  hamBtn.addEventListener('click',()=>{
    hamBtn.classList.toggle('open');
    mobMenu.classList.toggle('open');
    document.body.style.overflow=mobMenu.classList.contains('open')?'hidden':'';
  });
  mobMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    hamBtn.classList.remove('open');mobMenu.classList.remove('open');
    document.body.style.overflow='';
  }));
}

// Particle canvas
function initParticles(id,opts){
  const c=document.getElementById(id);if(!c)return;
  const ctx=c.getContext('2d');let W,H,P=[];
  const resize=()=>{W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;P=[];
    for(let i=0;i<(opts.n||65);i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,r:Math.random()*1.8+.8})};
  resize();window.addEventListener('resize',resize);
  (function loop(){
    ctx.clearRect(0,0,W,H);
    P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.28);ctx.fillStyle='rgba(168,85,247,.8)';ctx.fill()});
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
      const dx=P[i].x-P[j].x,dy=P[i].y-P[j].y,d=Math.hypot(dx,dy),D=opts.dist||125;
      if(d<D){ctx.beginPath();ctx.moveTo(P[i].x,P[i].y);ctx.lineTo(P[j].x,P[j].y);
        ctx.strokeStyle=`rgba(168,85,247,${(1-d/D)*.25})`;ctx.lineWidth=.7;ctx.stroke()}}
    requestAnimationFrame(loop);
  })();
}
initParticles('heroCanvas',{n:70,dist:130});
initParticles('ctaCanvas',{n:50,dist:120});

// Stats bar canvas orbs
(function(){
  const c=document.getElementById('statsCanvas');if(!c)return;
  const ctx=c.getContext('2d');
  let W,H,orbs=[];
  const colors=['rgba(124,58,237,','rgba(192,38,211,','rgba(99,102,241,','rgba(168,85,247,'];
  function resize(){W=c.width=c.offsetWidth;H=c.height=c.offsetHeight;}
  resize();window.addEventListener('resize',resize);
  for(let i=0;i<22;i++)orbs.push({x:Math.random()*1200,y:Math.random()*300,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.25,r:Math.random()*55+20,color:colors[Math.floor(Math.random()*colors.length)],a:Math.random()*.12+.04,phase:Math.random()*Math.PI*2,spd:Math.random()*.015+.005});
  let tick=0;
  (function loop(){
    ctx.clearRect(0,0,W,H);tick+=.012;
    orbs.forEach(o=>{
      o.phase+=o.spd;o.x+=o.vx;o.y+=o.vy;
      if(o.x<-o.r)o.x=W+o.r;if(o.x>W+o.r)o.x=-o.r;
      if(o.y<-o.r)o.y=H+o.r;if(o.y>H+o.r)o.y=-o.r;
      const alpha=o.a*(0.6+0.4*Math.sin(o.phase));
      const g=ctx.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);
      g.addColorStop(0,o.color+alpha+')');g.addColorStop(1,o.color+'0)');
      ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,6.28);ctx.fillStyle=g;ctx.fill();
    });
    for(let i=0;i<4;i++){
      const sx=(Math.sin(tick*1.3+i*1.57)*0.4+0.5)*W;
      const sy=(Math.cos(tick*.9+i*0.87)*0.4+0.5)*H;
      ctx.beginPath();ctx.arc(sx,sy,1.2,0,6.28);
      ctx.fillStyle=`rgba(255,255,255,${0.25+0.2*Math.sin(tick*3+i)})`;ctx.fill();
    }
    requestAnimationFrame(loop);
  })();
})();

// 3D tilt on stat boxes
document.querySelectorAll('.stat-box').forEach(box=>{
  box.addEventListener('mousemove',e=>{
    const r=box.getBoundingClientRect();
    const cx=r.left+r.width/2,cy=r.top+r.height/2;
    const dx=(e.clientX-cx)/r.width*2,dy=(e.clientY-cy)/r.height*2;
    box.style.transform=`translateY(-10px) scale(1.03) rotateX(${-dy*8}deg) rotateY(${dx*8}deg)`;
    box.style.transition='transform .1s,background .4s,border-color .4s,box-shadow .4s';
  });
  box.addEventListener('mouseleave',()=>{box.style.transform='';box.style.transition='all .4s cubic-bezier(.16,1,.3,1)';});
});

// Particle burst on stat count finish
function burst(el){
  const r=el.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  for(let i=0;i<18;i++){
    const p=document.createElement('span');
    p.style.cssText=`position:fixed;pointer-events:none;z-index:9999;width:5px;height:5px;border-radius:50%;background:hsl(${260+Math.random()*80},90%,70%);left:${cx}px;top:${cy}px;transform:translate(-50%,-50%)`;
    document.body.appendChild(p);
    const angle=Math.random()*Math.PI*2,dist=40+Math.random()*70,dur=500+Math.random()*400;
    const tx=Math.cos(angle)*dist,ty=Math.sin(angle)*dist;
    p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px)) scale(0)`,opacity:0}],{duration:dur,easing:'cubic-bezier(.2,.8,.4,1)',fill:'forwards'}).addEventListener('finish',()=>p.remove());
  }
}

// Reveal observer
const ro=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('on');ro.unobserve(x.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(r=>ro.observe(r));

// Mission/Vision observer
const mvObs=new IntersectionObserver(e=>e.forEach(x=>{
  if(x.isIntersecting){
    const delay=x.target.classList.contains('mv-card-v')?200:0;
    setTimeout(()=>x.target.classList.add('mv-on'),delay);
    mvObs.unobserve(x.target);
  }
}),{threshold:.12});
document.querySelectorAll('.mv-card').forEach(el=>mvObs.observe(el));

// Counter with elastic easing
function count(el){
  const t=+el.dataset.target,s=el.dataset.suffix||'',d=2600,t0=performance.now();
  function easeOutElastic(x){const c4=(2*Math.PI)/4.5;return x===0?0:x===1?1:Math.pow(2,-10*x)*Math.sin((x*10-0.75)*c4)+1}
  (function f(now){
    const p=Math.min((now-t0)/d,1);
    const eased=easeOutElastic(p);
    el.textContent=Math.round(eased*t).toLocaleString()+s;
    if(p<1){requestAnimationFrame(f)}else{
      el.textContent=t.toLocaleString()+s;
      const box=el.closest('.stat-box');
      if(box){box.classList.add('counted');burst(box);}
    }
  })(t0);
}
const co=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){
  const delay=+x.target.closest('.stat-box')?.dataset.delay||0;
  setTimeout(()=>count(x.target),delay);
  co.unobserve(x.target);
}}),{threshold:.5});
document.querySelectorAll('[data-target]').forEach(el=>co.observe(el));

// HOW IT WORKS tabs
function switchTab(id,el){
  document.querySelectorAll('.hiw-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.hiw-panel').forEach(p=>p.classList.remove('active'));
  el.classList.add('active');document.getElementById('tab-'+id).classList.add('active');
}
