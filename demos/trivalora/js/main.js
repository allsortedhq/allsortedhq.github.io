(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded',false)}});
document.getElementById('qform').addEventListener('submit',function(e){
 e.preventDefault();var f=e.target,v=function(k){return (f.elements[k].value||'').trim()};
 var t='Hola TriValora, quiero cotizar.\n';
 if(v('n'))t+='Nombre: '+v('n')+'\n';
 t+='Me interesa: '+v('p')+'\n';
 if(v('c'))t+='Comuna/localidad: '+v('c')+'\n';
 if(v('m'))t+='Detalle: '+v('m');
 window.open('https://wa.me/56958394866?text='+encodeURIComponent(t),'_blank','noopener');
});
})();

/* animations: header state + scroll reveals */
(function(){
var root=document.documentElement,hdr=document.querySelector('.hdr');
var onScroll=function(){hdr.classList.toggle('scrolled',window.scrollY>24)};
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce||!('IntersectionObserver' in window))return;
var groups=['.sh','.grid4 > *','.grid3 > *','.cmp-wrap','.split > *','.sub-h','.pgrid > *','.ctabar','.tbl-wrap','.gal > *','.steps3 > *','.steps4 > *','.quote','.faq > *','.ftr-in > *'];
var items=[];
groups.forEach(function(sel){
 var seen=new Map();
 document.querySelectorAll(sel).forEach(function(el){
  if(el.classList.contains('rv'))return;
  var p=el.parentElement,i=seen.get(p)||0;seen.set(p,i+1);
  el.style.setProperty('--d',Math.min(i,5)*0.09+'s');
  el.classList.add('rv');items.push(el);
 });
});
var io=new IntersectionObserver(function(entries){
 entries.forEach(function(e){
  if(!e.isIntersecting)return;
  var el=e.target;el.classList.add('in');io.unobserve(el);
  var d=parseFloat(el.style.getPropertyValue('--d'))||0;
  setTimeout(function(){el.classList.add('done')},(d+0.85)*1000);
 });
},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
items.forEach(function(el){io.observe(el)});
root.classList.add('anim');
})();
