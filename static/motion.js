// Movimiento ligero para todas las páginas: barra de lectura, sombra del header y aparición al hacer scroll.
(function(){
  const bar=document.createElement('div');bar.className='read-bar';document.body.appendChild(bar);
  const hd=document.querySelector('.header');
  const setHH=()=>hd&&document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px');setHH();addEventListener('resize',setHH);addEventListener('load',setHH);
  function onScroll(){const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?h.scrollTop/max*100:0)+'%';hd&&hd.classList.toggle('scrolled',h.scrollTop>10);}
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08});
  document.querySelectorAll('.lecture-card,.person-profile,.notebook-container>.cell,.kb-card,.kb-term,.reveal').forEach((el,i)=>{
    el.classList.add('rv');el.style.transitionDelay=Math.min(i%4,3)*70+'ms';io.observe(el);});
})();
