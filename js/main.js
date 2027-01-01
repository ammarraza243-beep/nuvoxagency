(()=>{
const C=window.NUVOX_CONFIG||{},D=window.NUVOX_DOTS||[];
const LIST=(window.NUVOX_PROJECTS||[]).filter(p=>C.showPlaceholders!==false||!p.placeholder);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],sleep=t=>new Promise(r=>setTimeout(r,t));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,E='cubic-bezier(.76,0,.24,1)',O='cubic-bezier(.22,1,.36,1)',DUR=1050;
const TITLES={home:'NuvoxAgency | Branding, Web Design & Social Media Agency',portfolio:'Work — NuvoxAgency',services:'Services — NuvoxAgency',about:'Team — NuvoxAgency',faqs:'FAQs — NuvoxAgency',contact:'Contact — NuvoxAgency'};
const H=document.documentElement,pj=$('#pj'),mb=$('#mb'),deck=$('#deck');
const PATH=()=>location.pathname+location.search,pad=n=>String(n).padStart(2,'0');
const mod=e=>e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button>0;
let ready=0,pi=0,pjPush=0,pjTok=0;

/* ---------- FAQ data ---------- */
/* ---------- services: what each one is, how we help, what you get ---------- */
const SV=[
 {name:'Branding & Identity',art:'brand',desc:'Logos, visual systems and guidelines that hold up from a business card to a billboard.',
  how:['Find what makes you different and turn it into one clear idea','Design a logo, colours and type that work at every size','Write simple guidelines so everyone uses the brand the same way','Roll it out across social, print, packaging and signage'],
  get:['Brand strategy','Logo','Colours & type','Guidelines','Stationery']},
 {name:'UI/UX Design',art:'ui',desc:'Product and website interfaces designed around how people actually use them.',
  how:['Map what your users want to do and where they get stuck','Sketch the flow in wireframes before any visual design','Design clean, accessible screens for phone and desktop','Build a clickable prototype so developers build the right thing'],
  get:['User flows','Wireframes','UI design','Prototype']},
 {name:'Web Development',art:'web',desc:'Fast, accessible websites and web apps built with HTML, CSS and JavaScript.',
  how:['Build pages that load fast and are easy for Google to read','Make every page work on phones first','Connect forms, payments and the tools you already use','Hand over a site your team can update without us'],
  get:['Website','Landing pages','CMS setup','Launch & hosting']},
 {name:'Digital Marketing',art:'mkt',desc:'Campaigns and ad creative planned around clear goals, then measured and improved.',
  how:['Agree on goals you can measure: leads, sales or reach','Choose who to target and on which platforms','Create ad versions and test them against each other','Report what worked and move budget to it'],
  get:['Campaign plan','Paid ads','Ad creative','Monthly report']},
 {name:'Social Media',art:'social',desc:'Content systems and campaigns that look like you on every feed.',
  how:['Plan a monthly content calendar around your goals','Design templates so every post is recognisably yours','Write captions in English and Urdu','Keep a steady posting rhythm your audience can rely on'],
  get:['Content calendar','Post designs','Reels','Templates'],
  proof:'Burrak Organization grew from 7K to 40K followers with our daily content.'},
 {name:'Motion Graphics',art:'motion',desc:'Logo animations, explainers and ads that give your brand movement.',
  how:['Turn a complex idea into a short, clear explainer','Animate your logo for intros and videos','Add motion to ads so they stop the scroll','Deliver every size: reels, stories and YouTube'],
  get:['Logo animation','Explainer video','Animated ads','Social cut-downs']},
 {name:'Photography & Video',art:'photo',desc:'Product shoots, brand films and edits made for screens.',
  how:['Plan each shoot around where the content will be used','Shoot products, people and places in your brand style','Edit, colour-grade and add captions and music','Export every format your channels need'],
  get:['Product photos','Brand film','Reels','Edited footage']},
 {name:'UGC Ads',art:'ugc',desc:'Creator-style video ads that feel native to the feed and sell the product.',
  how:['Write hooks and scripts that sound like a real customer','Match you with creators who fit your audience','Edit fast cuts with captions for sound-off viewing','Make several versions so you can test what sells'],
  get:['Scripts','Creator videos','Edited ads','Hook variations']},
 {name:'E-commerce',art:'shop',desc:'Online stores that sell on Shopify, Etsy, eBay and Gumroad, plus books on Amazon KDP.',
  how:['Set up a new store or redesign the one you have','Design product images and mockups that win the click','Write titles, descriptions and tags people search for','Prepare KDP book covers and Gumroad product pages'],
  get:['Store setup','Listing images','Product SEO','Mockups']}];
const F='font-family="Outfit,sans-serif" stroke="none"';
const SVI={
 brand:`<g class="dim"><rect x="104" y="34" width="112" height="112"/><circle cx="160" cy="90" r="56"/><path d="M104 34 216 146M216 34 104 146M160 20v140M90 90h140"/></g><path class="fw float" d="M160 52 196 124H124Z"/><circle cx="160" cy="104" r="11" fill="#070707" stroke="none"/><text x="44" y="102" font-size="30" font-weight="600" fill="#fff" ${F}>Aa</text><rect class="fw" x="244" y="50" width="26" height="26" rx="6"/><rect class="fm" x="244" y="80" width="26" height="26" rx="6"/><rect class="fg" x="244" y="110" width="26" height="26" rx="6"/>`,
 ui:`<rect x="56" y="30" width="168" height="120" rx="10"/><path class="dim" d="M56 50h168"/><circle class="fm" cx="70" cy="40" r="3"/><circle class="fm" cx="80" cy="40" r="3"/><circle class="fm" cx="90" cy="40" r="3"/><rect class="fw" x="72" y="64" width="70" height="12" rx="3"/><rect class="fg" x="72" y="84" width="136" height="7" rx="3.5"/><rect class="fg" x="72" y="97" width="110" height="7" rx="3.5"/><rect class="fw" x="72" y="116" width="52" height="20" rx="10"/><rect class="dim dash" x="150" y="60" width="58" height="46" rx="4"/><rect x="238" y="58" width="48" height="90" rx="9"/><rect class="fg" x="246" y="72" width="32" height="22" rx="3"/><rect class="fg" x="246" y="100" width="32" height="5" rx="2.5"/><rect class="fg" x="246" y="110" width="24" height="5" rx="2.5"/><rect class="fw" x="246" y="126" width="22" height="10" rx="5"/><path class="fw float" d="M132 116v26l7-7 6 12 5-2.5-6-12h10z"/>`,
 web:`<rect x="52" y="28" width="216" height="124" rx="10"/><path class="dim" d="M52 48h216"/><circle class="fm" cx="66" cy="38" r="3"/><circle class="fm" cx="76" cy="38" r="3"/><circle class="fm" cx="86" cy="38" r="3"/><rect class="fg" x="104" y="33" width="112" height="10" rx="5"/><g stroke-width="4"><path d="M130 74 110 96 130 118"/><path d="M190 74 210 96 190 118"/><path d="M170 68 150 124"/></g><g class="float"><circle class="fw" cx="250" cy="138" r="22"/><text x="250" y="144" text-anchor="middle" font-size="15" font-weight="700" fill="#070707" ${F}>100</text></g>`,
 mkt:`<path class="dim" d="M52 150H272M52 150V30"/><rect class="fg" x="72" y="118" width="26" height="32" rx="4"/><rect class="fg" x="110" y="102" width="26" height="48" rx="4"/><rect class="fm" x="148" y="86" width="26" height="64" rx="4"/><rect class="fm" x="186" y="68" width="26" height="82" rx="4"/><rect class="fw" x="224" y="46" width="26" height="104" rx="4"/><path stroke-width="2.5" d="M80 104 118 88 156 72 194 54 236 32"/><path stroke-width="2.5" d="M223 31h14v14"/><g class="float"><circle cx="92" cy="56" r="20"/><circle cx="92" cy="56" r="11"/><circle class="fw" cx="92" cy="56" r="4"/></g>`,
 social:`<rect x="112" y="14" width="96" height="152" rx="14"/><circle class="fm" cx="132" cy="36" r="8"/><rect class="fg" x="146" y="31" width="44" height="5" rx="2.5"/><rect class="fg" x="146" y="40" width="28" height="4" rx="2"/><rect class="fw" x="122" y="56" width="24" height="24" rx="3"/><rect class="fm" x="148" y="56" width="24" height="24" rx="3"/><rect class="fg" x="174" y="56" width="24" height="24" rx="3"/><rect class="fm" x="122" y="82" width="24" height="24" rx="3"/><rect class="fg" x="148" y="82" width="24" height="24" rx="3"/><rect class="fw" x="174" y="82" width="24" height="24" rx="3"/><rect class="fg" x="122" y="108" width="24" height="24" rx="3"/><rect class="fw" x="148" y="108" width="24" height="24" rx="3"/><rect class="fm" x="174" y="108" width="24" height="24" rx="3"/><rect class="fg" x="122" y="142" width="76" height="6" rx="3"/><g class="float"><rect class="fw" x="216" y="40" width="70" height="30" rx="15"/><path fill="#070707" stroke="none" d="M234 50.5c-2.5-3-7.5-1-6.5 2.6.8 2.5 6.5 6.9 6.5 6.9s5.7-4.4 6.5-6.9c1-3.6-4-5.6-6.5-2.6z"/><text x="265" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="#070707" ${F}>40K</text></g><g class="dim"><rect x="36" y="104" width="62" height="28" rx="14"/></g><circle class="fm" cx="54" cy="118" r="3"/><circle class="fm" cx="67" cy="118" r="3"/><circle class="fm" cx="80" cy="118" r="3"/>`,
 motion:`<path class="dim" d="M48 150H272"/><path class="fw" d="M70 144l6 6-6 6-6-6z"/><path class="fw" d="M160 144l6 6-6 6-6-6z"/><path class="fw" d="M250 144l6 6-6 6-6-6z"/><path stroke-width="2.5" d="M70 128C130 128 140 46 250 46"/><circle class="fg" cx="112" cy="122" r="8"/><circle class="fm" cx="146" cy="92" r="10"/><circle class="fw" r="8"><animateMotion dur="3.2s" repeatCount="indefinite" path="M70 128C130 128 140 46 250 46"/></circle><g class="dim"><circle cx="250" cy="102" r="22"/></g><path class="fw" d="M244 91v22l18-11z"/>`,
 photo:`<rect x="74" y="46" width="172" height="110" rx="16"/><path d="M120 46l10-16h60l10 16"/><circle cx="160" cy="101" r="38"/><g class="spin"><circle cx="160" cy="101" r="26"/><path class="dim" d="M160 75 172 101M186 101 166 124M176 121 148 118M134 101 154 78M144 81 168 84M152 124 140 98"/></g><circle class="fw" cx="160" cy="101" r="8"/><rect class="fm" x="92" y="60" width="18" height="10" rx="3"/><circle class="fw" cx="226" cy="64" r="5"/>`,
 ugc:`<rect x="118" y="12" width="84" height="156" rx="14"/><circle class="fm" cx="160" cy="68" r="16"/><path class="fm" d="M130 126c0-22 13-34 30-34s30 12 30 34z"/><rect class="fw" x="128" y="134" width="64" height="8" rx="4"/><rect class="fg" x="136" y="146" width="48" height="6" rx="3"/><g class="float"><rect class="fw" x="24" y="44" width="96" height="34" rx="17"/><text x="72" y="66" text-anchor="middle" font-size="12" font-weight="600" fill="#070707" ${F}>“I love it!”</text></g><text x="252" y="104" text-anchor="middle" font-size="17" fill="#fff" ${F}>★★★★★</text><g class="dim"><path d="M214 118h76"/></g>`,
 shop:`<path d="M112 66h96l10 90H102z"/><path d="M136 66v-8a24 24 0 0 1 48 0v8"/><circle class="fw" cx="160" cy="110" r="12"/><g class="float"><path class="fw" d="M214 40h44l14 16-14 16h-44z"/><circle fill="#070707" stroke="none" cx="222" cy="56" r="4"/><text x="245" y="61" text-anchor="middle" font-size="13" font-weight="700" fill="#070707" ${F}>-33%</text></g><path d="M40 74h12l10 40h40l8-28H58"/><circle cx="68" cy="124" r="5"/><circle cx="96" cy="124" r="5"/>`};
const svArt=k=>`<svg viewBox="0 0 320 180" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(SVI[k]||'').replace(RM?/<animateMotion[^>]*\/>/g:/$^/,'')}</svg>`;
const FQ=[['General',[['What is Nuvox?','Nuvox is a creative digital agency offering branding, design, marketing, website development, animation, and content production services.'],['What types of businesses do you work with?','We work with businesses, startups, entrepreneurs, and established brands looking to improve their digital presence.'],['Do you work with international clients?','Yes. We welcome projects from businesses and clients across different countries.']]],
['Services',[['What services does Nuvox offer?','Our services include digital marketing, branding, animation, video editing, UGC ads, website development, motion graphics, videography, photography, and e-commerce stores on Shopify, Etsy, eBay, Amazon KDP and Gumroad.'],['Can I hire Nuvox for just one service?','Yes. You can work with us on a single service or combine multiple creative services depending on your project requirements.'],['Do you provide website design and development?','Yes. We create modern, responsive websites designed around your brand and business requirements.'],['Do you create UGC advertisements?','Yes. We offer UGC-style ad creative production to help brands communicate their products and services through engaging video content.'],['Which e-commerce platforms do you work with?','Shopify, Etsy, eBay, Amazon KDP and Gumroad. We set up new stores and refresh existing ones: store design and branding, product and listing images, mockups, descriptions and keyword-focused titles and tags. For Amazon KDP we design book covers and prepare files for publishing; for Gumroad we design product pages and covers for digital products.']]],
['Process & Pricing',[['How do I start a project?','Simply contact us through the Contact page and share your project requirements. Our team will review your enquiry and discuss the next steps.'],['How much do your services cost?','Pricing depends on the type, scope, and requirements of your project. We also offer monthly creative packages for ongoing services.'],['How long does a project take?','Project timelines depend on the complexity, deliverables, and scope. We discuss timelines before starting each project.'],['Can I request a custom package?','Yes. We can create a custom service package based on your business goals and project requirements.']]]];

/* ---------- artwork + media ---------- */
function art(p,k=0){const [a,f,b,g]=p.art||['dots','#ffffff','#111111','#ffffff'];let s='';
 if(a==='rings')for(let j=0;j<9;j++)s+=`<circle cx="${200+k*70}" cy="${250-k*50}" r="${20+j*38}" fill="none" stroke="${j%3?f:g}" stroke-width="${j%2?3:16}"/>`;
 if(a==='dots')for(let r=0;r<20;r++)for(let q=0;q<16;q++){const d=Math.hypot(q-(4+k*5),r-(6+k*4))/16;s+=`<circle cx="${q*26+13}" cy="${r*26+13}" r="${Math.max(.6,12.5*(1-d))}" fill="${f}"/>`}
 if(a==='bars')for(let j=0;j<13;j++)s+=`<rect x="${j*31+4}" y="${500-(90+Math.abs(Math.sin(j*.9+k*1.7))*330)}" width="24" height="500" rx="12" fill="${j%5?f:g}"/>`;
 if(a==='tiles')for(let r=0;r<5;r++)for(let q=0;q<4;q++){const x=q*100,y=r*100,t=(r*3+q*2+k)%4;s+=`<path d="M${x} ${y}h100a100 100 0 0 1-100 100z" transform="rotate(${t*90} ${x+50} ${y+50})" fill="${(r+q)%3?f:g}"/>`}
 if(a==='blob')s+=`<circle cx="${150+k*90}" cy="${190+k*60}" r="150" fill="${f}"/><circle cx="${270-k*60}" cy="${330-k*40}" r="120" fill="${g}" style="mix-blend-mode:screen"/>`;
 return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="500" fill="${b}"/>${s}</svg>`}
/* a cover is either 'path/to/image.webp' or {video:'path.mp4', poster:'path.webp'}; no cover = generated pattern */
function media(m,p,k=0,eager){if(!m)return art(p,k);if(typeof m==='string')m={src:m};
 if(m.video)return `<video src="${esc(m.video)}"${m.poster?` poster="${esc(m.poster)}"`:''} autoplay muted loop playsinline preload="metadata" aria-label="${esc(m.alt||p.client)}"></video>`;
 return `<img src="${esc(m.src)}" alt="${esc(m.alt||p.client+' project')}"${eager?'':' loading="lazy"'} decoding="async" draggable="false">`}
/* iPhones often refuse to play a video embedded as a data: URL (the single-file and link versions do that),
   so turn each one into a blob URL once and reuse it */
const blobCache={};
function fixVideos(scope){scope.querySelectorAll('video[src^="data:"]').forEach(v=>{const s=v.getAttribute('src');
 if(!blobCache[s]){const m=s.match(/^data:([^;,]+);base64,(.*)$/);if(!m)return;try{const bin=atob(m[2]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);blobCache[s]=URL.createObjectURL(new Blob([u],{type:m[1]}))}catch(_){return}}
 v.src=blobCache[s];v.muted=true;const pr=v.play&&v.play();if(pr&&pr.catch)pr.catch(()=>{})})}
const badge=p=>p.type&&p.type!=='Client'?`<span class="ty">${esc(p.type)}</span>`:'';
const slugIndex=s=>LIST.findIndex(p=>p.slug===s);

/* ---------- full-screen deck: one screen at a time ---------- */
if(!C.team&&!(C.founders||[]).length)$('#team').remove(); /* no team listed: drop that screen */
const S=$$('#deck>.scr'),N=S.length,first={};
S.forEach((s,i)=>{if(!(s.dataset.sec in first))first[s.dataset.sec]=i});
let idx=0,busy=0,quiet=0,innerAt=0;
S[0].classList.add('cur');
$('#pager').innerHTML=S.map((s,i)=>`<button type="button" data-i="${i}" aria-label="Go to ${esc(s.dataset.label)}"><span>${esc(s.dataset.label)}</span></button>`).join('');
$('#pager').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)});
const canScroll=(s,dir)=>s.classList.contains('hero')?false:dir>0?s.scrollTop+s.clientHeight<s.scrollHeight-2:s.scrollTop>2;
const enter=s=>{s.classList.add('in')};
function ui(){const s=S[idx],sec=s.dataset.sec;
 $$('#pager button').forEach((b,i)=>{b.classList.toggle('on',i===idx);b.toggleAttribute('aria-current',i===idx)});
 $('#count').innerHTML=`<b>${pad(idx+1)}</b><span>/</span><i>${pad(N)}</i><em>${esc(s.dataset.label)}</em>`;
 $('#prog').style.transform=`scaleX(${N>1?idx/(N-1):0})`;
 $$('#menu [data-go]').forEach(a=>a.classList.toggle('cur',a.dataset.go===sec));
 loop(idx===0);
 if(ready&&!pj.classList.contains('on')){history.replaceState(null,'',sec==='home'?PATH():'#'+sec);document.title=TITLES[sec]||TITLES.home}}
function show(n,instant){n=Math.max(0,Math.min(N-1,n));if(n===idx||busy)return;
 const a=S[idx],b=S[n],dir=n>idx?1:-1;idx=n;if(n===0){$('#home').classList.remove('zooming');t0=performance.now()}ui();
 b.scrollTop=dir>0?0:b.scrollHeight;
 if(instant||RM||!ready){a.classList.remove('cur','in');b.classList.add('cur');if(ready)enter(b);return}
 busy=1;b.classList.remove('in');b.classList.add('mv');
 const A=a.animate([{transform:'none',opacity:1},{transform:`translateY(${-dir*24}%)`,opacity:.15}],{duration:DUR,easing:E});
 const B=b.animate([{transform:`translateY(${dir*100}%)`},{transform:'none'}],{duration:DUR,easing:E});
 requestAnimationFrame(()=>enter(b));
 let done=0;const fin=()=>{if(done)return;done=1;A.cancel();B.cancel();a.classList.remove('cur','in');b.classList.add('cur');b.classList.remove('mv');busy=0;quiet=Math.max(quiet,performance.now()+120)};
 B.onfinish=fin;setTimeout(fin,DUR+80)}
const goTo=(sec,instant)=>show(first[sec]??0,instant);
/* scrolling always changes page; on Work it never changes the project (swipe, drag or the arrows do that).
   On Home, scrolling down zooms into Work. */
const move=dir=>{if(idx===0&&dir>0)zoomIn(w/2,h*.46);else show(idx+dir)};
const blocked=()=>!ready||H.classList.contains('menu-open')||pj.classList.contains('on');

/* wheel: scroll inside a tall screen first, then one flick = one screen */
deck.addEventListener('wheel',e=>{if(blocked())return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
 const s=S[idx],dir=e.deltaY>0?1:-1,now=performance.now();
 if(!busy&&canScroll(s,dir)){innerAt=now;return}
 e.preventDefault();
 if(busy||now<quiet||now-innerAt<350){quiet=now+200;if(now-innerAt<350)innerAt=now;return}
 if(Math.abs(e.deltaY)<4)return;
 quiet=now+200;move(dir)},{passive:false});
/* touch: swipe up/down */
let tY=null,tX=0,tEdge=[0,0];
deck.addEventListener('touchstart',e=>{if(blocked())return;const t=e.touches[0];tY=t.clientY;tX=t.clientX;const s=S[idx];tEdge=[!canScroll(s,-1),!canScroll(s,1)]},{passive:true});
deck.addEventListener('touchend',e=>{if(tY===null)return;const t=e.changedTouches[0],dy=tY-t.clientY,dx=tX-t.clientX;tY=null;
 if(blocked()||busy||Math.abs(dy)<60||Math.abs(dx)>Math.abs(dy))return;const dir=dy>0?1:-1;if(dir>0?tEdge[1]:tEdge[0])move(dir)},{passive:true});
/* keyboard */
addEventListener('keydown',e=>{
 if(pj.classList.contains('on')){if(e.key==='Escape')closeCS();if(LIST.length>1&&e.key==='ArrowRight')step(1);if(LIST.length>1&&e.key==='ArrowLeft')step(-1);return}
 if(H.classList.contains('menu-open')){if(e.key==='Escape')setMenu(false);return}
 if(!ready||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key==='Home'){e.preventDefault();show(0);return}if(e.key==='End'){e.preventDefault();show(N-1);return}
 const dir={ArrowDown:1,PageDown:1,' ':1,ArrowUp:-1,PageUp:-1}[e.key];if(!dir)return;
 if(e.key===' '&&e.target.closest('button,a'))return;
 e.preventDefault();const s=S[idx];
 if(canScroll(s,dir))s.scrollBy({top:dir*s.clientHeight*.8,behavior:RM?'auto':'smooth'});else move(dir)});

/* ---------- menu (top left) ---------- */
const isOpen=()=>H.classList.contains('menu-open');
function setMenu(o){if(o===isOpen())return;H.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');
 [deck,$('#pager')].forEach(el=>{el.inert=o});
 if(o)setTimeout(()=>{if(isOpen())($('#menu a.cur')||$('#menu a')).focus({preventScroll:true})},450);
 else if($('#menu').contains(document.activeElement))mb.focus({preventScroll:true})}
mb.addEventListener('click',()=>setMenu(!isOpen()));
document.addEventListener('click',e=>{
 if(e.target.closest('[data-top]')){e.preventDefault();show(0);return}
 const g=e.target.closest('[data-go]');if(!g||mod(e))return;e.preventDefault();
 /* from the menu: switch behind the curtain, then lift it; elsewhere: one slide straight to the screen */
 if(isOpen()){goTo(g.dataset.go,true);enter(S[idx]);setMenu(false)}else goTo(g.dataset.go)});

/* ---------- halftone logo ---------- */
const cv=$('#cv'),x=cv.getContext('2d'),wm=$('#wm');
let w,h,dp,fit,ox,oy,on=0,t0=0,P={x:-1e4,y:-1e4,a:0},Sm={x:-1e4,y:-1e4};const RAD=170;
const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.35,'rgba(255,255,255,.25)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c})();
function size(){dp=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;if(!w)return;cv.width=w*dp;cv.height=h*dp;x.setTransform(dp,0,0,dp,0,0);const B=Math.min(h*.95,w*1.5);fit=B/1080;ox=(w-B)/2;oy=h*.46-B/2;
 const s=wm.firstElementChild;wm.style.fontSize='100px';wm.style.fontSize=100*innerWidth*.94/s.getBoundingClientRect().width+'px'}
function loop(v){if(v&&!on){on=1;requestAnimationFrame(draw)}else if(!v)on=0}
let Z=null; /* the dot zoom from Home into Work */
function draw(now){
 if(!on)return;requestAnimationFrame(draw);x.clearRect(0,0,w,h);
 const hov=P.a&&!Z;if(P.a){Sm.x+=(P.x-Sm.x)*.16;Sm.y+=(P.y-Sm.y)*.16}
 if(hov){x.globalAlpha=.09;x.drawImage(glow,Sm.x-RAD*1.3,Sm.y-RAD*1.3,RAD*2.6,RAD*2.6);x.globalAlpha=1}
 const mx=(Sm.x-ox)/fit,my=(Sm.y-oy)/fit,rr=RAD/fit,hot=[];
 let e=0,ez=0,Ss=1,fx=0,fy=0;
 if(Z){e=Math.min(1,(now-Z.t)/Z.d);ez=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;Ss=Math.pow(Z.sf,ez);fx=Z.px+(w/2-Z.px)*ez;fy=Z.py+(h/2-Z.py)*ez}
 x.fillStyle='#fff';x.beginPath();
 for(const d of D){
  let f=0;if(hov){const dx=d[0]-mx,dy=d[1]-my,q=dx*dx+dy*dy;if(q<rr*rr){f=1-Math.sqrt(q)/rr;f=f*f*(3-2*f)}}
  const dc=Math.hypot(d[0]-540,d[1]-540),ik=Math.min(1,Math.max(0,(now-t0-dc*1.2)/600));
  let R=(d[2]+f*(12.5-d[2])*.7)*(1+.045*Math.sin(now/900-dc/55))*ik*ik*(3-2*ik)*fit,px=ox+d[0]*fit,py=oy+d[1]*fit;
  if(Z){px=fx+(px-Z.px)*Ss;py=fy+(py-Z.py)*Ss;R*=Ss*(1+.5*ez);if(px+R<0||px-R>w||py+R<0||py-R>h)continue}
  if(f>.03||(Z&&R>3))hot.push(px,py,R,f+.3*ez);else{x.moveTo(px+R,py);x.arc(px,py,R,0,6.2832)}
 }
 x.fill();
 for(let i=0;i<hot.length;i+=4){const px=hot[i],py=hot[i+1],R=hot[i+2];
  if(R<200){x.globalAlpha=Math.min(.7,hot[i+3]*.7);x.drawImage(glow,px-R*3,py-R*3,R*6,R*6);x.globalAlpha=1}
  x.beginPath();x.arc(px,py,R,0,6.2832);x.fill()}
 if(Z){ /* the chosen dot becomes a window into the Work page */
  const rT=Z.r*fit*Ss*(1+.5*ez)*.96,b=S[Z.n],inn=b.firstElementChild;
  if(rT>18){b.classList.add('mv');b.style.clipPath=`circle(${rT}px at ${fx}px ${fy}px)`;inn.style.transform=`scale(${1+.3*(1-ez)})`}
  if(ez>.55&&!Z.entered){Z.entered=1;enter(b)}
  if(e>=1)endZoom()}
}
function zoomIn(cx,cy){if(Z||busy||blocked()||idx!==0||!D.length)return;
 const n=first.portfolio;if(n==null)return;
 if(RM){show(n);return}
 busy=1;P.a=0;let b0,bd=1e9;
 for(const d of D){const q=Math.hypot(ox+d[0]*fit-cx,oy+d[1]*fit-cy);if(q<bd&&d[2]>6){bd=q;b0=d}}
 const b=S[n];b.scrollTop=0;b.classList.remove('in');
 Z={t:performance.now(),d:1700,n,px:ox+b0[0]*fit,py:oy+b0[1]*fit,r:b0[2],sf:Math.hypot(w,h)*.55/(b0[2]*fit*1.5)};
 $('#home').classList.add('zooming');
 Z.fail=setTimeout(endZoom,1700+400)} /* safety net if the browser pauses animation */
function endZoom(){if(!Z)return;const z=Z;Z=null;clearTimeout(z.fail);const a=S[0],b=S[z.n],inn=b.firstElementChild;
 b.style.clipPath='';inn.style.transform='';b.classList.remove('mv');a.classList.remove('cur','in');b.classList.add('cur');
 if(!z.entered)enter(b);idx=z.n;busy=0;quiet=performance.now()+200;ui()}
cv.addEventListener('pointermove',e=>{P={x:e.clientX,y:e.clientY,a:1};if(Sm.x<-9e3){Sm.x=P.x;Sm.y=P.y}},{passive:true});
cv.addEventListener('pointerleave',()=>{P.a=0;Sm.x=Sm.y=-1e4});
cv.addEventListener('click',e=>zoomIn(e.clientX,e.clientY));
cv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoomIn(w/2,h*.46)}});
function fitBig(){$$('.ft-big').forEach(el=>{const s=el.firstElementChild;el.style.fontSize='100px';el.style.fontSize=100*el.clientWidth/s.getBoundingClientRect().width+'px'})}
addEventListener('resize',()=>{size();fitBig()});

/* tile logo for the "Do Epic" heading */
(()=>{const t=$('#tile').getContext('2d');t.fillStyle='#fff';D.forEach(d=>{t.beginPath();t.arc((d[0]-260)*.2+24,(d[1]-221)*.2+16,Math.max(.7,d[2]*.2),0,6.2832);t.fill()})})();

/* ---------- "Do Epic" rotating word ---------- */
const RW=$$('.de-w'),rot=$('#rot');let ri=0;
function fixRot(){rot.style.width=RW[ri].offsetWidth+'px'}
RW.forEach((el,i)=>{if(i)el.style.transform='translateY(115%)'});
setInterval(()=>{if(RM||document.hidden||idx!==first.portfolio)return;const a=RW[ri];ri=(ri+1)%RW.length;const b=RW[ri];
 a.style.transform='translateY(-115%)';b.style.transition='none';b.style.transform='translateY(115%)';b.offsetWidth;b.style.transition='';b.style.transform='translateY(0)';fixRot()},2600);

/* ---------- work: a deck of project cards (left) + details of the top one (right) ---------- */
const pv=$('#portfolio'),stack=$('#wkStack'),amb=$('#wkAmb'),NP=LIST.length;let wk=0,wkT=[],wkLoop=0;
/* deck position k: 0 is on top, the rest sit underneath, each a little lower and smaller, all still visible */
const fan=k=>k?`translateY(${k*13}px) scale(${1-k*.055})`:'none';
function grid(){
 stack.innerHTML=NP?LIST.map((p,i)=>`<div class="pcard" data-k="${i}" role="button" aria-label="${esc(p.client)}"><span class="pim">${media(p.cover,p,0,i<2)}</span><span class="pnum">${pad(i+1)} / ${pad(NP)}</span><span class="cap"><b>${esc(p.client)}</b>${p.industry?`<i>${esc(p.industry)}</i>`:''}</span></div>`).join('')
  :`<p class="empty">New case studies are on the way. <a data-go="contact" href="#contact">Ask us for our credentials deck →</a></p>`;
 $('#wkList').innerHTML=LIST.map((p,i)=>`<li><button type="button" data-k="${i}">${esc(p.client)}</button></li>`).join('');
 const st=$('#wstats');if(st){const cl=new Set(LIST.map(p=>p.client)).size;
  st.innerHTML=[[cl,cl===1?'client':'clients'],...(C.workStats||[])].map(([n,l])=>`<li><b>${esc(n)}</b><span>${esc(l)}</span></li>`).join('')}
 stack.querySelectorAll('img').forEach(i=>i.draggable=false);
 fixVideos(stack);wkGo(0,1)}
/* soft blurred copy of the current artwork behind the whole page */
function setAmb(p){if(!amb)return;const c=p.cover,src=c&&(typeof c==='string'?c:(c.src||c.poster));const d=document.createElement('i');
 if(src)d.style.backgroundImage=`url("${src}")`;else d.style.background=(p.art||[])[2]||'#151515';
 amb.appendChild(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('on')));
 const old=[...amb.children].slice(0,-1);setTimeout(()=>old.forEach(o=>o.remove()),1000)}
/* dir: 1 forward, -1 back. side: which way the top card flies off when going forward (-1 left, 1 right) */
function wkGo(j,instant,dir,side){if(!NP)return;const prev=wk;wk=(j%NP+NP)%NP;
 wkT.forEach(clearTimeout);wkT=[];
 const fwd=dir?dir>0:wk>prev,step=wk!==prev&&!instant&&!RM,sx=side||-1;
 $$('#wkStack .pcard').forEach((c,i)=>{const pos=(i-wk+NP)%NP,was=(i-prev+NP)%NP;
  /* the cards underneath move up one after another (a short stagger) for a smooth cascade */
  const place=d=>{c.style.transitionDelay=(d||0)+'ms';c.style.transform=fan(pos);c.style.zIndex=30-pos;c.style.setProperty('--dim',Math.min(pos*.13,.6))};
  c.tabIndex=pos===0?0:-1;c.toggleAttribute('data-front',pos===0);c.setAttribute('aria-hidden',pos!==0);
  if(instant){c.style.transition='none';place();c.offsetWidth;c.style.transition='';return}
  if(step&&fwd&&was===0&&pos===NP-1){ /* old top card glides off to the side, then settles in at the bottom of the deck */
   c.style.transitionDelay='0ms';c.style.transition='transform .62s cubic-bezier(.33,.0,.2,1),opacity .4s ease .25s';c.style.zIndex=40;
   c.style.transform=`translateX(${sx*118}%) translateY(-3%) rotate(${sx*12}deg)`;c.style.opacity=.0;
   wkT.push(setTimeout(()=>{c.style.transition='none';c.style.zIndex=30-pos;c.style.transform=fan(pos)+' translateY(26px)';c.offsetWidth;
    c.style.transition='';c.style.opacity=1;place(60)},600))}
  else if(step&&!fwd&&was===NP-1&&pos===0){ /* going back: the bottom card glides in from the side onto the top */
   c.style.transition='none';c.style.zIndex=40;c.style.opacity=0;c.style.transform='translateX(-118%) translateY(-3%) rotate(-12deg)';c.offsetWidth;
   c.style.transition='';c.style.opacity=1;place(0);c.style.zIndex=40;wkT.push(setTimeout(()=>{c.style.zIndex=30},800))}
  else place(step?Math.min(pos,4)*45+(fwd?120:0):0)});
 $$('#wkList button').forEach((b,i)=>b.setAttribute('aria-current',i===wk));
 const p=LIST[wk],r=(p.results||[])[0],meta=[p.industry,p.year].filter(Boolean).join(' · '),D=$('#wkDetail');
 const fill=()=>{D.innerHTML=`<p class="wk-n"><b>${pad(wk+1)}</b> / ${pad(NP)}</p><h3 class="wk-t">${esc(p.client)}</h3>${meta?`<p class="wk-m">${esc(meta)}</p>`:''}${p.summary?`<p class="wk-s">${esc(p.summary)}</p>`:''}${r?`<p class="wk-r"><b>${esc(r[0])}</b> ${esc(r[1])}</p>`:''}<div class="tg">${(p.services||[]).map(s=>`<span>${esc(s)}</span>`).join('')}</div><a class="btn wk-go" href="#work/${esc(p.slug)}" data-open="${wk}">View case study →</a>`;
  const big=$('#wkBig');if(big)big.textContent=pad(wk+1)};
 if(wk!==prev||instant)setAmb(p);
 /* details: fade the old text out, then bring the new text in */
 if(!instant&&!RM&&prev!==wk){D.classList.remove('sw');D.classList.add('out');const big=$('#wkBig');if(big)big.classList.add('out');
  wkT.push(setTimeout(()=>{fill();D.classList.remove('out');D.offsetWidth;D.classList.add('sw');if(big)big.classList.remove('out')},230))}
 else fill()}
const wkNext=side=>wkGo(wk+1,0,1,side),wkPrev=()=>wkGo(wk-1,0,-1);
/* scroll on the Work screen: after the last project it loops to project 1; one more scroll moves to the next page */
function wkStep(dir){if(!NP)return false;
 if(dir<0){wkLoop=0;if(wk>0){wkPrev();return true}return false}
 if(wk===0&&wkLoop){wkLoop=0;return false}
 if(wk<NP-1){wkNext();return true}
 if(NP>1){wkLoop=1;wkNext();return true}
 return false}
/* drag / swipe the top card sideways: far enough and it flies off, the next project comes up; a small drag snaps back */
let drag=null;
stack.addEventListener('pointerdown',e=>{const c=e.target.closest('.pcard[data-front]');if(!c||e.button>0)return;
 drag={c,x:e.clientX,y:e.clientY,dx:0,id:e.pointerId,moved:0};c.style.transition='none'});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved&&Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>10){drag.c.style.transition='';drag.c.style.transform=fan(0);drag=null;return}
 if(Math.abs(dx)>6)drag.moved=1;if(!drag.moved)return;drag.dx=dx;
 drag.c.style.transform=`translateX(${dx}px) translateY(${-Math.abs(dx)*.04}px) rotate(${dx*.045}deg)`});
const endDrag=cancel=>()=>{if(!drag)return;const {c,dx,moved}=drag;drag=null;c.style.transition='';if(!moved){if(cancel)c.style.transform=fan(0);return}
 stack._moved=1;setTimeout(()=>{stack._moved=0},120);
 if(!cancel&&Math.abs(dx)>Math.min(100,stack.offsetWidth*.25)){wkLoop=0;wkNext(Math.sign(dx))}else c.style.transform=fan(0)};
addEventListener('pointerup',endDrag(0));addEventListener('pointercancel',endDrag(1));
$('#wkNext').onclick=()=>{wkLoop=0;wkNext()};$('#wkPrev').onclick=()=>{wkLoop=0;wkPrev()};
const topRect=()=>$('#wkStack .pcard[data-front] .pim')?.getBoundingClientRect();
pv.addEventListener('click',e=>{const k=e.target.closest('#wkList [data-k]'),c=e.target.closest('.pcard'),o=e.target.closest('[data-open]');
 if(k){wkLoop=0;wkGo(+k.dataset.k);return}
 if(c){if(stack._moved)return;const j=+c.dataset.k;if(j!==wk){wkLoop=0;wkGo(j);return}openPJ(j,topRect(),'push');return}
 if(o&&!mod(e)){e.preventDefault();openPJ(+o.dataset.open,topRect(),'push')}});
stack.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.pcard[data-front]')){e.preventDefault();openPJ(wk,topRect(),'push')}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();e.stopPropagation();e.key==='ArrowRight'?wkNext():wkPrev();$('#wkStack .pcard[data-front]')?.focus()}});

/* ---------- case study overlay ---------- */
const pio=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;pio.unobserve(en.target);en.target.classList.add('vis')}),{threshold:.12});
function openPJ(i,r,hist){const p=LIST[i];if(!p)return;pi=i;pjTok++;pj.getAnimations().forEach(a=>a.cancel());const nx=LIST[(i+1)%LIST.length],many=LIST.length>1;
 const sec=(t,c)=>c?`<section class="cs rv"><span>${t}</span><p>${esc(c)}</p></section>`:'';
 const facts=[['Client',esc(p.client)],['Industry',esc(p.industry)],['Services',esc((p.services||[]).join(', '))],['Year',esc(p.year)],p.type&&p.type!=='Client'&&!p.placeholder?['Type',esc(p.type)]:0,p.link?['Live',`<a href="${esc(p.link)}" target="_blank" rel="noopener">Visit site ↗</a>`]:0].filter(f=>f&&f[1]);
 const gal=(p.gallery||[]).length?`<div class="gl"${p.galleryColumns?` style="--c:${+p.galleryColumns||2}"`:''}>${p.gallery.map((g,k)=>{g=typeof g==='string'?{src:g}:g;
   const m=g.video?`<video src="${esc(g.video)}"${g.poster?` poster="${esc(g.poster)}"`:''} autoplay muted loop playsinline preload="metadata"${g.alt?` aria-label="${esc(g.alt)}"`:''}></video>`:`<img src="${esc(g.src)}" alt="${esc(g.alt||'')}" loading="lazy" decoding="async">`;
   return `<figure class="rv${g.wide?' wide':''}" style="--d:${(k%3)*90}ms">${m}${g.caption?`<figcaption>${esc(g.caption)}</figcaption>`:''}</figure>`}).join('')}</div>`
  :`<div class="ph">${art(p,1)}</div><div class="ph">${art(p,2)}</div>`;
 pj.innerHTML=`<div class="pt"><button data-x>Close</button><span class="pt-t">${esc(p.client)}</span><span><button data-share>Copy link</button>${many?'<button data-p>Prev</button><button data-n>Next</button>':''}</span></div>
 <div class="ph">${p.cover&&p.heroFit==='contain'?`<div class="hc" aria-hidden="true">${media(p.cover,p,0,1)}</div><div class="hc">${media(p.cover,p,0,1)}</div>`:media(p.cover,p,0,1)}${badge(p)}<h2>${esc(p.client)}</h2></div>
 ${p.placeholder?'<p class="note">Sample project — layout preview only.</p>':''}
 <div class="pi rv"><p>${esc(p.summary)}</p><dl>${facts.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
 ${sec('The challenge',p.challenge)}${sec('Our approach',p.approach)}
 ${(p.deliverables||[]).length?`<section class="cs rv"><span>Deliverables</span><ul class="dv">${p.deliverables.map(d=>`<li>${esc(d)}</li>`).join('')}</ul></section>`:''}
 ${(p.results||[]).length?`<div class="rs">${p.results.map(([n,l],k)=>`<div class="rv" style="--d:${k*100}ms"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>`:''}
 ${gal}
 ${p.quote&&p.quote.text?`<blockquote class="qt rv"><p>“${esc(p.quote.text)}”</p><cite>${esc(p.quote.name)}${p.quote.role?', '+esc(p.quote.role):''}</cite></blockquote>`:''}
 ${many?`<button class="nx" data-n>Next project<b>${esc(nx.client)}</b></button>`:`<button class="nx" data-x>Back to all work<b>Portfolio</b></button>`}`;
 fixVideos(pj);
 if(hist==='push')pjPush=1;
 if(hist)history[hist==='push'?'pushState':'replaceState']({pj:1},'','#work/'+p.slug);
 document.title=`${p.client} — Case study | NuvoxAgency`;
 const was=pj.classList.contains('on');pj.classList.add('on');pj.scrollTop=0;
 if(RM){pj.querySelectorAll('.rv').forEach(el=>el.classList.remove('rv'));return}
 pj.querySelectorAll('.rv').forEach(el=>pio.observe(el));
 if(r)pj.animate([{clipPath:`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 6px)`},{clipPath:'inset(0 round 0px)'}],{duration:900,easing:E});
 else if(!was)pj.animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:800,easing:E});
 else pj.animate([{opacity:0},{opacity:1}],{duration:400,easing:O})}
function closePJ(){if(!pj.classList.contains('on'))return;pjPush=0;const sec=S[idx].dataset.sec;document.title=TITLES[sec]||TITLES.home;
 const tok=++pjTok;let fin=0;const done=()=>{if(fin||tok!==pjTok)return;fin=1;pj.getAnimations().forEach(a=>a.cancel());pj.classList.remove('on');pj.innerHTML=''};
 if(RM)return done();
 pj.animate([{clipPath:'inset(0 0 0 0)'},{clipPath:'inset(0 0 100% 0)'}],{duration:700,easing:E,fill:'forwards'}).onfinish=done;setTimeout(done,760)}
function closeCS(){if(pjPush){pjPush=0;history.back()}else{const sec=S[idx].dataset.sec;history.replaceState(null,'',sec==='home'?PATH():'#'+sec);closePJ()}}
const step=d=>openPJ((pi+d+LIST.length)%LIST.length,null,'replace');
pj.addEventListener('click',async e=>{
 if(e.target.closest('[data-x]'))closeCS();
 else if(e.target.closest('[data-n]'))step(1);
 else if(e.target.closest('[data-p]'))step(-1);
 else{const s=e.target.closest('[data-share]');if(!s)return;
  try{await navigator.clipboard.writeText(location.href);s.textContent='Copied'}catch(_){s.textContent='Copy failed'}
  setTimeout(()=>{s.textContent='Copy link'},1800)}});
addEventListener('popstate',()=>{const hs=decodeURIComponent(location.hash.slice(1));
 if(hs.startsWith('work/')){const i=slugIndex(hs.slice(5));if(i>=0&&!(pj.classList.contains('on')&&pi===i))openPJ(i,null,null);return}
 if(pj.classList.contains('on'))closePJ();else if(hs in first)goTo(hs)});

/* ---------- services ---------- */
/* list on the left, detail panel with an illustration on the right.
   On phones the panel opens directly under the tapped service instead. */
/* Real client work shown for each service: [project slug, file in assets/work, label].
   A service without an entry here keeps its illustration. */
const SVW={
 brand:[['hungry-pizza','hungry/logo.jpg','Logo'],['hungry-pizza','hungry/menu.jpg','Printed menu'],['hungry-pizza','hungry/menu-stand.jpg','Menu stand'],['hungry-pizza','hungry/opening.jpg','Opening post']],
 mkt:[['digimads','digimads/reach.jpg','Service promo'],['desi-tadka','desi-tadka/sunday-rolls.jpg','Offer post'],['hungry-pizza','hungry/offer.jpg','20% off campaign'],['ibtaal-fragrance','ibtaal/teaser.jpg','Relaunch teaser']],
 social:[['easy-parwaz','easy-parwaz/cover.jpg','Umrah post'],['burrak-organization','burrak-organization/post-01.jpg','Daily content'],['desi-tadka','desi-tadka/tuesday-biryani.jpg','Weekly specials'],['digimads','digimads/brand-is-king.jpg','Brand post']],
 motion:[['burrak-organization','burrak-organization/reel-01.mp4','Reel with Urdu titles']],
 photo:[['burrak-organization','burrak-organization/reel-01.mp4','Reel cut from a lecture']],
 ugc:[['','ugc/doll-ad.mp4','Made with AI','AI UGC ad']], /* no case study: empty slug, title in 4th place, poster is the same name .jpg */
 shop:[['ibtaal-fragrance','ibtaal/blue-diamond.jpg','Product launch'],['ibtaal-fragrance','ibtaal/velvet-rush.jpg','Product launch'],['ibtaal-fragrance','ibtaal/infinity.jpg','Product launch'],['ibtaal-fragrance','ibtaal/urban-virtue.jpg','Product launch']]};
/* each service also has its own page for search engines (built by nuvox-seo/build.py) */
const SVP={'brand':'branding-identity','ui':'ui-ux-design','web':'web-development','mkt':'digital-marketing','social':'social-media','motion':'motion-graphics','photo':'photography-video','ugc':'ugc-ads','shop':'ecommerce'};
const svWork=k=>{const a=(SVW[k]||[]).map(([slug,f,t,n])=>({i:slugIndex(slug),f:'assets/work/'+f,t,n})).filter(x=>x.i>=0||x.n);if(!a.length)return'';
 return `<div class="sg sw-w" style="--n:${a.length}">${a.map(x=>{const p=LIST[x.i],v=/\.mp4$/.test(x.f);
  if(!p){const po=esc(x.f.replace(/\.mp4$/,'.jpg'));return `<div class="sw-t vid"><img class="bd" src="${po}" alt=""><video src="${esc(x.f)}" poster="${po}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(x.n)}"></video><span><b>${esc(x.n)}</b>${esc(x.t)}</span></div>`}
  return `<a class="sw-t${v?' vid':''}" href="#work/${esc(p.slug)}" data-sw="${x.i}" aria-label="${esc(p.client)}: ${esc(x.t)}. View case study">${v?`${p.cover&&p.cover.src?`<img class="bd" src="${esc(p.cover.src)}" alt="">`:''}<video src="${esc(x.f)}" autoplay muted loop playsinline preload="metadata"></video>`:`<img src="${esc(x.f)}" alt="" decoding="async">`}<span><b>${esc(p.client)}</b>${esc(x.t)}</span></a>`}).join('')}</div>`};
$('#sp').addEventListener('click',e=>{const a=e.target.closest('[data-sw]');if(!a||mod(e))return;e.preventDefault();openPJ(+a.dataset.sw,a.getBoundingClientRect(),'push')});
/* fetch the images once the visitor reaches for the list, so hovering feels instant */
$('#sl').addEventListener('pointerenter',()=>{Object.values(SVW).flat().forEach(([,f])=>{if(!/\.mp4$/.test(f))new Image().src='assets/work/'+f})},{once:true});
let svi=0;const spHome=$('#sp').parentElement,isPhone=()=>matchMedia('(max-width:860px)').matches;
function placeSp(){const p=$('#sp'),li=$('#st'+svi)?.parentElement;if(isPhone()&&li){if(p.parentElement!==li)li.appendChild(p)}else if(p.parentElement!==spHome)spHome.appendChild(p)}
addEventListener('resize',placeSp);
function svc(i,anim){svi=i;const s=SV[i],p=$('#sp');placeSp();
 $$('#sl [role=tab]').forEach((b,k)=>{b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
 p.setAttribute('aria-labelledby','st'+i);
 p.innerHTML=`${svWork(s.art)||`<div class="sg">${svArt(s.art)}</div>`}<div class="sb"><h3>${esc(s.name)}</h3><p class="sd">${esc(s.desc)}</p><div class="scols"><div><span class="sl">How we help you</span><ul class="how">${s.how.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div><div><span class="sl">What you get</span><ul class="get">${s.get.map(g=>`<li>${esc(g)}</li>`).join('')}</ul></div></div>${s.proof?`<p class="proof"><b>In practice</b>${esc(s.proof)}</p>`:''}<a class="more" href="services/${SVP[s.art]}.html">More about ${esc(s.name)} →</a></div>`;
 fixVideos(p);
 if(anim&&!RM){p.classList.remove('sw');p.offsetWidth;p.classList.add('sw')}}
$('#sl').innerHTML=SV.map((s,i)=>`<li><button type="button" role="tab" id="st${i}" aria-controls="sp" aria-selected="${!i}" tabindex="${i?-1:0}" data-s="${i}"><em>${pad(i+1)}</em><span>${esc(s.name)}</span></button></li>`).join('');
svc(0);
const pickSv=e=>{const b=e.target.closest('[data-s]');if(!b||+b.dataset.s===svi)return;svc(+b.dataset.s,1);
 if(isPhone()){const scr=b.closest('.scr');requestAnimationFrame(()=>scr.scrollTo({top:scr.scrollTop+b.getBoundingClientRect().top-90,behavior:RM?'auto':'smooth'}))}};
$('#sl').addEventListener('click',pickSv);
$('#sl').addEventListener('mouseover',e=>{if(matchMedia('(hover:hover)').matches)pickSv(e)});
$('#sl').addEventListener('keydown',e=>{const d={ArrowDown:1,ArrowUp:-1,ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();e.stopPropagation();const n=(svi+d+SV.length)%SV.length;svc(n,1);$('#st'+n).focus()});

/* ---------- FAQs: topic tabs + accordion ---------- */
let fg=0;
function faqs(anim){$('#fgt').innerHTML=FQ.map(([g],i)=>`<button type="button" role="tab" aria-selected="${i===fg}" data-g="${i}">${esc(g)}</button>`).join('');
 $('#fqs').innerHTML=FQ[fg][1].map(([q,a],k)=>`<div class="fi"><button id="fq${k}" aria-expanded="false" aria-controls="fa${k}"><span>${q}</span><s></s></button><div class="b" id="fa${k}" role="region" aria-labelledby="fq${k}"><div><p>${a}</p></div></div></div>`).join('');
 if(anim&&!RM){const f=$('#fqs');f.classList.remove('sw');f.offsetWidth;f.classList.add('sw')}}
faqs();
$('#fgt').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b||+b.dataset.g===fg)return;fg=+b.dataset.g;faqs(1)});
$('#fqs').addEventListener('click',e=>{const b=e.target.closest('.fi>button');if(!b)return;const it=b.parentElement,o=it.classList.contains('o');$$('#fqs .fi').forEach(q=>{q.classList.remove('o');q.firstChild.setAttribute('aria-expanded',false)});if(!o){it.classList.add('o');b.setAttribute('aria-expanded',true)}});

/* ---------- team (from js/config.js) ---------- */
const initials=n=>String(n).split(/\s+/).filter(Boolean).slice(0,2).map(s=>s[0].toUpperCase()).join('');
$('#tm').innerHTML=(C.founders||[]).map(m=>`<li class="lead"><span class="av">${m.photo?`<img src="${esc(m.photo)}" alt="${esc(m.name)}, ${esc([].concat(m.role||[]).join(', '))}" style="object-position:${esc(m.focus||'50% 30%')};transform-origin:${esc(m.focus||'50% 30%')};transform:scale(${+m.zoom||1})">`:esc(initials(m.name))}</span><div><b>${esc(m.name)}</b>${[].concat(m.role||[]).map(r=>`<span>${esc(r)}</span>`).join('')}</div></li>`).join('')
 +(C.team&&C.team.title?`<li class="grp"><span class="av" aria-hidden="true"><i></i><i></i><i></i></span><div><b>${(C.team.members||[]).length?`<button type="button" id="tmb" aria-expanded="false">${esc(C.team.title)}</button>`:esc(C.team.title)}</b>${C.team.text?`<span>${esc(C.team.text)}</span>`:''}</div>${(C.team.members||[]).length?'<s aria-hidden="true"></s>':''}</li>`:'')
 +((C.team&&C.team.members)||[]).map(m=>`<li class="mem"><span class="av" aria-hidden="true">${esc(initials(m.name))}</span><div><b>${esc(m.name)}</b>${[].concat(m.role||[]).map(r=>`<span>${esc(r)}</span>`).join('')}</div></li>`).join('');
/* the other members stay hidden until their card is clicked */
$('#tmb')?.addEventListener('click',()=>{const o=$('#tm').classList.toggle('open');$('#tmb').setAttribute('aria-expanded',o);
 if(o&&isPhone()){const s=$('#team');requestAnimationFrame(()=>s.scrollTo({top:s.scrollHeight,behavior:RM?'auto':'smooth'}))}});
/* ---------- footer + menu details (built from js/config.js) ---------- */
const email=C.email||'hello@nuvoxagency.com',soc=Object.entries(C.socials||{}).filter(([,u])=>u);
const socLinks=soc.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('');
/* a slim bar at the bottom of Contact replaces the old footer screen */
$('#ft').innerHTML=`<span>©${new Date().getFullYear()} NuvoxAgency · All rights reserved</span>${soc.length?`<nav aria-label="Social">${socLinks}</nav>`:''}<span><a href="services/">Services</a><a href="work/">Work</a><a href="privacy.html">Privacy</a><a data-top href="#">Back to top ↑</a></span>`;
$('#mmail').href='mailto:'+email;$('#mmail').textContent=email;
$('#msoc').outerHTML=soc.length?`<div><span>Follow</span><div class="msoc">${socLinks}</div></div>`:'';

/* ---------- contact + form ---------- */
$('#cmail').href='mailto:'+email;$('#cmail').textContent=email;
$('#ci').innerHTML=[
 (C.whatsapp||(C.socials||{}).Instagram)?`<div><span>Chat &amp; follow</span><div class="ico">${C.whatsapp?`<a class="wa" href="https://wa.me/${esc(String(C.whatsapp).replace(/\D/g,''))}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" title="Chat with us on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.2c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-2 0-3.9-.6-5.6-1.6l-.4-.2-4.1 1.3 1.3-4-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.2 9.7 10 4.9 16 4.9s10.8 4.8 10.8 10.7S21.9 26.2 16 26.2zm5.9-8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a>`:''}${(C.socials||{}).Instagram?`<a class="wa ig" href="${esc(C.socials.Instagram)}" target="_blank" rel="noopener" aria-label="Follow us on Instagram" title="Follow us on Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg></a>`:''}</div></div>`:'',
 C.calendly?`<div><span>Prefer to talk?</span><a href="${esc(C.calendly)}" target="_blank" rel="noopener">Book a 20-min call →</a></div>`:'',
 C.location?`<div><span>Based in</span><p>${esc(C.location)}</p></div>`:'',
 `<div><span>Response time</span><p>Within two working days</p></div>`].join('');
$('#chips').innerHTML=SV.map(s=>`<label><input type="checkbox" name="services" value="${esc(s.name)}"><span>${esc(s.name)}</span></label>`).join('');
const cf=$('#cf'),fm=$('#fmsg'),okMail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
cf.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')e.target.removeAttribute('aria-invalid')});
cf.addEventListener('submit',async e=>{e.preventDefault();
 let bad=null;cf.querySelectorAll('[required]').forEach(f=>{const v=f.value.trim(),ok=v&&(f.type!=='email'||okMail(v));f.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=f});
 if(bad){fm.className='fmsg err';fm.textContent='Please add your name, a valid email and a few lines about the project.';bad.focus();return}
 if(cf.elements._gotcha.value)return; /* spam bot */
 const fd=new FormData(cf),svc=fd.getAll('services').filter(Boolean).join(', ');fd.delete('services');fd.set('services',svc||'Not specified');
 const viaMail=()=>{const body=['Name: '+fd.get('name'),'Email: '+fd.get('email'),'Company: '+(fd.get('company')||'-'),'Budget: '+(fd.get('budget')||'-'),'Services: '+fd.get('services'),'','Project details:',fd.get('message')].join('\n');
  location.href=`mailto:${email}?subject=${encodeURIComponent('Project enquiry from '+fd.get('name'))}&body=${encodeURIComponent(body)}`;
  fm.className='fmsg';fm.innerHTML=`Opening your email app. If nothing opens, email us at <a href="mailto:${esc(email)}">${esc(email)}</a>.`};
 /* Netlify Forms works only on the live site (http/https on a real host); everywhere else fall back to email */
 const ep=C.formEndpoint,live=/^https?:$/.test(location.protocol)&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
 if(!ep||(ep==='netlify'&&!live)||(ep==='web3forms'&&!C.web3formsKey)){viaMail();return}
 const btn=cf.querySelector('[type=submit]');btn.disabled=true;fm.className='fmsg';fm.textContent='Sending…';
 try{let r;
  if(ep==='web3forms'){ /* Web3Forms: emails each enquiry to the inbox the key was made for */
   const o={access_key:C.web3formsKey,subject:'New enquiry from nuvoxagency.com',from_name:'NuvoxAgency website',botcheck:''};
   for(const [k,v] of fd.entries())if(!['form-name','_subject','_gotcha'].includes(k))o[k]=v;
   r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o)});
   const j=await r.json().catch(()=>({}));if(!j.success)throw 0}
  else if(ep==='netlify'){fd.set('form-name','contact');r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(fd).toString()})}
  else{fd.set('_subject','New enquiry from '+fd.get('name'));r=await fetch(ep,{method:'POST',body:fd,headers:{Accept:'application/json'}})}
  if(!r.ok)throw 0;
  cf.reset();fm.className='fmsg ok';fm.textContent='Thanks! Your enquiry is in. We reply within two working days.'}
 catch(_){btn.disabled=false;viaMail();return}
 btn.disabled=false});

