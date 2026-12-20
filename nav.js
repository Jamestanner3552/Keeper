(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var nav=document.querySelector('header nav');
if(nav){
var ind=document.createElement('span');ind.className='ind';ind.setAttribute('aria-hidden','true');nav.appendChild(ind);
var links=[].slice.call(nav.querySelectorAll('a'));
if(!nav.querySelector('a[aria-current]')){var f=location.pathname.split('/').pop();links.forEach(function(a){if(f&&a.getAttribute('href')===f)a.setAttribute('aria-current','page')})}
var cur=function(){return nav.querySelector('a[aria-current]')};
var place=function(a,anim){
if(!anim||reduce){ind.style.transition='none'}
ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';ind.style.opacity='1';
if(!anim||reduce){void ind.offsetWidth;ind.style.transition=''}};
var home=function(anim){if(!anim||reduce)ind.style.transition='none';ind.style.width='0px';ind.style.transform='translateX('+(nav.offsetWidth/2)+'px)';ind.style.opacity='1';if(!anim||reduce){void ind.offsetWidth;ind.style.transition=''}};
var rest=function(anim){var c=cur();if(c)place(c,anim);else home(anim)};
links.forEach(function(a){
var go=function(){place(a,true)};
a.addEventListener('mouseenter',go);a.addEventListener('focus',go);
a.addEventListener('mouseleave',function(){rest(true)});a.addEventListener('blur',function(){rest(true)})});
new MutationObserver(function(){rest(true)}).observe(nav,{attributes:true,attributeFilter:['aria-current'],subtree:true});
window.addEventListener('resize',function(){rest(false)});
// slide in from the page you just left (multi-page version)
var key=function(a){return a?links.indexOf(a):-1},prev=null;
try{prev=sessionStorage.getItem('kv_nav')}catch(e){}
var c=cur();
if(prev!==null&&prev!==''&&+prev>=0&&+prev!==key(c)&&c&&!reduce){place(links[+prev],false);void ind.offsetWidth;requestAnimationFrame(function(){place(c,true)})}
else rest(false);
try{sessionStorage.setItem('kv_nav',String(key(c)))}catch(e){}
links.forEach(function(a){a.addEventListener('click',function(){try{sessionStorage.setItem('kv_nav',String(links.indexOf(a)))}catch(e){}})});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){rest(false)});
window.addEventListener('load',function(){rest(false)});
}
// button press ripple
var SEL='.btn,.chip,.signup .sf button';
document.addEventListener('pointerdown',function(e){
var b=e.target.closest&&e.target.closest(SEL);if(!b||reduce)return;
var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*1.6,x=document.createElement('span');
x.className='rip';x.style.width=x.style.height=s+'px';x.style.left=(e.clientX-r.left-s/2)+'px';x.style.top=(e.clientY-r.top-s/2)+'px';
b.appendChild(x);setTimeout(function(){x.remove()},650)});
// let the press show before leaving the page (multi-page version only)
document.addEventListener('click',function(e){
var a=e.target.closest&&e.target.closest('a.btn');
if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target==='_blank')return;
var h=a.getAttribute('href')||'';if(!h||h.charAt(0)==='#'||/^(tel:|mailto:|https?:|data:)/.test(h)||reduce)return;
e.preventDefault();setTimeout(function(){location.href=h},90)});
})();

// FAQ: smooth accordion
(function(){
var ds=[].slice.call(document.querySelectorAll('.faq details'));if(!ds.length)return;
var ease='cubic-bezier(.4,0,.2,1)',reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function run(d,to){
var s=d.querySelector('summary'),p=d.querySelector('p'),bw=d.offsetHeight-d.clientHeight;
if(d._a)d._a.cancel();
var start=d.offsetHeight,end;
if(to){d.open=true;d.classList.add('is-open');end=d.scrollHeight+bw}else{d.classList.remove('is-open');end=s.offsetHeight+bw}
if(reduce){if(!to)d.open=false;return}
d.style.overflow='hidden';
d._a=d.animate({height:[start+'px',end+'px']},{duration:420,easing:ease});
if(p)p.animate([{opacity:to?0:1,transform:to?'translateY(-6px)':'none'},{opacity:to?1:0,transform:to?'none':'translateY(-6px)'}],{duration:to?420:260,easing:ease,fill:'both'});
d._a.onfinish=function(){d.style.overflow='';d._a=null;if(!to)d.open=false;if(p)p.getAnimations().forEach(function(a){a.cancel()})};
d._a.oncancel=function(){d.style.overflow=''};
}
ds.forEach(function(d){if(d.open)d.classList.add('is-open');
d.querySelector('summary').addEventListener('click',function(e){e.preventDefault();var willOpen=!d.classList.contains('is-open');
if(willOpen)ds.forEach(function(o){if(o!==d&&o.classList.contains('is-open'))run(o,false)});
run(d,willOpen)})});
})();

