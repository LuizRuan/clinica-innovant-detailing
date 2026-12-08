/* Clínica Innovant Detailing — script.js
   1) Ficha do WhatsApp  2) Animações ao rolar (GSAP + ScrollTrigger). */
(function () {
  'use strict';

  var WA_NUMBER = '5511947971727';

  function waLink(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  /* Ficha "Para o seu carro": monta a mensagem com modelo, ano e serviço */
  var form = document.getElementById('ficha');
  if (form) {
    var ano = form.querySelector('#f-ano');
    if (ano) {
      ano.addEventListener('input', function () {
        ano.value = ano.value.replace(/\D/g, '').slice(0, 4);
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var modelo = form.modelo.value.trim();
      var anoVal = form.ano.value.trim();
      var servico = form.servico.value;

      var carro = modelo ? modelo : 'meu carro';
      if (anoVal) carro += ' ' + anoVal;

      var msg = 'Olá, Innovant! Quero agendar/pedir orçamento.\n' +
        'Carro: ' + carro + '\n' +
        'Serviço: ' + servico;

      window.open(waLink(msg), '_blank', 'noopener');
    });
  }
})();

/* Animações. Nada fica escondido por CSS: o estado inicial só é aplicado aqui,
   e apenas no que ainda está abaixo da tela. Sem GSAP, a página aparece inteira. */
(function () {
  'use strict';

  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  var all = function (selector) { return Array.prototype.slice.call(document.querySelectorAll(selector)); };
  var belowFold = function (el) { return el.getBoundingClientRect().top > window.innerHeight * 0.9; };

  /* Menu: sublinha a seção que está na tela */
  all('.nav a').forEach(function (link) {
    var section = document.querySelector(link.getAttribute('href'));
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      toggleClass: { targets: link, className: 'is-active' }
    });
  });

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
    /* Topo: a foto desce um pouco mais devagar que a página */
    var heroImg = document.querySelector('.hero-img');
    if (heroImg) {
      gsap.fromTo(heroImg,
        { x: 0, y: 0, yPercent: 0, scale: 1 },
        { yPercent: 8, scale: 1, ease: 'none', immediateRender: false,
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    /* Revelações por seção */
    var targets = all([
      '.stat',
      '.feature-media', '.feature-text > :not(.checklist)', '.checklist li',
      '.section-head > *', '.chart-row', '.services-photos .ph',
      '.mycar-text > *', '.ficha',
      '.timeline li',
      '.gallery .ph', '.g-quote',
      '.where-info > *', '.map',
      '.final-inner > *'
    ].join(',')).filter(belowFold);

    /* Botões têm transição CSS de transform: neles, só opacidade */
    var isButton = function (el) { return el.classList.contains('btn'); };

    targets.forEach(function (el) {
      el.classList.add('rv');
      gsap.set(el, isButton(el) ? { opacity: 0 } : { opacity: 0, y: 24 });
      var img = el.matches('figure') && el.querySelector('img');
      if (img) gsap.set(img, { scale: 1.08 });
    });

    function countUp(el) {
      var original = el.textContent;
      var match = original.trim().match(/^\d+(,\d+)?$/);
      if (!match) return;
      var decimals = match[1] ? match[1].length - 1 : 0;
      var counter = { value: 0 };
      gsap.to(counter, {
        value: parseFloat(original.replace(',', '.')),
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: function () { el.textContent = counter.value.toFixed(decimals).replace('.', ','); },
        onComplete: function () { el.textContent = original; }
      });
    }

    function reveal(batch) {
      var stagger = { amount: Math.min((batch.length - 1) * 0.08, 0.32) };
      batch.forEach(function (el, i) {
        var delay = batch.length > 1 ? (stagger.amount * i) / (batch.length - 1) : 0;
        var vars = { opacity: 1, duration: 0.55, delay: delay, ease: 'power3.out', overwrite: true, clearProps: 'opacity' };
        if (!isButton(el)) {
          vars.y = 0;
          vars.clearProps = 'opacity,transform';
        }
        gsap.to(el, vars);

        var img = el.matches('figure') && el.querySelector('img');
        if (img) gsap.to(img, { scale: 1, duration: 0.6, delay: delay, ease: 'power2.out', clearProps: 'transform' });

        var num = el.querySelector('.stat-num');
        if (num) countUp(num);
      });
    }

    if (targets.length) {
      ScrollTrigger.batch(targets, { start: 'top 90%', end: 'max', once: true, onEnter: reveal });
    }

    /* Como funciona: preenche a linha do tempo */
    var timeline = document.querySelector('.timeline');
    if (timeline) {
      gsap.fromTo(timeline, { '--tl': 0 }, {
        '--tl': 1, duration: 0.6, ease: 'power2.inOut',
        scrollTrigger: { trigger: timeline, start: 'top 80%', once: true }
      });
    }

    /* Teclado: o que recebe foco aparece na hora */
    function showFocused(event) {
      var hidden = event.target.closest('.rv');
      if (!hidden) return;
      gsap.killTweensOf(hidden);
      gsap.set(hidden, { clearProps: 'opacity,transform' });
    }
    document.addEventListener('focusin', showFocused);

    return function () {
      document.removeEventListener('focusin', showFocused);
      targets.forEach(function (el) { el.classList.remove('rv'); });
    };
  });

  /* Recalcula as posições quando as fontes e as imagens terminam de chegar */
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
