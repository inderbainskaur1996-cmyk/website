// Animation toggle
const html = document.documentElement;
const animToggle = document.getElementById('anim-toggle');
const animLabel = document.getElementById('anim-label');
animToggle.addEventListener('change', () => {
  animLabel.textContent = "Animations: " + (animToggle.checked ? "On" : "Off");
  if(animToggle.checked) html.classList.add('force-anim');
  else html.classList.remove('force-anim');
});

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Ripple effect
document.querySelectorAll('.ripple').forEach(btn=>{
  btn.addEventListener('click', function(e){
    const span=document.createElement('span');
    span.style.position='absolute'; span.style.borderRadius='50%';
    span.style.width=span.style.height='100px';
    span.style.left=(e.offsetX-50)+'px'; span.style.top=(e.offsetY-50)+'px';
    span.style.background='rgba(255,255,255,.6)';
    span.style.animation='ripple 0.6s linear';
    this.appendChild(span);
    setTimeout(()=>span.remove(),600);
  });
});

// BMI Calculator
const bmiForm=document.getElementById('bmi-form');
if(bmiForm){
  bmiForm.addEventListener('submit',e=>{
    e.preventDefault();
    const h=parseFloat(bmiForm.height.value)/100;
    const w=parseFloat(bmiForm.weight.value);
    if(!h||!w) return;
    const bmi=(w/(h*h)).toFixed(1);
    document.getElementById('bmi-result').innerHTML=`<p>Your BMI is <strong>${bmi}</strong></p>`;
  });
}

// Confetti on submit
function confettiBurst(){
  const c=document.getElementById('confetti'); const ctx=c.getContext('2d');
  c.width=innerWidth; c.height=innerHeight;
  const parts=[...Array(50)].map(()=>({x:c.width/2,y:c.height/3,vx:(Math.random()-0.5)*6,vy:Math.random()*-4-2,g:0.2,s:3+Math.random()*3,a:1}));
  function anim(){
    ctx.clearRect(0,0,c.width,c.height);
    parts.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.a-=0.01;ctx.globalAlpha=p.a;ctx.fillStyle='#'+Math.floor(Math.random()*16777215).toString(16);ctx.fillRect(p.x,p.y,p.s,p.s);});
    if(parts.some(p=>p.a>0)) requestAnimationFrame(anim);
  }
  anim();
}
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',confettiBurst));
