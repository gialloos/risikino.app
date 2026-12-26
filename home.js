/* ================================================================
   RISIKINO — Site v2 interactions
   ================================================================ */

(function () {
  'use strict';

  // ---------- Theme ----------
  const THEME_KEY = 'risikino-ibrido-theme';
  const root = document.documentElement;

  const applyTheme = (dark) => {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#14110C' : '#F5F1EA');
  };

  // Follow system changes when the user has not set a manual preference
  const sysDark = window.matchMedia('(prefers-color-scheme: dark)');
  sysDark.addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) applyTheme(e.matches);
  });

  // Manual toggle — saves preference and overrides system
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') !== 'dark';
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
    });
  }

  // ---------- Navbar scroll state ----------
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 8) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile menu ----------
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const mobileClose = document.getElementById('mobile-close');

  const openMenu  = () => { hamburger.classList.add('open');    mobileMenu.classList.add('open');    document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { hamburger.classList.remove('open'); mobileMenu.classList.remove('open'); document.body.style.overflow = ''; };

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => hamburger.classList.contains('open') ? closeMenu() : openMenu());
    if (mobileClose) mobileClose.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // ---------- Carretto picker ----------
  const chips = document.querySelectorAll('.cart-chip');
  const bigCart = document.getElementById('cs-big-cart');
  const csName = document.getElementById('cs-name');
  const csDesc = document.getElementById('cs-desc');
  const csDescBox = document.querySelector('.cs-description');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');

      const color = chip.style.getPropertyValue('--cart-color');
      const name = chip.dataset.name;
      const desc = chip.dataset.desc;

      // animate carretto change — use style.color (works with currentColor in <use>)
      if (bigCart) {
        bigCart.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
        bigCart.style.transform = 'scale(0.82) rotate(-4deg)';
        setTimeout(() => {
          bigCart.style.color = color.trim();
          bigCart.style.transform = '';
        }, 180);
      }

      if (csName) {
        csName.style.opacity = '0';
        csName.style.transform = 'translateY(6px)';
        setTimeout(() => {
          csName.textContent = name;
          csName.style.transition = 'opacity 0.3s, transform 0.3s';
          csName.style.opacity = '1';
          csName.style.transform = '';
        }, 180);
      }
      if (csDesc) {
        csDesc.style.opacity = '0';
        setTimeout(() => {
          csDesc.textContent = desc;
          csDesc.style.transition = 'opacity 0.35s';
          csDesc.style.opacity = '1';
        }, 200);
      }
      if (csDescBox) {
        csDescBox.style.setProperty('--accent', color);
        const bar = csDescBox;
        bar.style.setProperty('transition', 'none');
      }
      // recolor the left bar of description
      const style = document.getElementById('dyn-style') || (() => {
        const s = document.createElement('style');
        s.id = 'dyn-style';
        document.head.appendChild(s);
        return s;
      })();
      style.textContent = `.cs-description::before { background: ${color.trim()} !important; }`;
    });
  });

  // ---------- Subtle parallax on paper bg ----------
  const topo = document.querySelector('.topo-contours');
  if (topo && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      topo.style.transform = `translateY(${y * 0.15}px)`;
    }, { passive: true });
  }

  // ---------- Smooth anchor scroll offset ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 60;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

})();
const screens=[
 [1,'Registra','Il primo dado è già partito?','Avvia Partita live per seguire la serata con il cronometro. Se avete già chiuso la scatola, scegli Registra partita giocata.'],
 [3,'Risultati','Chi ha vinto ieri sera?','Giulia ha conquistato 24 territori. Nel dettaglio trovi obiettivo, durata e punti di ogni giocatore.'],
 [4,'Storico','«Io quella sera non c’ero.»','Cerca Sofia nello storico. In due partite su cinque il suo nome è lì, nero su bianco.'],
 [5,'Record','Quanto è durata la più lunga?','Tre ore e quaranta. Nella stessa schermata trovi anche chi ha vinto più partite di fila.'],
 [6,'Punti Elo','Hai guadagnato punti?','Tocca la freccia accanto al tuo nome. Il grafico mostra come cambia il tuo punteggio da una partita alla successiva.'],
 [7,'Eliminazioni','Chi ti elimina più spesso?','Annota le eliminazioni durante la partita. In Predatore e preda puoi scoprire chi ti ha fatto fuori più volte.']
];
const menu=document.querySelector('.choices'),photo=document.querySelector('.display img');
function choose(index){
 const [id,name,title,copy]=screens[index];
 document.querySelector('.proof h3').textContent=title;
 document.querySelector('.proof p').textContent=copy;
 photo.src='assets/ui'+id+'.png'; photo.alt='Risikino · '+name;
 [...menu.children].forEach((el,n)=>el.setAttribute('aria-pressed',String(n===index)));
 if(index!==0&&!matchMedia('(prefers-reduced-motion: reduce)').matches)photo.animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:280});
}
screens.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s[1];b.onclick=()=>choose(i);menu.appendChild(b)});
choose(0);
document.querySelectorAll('.cart-chip').forEach(b=>{b.setAttribute('aria-pressed',b.classList.contains('is-active'));b.addEventListener('click',()=>document.querySelectorAll('.cart-chip').forEach(c=>c.setAttribute('aria-pressed',c===b)))});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.mobile-menu.open'))document.getElementById('mobile-close').click()});

