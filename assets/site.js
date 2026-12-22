{
const EN=window.LANG==='en',L=p=>Array.isArray(p)?p[EN?1:0]:p,T=(pt,en)=>EN?en:pt;
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const sv=(d,n=16)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${d}"/></svg>`;
const EXT='M7 17 17 7M9 7h8v8';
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
].map(p=>`<a class="card" href="${p.u||'#case-'+p.m}"${p.u?' target="_blank" rel="noopener"':''}><div class="im"><img src="${by[p.m].cv}" alt="${T('Capa do projeto','Cover of')} ${esc(p.t)}" loading="lazy" width="1010" height="790"></div><div class="cap"><div><h3>${esc(p.t)}</h3><p>${L(p.c)}</p></div><span class="m">${p.u?'Behance':T('Abrir case','Open case')}</span></div></a>`).join('');

/* trabalhos: a escalação escolhe o projeto e o celular mostra as peças como stories */
const POS=[[50,17],[24,34],[76,34],[18,59],[50,64],[82,59],[50,86]];
const NOME=['Flashscore','Templates','OneFootball','Players’ Tribune','90min',['Mundial de Clubes','Club World Cup'],['Manipulação','Manipulation']];
const N=WORKS.length,campo=$('#campo'),fone=$('#fone'),story=$('#story');
campo.insertAdjacentHTML('beforeend',WORKS.map((w,i)=>`<button type="button" class="jg" data-i="${i}" style="left:${POS[i][0]}%;top:${POS[i][1]}%"><i class="d">${i+1}</i><span>${esc(L(NOME[i]))}</span></button>`).join(''));
/* até 6 peças por projeto, passando por todas as galerias; os vídeos em loco são pesados e entram só com a capa */
const pecas=w=>{const n=w.g.length>1?2:6;return w.g.flatMap(([,k,l])=>(w.m==='tpl'?[...l].reverse():l).slice(0,n).map(x=>{
 if(k==='p'){const f=x[0];return{img:f==='kv-capa'?'media/web/kv-capa.webp':'assets/th/'+f.replace('be/','')+'.webp',alt:L(x[1])}}
 return x[0]==='i'?{img:`media/web/ig_${x[1]}.webp`,alt:L(x[2])}:{img:`media/vid/${x[1]}.jpg`,vid:x[1].startsWith('loco')?'':`media/vid/${x[1]}.mp4`,alt:L(x[2])}}))};
let sel=-1,pc=[],si=0,p=0,vid=null,near=false,hold=false,stop=red;
const ICO={pause:'M8 5v14M16 5v14',play:'M8 5l11 7-11 7z'};
const btnPP=()=>{$('#pp').innerHTML=sv(stop?ICO.play:ICO.pause,20);$('#pp').setAttribute('aria-label',stop?T('Tocar stories','Play stories'):T('Pausar stories','Pause stories'))};
const cena=()=>{if(!near||!pc.length)return;const s=pc[si];p=0;if(vid){vid.pause();vid.removeAttribute('src');vid.load();vid=null}
 story.innerHTML=`<img class="bg" src="${s.img}" alt=""><img class="fg" src="${s.img}" alt="${esc(s.alt)}">`;
 if(s.vid&&!stop){vid=document.createElement('video');vid.className='fg';vid.muted=vid.playsInline=true;vid.setAttribute('playsinline','');vid.poster=s.img;vid.src=s.vid;story.append(vid);vid.play().catch(()=>{})}
 story.classList.remove('nova');void story.offsetWidth;story.classList.add('nova');
 const prox=pc[si+1];if(prox)new Image().src=prox.img};
