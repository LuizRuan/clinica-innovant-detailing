/* Clínica Innovant Detailing — script.js
   Funcional apenas (sem animações; animação fica com o Animador). */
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