(()=>{
 const root=document.querySelector('.showcase'),phone=root.querySelector('.phone'),video=phone.querySelector('video'),cuts=[0,5.8,10.8,15.8,21.8],upper=root.querySelector('.upper'),lower=root.querySelector('.lower'),motion=matchMedia('(prefers-reduced-motion: reduce)'),steps=root.querySelector('.steps'),pause=root.querySelector('.toggle');
 const scenes=[
 ['Testa a testa','«Ti batto sempre.»','4 partite insieme','2 a 2'],
 ['Risultati','«Chi ha vinto?»','Primo posto','Lorenzo!'],
 ['Record','«Una veloce.»','Partita più lunga','3h 40m'],
 ['Punti Elo','«Ho perso punti?»','Punti Elo','Il grafico']
 ];
 let active=0,playing=!motion.matches,visible=false,elapsed=0,last=0,frame=0;
 // Cloudflare can serve the entire MP4 even for a byte-range request.
 // Give browsers a seekable local copy using the existing HTTP cache.
 if(location.protocol.startsWith('http')){
  const src=video.currentSrc||video.src;
  const ready=async()=>{
   if(video.seekable.length && video.seekable.end(0)>=video.duration-.1)return;
   try{
    const response=await fetch(src,{cache:'force-cache'});
    if(!response.ok)return;
    const blob=await response.blob();
    if(blob.size<10000)return;
    const t=video.currentTime;
    video.src=URL.createObjectURL(blob);
    video.currentTime=t;sync()
   }catch{}
  };
  if(video.readyState>=1)ready();else video.addEventListener('loadedmetadata',ready,{once:true});
 }
 function animate(el,frames,time){if(!motion.matches)el.animate(frames,{duration:time,easing:'cubic-bezier(.18,.8,.25,1)'})}
 function select(i,dir=1){
  elapsed=0;last=0;active=i;const [title,line,label,value]=scenes[i];
  scenes.forEach((s,j)=>steps.children[j].setAttribute("aria-pressed",j===i));
  root.querySelector('.chapter').textContent=title;
  upper.querySelector('span').textContent=line;lower.querySelector('small').textContent=label;lower.querySelector('strong').textContent=value;
  root.style.setProperty('--progress',playing?'0':'1');
  animate(phone,[{transform:'rotateY(0)'},{transform:'rotateY('+dir*16+'deg) scale(.96)',offset:.28},{transform:'rotateY(0)'}],590);
  animate(upper,[{translate:'-42px 12px',opacity:0},{translate:'6px 0',opacity:1},{translate:'0 0'}],510);
  animate(lower,[{scale:.45,opacity:0},{scale:.6,opacity:0,offset:.26},{scale:1.09,opacity:1,offset:.75},{scale:1,opacity:1}],690);
  animate(root.querySelector('.terrain'),[{transform:'scale(.88) rotate(-8deg)'},{transform:'scale(1) rotate(0)'}],570)
 }
 function tick(){
  const t=video.currentTime,i=cuts.slice(1,4).filter(c=>t>=c).length;
  if(active!==i)select(i);
  root.style.setProperty('--progress',Math.min(1,(t-cuts[i])/(cuts[i+1]-cuts[i])));
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame);last=0;
  let run=playing&&visible&&!document.hidden;
  root.classList.toggle('stopped',!run);pause.textContent=playing?'Ⅱ':'▶';pause.setAttribute('aria-label',playing?'Pausa animazione':'Avvia animazione');
  if(run){video.play().catch(e=>{if(e.name==='NotAllowedError'){playing=false;sync()}});tick()}else video.pause()
 }
 function manual(i){video.currentTime=cuts[i]+.05;select(i,i<active?-1:1);sync()}
 scenes.forEach(([title],i)=>{let b=document.createElement('button');b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',i===0);b.onclick=()=>manual(i);steps.append(b)});
 root.querySelector('.advance').onclick=()=>manual((active+1)%scenes.length);
 pause.onclick=()=>{playing=!playing;sync()};
 document.addEventListener('visibilitychange',sync);motion.addEventListener('change',()=>{playing=!motion.matches;sync()});
 let x;phone.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});phone.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>48)manual((active+(dx<0?1:3))%4)},{passive:true});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()},{threshold:.17}).observe(root);sync()
})();