const passo=d=>{if(si+d>=pc.length)pick(sel+1);else if(si+d<0)pick(sel-1);else{si+=d;cena()}};
const pick=(i,falar=true)=>{i=(i+N)%N;const de=sel;sel=i;const w=WORKS[i];
 $$('.jg').forEach((b,k)=>b.setAttribute('aria-current',k===i));
 $('#idx').textContent=`${i+1} / ${N}`;$('#st').textContent=L(w.t);$('#sc').textContent=L(w.c);$('#fn').textContent=L(NOME[i]);
 $('#sl').innerHTML=`<a class="btn" href="#case-${w.m}">${T('Ver case completo','See full case')}</a>`+(w.b?`<a class="btn o" href="${w.b}" target="_blank" rel="noopener">Behance</a>`:'');
 const [x,y]=POS[i],bola=$('#bola');bola.style.left=x+8+'%';bola.style.top=y+3+'%';
 $('#passe').setAttribute('d',de<0?'':`M${POS[de]}L${POS[i]}`);
 if(falar)$('#live').textContent=L(w.t);
 pc=pecas(w);si=0;$('#bars').innerHTML=pc.map(()=>'<i></i>').join('');cena()};
pick(0,false);btnPP();
$$('.jg').forEach(b=>b.addEventListener('click',()=>{pick(+b.dataset.i);
 const r=fone.getBoundingClientRect();if(r.top>innerHeight*.62)fone.scrollIntoView({block:'center',behavior:red?'auto':'smooth'})}));
$('#prev').onclick=()=>pick(sel-1);$('#next').onclick=()=>pick(sel+1);
$('#pp').addEventListener('click',()=>{stop=!stop;btnPP();if(stop){vid&&vid.pause()}else if(vid)vid.play().catch(()=>{});else cena()});
/* toque nos lados: peça anterior ou próxima · segurar: pausa · deslizar: troca o projeto */
{let d=null;
 fone.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;d={x:e.clientX,y:e.clientY,t:performance.now()};hold=true;vid&&vid.pause()});
 const fim=()=>{hold=false;if(vid&&!stop)vid.play().catch(()=>{})};
 fone.addEventListener('pointerup',e=>{if(!d)return;const dx=e.clientX-d.x,dt=performance.now()-d.t,r=fone.getBoundingClientRect();d=null;fim();
  if(Math.abs(dx)>45)pick(sel+(dx<0?1:-1));else if(dt<350)passo(e.clientX-r.left<r.width*.35?-1:1)});
 for(const t of ['pointercancel','pointerleave'])fone.addEventListener(t,()=>{if(d){d=null;fim()}});
 fone.addEventListener('contextmenu',e=>e.preventDefault());
 fone.addEventListener('keydown',e=>{if(e.target!==fone)return;if(e.key==='ArrowRight')passo(1);else if(e.key==='ArrowLeft')passo(-1);else if(e.key===' '){e.preventDefault();$('#pp').click()}})}
{let vis=false,ant=0;
 new IntersectionObserver(es=>{if(es[es.length-1].isIntersecting&&!near){near=true;cena()}},{rootMargin:'500px 0px'}).observe(fone);
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting},{threshold:.35}).observe(fone);
 const loop=t=>{requestAnimationFrame(loop);const dt=Math.min(100,t-ant);ant=t;const fora=!vis||document.documentElement.classList.contains('incase');
  if(vid){if(fora&&!vid.paused)vid.pause();else if(!fora&&!hold&&!stop&&vid.paused&&!vid.ended)vid.play().catch(()=>{})}
  if(!fora&&!hold&&!stop){const dur=vid?Math.min(9,vid.duration||9)*1000:4200;p+=dt/dur;if(p>=1)passo(1)}
  [...$('#bars').children].forEach((b,i)=>b.style.setProperty('--p',i<si?1:i>si?0:Math.min(1,p)))};
 requestAnimationFrame(loop)}

