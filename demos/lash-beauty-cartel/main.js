(function(){
  var header=document.querySelector('.site-header');
  var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>8);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Mobile menu
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
  btn.addEventListener('click',function(){
    var open=btn.getAttribute('aria-expanded')==='true';
    btn.setAttribute('aria-expanded',String(!open));
    btn.setAttribute('aria-label',open?'Open menu':'Close menu');
    nav.classList.toggle('open',!open);
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'){btn.setAttribute('aria-expanded','false');nav.classList.remove('open');}
  });

  // Tabs
  var tabs=[].slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab,focus){
    tabs.forEach(function(t){
      var on=t===tab;
      t.setAttribute('aria-selected',String(on));
      t.tabIndex=on?0:-1;
      var p=document.getElementById(t.getAttribute('aria-controls'));
      p.hidden=!on;
      if(on){p.classList.remove('fade');void p.offsetWidth;p.classList.add('fade');}
    });
    if(focus)tab.focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){select(t);});
    t.addEventListener('keydown',function(e){
      var n=null;
      if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];
      if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
      if(e.key==='Home')n=tabs[0];
      if(e.key==='End')n=tabs[tabs.length-1];
      if(n){e.preventDefault();select(n,true);}
    });
  });

  // Scroll reveal
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){
    items.forEach(function(el){el.classList.add('in');});
  }else{
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
    },{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    items.forEach(function(el){io.observe(el);});
  }

  // Highlight today in opening hours (Cape Town time)
  try{
    var wd=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'Africa/Johannesburg'}).format(new Date());
    var map={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6};
    var row=document.querySelector('.hours tr[data-day="'+map[wd]+'"]');
    if(row)row.classList.add('today');
  }catch(e){}

  // Mobile sticky booking button: show only after the hero booking button scrolls away
  var mb=document.querySelector('.mobile-book'), heroBtn=document.querySelector('.hero .btn');
  if(mb&&heroBtn&&'IntersectionObserver' in window){
    new IntersectionObserver(function(en){mb.classList.toggle('show',!en[0].isIntersecting&&en[0].boundingClientRect.top<0);}).observe(heroBtn);
  }else if(mb){mb.classList.add('show');}
})();
