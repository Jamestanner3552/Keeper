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
e.preventDefault();setTimeout(function(){location.href=h},170)});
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
