(()=>{const reduce=matchMedia('(prefers-reduced-motion: reduce)');const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');function close(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');nav.classList.remove('open')}menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';if(open)close();else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');nav.classList.add('open')}});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});const header=document.querySelector('.nav');const syncHeader=()=>header.classList.toggle('scrolled',scrollY>24);syncHeader();addEventListener('scroll',syncHeader,{passive:true});if('IntersectionObserver'in window&&!reduce.matches){document.documentElement.classList.add('js');const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el))}const path=document.querySelector('#ribbon-text');if(path){const phrase='SAÚDE FEMININA\u00a0 · \u00a0AUTOCUIDADO\u00a0 · \u00a0AUTOESTIMA\u00a0 · \u00a0BEM-ESTAR\u00a0 · \u00a0';let frame=0;function initRibbon(){if(frame)cancelAnimationFrame(frame);path.textContent=phrase;const length=path.getComputedTextLength();path.textContent=phrase.repeat(7);path.setAttribute('startOffset','3000');if(reduce.matches||!length)return;let start;function move(time){if(start===undefined)start=time;path.setAttribute('startOffset',String(3000-((time-start)*.038%length)));frame=requestAnimationFrame(move)}frame=requestAnimationFrame(move)}initRibbon();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(initRibbon);if(reduce.addEventListener)reduce.addEventListener('change',initRibbon)}})();
(()=>{const root=document.querySelector('.v1-sections');if(!root)return;const motion=matchMedia('(prefers-reduced-motion: reduce)');
  // Reveal individual elements once, without hiding content before JS loads.
  if (!motion.matches && 'IntersectionObserver' in window) {
    const groups = [
      ['#cuidados > .eyebrow, #cuidados > h2, #cuidados > p:not(.eyebrow)', 'motion-title', 55],
      ['.service-editorial article', '', 55],
      ['#metodo .method-copy > .eyebrow, #metodo .method-copy > h2, #metodo .method-copy > p:not(.eyebrow), #metodo .method-copy > .pill', 'motion-title', 55],
      ['#metodo .method-panel', '', 0],
      ['#metodo .method-points > span', 'motion-step', 90],
      ['#sobre .about-organic', '', 0],
      ['#sobre > div > .eyebrow, #sobre > div > h2, #sobre > div > p:not(.eyebrow), #sobre > div > .pill', 'motion-title', 55],
      ['#espaco .space-copy', '', 0],
      ['#espaco .space-photos > img', 'motion-photo', 110],
      ['#faq .faq-layout > div:first-child', '', 0],
      ['#faq details', '', 55],
      ['#redes .social-visual, #redes .social-layout > div:last-child', '', 100],
      ['#contato .contact-inner > h2, #contato .contact-inner > p:not(.eyebrow), #contato .contact-inner > .pill', 'motion-title', 65]
    ];
    const mobile = matchMedia('(max-width:700px)').matches;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (!motion.matches && !el.hidden) el.classList.add('motion-enter');
        observer.unobserve(el);
      });
    }, {threshold:.12});
    groups.forEach(([selector,type,step]) => {
      root.querySelectorAll(selector).forEach((el,i) => {
        // Never clip body copy, interactive controls, or the FAQ.
        if(type && (type !== 'motion-title' || /^H[1-6]$/.test(el.tagName))) el.classList.add(type);
        el.style.setProperty('--motion-delay', String(mobile ? 0 : Math.min((i % 3)*step,160))+'ms');
        observer.observe(el);
      });
    });
  }
  // Very small pointer-follow effect, desktop only; touch and keyboard stay native.
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  if (fine.matches && !motion.matches) {
    root.querySelectorAll('.pill').forEach(button => {
      const reset = () => {
        button.style.removeProperty('--magnet-x');
        button.style.removeProperty('--magnet-y');
      };
      button.addEventListener('pointermove', e => {
        if (motion.matches || !fine.matches) { reset(); return; }
        const box = button.getBoundingClientRect();
        const x = Math.max(-3, Math.min(3, (e.clientX-box.left-box.width/2)*.055));
        const y = Math.max(-2, Math.min(2, (e.clientY-box.top-box.height/2)*.07));
        button.style.setProperty('--magnet-x',x.toFixed(1)+'px');
        button.style.setProperty('--magnet-y',y.toFixed(1)+'px');
      }, {passive:true});
      button.addEventListener('pointerleave',reset);
      button.addEventListener('blur',reset);
      motion.addEventListener?.('change',reset);
    });
  }
})();
