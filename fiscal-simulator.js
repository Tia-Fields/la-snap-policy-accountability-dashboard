/* Louisiana SNAP fiscal scenarios. Monetary inputs and outputs are USD millions. */
(() => {
  'use strict';

  function initialize() {
    const panel = document.getElementById('fiscal-simulator');
    if (!panel) return;
    const get = id => panel.querySelector('#fs-' + id);
    const benefits = get('issuance');
    const admin = get('admin');
    const rates = [get('per'), get('per-2029')];
    const amounts = [benefits, admin];
    const inputs = [...amounts, ...rates];
    const scenario = get('scenario');
    const currency = new Intl.NumberFormat('en-US', {
      style: 'currency', currency: 'USD', minimumFractionDigits: 1, maximumFractionDigits: 1
    });

    // 7 USC 2013(a)(2)(B). Exactly 6%, 8% and 10% enter the higher band.
    const tier = rate => rate < 6 ? 0 : rate < 8 ? 5 : rate < 10 ? 10 : 15;
    const money = amount => amount === 0 ? '$0' : amount < 0.05 ? 'Under $0.1M' : currency.format(amount) + 'M';
    function setText(id, text) {
      const node = get(id);
      if (node.textContent !== text) node.textContent = text;
    }

    function render() {
      const deferred = scenario.value === 'delay';
      get('rates').hidden = deferred;
      for (const rate of rates) rate.disabled = deferred;
      setText('timing', deferred
        ? 'If enacted, Section 4102 would start benefit sharing on October 1, 2029 using the FY2027 payment error rate. Louisiana would pay no state benefit share in FY2028 or FY2029. Added administrative costs would continue.'
        : 'The general start for benefit sharing is October 1, 2027. This model excludes special statutory start dates. Louisiana’s higher administrative share began October 1, 2026.');

      const messages = [];
      for (const input of inputs) {
        const invalid = !input.disabled && (!Number.isFinite(input.valueAsNumber) || !input.validity.valid);
        input.setAttribute('aria-invalid', String(invalid));
        if (invalid) {
          const rule = rates.includes(input)
            ? 'Enter 0 through 100 with up to two decimal places.'
            : 'Enter 0 through 100,000 in millions of dollars.';
          messages.push(input.labels[0].textContent + '. ' + rule);
        }
      }
      get('results').hidden = messages.length > 0;
      get('error').hidden = messages.length === 0;
      setText('error', messages.join(' '));
      if (messages.length) return;

      const annual = benefits.valueAsNumber;
      const additional = admin.valueAsNumber;
      const totals = rates.map((rate, index) => {
        const year = index === 0 ? '28' : '29';
        const share = deferred ? 0 : tier(rate.valueAsNumber);
        const cost = annual * share / 100;
        setText('share-' + year, share + '%');
        setText('benefits-' + year, money(cost));
        setText('added-' + year, money(additional));
        setText('total-' + year, money(cost + additional));
        return money(cost + additional);
      });
      const name = deferred ? 'Farm Bill if enacted' : 'Current law under the general start date';
      setText('summary', name + '. Estimated additional state costs are ' + totals[0] + ' in FY2028 and ' + totals[1] + ' in FY2029.');
      const exception = !deferred && rates.some(rate => rate.valueAsNumber * 1.5 >= 20);
      setText('exception', exception
        ? 'Check the statutory exception. If the FY2026 payment error rate multiplied by 1.5 reaches 20% or more, the general start date shown here may not apply. This table does not model that exception.'
        : 'Totals use unrounded values. Amounts are annual illustrations and do not represent appropriations.');
    }

    for (const input of inputs) input.addEventListener('input', render);
    scenario.addEventListener('change', render);
    get('reset').addEventListener('click', () => {
      for (const input of inputs) input.value = input.defaultValue;
      scenario.value = 'current';
      render();
    });
    render();
    get('controls').hidden = false;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
