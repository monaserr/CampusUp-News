(function(){
  var root=document.documentElement,body=document.body;
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');
  function setTheme(t){root.dataset.theme=t;try{localStorage.setItem('cu-theme',t)}catch(e){}}
  var TOG='<button class="ic theme-toggle" type="button" aria-label="Toggle light or dark theme"><span class="i-moon"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.5 14.2A8.5 8.5 0 019.8 3.5a8.5 8.5 0 1010.7 10.7z"/></svg></span><span class="i-sun"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="12" r="4.2"/><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></g></svg></span></button>';
  // pages with a sidebar header but no toggle get one
  var tp=document.querySelector('.tp2');
  if(tp&&!tp.querySelector('.theme-toggle')){
    var act=tp.querySelector('.act');
    if(!act){act=document.createElement('div');act.className='act';tp.appendChild(act)}
    act.insertAdjacentHTML('afterbegin',TOG);
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest('.theme-toggle');
    if(t){
      var nt=root.dataset.theme==='dark'?'light':'dark';
      t.classList.remove('spin');void t.offsetWidth;t.classList.add('spin');
      if(RM){setTheme(nt)}
      else if(document.startViewTransition){document.startViewTransition(function(){setTheme(nt)})}
      else{root.classList.add('theme-anim');setTheme(nt);setTimeout(function(){root.classList.remove('theme-anim')},600)}
      return}
    var m=e.target.closest('.menu-btn');
    if(m){var o=body.classList.toggle('menu-open');m.setAttribute('aria-expanded',o);return}
    if(body.classList.contains('menu-open')&&e.target.closest('.mmenu a')){body.classList.remove('menu-open')}
    var c=e.target.closest('.chip');
    if(c){
      var row=c.parentNode;row.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});c.classList.add('on');
      var k=c.textContent.trim().toLowerCase().replace(/s$/,'');
      document.querySelectorAll('.g3 .card').forEach(function(card){
        var cat=(card.querySelector('.cat')||{textContent:''}).textContent.toLowerCase();
        var show=(k==='all'||cat.indexOf(k)>-1);
        card.hidden=!show;card.classList.remove('rv','in','pop');
        if(show&&!RM){void card.offsetWidth;card.classList.add('pop')}
      });
      return;
    }
    var q=e.target.closest('.q');
    if(q){q.classList.toggle('open')}
  });
  var ans=['Admins and editors upload reels and news. Members can submit stories for review.','Tap Join CampusUp and create a member account with your college email.','Yes. Members can send articles from the Submit Story page. An editor reviews them first.','Editors review submissions and an admin publishes them.'];
  document.querySelectorAll('.faq .q').forEach(function(q,i){q.insertAdjacentHTML('beforeend','<div class="qa"><div>'+(ans[i]||'')+'</div></div>');q.setAttribute('tabindex','0')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')body.classList.remove('menu-open')});
  window.addEventListener('resize',function(){if(innerWidth>1024)body.classList.remove('menu-open')});

  // admin/member nav: collapsible bar on small screens
  var side=document.querySelector('.side');
  if(side){
    var items=[].slice.call(side.querySelectorAll('.si')),list=document.createElement('div'),inner=document.createElement('div');
    list.className='side-list';inner.className='side-inner';items.forEach(function(i){inner.appendChild(i)});list.appendChild(inner);side.appendChild(list);
    var on=side.querySelector('.si.on'),btn=document.createElement('button');
    btn.className='side-btn';btn.type='button';btn.setAttribute('aria-expanded','false');
    var lab=on?on.cloneNode(true):null;if(lab){var ii=lab.querySelector('i');if(ii)ii.remove()}
    btn.innerHTML='<span>'+(lab?lab.textContent.trim():'Menu')+'</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    side.insertBefore(btn,list);
    btn.addEventListener('click',function(){var o=side.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  }
  // table cells get labels for the phone card layout
  document.querySelectorAll('.pn table').forEach(function(t){
    var hs=[].map.call(t.querySelectorAll('th'),function(h){return h.textContent.trim()});
    t.querySelectorAll('tr').forEach(function(r){[].forEach.call(r.querySelectorAll('td'),function(td,i){td.setAttribute('data-label',hs[i]||'')})});
  });
  // scroll reveal
  var SEL='.sec>.tag,.sec>h2,.sec>p.s,.sec>.chips,.g3>.card,.tr>*,.panel>*,.steps>div,.faq>div,.faq .q,.foot>div,.legal,.wm,.reelp>.reel,.rl>.rc,.stt>.st,.mn .pn,.mn .tp2,.art>*,.split-r';
  var els=[].slice.call(document.querySelectorAll(SEL));
  function count(el){
    var m=/^([\d.]+)(\D*)$/.exec(el.textContent.trim());if(!m||RM)return;
    var end=parseFloat(m[1]),dec=(m[1].split('.')[1]||'').length,suf=m[2],t0=performance.now();
    setTimeout(function(){el.textContent=m[0]},1300);
    (function step(n){var p=Math.min(1,(n-t0)/1100),e=1-Math.pow(1-p,3);el.textContent=(end*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(step)})(t0);
  }
  if(!RM&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){
      if(!en.isIntersecting)return;var el=en.target;io.unobserve(el);
      el.classList.add('in');
      if(el.matches('.st')){count(el.querySelector('b'))}
      setTimeout(function(){el.classList.remove('rv','in','wmv')},1800);
    })},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    els.forEach(function(el){
      var sib=[].slice.call(el.parentNode.children).indexOf(el);
      el.style.setProperty('--d',(Math.min(sib,6)*0.07).toFixed(2)+'s');
      el.classList.add('rv');if(el.matches('.wm'))el.classList.add('wmv');io.observe(el);
    });
  }
  // page transition
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href]');
    if(!a||RM||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target)return;
    var h=a.getAttribute('href');
    if(!h||h.charAt(0)==='#'||/^(https?:|mailto:|tel:)/.test(h))return;
    if(a.pathname===location.pathname&&a.hash)return;
    e.preventDefault();body.classList.add('leaving');setTimeout(function(){location.href=a.href},210);
  });
  window.addEventListener('pageshow',function(e){if(e.persisted)body.classList.remove('leaving')});
})();
