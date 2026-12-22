{
const EN=window.LANG==='en',L=p=>Array.isArray(p)?p[EN?1:0]:p,T=(pt,en)=>EN?en:pt;
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const red=matchMedia('(prefers-reduced-motion:reduce)').matches,hov=matchMedia('(hover:hover)').matches;
const sv=(d,n=16)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${d}"/></svg>`;
const ARR='M5 12h14M13 6l6 6-6 6',EXT='M7 17 17 7M9 7h8v8';
const WORKS=window.WORKS,by=Object.fromEntries(WORKS.map(w=>[w.m,w]));

/* idioma: o português está no HTML e o inglês nos atributos data-en */
if(EN){
 $$('[data-en]').forEach(e=>{e.innerHTML=e.dataset.en});
 $$('[data-en-aria]').forEach(e=>e.setAttribute('aria-label',e.dataset.enAria));
 $$('[data-en-alt]').forEach(e=>{e.alt=e.dataset.enAlt});
 $('meta[name=description]').content='Mateus Pires, Social Media Specialist and Motion Designer in Santos, Brazil. Design, motion, video editing and content strategy for football.';
 $('#cv').href='media/Mateus-Pires-CV-EN.pdf'}
$$('.lg a').forEach(a=>{if(a.dataset.l===(EN?'en':'pt'))a.setAttribute('aria-current','true');
 a.addEventListener('click',e=>{e.preventDefault();try{localStorage.setItem('mp-lang',a.dataset.l)}catch(_){}
  const u=new URL(location.href);u.searchParams.set('lang',a.dataset.l);location.replace(u)})});

/* faixa de logos: cada metade repete as marcas até passar da largura da tela, e as duas andam juntas */
const LG=[['flashscore','Flashscore',1053,96,'w'],['onefootball','OneFootball',902,120,'w'],['tpt','The Players’ Tribune',900,57,'xs'],['90min','90min',133,160],['usmedia','US Media',142,120],['unica','Tecnologia Única',324,112]];
{const mq=$('#mq'),set=h=>LG.map(([f,a,w,hh,c])=>`<span class="b"><img src="assets/logos/${f}.webp" alt="${h?'':a}"${w?` width="${w}" height="${hh}"`:''}${c?` class="${c}"`:''}></span>`).join('');
 const build=()=>{const n=Math.max(1,Math.ceil(Math.max(screen.width,innerWidth)/900));
  mq.innerHTML=`<div>${set(0)}<span aria-hidden="true" style="display:contents">${set(1).repeat(n-1)}</span></div><div aria-hidden="true">${set(1).repeat(n)}</div>`;
  mq.style.setProperty('--mqd',34*n+'s')};
 build();let mw=innerWidth;addEventListener('resize',()=>{if(innerWidth>mw*1.3){mw=innerWidth;build()}})}

/* destaques: quem tem projeto no Behance abre lá; os outros abrem o case aqui no site */
$('#ft').innerHTML=[
 {m:'fs',t:'Flashscore',c:['Data motion e séries com creators','Data motion and creator series']},
 {m:'of',t:'OneFootball × Budweiser × Michelob Ultra',c:['Copa 2026','World Cup 2026']},
 {m:'m90',t:'90min',c:['Key visuals e manipulação de imagem','Key visuals and image manipulation'],u:by.man.b}
].map(p=>`<a class="card rv" href="${p.u||'#case-'+p.m}"${p.u?' target="_blank" rel="noopener"':''}><div class="im"><img src="${by[p.m].cv}" alt="${T('Capa do projeto','Cover of')} ${esc(p.t)}" loading="lazy" width="1010" height="790"></div><div class="cap"><div><h3>${esc(p.t)}</h3><p>${L(p.c)}${p.u?' · Behance':''}</p></div><span class="go" aria-hidden="true">${sv(ARR,22)}</span></div></a>`).join('');

/* trabalhos: lista + seleção 3D (assets/selecao.js) */
$('#tbg').innerHTML=WORKS.map(w=>`<i data-m="${w.m}"></i>`).join('');
$('#ls').innerHTML=WORKS.map((w,i)=>`<li><button type="button" data-i="${i}" aria-current="${i==0}"><h3>${esc(L(w.t))}</h3><span class="c">${esc(L(w.c))}</span></button></li>`).join('');
const det=$('#det'),fb=$('#fb'),stage=$('#stage');
let shown=-1;
window.onSel=i=>{if(i===shown)return;const first=shown<0;shown=i;const w=WORKS[i];
 $$('#ls button').forEach(b=>b.setAttribute('aria-current',b.dataset.i==i));
 $('#idx').textContent=`${i+1} / ${WORKS.length}`;$('#st').textContent=L(w.t);$('#sc').textContent=L(w.c);
 $('#sl').innerHTML=`<a class="p" href="#case-${w.m}">${T('Ver case completo','See full case')} ${sv(ARR)}</a>`+(w.b?`<a href="${w.b}" target="_blank" rel="noopener">Behance ${sv(EXT)}</a>`:'');
 if(stage.classList.contains('nogl'))fb.src=w.cv;
 if(!first){det.classList.remove('sw');void det.offsetWidth;det.classList.add('sw')}};
window.onSel(0);
/* o 3D só é baixado quando a seção está chegando; se não subir (sem WebGL ou erro), a capa entra no lugar */
{const no=()=>{if(!stage.classList.contains('gl')){stage.classList.add('nogl');fb.src=WORKS[shown].cv}};
 let ok=false;try{const c=document.createElement('canvas');ok=!!c.getContext('webgl2')}catch(_){}
 if(!ok)no();
 else new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting))return;o.disconnect();
  import(new URL('assets/selecao.js',document.baseURI).href).catch(e=>{console.warn(e);no()});setTimeout(no,12000)},{rootMargin:'900px 0px'}).observe(stage)}
