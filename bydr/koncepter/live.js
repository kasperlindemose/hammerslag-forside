/* Laegger universet rundt om den indloggede side. Bruges kun med ?u=1, 2 eller 3. */
(()=>{const u=+document.documentElement.className.slice(-1),$=s=>document.querySelector(s),K='koncepter/img/';
const ind=(e,h,p='beforeend')=>e.insertAdjacentHTML(p,h);
$('.slut>div').classList.add('tx');
ind($('.hero .land'),`<div class="uni" aria-hidden="true">${['',`<div class="fjern"></div>${[1,2,3].map(i=>`<img class="sky s${i}" src="${K}sky${i%2+1}.webp" alt="">`).join('')}`,'<div class="kappe"></div><div class="gar"></div><div class="gar h"></div>','<div class="by"></div>'][u]}</div>`,'afterend');
ind($('.vindue'),`<div class="sid" aria-hidden="true"><img src="${K}sidder.webp" alt=""></div>`,'beforebegin');
ind($('.side'),`<div class="foot" aria-hidden="true">${['','',`<img src="${K}popcorn.webp" alt="">`,''][u]}</div>`);
if(u===1){
 const main=$('#app>main'),v=document.createElement('div');v.className='verden';v.setAttribute('aria-hidden',true);v.append($('.hero .land'),$('.hero .uni'));main.prepend(v);
 const c=document.createElement('canvas');c.id='reb';c.setAttribute('aria-hidden',true);v.after(c);
 const hent=f=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=K+f});
 const pels=hent('pels.webp'),blomst=hent('blomst.webp');
 let sidst='';
 async function tegn(){
  const P=await pels,B=await blomst,mr=main.getBoundingClientRect(),r=q=>{const e=$(q).getBoundingClientRect();return{l:e.left-mr.left,r:e.right-mr.left,t:e.top-mr.top,b:e.bottom-mr.top,w:e.width,h:e.height}};
  const W=mr.width,H=mr.height;if(!W)return;
  const hero=r('.hero'),kort=r('.vindue'),kom=r('#kommende'),hd=r('#kommende .hd'),slut=r('.slut'),stor=innerWidth>1000,T=stor?40:28;
  v.style.height=hero.b+'px';
  const n=[W,H,kort.b,kom.t,slut.t].map(Math.round).join();if(n===sidst)return;sidst=n;
  /* ruten: [x,y]; et punkt med 1 til sidst er toppen af en loekke */
  const p=[],gab=(kom.t+hd.t)/2+18;
  if(stor){const s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--side')),m=s/2+4,L=kort.b+24;
   p.push([kort.l+kort.w*.42,kort.b-70],[kort.l+kort.w*.27,kort.b+22],[kort.l+kort.w*.1,kort.b+58]);
   p.push([m+36,L+44],[m-10,L+42],[m-44,L+8],[m-34,L-28],[m,L-44,1],[m+34,L-28],[m+46,L+8],[m+24,L+66]);
   let y=L+190,k=0;const ned=gab-150,antal=Math.max(1,Math.round((ned-y)/210)),d=(ned-y)/antal;
   for(let i=0;i<antal;i++,y+=d){const x=m+(i%2?46:-46);if(i&&i%5===3&&antal-i>2)p.push([m-40,y-60],[m+20,y-24],[m+48,y+22],[m+34,y+58],[m,y+72],[m-34,y+58],[m-48,y+24],[m-32,y-12],[m+8,y-30,1],[m+52,y-70+150]);else p.push([x,y])}
   p.push([m-10,gab-120],[m+70,gab-6],[W*.36,gab+16])}
  else p.push([-60,gab-50],[W*.2,gab+10]);
  const lx=stor?W*.6:W*.52,R=stor?50:36;
  p.push([lx-R*1.7,gab+R*.75],[lx,gab+R*.85],[lx+R*.72,gab+R*.55],[lx+R,gab-R*.1],[lx+R*.7,gab-R*.76],[lx,gab-R*1.05,1],[lx-R*.7,gab-R*.76],[lx-R,gab-R*.1],[lx-R*.72,gab+R*.55],[lx,gab+R*.9],[lx+R*1.8,gab+R*.55]);
  if(stor)p.push([W*.8,gab-14]);
  p.push([W+70,gab-50],[W+190,(gab+slut.t)/2]);
  /* vognen i slutbilledet: 2336x992, samme beskaering som object-fit:cover */
  const im=$('.slut>img'),z=Math.max(slut.w/2336,slut.h/992),op=getComputedStyle(im).objectPosition.split(' ').map(parseFloat),px=x=>slut.l+(slut.w-2336*z)*op[0]/100+x*z,py=y=>slut.t+(slut.h-992*z)*op[1]/100+y*z,vx=px(1912),vy=py(545);
  p.push([W+80,vy-90],[(W+vx)/2+20,vy+34],[vx,vy]);
  /* bloed kurve gennem punkterne, taet udmaalt */
  const Q=[],top=[];
  for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],d=p[i+1],e=p[Math.min(p.length-1,i+2)],l=(a,b)=>Math.sqrt(Math.hypot(b[0]-a[0],b[1]-a[1]))||1,t1=l(a,b),t2=l(b,d),t3=l(d,e);
   if(b[2])top.push(Q.length);
   const g=(k)=>{const m1=i?(b[k]-a[k])/t1-(d[k]-a[k])/(t1+t2)+(d[k]-b[k])/t2:(d[k]-b[k])/t2,m2=i+2<p.length?(d[k]-b[k])/t2-(e[k]-b[k])/(t2+t3)+(e[k]-d[k])/t3:(d[k]-b[k])/t2;return[b[k],m1*t2,m2*t2,d[k]]},X=g(0),Y=g(1),N=Math.ceil(Math.hypot(d[0]-b[0],d[1]-b[1])/1.4);
   for(let q=0;q<N;q++){const t=q/N,t_2=t*t,t_3=t_2*t,h=(z)=>(2*t_3-3*t_2+1)*z[0]+(t_3-2*t_2+t)*z[1]+(3*t_2-2*t_3)*z[3]+(t_3-t_2)*z[2];Q.push([h(X),h(Y)])}}
  const s=Math.min(devicePixelRatio||1,1.6,Math.sqrt(13e6/(W*H)));c.width=W*s;c.height=H*s;c.style.width=W+'px';c.style.height=H+'px';
  const x=c.getContext('2d'),F=1e5,tyk=T*P.height/62;x.lineJoin=x.lineCap='round';
  const skygge=(a,b,w,far,blur,dy,op)=>{x.save();x.setTransform(s,0,0,s,0,0);x.globalCompositeOperation=op;x.shadowColor=far;x.shadowBlur=blur*s;x.shadowOffsetX=F*s;x.shadowOffsetY=dy*s;x.lineWidth=w;x.beginPath();for(let i=a;i<b;i+=4)x.lineTo(Q[i][0]-F,Q[i][1]);x.stroke();x.restore()};
  skygge(0,Q.length,T*.8,'rgba(80,0,30,.42)',10,8,'source-over');
  let u0=0;const snit=[0,...top,Q.length-1];
  for(let k=0;k<snit.length-1;k++){const a=snit[k],b=snit[k+1];
   if(k)skygge(a+26,Math.min(b,a+230),T*1.05,'rgba(95,5,40,.55)',7,3,'source-atop');
   for(let i=a;i<=b;i++){const q=Q[i],e=Q[Math.min(Q.length-1,i+2)],o=Q[Math.max(0,i-2)],w=Math.atan2(e[1]-o[1],e[0]-o[0]);if(i)u0+=Math.hypot(q[0]-Q[i-1][0],q[1]-Q[i-1][1])*62/T;
    const g=Math.cos(w)*s,h=Math.sin(w)*s;x.setTransform(g,h,-h,g,q[0]*s,q[1]*s);x.drawImage(P,u0%(P.width-8),0,5,P.height,-1.3,-tyk/2,2.8,tyk)}
   skygge(a,b,T*.42,'rgba(255,196,155,.5)',7,-T*.27,'source-atop');skygge(a,b,T*.4,'rgba(120,10,50,.42)',7,T*.33,'source-atop')}
  const bl=(i,z,w)=>{const q=Q[i];x.setTransform(s*Math.cos(w),s*Math.sin(w),-s*Math.sin(w),s*Math.cos(w),q[0]*s,q[1]*s);x.shadowColor='rgba(90,5,35,.4)';x.shadowBlur=5*s;x.shadowOffsetX=0;x.shadowOffsetY=3*s;x.drawImage(B,-z/2,-z/2,z,z);x.shadowColor='transparent'};
  top.forEach((i,k)=>bl(i,T*1.15,k*1.3));
  for(let i=240,k=0;i<Q.length-120;i+=330,k++)if(top.every(t=>Math.hypot(Q[t][0]-Q[i][0],Q[t][1]-Q[i][1])>150))bl(i,T*(k%2?.95:1.1),k*.9);
  bl(Q.length-1,T*1.2,.4);
 }
 let vent;const nu=()=>{clearTimeout(vent);vent=setTimeout(tegn,sidst?120:0)};
 new ResizeObserver(nu).observe(main);addEventListener('resize',nu);if(document.fonts)document.fonts.ready.then(nu)}
if(u===2){$('.sid').remove();ind($('.hero'),'<img class="vaert" src="img/maskot-hammer.webp" alt="">');
 $('.slut h2').textContent='Tæppet er faldet.';
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.classList&&(n.classList.contains('solgt')||n.querySelector&&n.querySelector('.solgt'))))){const v=$('.vaert');v.classList.remove('slaar');void v.offsetWidth;v.classList.add('slaar')}}).observe($('#stage'),{childList:true,subtree:true})}
if(u===3)$('.slut h2').textContent='Byen sover. Næsten.';
$('.slut>img').src=K+['','slut-vogn','slut-scene','slut-nat'][u]+'.webp';
if(/[?&]u=[123]/.test(location.search))ind(document.body,`<nav class="vaelg" aria-label="Skift koncept">${[1,2,3].map(i=>`<a href="?u=${i}" aria-label="Koncept ${i}"${i===u?' aria-current="page"':''}>${i}</a>`).join('')}<a href="koncepter/index.html">Alle</a></nav>`,innerWidth>1000?'beforeend':'afterbegin')
})();
