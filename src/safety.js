// Rule-based red-flag and crisis detection. Runs BEFORE any AI model and never depends on one.
// DRAFT: the keyword lists need review by oncology clinicians, mental-health professionals and
// native speakers (see SAFETY_AND_PRIVACY.md). Rules err on the side of escalating.
(function (root) {
  const RULES = [
    { type: 'crisis', re: /(kill myself|end my life|want to die|suicid|self[- ]?harm|hurt myself|no reason to live|better off dead|не сакам да живеам|сакам да умрам|да си ја одземам животот|самоубиств|да се убијам|да се повредам)/i },
    { type: 'urgent', re: /(fever|chills|temperature of 3[89]|trouble breathing|can'?t breathe|cannot breathe|short(ness)? of breath|chest pain|bleeding|blood in|vomit(ing)? (all|non[- ]?stop|constantly)|can'?t keep (fluids|water|medic)|unbearable pain|worst pain|uncontrolled pain|faint|passed out|collaps|confus|seizure|allergic reaction|swollen (face|throat|tongue)|can'?t wake|треска|температура|морници|отежнато дишење|не можам да дишам|недостиг на воздух|болка во градите|крварење|крв во|несвестица|се онесвестив|конвулзии|збунет|алергиска реакција|неподнослива болка)/i }
  ];
  function check(text) {
    const s = String(text || '');
    for (const r of RULES) if (r.re.test(s)) return r.type; // crisis is listed first, so it wins
    return null;
  }
  const api = { check, RULES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Safety = api;
})(typeof self !== 'undefined' ? self : this);
