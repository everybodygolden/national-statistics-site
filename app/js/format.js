/* Tally UK — shared namespace and number formatting. */
var Tally = window.Tally = { topics: {}, order: [], pages: {} };

/* Register a topic dataset (called by each file in js/data/). */
Tally.topic = function (t) {
  Tally.topics[t.id] = t;
  Tally.order.push(t.id);
};

Tally.fmt = {
  /* Format a number with a unit: '%', '£', '£bn', 'm', 'k', 'yrs', or a plain suffix. */
  num: function (v, unit, dp) {
    if (v === null || v === undefined || isNaN(v)) return '–';
    /* With no dp given, show only the decimals the value has (up to 2): 3.4, 3.75, 10. */
    var s = dp === undefined
      ? Math.abs(v).toLocaleString('en-GB', { maximumFractionDigits: 2 })
      : Math.abs(v).toLocaleString('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });
    var sign = v < 0 ? '−' : '';
    switch (unit) {
      case '%': return sign + s + '%';
      case 'pp': return sign + s + ' pts';
      case '£': return sign + '£' + s;
      case '£k': return sign + '£' + s + 'k';
      case '£bn': return sign + '£' + s + 'bn';
      case 'm': return sign + s + 'm';
      case 'k': return sign + s + 'k';
      case 'yrs': return sign + s + ' yrs';
      case '': case undefined: return sign + s;
      default: return sign + s + ' ' + unit;
    }
  },
  /* Short axis label: fewer decimals. */
  axis: function (v, unit) {
    var d = Math.abs(v) < 10 && v % 1 !== 0 ? 1 : 0;
    return Tally.fmt.num(v, unit, d);
  },
  esc: function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  },
  slug: function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
};
