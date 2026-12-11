(function(){
  var hd=document.querySelector('.hd'),hero=document.querySelector('.hero');
  function onScroll(){var lim=hero?hero.offsetHeight-90:40;hd.classList.toggle('solid',window.scrollY>lim)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var d=document.querySelector('.drawer');
  document.querySelectorAll('[data-open]').forEach(function(b){b.addEventListener('click',function(){d.classList.add('open');d.querySelector('.close').focus()})});
  d.querySelector('.close').addEventListener('click',function(){d.classList.remove('open')});
  d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){d.classList.remove('open')})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')d.classList.remove('open')});
  var els=document.querySelectorAll('.rv');
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('on')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
})();
