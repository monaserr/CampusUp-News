(function(){
  var root=document.documentElement,body=document.body;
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
    if(t){setTheme(root.dataset.theme==='dark'?'light':'dark');return}
    var m=e.target.closest('.menu-btn');
    if(m){var o=body.classList.toggle('menu-open');m.setAttribute('aria-expanded',o);return}
    if(body.classList.contains('menu-open')&&e.target.closest('.mmenu a')){body.classList.remove('menu-open')}
    var c=e.target.closest('.chip');
    if(c){
      var row=c.parentNode;row.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on')});c.classList.add('on');
      var k=c.textContent.trim().toLowerCase().replace(/s$/,'');
      document.querySelectorAll('.g3 .card').forEach(function(card){
        var cat=(card.querySelector('.cat')||{textContent:''}).textContent.toLowerCase();
        card.hidden=!(k==='all'||cat.indexOf(k)>-1);
      });
      return;
    }
    var q=e.target.closest('.q');
    if(q){q.classList.toggle('open')}
  });
  var ans=['Admins and editors upload reels and news. Members can submit stories for review.','Tap Join CampusUp and create a member account with your college email.','Yes. Members can send articles from the Submit Story page. An editor reviews them first.','Editors review submissions and an admin publishes them.'];
  document.querySelectorAll('.faq .q').forEach(function(q,i){q.insertAdjacentHTML('beforeend','<div class="qa">'+(ans[i]||'')+'</div>');q.setAttribute('tabindex','0')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')body.classList.remove('menu-open')});
  window.addEventListener('resize',function(){if(innerWidth>1024)body.classList.remove('menu-open')});
})();
