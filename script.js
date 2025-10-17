/* File: js/script.js */
/* NOTE: minimal comments — why: canvas draws particles; form uses mailto fallback */

/* ---------- Mobile menu toggle ---------- */
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');
if (menuBtn) {
  menuBtn.addEventListener('click', ()=> {
    mainNav.classList.toggle('open');
  });
}

/* ---------- Simple particle background (Canvas) ---------- */
(function(){
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;

  function resize(){ w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  function rand(min,max){ return Math.random()*(max-min)+min; }

  function createParticles(n){
    particles = [];
    for (let i=0;i<n;i++){
      particles.push({
        x: rand(0,w),
        y: rand(0,h),
        r: rand(0.8,3.4),
        vx: rand(-0.3,0.6),
        vy: rand(-0.2,0.6),
        hue: rand(160,230),
        alpha: rand(0.2,0.9)
      });
    }
  }
  createParticles(Math.floor((w*h)/90000)); // density

  function draw(){
    ctx.clearRect(0,0,w,h);
    // subtle gradient overlay
    const g = ctx.createLinearGradient(0,0,w,h);
    g.addColorStop(0,'rgba(5,10,30,0.25)');
    g.addColorStop(1,'rgba(15,20,40,0.25)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,w,h);

    // draw particles
    for (let p of particles){
      p.x += p.vx;
      p.y += p.vy;
      // wrap
      if (p.x > w + 20) p.x = -20;
      if (p.x < -20) p.x = w + 20;
      if (p.y > h + 20) p.y = -20;
      if (p.y < -20) p.y = h + 20;

      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue},90%,60%,${p.alpha})`;
      ctx.shadowColor = `hsla(${p.hue},90%,60%,${Math.min(0.25,p.alpha)})`;
      ctx.shadowBlur = 12;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    }

    // connect near particles
    for (let i=0;i<particles.length;i++){
      for (let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const d = Math.sqrt(dx*dx+dy*dy);
        if (d < 120){
          ctx.beginPath();
          ctx.strokeStyle = `rgba(100,200,255,${(0.08*(120-d))/120})`;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x,a.y);
          ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- Contact form (mailto fallback) ---------- */
const contactForm = document.getElementById('contactForm');
if (contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const status = document.getElementById('formStatus');

    if (!name || !email || !message) {
      status.textContent = 'Iltimos, barcha maydonlarni to‘ldiring.';
      return;
    }

    const subject = encodeURIComponent(`Veb-sayt orqali xabar — ${name}`);
    const body = encodeURIComponent(`Ism: ${name}\nEmail: ${email}\n\n${message}`);
    // opens user's email client
    window.location.href = `mailto:ilhomjonovjasurbek8@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'Sizning email mijozingiz ochildi — xabarni yuboring yoki boshqa emaillardan biriga yozing.';
  });
}

/* Telegram button opens t.me link (user should replace with actual username) */
const tbtn = document.getElementById('sendTelegram');
if (tbtn){
  tbtn.addEventListener('click', ()=>{
    // replace 'your_telegram_username' with real username if desired
    window.open('https://t.me/', '_blank');
  });
}
