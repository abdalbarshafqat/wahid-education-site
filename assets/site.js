/* Wahid Education. Countdown, booking pop-up, scroll effects and FAQ. No dependencies. */
(function(){
  var root=document.getElementById('wb'); if(!root) return;
  root.classList.add('js');
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ root.classList.add('is-ready'); }); });
  setTimeout(function(){ root.classList.add('is-ready'); },1500);
  var reduceM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var yr=document.getElementById('wb-year'); if(yr) yr.textContent=new Date().getFullYear();

  /* this week's booking deadline: Sunday 23:59 on the visitor's clock, rolling every week */
  var DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'], MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var td=new Date();
  var DL=new Date(td.getFullYear(),td.getMonth(),td.getDate()+((7-td.getDay())%7),23,59,59), dlS=DN[DL.getDay()]+' '+DL.getDate()+' '+MN[DL.getMonth()];
  root.querySelectorAll('[data-dl]').forEach(function(e){ e.textContent=dlS; });
  var wk=document.getElementById('wb-week');
  if(wk){ var mon=new Date(td.getFullYear(),td.getMonth(),td.getDate()-((td.getDay()+6)%7)), h='';
    for(var k=0;k<7;k++){ var dd=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+k), today=dd.toDateString()===td.toDateString(), c=today?'is-today':(dd<td?'is-past':'');
      if(k===6) c+=' is-last';
      h+='<span class="'+c+'">'+(today?'Today':DN[dd.getDay()])+'</span>'; }
    wk.innerHTML=h; }
  function two(n){ return (n<10?'0':'')+n; }
  function urgText(){
    var now=new Date(), r=Math.max(0,DL-now);
    var d=Math.floor(r/864e5), h=Math.floor(r/36e5)%24, m=Math.floor(r/6e4)%60, sec=Math.floor(r/1e3)%60;
    root.querySelectorAll('[data-cd="d"]').forEach(function(e){ e.textContent=two(d); });
    root.querySelectorAll('[data-cd="h"]').forEach(function(e){ e.textContent=two(h); });
    root.querySelectorAll('[data-cd="m"]').forEach(function(e){ e.textContent=two(m); });
    root.querySelectorAll('[data-cd="s"]').forEach(function(e){ e.textContent=two(sec); });
    var left=d>0?d+(d===1?' day ':' days ')+h+(h===1?' hr':' hrs'):h+(h===1?' hr ':' hrs ')+m+' mins';
    root.querySelectorAll('[data-dl-left]').forEach(function(e){ e.textContent=left; });
    var pu=document.querySelector('#wb-pop .pop-urg');
    if(pu) pu.textContent='This week\'s calls close '+dlS+'. '+left+' left.';
  }

  var head=document.getElementById('wb-head'), bar=document.getElementById('wb-progress'), mbar=document.getElementById('wb-mbar');
  var hero=document.getElementById('wb-top'), book=document.getElementById('book'), foot=root.querySelector('.foot');
  var navLinks=Array.prototype.slice.call(root.querySelectorAll('.nav a[href^="#"]:not(.btn)')), ticking=false;

  /* calendar pop-up: every Book a call button opens it full screen (in-page embeds trap the form on iPhone) */
  var cfg=document.getElementById('wb-cal-src'), calUrl=(cfg.getAttribute('data-src')||'').trim(), hasCal=/^https?:\/\//.test(calUrl);
  var heroImg=root.querySelector('.hero-photo'), imgSrc=heroImg?heroImg.getAttribute('src'):'';
  var pop=document.createElement('div'); pop.id='wb-pop'; pop.setAttribute('role','dialog'); pop.setAttribute('aria-modal','true'); pop.setAttribute('aria-label','Book a Math Gap Finder Call with Abdulbar');
  pop.innerHTML='<div class="pop-box"><div class="pop-head">'+(imgSrc?'<img alt="" src="'+imgSrc+'">':'')+'<p><strong>Math Gap Finder Call with Abdulbar</strong><span class="pop-urg">This week\'s calls close Sunday.</span>30 minutes on Zoom. Pick a time that suits you.</p><button type="button" class="pop-x" aria-label="Close">&times;</button></div>'+
    '<div class="pop-body"><div class="pop-state"><div class="spin" aria-hidden="true"></div><p class="pop-msg">Loading the calendar...</p></div></div>'+
    '<div class="pop-foot">Calendar not working? <a target="_blank" rel="noopener">Open it in a new tab</a></div></div>';
  document.body.appendChild(pop);
  urgText(); setInterval(urgText,1000);
  var popBody=pop.querySelector('.pop-body'), popMsg=pop.querySelector('.pop-msg'), popX=pop.querySelector('.pop-x'), popLink=pop.querySelector('.pop-foot a'), built=false, lastBtn=null;
  if(hasCal) popLink.href=calUrl; else pop.querySelector('.pop-foot').style.display='none';
  function buildCal(){
    if(built) return; built=true;
    if(!hasCal){ pop.querySelector('.spin').style.display='none'; popMsg.textContent="Abdulbar's booking calendar is being set up. Please check back soon."; return; }
    var id=(calUrl.split('/').pop()||'wb-cal').split('?')[0]+'_iframe';
    var f=document.createElement('iframe'); f.src=calUrl; f.id=id; f.title='Book a Math Gap Finder Call with Abdulbar';
    f.addEventListener('load',function(){ popBody.classList.add('is-loaded'); });
    popBody.appendChild(f);
    var js=cfg.getAttribute('data-embed-js');
    if(js && !document.querySelector('script[src*="/js/form_embed.js"]')){ var sc=document.createElement('script'); sc.src=js; sc.async=true; document.body.appendChild(sc); }
    setTimeout(function(){ if(!popBody.classList.contains('is-loaded')){ pop.querySelector('.spin').style.display='none'; popMsg.innerHTML='The calendar is taking a while. <a target="_blank" rel="noopener" href="'+calUrl+'" style="color:#0E2A66;font-weight:700">Open it in a new tab</a>'; } },10000);
  }
  function openPop(btn){ buildCal(); lastBtn=btn||null; pop.classList.add('is-open'); document.documentElement.style.overflow='hidden'; root.inert=true; popX.focus();
    try{ history.pushState({wbPop:1},'',location.href); }catch(e){} onScroll(); }
  function shutPop(fromPop){ if(!pop.classList.contains('is-open')) return; pop.classList.remove('is-open'); document.documentElement.style.overflow=''; root.inert=false;
    if(lastBtn) lastBtn.focus({preventScroll:true}); if(!fromPop){ try{ if(history.state&&history.state.wbPop) history.back(); }catch(e){} } onScroll(); }
  popX.addEventListener('click',function(){ shutPop(false); });
  pop.addEventListener('click',function(e){ if(e.target===pop) shutPop(false); });
  window.addEventListener('popstate',function(){ shutPop(true); });
  document.addEventListener('keydown',function(e){ if(!pop.classList.contains('is-open')) return; if(e.key==='Escape') shutPop(false); });
  root.querySelectorAll('[data-book]').forEach(function(a){
    a.addEventListener('pointerdown',buildCal,{passive:true});
    a.addEventListener('click',function(e){ e.preventDefault(); openPop(a); });
  });
  if(location.hash==='#book') openPop(null);
  if('IntersectionObserver' in window){ var pre=new IntersectionObserver(function(es){ if(!es[0].isIntersecting){ buildCal(); pre.disconnect(); } }); pre.observe(hero); }

  /* scroll-driven pieces: worries crossed out, highlighter, the gap stack, the method map */
  var swaps=Array.prototype.slice.call(root.querySelectorAll('.swap-row'));
  var hls=Array.prototype.slice.call(root.querySelectorAll('.hl:not(.is-lit)'));
  var gap=document.getElementById('wb-gap'), sheet=gap?gap.querySelector('.sheet'):null;
  var tl=document.getElementById('wb-tl'), tlItems=tl?Array.prototype.slice.call(tl.querySelectorAll('li')):[];
  function story(){
    var h=window.innerHeight;
    swaps.forEach(function(r){ r.classList.toggle('is-on',r.getBoundingClientRect().top+40<h*0.6); });
    hls.forEach(function(e){ if(e.getBoundingClientRect().top<h*0.78) e.classList.add('is-lit'); });
    if(sheet){ var t=sheet.getBoundingClientRect().top, s=t<h*0.2?3:t<h*0.45?2:t<h*0.75?1:0; if(gap.getAttribute('data-s')!==String(s)) gap.setAttribute('data-s',s); }
    if(tl){ var line=h*0.6, r=tl.getBoundingClientRect();
      tlItems.forEach(function(li){ li.classList.toggle('is-done',li.getBoundingClientRect().top+26<line); });
      tl.style.setProperty('--fill',Math.max(0,Math.min(1,(line-r.top-26)/Math.max(1,r.height-52)))); }
  }
  if(reduceM){ swaps.forEach(function(r){ r.classList.add('is-on'); }); hls.forEach(function(e){ e.classList.add('is-lit'); }); if(gap) gap.setAttribute('data-s','3'); tlItems.forEach(function(li){ li.classList.add('is-done'); }); if(tl) tl.style.setProperty('--fill',1); }

  function onScroll(){
    if(ticking) return; ticking=true;
    requestAnimationFrame(function(){
      ticking=false;
      var y=window.scrollY, h=window.innerHeight, max=document.documentElement.scrollHeight-h;
      var hh=head.getBoundingClientRect().height, heroB=hero.getBoundingClientRect().bottom;
      var b=book.getBoundingClientRect(), f=foot.getBoundingClientRect(), active=null;
      navLinks.forEach(function(a){ var t=document.getElementById(a.hash.slice(1)); if(t && t.getBoundingClientRect().top<=hh+60) active=a; });
      head.classList.toggle('is-scrolled',y>8);
      bar.style.setProperty('--p',max>0?Math.min(1,y/max):0);
      mbar.classList.toggle('is-on',heroB<=hh && !(b.top<h && b.bottom>0) && f.top>=h && !pop.classList.contains('is-open'));
      navLinks.forEach(function(a){ if(a===active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current'); });
      if(!reduceM) story();
    });
  }
  window.addEventListener('scroll',onScroll,{passive:true}); window.addEventListener('resize',onScroll,{passive:true}); onScroll();

  root.querySelectorAll('a[href^="#"]:not([data-book])').forEach(function(a){ a.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var t=document.getElementById(a.hash.slice(1)); if(!t) return;
    e.preventDefault();
    var far=Math.abs(t.getBoundingClientRect().top)>window.innerHeight*2;
    t.scrollIntoView({behavior:(reduceM||far)?'auto':'smooth',block:'start'});
    var hd=t.querySelector('h1,h2'); if(hd){ hd.setAttribute('tabindex','-1'); hd.focus({preventScroll:true}); }
  }); });

  /* FAQ: one open at a time */
  var qs=root.querySelectorAll('.qa-q');
  qs.forEach(function(b){ b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    qs.forEach(function(o){ o.setAttribute('aria-expanded','false'); var pnl=document.getElementById(o.getAttribute('aria-controls')); if(pnl) pnl.hidden=true; });
    if(!open){ b.setAttribute('aria-expanded','true'); document.getElementById(b.getAttribute('aria-controls')).hidden=false; }
  }); });
})();