const pick=(i,c=true)=>window.SEL?window.SEL.go(i,c):window.onSel(i);
const cur=()=>window.SEL?window.SEL.get():shown,N=WORKS.length;
let ht;
$$('#ls button').forEach(b=>{const i=+b.dataset.i;
 b.addEventListener('click',()=>pick(i));
 if(hov)b.addEventListener('pointerenter',()=>{clearTimeout(ht);ht=setTimeout(()=>pick(i,false),110)});
 b.addEventListener('pointerleave',()=>clearTimeout(ht))});
$('#prev').addEventListener('click',()=>pick((cur()-1+N)%N));
$('#next').addEventListener('click',()=>pick((cur()+1)%N));

/* case de cada projeto: abre por cima do site em #case-<id>; o link pode ser compartilhado e o "voltar" do navegador fecha */
{const box=$('#case'),cb=$('#cb'),cx=$('#cx'),app=$('#app');let last=null,pushed=false,y=0,open='';
 const item=(k,x)=>{
  if(k==='p'){const [f,c]=x,be=f.startsWith('be/'),full='media/'+(be?f:'web/'+f)+'.webp',n=f.replace('be/',''),wide=f==='kv-capa';
   return`<button type="button" data-full="${full}" data-cap="${esc(L(c))}"${wide?' class="wide"':''} aria-label="${T('Ampliar','Enlarge')}: ${esc(L(c))}"><img src="${wide?full:'assets/th/'+n+'.webp'}" alt="" loading="lazy" width="${wide?1200:540}" height="675"></button>`}
  const [kind,f,t,s]=x,tx=`<b>${esc(L(t))}</b><small>${esc(L(s))}`;
  return kind==='i'?`<a href="https://www.instagram.com/reel/${f}/" target="_blank" rel="noopener"><img src="media/web/ig_${f}.webp" alt="" loading="lazy" width="360" height="640">${tx} · Instagram ↗</small></a>`
   :`<div><video src="media/vid/${f}.mp4" poster="media/vid/${f}.jpg" controls playsinline preload="none" width="360" height="640" aria-label="${esc(L(t))}"></video>${tx}</small></div>`};
 const render=w=>{box.dataset.m=w.m;
  cb.innerHTML=`<article class="cw"><p class="k">${esc(L(w.c))}</p><h2 class="d" id="ch">${esc(L(w.t))}</h2><div class="ci"><div><p>${esc(L(w.d))}</p>${w.b?`<a class="btn" href="${w.b}" target="_blank" rel="noopener">${T('Ver no Behance','See on Behance')} ${sv(EXT,18)}</a>`:''}</div><dl>${w.s.map(([a,b])=>`<div><dt>${esc(L(a))}</dt><dd>${esc(L(b))}</dd></div>`).join('')}</dl></div>${w.g.map(([t,k,l])=>`<h3>${esc(L(t))}</h3><div class="gp${k==='v'?' gv':''}">${l.map(x=>item(k,x)).join('')}</div>`).join('')}</article>`;
  cb.scrollTop=0};
 const route=()=>{const m=/^#case-([a-z0-9]+)$/.exec(location.hash),w=m&&by[m[1]];
  if(w){if(!open){last=document.activeElement;y=scrollY}if(open!==w.m)render(w);open=w.m;
   box.classList.add('on');document.documentElement.classList.add('incase');app.inert=true;setTimeout(()=>cb.focus({preventScroll:true}),50)}
  else if(open){open='';pushed=false;box.classList.remove('on');document.documentElement.classList.remove('incase');app.inert=false;
   cb.querySelectorAll('video').forEach(v=>v.pause());if(!location.hash)scrollTo({top:y,behavior:'instant'});
   last&&last.focus&&last.focus({preventScroll:true});setTimeout(()=>{if(!open)cb.innerHTML=''},650)}};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#case-"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();history.pushState({mp:1},'',a.getAttribute('href'));pushed=true;route()});
 const close=()=>{if(pushed)history.back();else{history.replaceState(null,'',location.pathname+location.search);route()}};
 cx.addEventListener('click',close);addEventListener('popstate',route);
 /* um vídeo por vez */
 cb.addEventListener('play',e=>cb.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()}),true);

 /* peça ampliada */
 const lb=$('#lb'),im=$('#lbi');let gal=[],gi=0,x0=null;
 const show=i=>{gi=(i+gal.length)%gal.length;const b=gal[gi];im.src=b.dataset.full;im.alt=b.dataset.cap;$('#lbc').textContent=b.dataset.cap;$('#lbn').textContent=gal.length>1?`${gi+1} / ${gal.length}`:'';$('#lbp').hidden=$('#lbx2').hidden=gal.length<2};
 cb.addEventListener('click',e=>{const b=e.target.closest('button[data-full]');if(!b)return;gal=[...b.parentNode.children];im.removeAttribute('src');show(gal.indexOf(b));lb.showModal()});
 $('#lbp').onclick=()=>show(gi-1);$('#lbx2').onclick=()=>show(gi+1);$('#lbx').onclick=()=>lb.close();
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('close',()=>{gal[gi]&&gal[gi].focus()});
 lb.addEventListener('keydown',e=>{if(gal.length<2)return;if(e.key==='ArrowRight')show(gi+1);if(e.key==='ArrowLeft')show(gi-1)});
 lb.addEventListener('touchstart',e=>{x0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
 lb.addEventListener('touchend',e=>{if(x0===null||gal.length<2)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(gi+(d<0?1:-1));x0=null});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&open&&!lb.open)close()});
 route()}