/* case de cada projeto: abre por cima do site em #case-<id>; o link pode ser compartilhado e o "voltar" do navegador fecha */
{const box=$('#case'),cb=$('#cb'),cx=$('#cx'),app=$('#app');let last=null,pushed=false,y=0,open='';
 const item=(k,x)=>{
  if(k==='p'){const [f,c]=x,be=f.startsWith('be/'),full='media/'+(be?f:'web/'+f)+'.webp',n=f.replace('be/',''),wide=f==='kv-capa';
   return`<button type="button" data-full="${full}" data-cap="${esc(L(c))}"${wide?' class="wide"':''} aria-label="${T('Ampliar','Enlarge')}: ${esc(L(c))}"><img src="${wide?full:'assets/th/'+n+'.webp'}" alt="" loading="lazy" width="${wide?1200:540}" height="675"></button>`}
  const [kind,f,t,s]=x,tx=`<b>${esc(L(t))}</b><small>${esc(L(s))}`;
  return kind==='i'?`<a href="https://www.instagram.com/reel/${f}/" target="_blank" rel="noopener"><img src="media/web/ig_${f}.webp" alt="" loading="lazy" width="360" height="640">${tx} · Instagram ↗</small></a>`
   :`<div><video src="media/vid/${f}.mp4" poster="media/vid/${f}.jpg" controls playsinline preload="none" width="360" height="640" aria-label="${esc(L(t))}"></video>${tx}</small></div>`};
 const render=w=>{box.dataset.m=w.m;
  cb.innerHTML=`<article class="cw"><header class="ch"><p>${esc(L(w.c))}</p><h2 class="d" id="ch">${esc(L(w.t))}</h2></header><div class="ci"><div><p>${esc(L(w.d))}</p>${w.b?`<a class="btn" href="${w.b}" target="_blank" rel="noopener">${T('Ver no Behance','See on Behance')} ${sv(EXT,18)}</a>`:''}</div><dl>${w.s.map(([a,b])=>`<div><dt>${esc(L(a))}</dt><dd>${esc(L(b))}</dd></div>`).join('')}</dl></div>${w.g.map(([t,k,l])=>`<h3>${esc(L(t))}</h3><div class="gp${k==='v'?' gv':''}">${l.map(x=>item(k,x)).join('')}</div>`).join('')}</article>`;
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
 .map(([l,f,h])=>`<li>${h||`<span class="ico"><img src="assets/tools/${f}.webp" alt="" width="192" height="192" loading="lazy"></span>`}<span>${l}</span></li>`).join('');
$('#chips').innerHTML=[['Social media','Social media'],['Motion design','Motion design'],['Data motion','Data motion'],['Edição de vídeo','Video editing'],['Key visuals','Key visuals'],['Manipulação de imagem','Image manipulation'],['Estratégia de conteúdo','Content strategy'],['Roteiro','Scriptwriting']].map(c=>`<li>${L(c)}</li>`).join('');
/* figurinha: vira e mostra a foto */
{const f=$('#fig');f.addEventListener('click',()=>f.setAttribute('aria-pressed',f.getAttribute('aria-pressed')!=='true'))}
/* copiar e-mail */
{const c=$('#copy'),txt=c.textContent;let t;c.addEventListener('click',async()=>{let ok=true;try{await navigator.clipboard.writeText('mat.cmpires@gmail.com')}catch(_){ok=false}
 c.textContent=ok?T('Copiado','Copied'):'mat.cmpires@gmail.com';clearTimeout(t);t=setTimeout(()=>{c.textContent=txt},2200)})}

/* pênalti: toque no gol (ou no botão) para chutar; o goleiro balança e tenta chegar na bola */
{const hero=$('#top'),goal=$('#goal'),kp=$('#kp'),ball=$('#ball'),sh=$('#shout'),pl=$('#pl');
 let kx=0,shot=null,score=[0,0],vis=true,home=[0,0],G,H,K;
 const med=()=>{H=hero.getBoundingClientRect();G=goal.getBoundingClientRect();const w=kp.offsetWidth;K={x:G.left-H.left+kp.offsetLeft+w/2,y:G.top-H.top+kp.offsetTop+kp.offsetHeight*.5,w,h:kp.offsetHeight,min:-kp.offsetLeft-w*.02,max:G.width-kp.offsetLeft-w*.98};
  home=[G.left-H.left+G.width*(innerWidth<=720?.5:.1),G.bottom-H.top+(innerWidth<=720?4:H.height*.07)]};
 new ResizeObserver(med).observe(hero);med();
 new IntersectionObserver(es=>{vis=es[es.length-1].isIntersecting}).observe(hero);
 const chute=(x,y)=>{if(shot)return;med();const alvo=Math.max(K.min,Math.min(K.max,x-K.x)),alc=(G.width-K.w)*(.06+Math.random()*.4),v=alvo-kx;
  shot={x,y,t:performance.now(),de:kx,para:kx+Math.sign(v)*Math.min(Math.abs(v),alc)};kp.classList.remove('hit');goal.classList.remove('in')};
 const fim=()=>{const dx=(shot.x-K.x-shot.para)/(K.w*(innerWidth<=720?.36:.44)),dy=(shot.y-K.y)/(K.h*(innerWidth<=720?.4:.46)),pegou=dx*dx+dy*dy<1;shot.fim=performance.now();shot.pegou=pegou;score[pegou?1:0]++;
  pl.textContent=score.join(' × ');sh.textContent=pegou?T('Defendi!','Saved!'):T('Gooool!','Goooal!');sh.style.fontSize=pegou?'clamp(48px,11vw,180px)':'';sh.classList.remove('go');void sh.offsetWidth;sh.classList.add('go');
  (pegou?kp:goal).classList.add(pegou?'hit':'in');shot.vx=(shot.x<K.x+shot.para?-1:1)*(.25+Math.random()*.3)};
 goal.addEventListener('click',e=>{const r=hero.getBoundingClientRect();chute(e.clientX-r.left,e.clientY-r.top)});
 $('#kick').addEventListener('click',()=>{med();chute(G.left-H.left+G.width*(.08+Math.random()*.84),G.top-H.top+G.height*(.1+Math.random()*.7))});
 const loop=t=>{requestAnimationFrame(loop);if(!vis||document.documentElement.classList.contains('incase'))return;
  let [x,y]=home,s=1,r=0;
  if(!shot){const amp=red?0:(K.max-K.min)*.36,meio=(K.max+K.min)/2;kx+=(meio*(innerWidth<=720?1:.55)+Math.sin(t/1400)*amp-kx)*.05}
  else{const q=Math.min(1,(t-shot.t)/(red?1:620)),e=1-Math.pow(1-q,2);
   kx=shot.de+(shot.para-shot.de)*(1-Math.pow(1-q,3));
   if(!shot.fim){x+=(shot.x-x)*e;y+=(shot.y-y)*e-Math.sin(q*Math.PI)*H.height*.1;s=1-.42*e;r=q*620;if(q>=1)fim()}
   else{const d=t-shot.fim,g=Math.min(1,d/650);s=.58;x=shot.x;y=shot.y;
    if(shot.pegou){x+=shot.vx*d;y+=-.35*d+.0011*d*d;r=620+d*.7}else{y+=(G.bottom-H.top-14-shot.y)*g*g;r=620}
    if(d>1150)shot=null}}
  kp.style.transform=`translateX(${kx}px) rotate(${red?0:Math.sin(t/1400)*2}deg)`;
  ball.style.transform=`translate(${x}px,${y}px) scale(${s}) rotate(${r}deg)`};
 requestAnimationFrame(loop)}

const nav=$('#nav'),ns=()=>nav.classList.toggle('s',scrollY>40);addEventListener('scroll',ns,{passive:true});ns();
/* seção atual no menu */
{const as=[...$$('.tabs a')],io=new IntersectionObserver(es=>es.forEach(e=>{const a=as.find(a=>a.hash==='#'+e.target.id);if(a){if(e.isIntersecting)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')}}),{rootMargin:'-45% 0px -54% 0px'});['trabalhos','sobre','contato'].forEach(i=>io.observe($('#'+i)))}
const clk=$('#clk'),fmt=new Intl.DateTimeFormat(EN?'en-GB':'pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'});
const tick=()=>{clk.textContent=fmt.format(new Date())+' BRT'};tick();setInterval(tick,20000);
}
