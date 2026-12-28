/* Laegger universet rundt om den indloggede side. Bruges kun med ?u=1, 2 eller 3. */
(()=>{const u=+document.documentElement.className.slice(-1),$=s=>document.querySelector(s),K='koncepter/img/';
const ind=(e,h,p='beforeend')=>e.insertAdjacentHTML(p,h);
$('.slut>div').classList.add('tx');
ind($('.hero .land'),`<div class="uni" aria-hidden="true">${['',`<div class="fjern"></div>${[1,2,3].map(i=>`<img class="sky s${i}" src="${K}sky${i%2+1}.webp" alt="">`).join('')}`,'<div class="kappe"></div><div class="gar"></div><div class="gar h"></div>','<div class="by"></div>'][u]}</div>`,'afterend');
ind($('.vindue'),`<div class="sid" aria-hidden="true"><img src="${K}sidder.webp" alt=""></div>`,'beforebegin');
ind($('.side'),`<div class="foot" aria-hidden="true">${['',`<div><img class="bs" src="${K}bakke-side.webp" alt=""><img class="rebs" src="img/reb.webp" alt=""></div>`,`<img src="${K}popcorn.webp" alt="">`,''][u]}</div>`);
if(u===1)ind($('#kommende .hd'),`<img class="pynt" src="${K}sky1.webp" alt=""><img class="pynt p2" src="${K}sky2.webp" alt="">`);
if(u===1){ind($('.hero .uni'),'<img class="rebm" src="koncepter/img/reb-side.webp" alt="">');
 const laeg=()=>{const land=$('.hero .land img').getBoundingClientRect(),kort=$('.vindue').getBoundingClientRect(),hero=$('.hero').getBoundingClientRect();if(!land.width||innerWidth<1001)return;
  const y=scrollY,k=land.width/2200,bs=$('.bs'),t=kort.bottom+y-104,fri=$('#sideliste').getBoundingClientRect().bottom+$('.side').scrollTop<=t+16;
  $('.foot>div').style.height=hero.bottom+y+'px';bs.style.width=642*k+'px';bs.style.top=land.top+y+740*k+'px';bs.style.display=fri?'':'none';
  for(const e of['.rebs','.rebm'])$(e).style.display=fri?'':'none';$('.rebs').style.top=t+'px';$('.rebm').style.top=t-hero.top-y+'px'};
 const o=new ResizeObserver(laeg);o.observe($('.hero'));o.observe($('#sideliste'));$('.hero .land img').addEventListener('load',laeg);laeg()}
if(u===2){$('.sid').remove();ind($('.hero'),'<img class="vaert" src="img/maskot-hammer.webp" alt="">');
 $('.slut h2').textContent='Tæppet er faldet.';
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>n.classList&&(n.classList.contains('solgt')||n.querySelector&&n.querySelector('.solgt'))))){const v=$('.vaert');v.classList.remove('slaar');void v.offsetWidth;v.classList.add('slaar')}}).observe($('#stage'),{childList:true,subtree:true})}
if(u===3)$('.slut h2').textContent='Byen sover. Næsten.';
$('.slut>img').src=K+['','slut-vogn','slut-scene','slut-nat'][u]+'.webp';
if(/[?&]u=[123]/.test(location.search))ind(document.body,`<nav class="vaelg" aria-label="Skift koncept">${[1,2,3].map(i=>`<a href="?u=${i}" aria-label="Koncept ${i}"${i===u?' aria-current="page"':''}>${i}</a>`).join('')}<a href="koncepter/index.html">Alle</a></nav>`,innerWidth>1000?'beforeend':'afterbegin')
})();