/* ferramentas e áreas */
const CC='M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z';
const CL='m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z';
$('#tools').innerHTML=[['Premiere Pro','premiere'],['After Effects','aftereffects'],['Photoshop','photoshop'],['Illustrator','illustrator'],['CapCut','',`<span class="ico cc"><svg viewBox="0 0 24.2 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${CC}"/></svg></span>`],['Claude','',`<span class="ico cl"><svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="${CL}"/></svg></span>`]]
 .map(([l,f,h],i)=>`<div class="tool" style="--i:${i}"><span class="fl">${h||`<span class="ico"><img src="assets/tools/${f}.webp" alt="" width="192" height="192" loading="lazy"></span>`}</span><span>${l}</span></div>`).join('');
$('#chips').innerHTML=[['Social media','Social media'],['Motion design','Motion design'],['Data motion','Data motion'],['Edição de vídeo','Video editing'],['Key visuals','Key visuals'],['Manipulação de imagem','Image manipulation'],['Estratégia de conteúdo','Content strategy'],['Roteiro','Scriptwriting']].map(c=>`<span>${L(c)}</span>`).join('');
/* ícones inclinam e seguem o mouse */
if(hov&&!red)$$('.tool').forEach(t=>{
 t.addEventListener('pointermove',e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  t.style.setProperty('--ry',x*34+'deg');t.style.setProperty('--rx',-y*34+'deg');t.style.setProperty('--tx',x*12+'px');t.style.setProperty('--ty',y*10-4+'px');
  t.style.setProperty('--gx',(x+.5)*100+'%');t.style.setProperty('--gy',(y+.5)*100+'%')});
 t.addEventListener('pointerleave',()=>{['--rx','--ry'].forEach(k=>t.style.setProperty(k,'0deg'));['--tx','--ty'].forEach(k=>t.style.setProperty(k,'0px'))})});