// Bag: add to bag, drawer, checkout
(function(){
var KEY='kv_bag',single=!!document.querySelector('[data-nav]'),storeHref=single?'#/store':'store.html';
function load(){try{return JSON.parse(sessionStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}
var items=load();
var header=document.querySelector('header');if(!header)return;
if(getComputedStyle(header).position==='static')header.style.position='relative';
var bagBtn=document.createElement('button');bagBtn.type='button';bagBtn.className='bagbtn';bagBtn.setAttribute('aria-label','Open your bag');
bagBtn.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5.5 8.5h13a1.5 1.5 0 0 1 1.5 1.5v8.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M8.5 8.5V7a3.5 3.5 0 0 1 7 0v1.5"/></svg><span class="bagn" hidden>0</span>';
header.appendChild(bagBtn);
var ov=document.createElement('div');ov.className='bagov';
var dr=document.createElement('aside');dr.className='bagdr';dr.setAttribute('role','dialog');dr.setAttribute('aria-modal','true');dr.setAttribute('aria-label','Your bag');dr.setAttribute('aria-hidden','true');
dr.innerHTML='<div class="bagtop"><h2>Your bag</h2><button type="button" class="bagx" aria-label="Close your bag"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="baglist"></div><div class="bagfoot"></div>';
document.body.appendChild(ov);document.body.appendChild(dr);
var list=dr.querySelector('.baglist'),foot=dr.querySelector('.bagfoot'),badge=bagBtn.querySelector('.bagn'),lastFocus=null;
function money(n){return '$'+n.toLocaleString('en-US')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){
 badge.hidden=!items.length;badge.textContent=items.length;
 bagBtn.setAttribute('aria-label',items.length?'Open your bag, '+items.length+(items.length>1?' watches':' watch'):'Open your bag');
 if(!items.length){list.innerHTML='<div class="bagempty"><p>Your bag is empty.</p><a class="btn" href="'+storeHref+'">Browse the store</a></div>';foot.innerHTML='';
 }else{
  list.innerHTML=items.map(function(it,i){return '<div class="bagitem" data-i="'+i+'"><div class="bagthumb">'+it.svg+'</div><div class="baginfo"><h3>'+esc(it.name)+'</h3><p>'+esc(it.meta)+'</p><button type="button" class="bagrm" data-rm="'+i+'">Remove</button></div><span class="bagprice">'+money(it.price)+'</span></div>'}).join('');
  var sub=items.reduce(function(a,b){return a+b.price},0);
  foot.innerHTML='<div class="bagsub"><span>Subtotal</span><span>'+money(sub)+'</span></div><p class="bagnote">Each watch is one of a kind. Shipping and tax are shown at checkout.</p><button type="button" class="btn bagco">Checkout</button><button type="button" class="bagkeep">Keep browsing</button>';
 }
 [].forEach.call(document.querySelectorAll('[data-buy]'),function(b){
  var inBag=items.some(function(it){return it.name===b.dataset.buy});
  if(!b.dataset.lbl)b.dataset.lbl=b.textContent;
  b.textContent=inBag?'In your bag':b.dataset.lbl;b.classList.toggle('inbag',inBag);
 });
}
function open(){lastFocus=document.activeElement;document.body.classList.add('bagopen');dr.setAttribute('aria-hidden','false');setTimeout(function(){dr.querySelector('.bagx').focus()},60)}
function close(){document.body.classList.remove('bagopen');dr.setAttribute('aria-hidden','true');if(lastFocus&&lastFocus.focus)lastFocus.focus()}
function toast(msg){var t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(toast.k);toast.k=setTimeout(function(){t.classList.remove('on')},3600)}
function add(btn){
 var name=btn.dataset.buy;
 if(items.some(function(it){return it.name===name})){open();return}
 var card=btn.closest('.card');
 var pic=(card?card.querySelector('.pic svg'):document.querySelector('.dpic svg'));
 items.push({name:name,meta:card?((card.querySelector('.meta')||{}).textContent||''):(btn.dataset.meta||''),price:parseInt(card?card.dataset.price:btn.dataset.price,10)||0,svg:pic?pic.outerHTML:''});
 save();render();
 bagBtn.classList.remove('bump');void bagBtn.offsetWidth;bagBtn.classList.add('bump');
 setTimeout(open,260);
}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-buy]');
 if(b){e.preventDefault();e.stopImmediatePropagation();add(b);return}
},true);
bagBtn.addEventListener('click',open);ov.addEventListener('click',close);
dr.addEventListener('click',function(e){
 if(e.target.closest('.bagx')||e.target.closest('.bagkeep')){close();return}
 var rm=e.target.closest('[data-rm]');
 if(rm){var row=rm.closest('.bagitem');var i=+rm.dataset.rm;row.classList.add('gone');setTimeout(function(){items.splice(i,1);save();render()},260);return}
 if(e.target.closest('.bagco')){toast('Concept: this opens secure checkout with Apple Pay, Google Pay and card.');return}
 if(e.target.closest('.baglist a.btn'))close();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('bagopen'))close()});
