/* Campanha temporária: visível apenas em dezembro de 2026, no horário da Bahia. */
(() => {
  'use strict';
  try {
    const dateParts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bahia', year: 'numeric', month: '2-digit'
    }).formatToParts(new Date());
    const values = Object.fromEntries(dateParts.map(part => [part.type, part.value]));
    if (values.year === '2026' && values.month === '12') {
      document.documentElement.classList.add('december-2026-live');
    }
  } catch (error) {
    /* Na dúvida sobre a data, não exibir uma promoção potencialmente vencida. */
  }
})();