/* fundo do hero: campo de pontos que reage ao mouse e à rolagem */
{const cv=$('#fx'),cx=cv.getContext('2d'),hero=$('#top'),glow=$('#glow'),face=$('#face'),me=$('#me');
let W=0,H=0,dpr=1,pts=[],mx=-9999,my=-9999,gx=0,gy=0,sy=scrollY,rx=0,ry=0,vis=true;
const size=()=>{const w=hero.clientWidth,h=hero.clientHeight;if(w===W&&h===H)return;dpr=Math.min(2,devicePixelRatio||1);W=w;H=h;cv.width=W*dpr;cv.height=H*dpr;
 const g=W<700?26:34;pts=[];for(let y=g/2;y<H+g;y+=g)for(let x=g/2;x<W;x+=g)pts.push({x,y,ox:0,oy:0});gx=W/2;gy=H*.45};
size();new ResizeObserver(size).observe(hero);
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
const off=()=>{mx=my=-9999};hero.addEventListener('pointerleave',off);hero.addEventListener('pointercancel',off);
addEventListener('scroll',()=>{sy=scrollY},{passive:true});
new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting}).observe(hero);
const frame=t=>{requestAnimationFrame(frame);if(!vis||document.documentElement.classList.contains('incase'))return;
 const k=t/1000,R=W<700?120:190,sp=sy*.004;
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
 for(const p of pts){
  const w=red?0:Math.sin(p.x*.012+k*.6+sp*3)*Math.cos(p.y*.014-k*.4)*(3+sy*.02);
  const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1,f=d<R?(1-d/R):0;let tx=0,ty=0;
  if(f&&!red){tx=dx/d*f*f*34;ty=dy/d*f*f*34}
  p.ox+=(tx-p.ox)*.12;p.oy+=(ty-p.oy)*.12;
  const a=.17+f*.75+Math.max(0,w)*.03,s=1+f*1.6;
  cx.fillStyle=f>.02?`rgba(152,162,255,${a})`:`rgba(157,163,200,${a})`;
  cx.fillRect(p.x+p.ox-s/2,p.y+p.oy+w-s/2-sy*.15,s,s)}
 const tx2=mx>-999?mx:W/2,ty2=my>-999?my:H*.45;gx+=(tx2-gx)*.06;gy+=(ty2-gy)*.06;
 glow.style.transform=`translate(${gx}px,${gy}px)`;
 const nx=mx>-999?(mx/W-.5):0,ny=my>-999?(my/H-.5):0;
 rx+=((red||!hov?Math.sin(k*.7)*4*!red:nx*22)-rx)*.07;ry+=((red||!hov?0:-ny*14)-ry)*.07;
 face.style.transform=`rotateY(${rx}deg) rotateX(${ry}deg)`;
 const q=red?0:Math.min(1,sy/H);
 me.style.transform=`translateY(${q*-60}px) scale(${1+q*.06})`};
requestAnimationFrame(frame)}

/* rosto do contato: entra de lado, vira para a frente e olha para o mouse */
{const ct=$('#contato'),pf=$('#pf');let px=-9,py=0,vis=false,a=0,b=0,s=0,seen=0;
 ct.addEventListener('pointermove',e=>{const r=ct.getBoundingClientRect(),f=pf.getBoundingClientRect();
  px=Math.max(-1,Math.min(1,(e.clientX-(f.left+f.width/2))/(r.width*.5)));py=Math.max(-1,Math.min(1,(e.clientY-(f.top+f.height/2))/(r.height*.6)))});
 ct.addEventListener('pointerleave',()=>{px=-9});
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting;if(vis&&!seen)seen=performance.now()+900}).observe(ct);
 const loop=t=>{requestAnimationFrame(loop);if(!vis||red)return;const k=t/1000,idle=!hov||px<-8;
  s+=((t<seen?0:1)-s)*.05;
  a+=((idle?Math.sin(k*.7)*5:px*24)-a)*.07;b+=((idle?Math.sin(k*.5)*2:-py*14)-b)*.07;
  pf.style.transform=`rotateY(${a-(1-s)*42}deg) rotateX(${b}deg) scaleX(${1-Math.sin(s*Math.PI)*.07})`};
 requestAnimationFrame(loop)}

/* revelar ao rolar */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.rv,.ct').forEach(el=>io.observe(el));

const nav=$('#nav'),ns=()=>nav.classList.toggle('s',scrollY>40);addEventListener('scroll',ns,{passive:true});ns();
const clk=$('#clk'),fmt=new Intl.DateTimeFormat(EN?'en-GB':'pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'});
const tick=()=>{clk.textContent=fmt.format(new Date())+' BRT'};tick();setInterval(tick,20000);
}