/* ---------- reveal: each screen's content rises in as the screen arrives ---------- */
const RVS='.eb,.h1,.hd,.l,.l+.btn,.doepic,.badge,.wbar,.wk-stage,.wk-detail,.wk-list,.slist li,.sp,.bk article,.wl li,.tm li,.tr li,.fgt,#fqs,.ct a.m,.ci,.cf,.ft-top,.ft-big,.ft-b';
if(!RM){H.classList.add('rvon');S.forEach(s=>{let i=0;s.querySelectorAll(RVS).forEach(el=>{el.classList.add('rv');el.style.setProperty('--d',Math.min(i++,12)*70+'ms')})})}
grid();

/* ---------- intro: words once per visit, then the curtain lifts ---------- */
(async()=>{
 try{await document.fonts.ready}catch(e){}
 size();fixRot();fitBig();
 let seenIntro=null;try{seenIntro=sessionStorage.getItem('nv-intro');sessionStorage.setItem('nv-intro','1')}catch(e){}
 const hs=decodeURIComponent(location.hash.slice(1)),work=hs.startsWith('work/')?slugIndex(hs.slice(5)):-1;
 const start=hs.startsWith('work/')?'portfolio':(hs in first)?hs:'home';
 if(hs&&!hs.startsWith('work/')&&!(hs in first))history.replaceState(null,'',PATH()); /* unknown link: clean it */
 if(hs.startsWith('work/')&&work<0)history.replaceState(null,'','#portfolio');
 const quick=RM||seenIntro||start!=='home',pre=$('#pre');
 if(!quick){
  const p=$('#pre p');p.innerHTML='We make brands move. Period.'.split(' ').map(t=>`<span>${t}</span>`).join(' ');
  const ws=$$('#pre p span'),T=300+ws.length*200+1500;
  ws.forEach((s,i)=>s.animate([{opacity:0,transform:'translateY(.4em)',color:'#444'},{opacity:1,transform:'none',color:'#fff'}],{duration:900,delay:300+i*200,easing:O,fill:'forwards'}));
  $('#pre b i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:T,easing:E,fill:'forwards'});
  await sleep(T+150);
 }
 show(first[start],true);if(work>=0)openPJ(work,null,null);
 ready=1;ui();
 t0=performance.now()+(quick?250:550);
 if(RM){pre.remove();return}
 setTimeout(()=>enter(S[idx]),quick?150:300);
 if(idx===0)wm.animate([{transform:'translateY(45%)',opacity:0},{transform:'none',opacity:1}],{duration:1400,delay:350,easing:O,fill:'backwards'});
 const lift=quick?800:1100;
 await Promise.race([pre.animate([{transform:'translateY(0)'},{transform:'translateY(-100%)'}],{duration:lift,easing:E,fill:'forwards'}).finished,sleep(lift+150)]);
 pre.remove();
})();
})();
