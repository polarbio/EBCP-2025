// Idioma compartido (misma clave que el resto del sitio)
(function(){
  function set(l){
    localStorage.setItem('selectedLanguage',l);
    document.documentElement.lang=l;
    document.querySelectorAll('[data-es][data-en]').forEach(e=>{e.innerHTML=e.getAttribute('data-'+l)});
    document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===l));
    document.dispatchEvent(new CustomEvent('langchange',{detail:l}));
  }
  window.kbLang=()=>localStorage.getItem('selectedLanguage')||'es';
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('.lang-btn').forEach(b=>b.addEventListener('click',()=>set(b.dataset.lang)));
    set(kbLang());
  });
})();
