// Kit para lectures: franja de metadatos, índice lateral y navegación anterior/siguiente.
(function(){
  const T=(a,b)=>({es:a,en:b});
  const ORDER=['LN1','TA1','TN1','TN2','LN2','TA2','TN3','LN3','TA3','LN4','TA4'];
  const M={
    LN1:{t:T('Regulación de genes','Gene regulation'),time:'~3 h',pre:T('Derivadas básicas','Basic derivatives'),lab:'hill'},
    LN2:{t:T('Sistemas dinámicos','Dynamic systems'),time:'~4 h',pre:T('LN1 y TN1','LN1 and TN1'),lab:'toggle'},
    LN3:{t:T('Controladores biomoleculares','Biomolecular controllers'),time:'~3 h',pre:T('LN2','LN2')},
    LN4:{t:T('Redes neuronales biomoleculares','Biomolecular neural networks'),time:'~2 h',pre:T('LN3','LN3')},
    TN1:{t:T('EDOs con SciPy','ODEs with SciPy'),time:'~1 h',pre:T('Python básico','Basic Python')},
    TN2:{t:T('Simulación estocástica','Stochastic simulation'),time:'~1 h',pre:T('TN1','TN1')},
    TN3:{t:T('Estabilidad local','Local stability'),time:'~1.5 h',pre:T('Intro de LN2','LN2 intro')}};
  [1,2,3,4].forEach(n=>M['TA'+n]={t:T('Tarea '+n,'Assignment '+n),time:'~2 h',pre:T('LN'+n,'LN'+n)});
  const id=(location.pathname.match(/index_([A-Z]{2}\d)/)||[])[1],m=M[id];if(!m)return;
  const root=document.querySelector('.notebook-container');if(!root)return;
  const i=ORDER.indexOf(id),prev=ORDER[i-1],next=ORDER[i+1];
  const href=k=>'../../'+k.slice(0,2)+'/'+k+'/index_'+k+'.html';
  const strip=document.createElement('div');strip.className='lk-strip';
  const toc=document.createElement('nav');toc.className='lk-toc';
  const nav=document.createElement('div');nav.className='lk-nav';
  const hs=[...root.querySelectorAll('h2')];hs.forEach((h,k)=>{if(!h.id)h.id='sec'+k;});
  function render(){
    const l=localStorage.getItem('selectedLanguage')||'es',es=l==='es';
    strip.innerHTML='<span class="lk-chip">⏱ '+m.time+'</span><span class="lk-chip">'+(es?'Antes: ':'First: ')+m.pre[l]+'</span>'+
      (m.lab?'<a class="lk-chip" href="../../../lab.html#'+m.lab+'">▶ '+(es?'Probar en el Laboratorio 3D':'Try it in the 3D Lab')+'</a>':'');
    toc.innerHTML='<strong>'+(es?'En esta página':'On this page')+'</strong>'+hs.map(h=>'<a href="#'+h.id+'">'+h.textContent.trim()+'</a>').join('');
    const card=(k,c,lab)=>k?'<a class="'+c+'" href="'+href(k)+'"><small>'+lab+'</small>'+k+' · '+M[k].t[l]+'</a>':'';
    nav.innerHTML=card(prev,'pv',es?'← Anterior':'← Previous')+card(next,'nx',es?'Siguiente →':'Next →');
  }
  const a=root.querySelector('[class^="notebook-header"]');a?a.after(strip):root.prepend(strip);
  document.body.appendChild(toc);root.appendChild(nav);render();
  document.querySelectorAll('.lang-btn').forEach(b=>b.addEventListener('click',()=>setTimeout(render,0)));
  document.addEventListener('DOMContentLoaded',()=>setTimeout(render,0));addEventListener('load',()=>setTimeout(render,0));
  addEventListener('scroll',()=>{let c=hs[0];hs.forEach(h=>{if(h.getBoundingClientRect().top<140)c=h});
    toc.querySelectorAll('a').forEach((x,k)=>x.classList.toggle('on',hs[k]===c));},{passive:true});
})();