window.addEventListener('hashchange',function(){if(document.body.classList.contains('bagopen'))close();setTimeout(render,120)});
window.kvBagRender=render;render();
})();

// Logo: draws itself on the home page
(function(){
var TOTAL=332.55,DUR=1250;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var single=!!document.querySelector('[data-nav]');
function isHome(){return single?(!location.hash||/^#\/home/.test(location.hash)):!!document.querySelector('.hero')}
var img=document.querySelector('header .logo img');if(!img)return;
var de=document.documentElement,ordImg=null,ordData=null,logoData=null,running=0,wasHome=false;
function done(){de.classList.remove('kvdraw')}
function prep(cb){
 if(ordData)return cb();
 var o=new Image();o.onload=function(){try{
  var W=o.naturalWidth,H=o.naturalHeight,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
  x.drawImage(o,0,0);ordData=x.getImageData(0,0,W,H).data;
  var l=new Image();l.onload=function(){x.clearRect(0,0,W,H);x.drawImage(l,0,0,W,H);logoData=x.getImageData(0,0,W,H).data;cb()};
  l.onerror=done;l.src=img.currentSrc||img.src}catch(e){done()}};
 o.onerror=done;o.src=window.KV_ORDER_SRC||'logo-order.png';
}
function play(){
 if(reduce||running){done();return}
 prep(function(){
  var W=Math.round(Math.sqrt(ordData.length/4*284/107)),H=ordData.length/4/W;
  var wrap=img.parentNode;if(getComputedStyle(wrap).position==='static')wrap.style.position='relative';
  var cv=document.createElement('canvas');var iw=284,ih=107;cv.width=iw;cv.height=ih;
  var cs=getComputedStyle(img);
  cv.style.cssText='position:absolute;left:'+img.offsetLeft+'px;top:'+img.offsetTop+'px;width:'+img.offsetWidth+'px;height:'+img.offsetHeight+'px;transform:'+(cs.transform==='none'?'':cs.transform)+';pointer-events:none';
  cv.setAttribute('aria-hidden','true');wrap.appendChild(cv);
  var ctx=cv.getContext('2d'),out=ctx.createImageData(iw,ih),n=iw*ih,t0=null;running=1;de.classList.add('kvdraw');
  function frame(ts){
   if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/DUR),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;e=.7*p+.3*e;var t=e*TOTAL*1.0;
   var d=out.data;
   for(var i=0;i<n;i++){var k=i*4,tm=((ordData[k]<<8)|ordData[k+1])/65535*TOTAL,a=(t-tm)/3;a=a<0?0:a>1?1:a;
    d[k]=0;d[k+1]=0;d[k+2]=0;d[k+3]=logoData[k+3]*a}
   ctx.putImageData(out,0,0);
   if(p<1)requestAnimationFrame(frame);else{running=0;cv.remove();done()}
  }
  requestAnimationFrame(frame);setTimeout(function(){if(running){running=0;cv.remove();done()}},DUR+1500);
 });
}
function check(){var h=isHome();if(h&&!wasHome)play();else if(!h)done();wasHome=h}
if(isHome())de.classList.add('kvdraw');
window.addEventListener('hashchange',function(){setTimeout(check,30)});
check();setTimeout(done,DUR+2500);
})();

// kv prefetch: warm the next page on hover or touch
(function(){var done={};function pf(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||/^(https?:|tel:|mailto:)/.test(h)||done[h])return;done[h]=1;var l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.appendChild(l)}
document.addEventListener('pointerover',pf,{passive:true});document.addEventListener('touchstart',pf,{passive:true});})();
