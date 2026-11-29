// Optional AI assistant. OFF by default. Only the text the user types here is sent, only to the
// endpoint the user chose, and only after explicit consent. Nothing from the logs is attached.
(function () {
  const $ = s => document.querySelector(s);
  const CFG = 'carecompanion.chat.v1';
  const SYSTEM = {
    en: `You are an AI assistant inside CancerCompanion, a support app for people with cancer and their families. You are not a doctor, nurse or therapist and must never say or imply you are human.
Rules: never diagnose; never interpret test results, scans or pathology; never recommend, rank or change treatments, drugs or doses; never predict survival or prognosis; never say a symptom is "nothing to worry about"; never promote unproven cures or products. For any medical question, give only general, widely accepted information, say it may not apply to this person, and tell them to ask their care team. If unsure, say so and refer to the care team. If the person mentions a severe symptom or crisis, tell them to contact their care team or local emergency number now. Be calm, warm and brief, in plain language. Reply in the user's language.`,
    mk: `Reply in Macedonian. Follow all the rules above.`
  };
  let cfg = { provider: 'off', url: 'http://localhost:11434', model: 'llama3.1', consent: false };
  try { Object.assign(cfg, JSON.parse(localStorage.getItem(CFG))); } catch {}
  let key = ''; try { key = sessionStorage.getItem(CFG + '.key') || ''; } catch {}
  const history = []; // in memory only, never saved
  const lang = () => document.documentElement.lang === 'mk' ? 'mk' : 'en';
  const T = {
    en: { ai: 'AI assistant', off: 'The assistant is off. Turn it on below to use it.', need: 'Tick the consent box first.', err: 'Could not reach the assistant. Check the settings, or ask your care team.', crisis: 'You are not alone. Please contact your care team or your local emergency number right now, or call a crisis line in your country. If you can, ask someone you trust to be with you. This assistant will not answer this message.', urgent: 'This may need urgent attention. Please contact your care team now, even outside office hours, or call your local emergency number. This assistant will not answer this message.', you: 'You', thinking: '…' },
    mk: { ai: 'AI асистент', off: 'Асистентот е исклучен. Вклучете го подолу.', need: 'Прво штиклирајте ја согласноста.', err: 'Не може да се стигне до асистентот. Проверете ги поставките или прашајте го вашиот медицински тим.', crisis: 'Не сте сами. Веднаш контактирајте го вашиот медицински тим или локалниот број за итна помош, или повикајте линија за кризи во вашата држава. Ако можете, замолете некој близок да биде со вас. Асистентот нема да одговори на оваа порака.', urgent: 'Ова може да бара итно внимание. Контактирајте го вашиот медицински тим веднаш, дури и надвор од работно време, или повикајте го локалниот број за итна помош. Асистентот нема да одговори на оваа порака.', you: 'Вие', thinking: '…' }
  };
  const say = (who, text, cls) => {
    const p = document.createElement('p');
    p.className = 'msg ' + (cls || who);
    const b = document.createElement('strong'); b.textContent = (who === 'you' ? T[lang()].you : T[lang()].ai) + ': ';
    p.append(b, document.createTextNode(text));
    $('#chat-log').append(p); p.scrollIntoView({ block: 'nearest' });
    return p;
  };
  function saveCfg() {
    cfg.provider = $('#chat-provider').value; cfg.url = $('#chat-url').value.trim();
    cfg.model = $('#chat-model').value.trim(); cfg.consent = $('#chat-consent').checked;
    key = $('#chat-key').value;
    try { localStorage.setItem(CFG, JSON.stringify(cfg)); sessionStorage.setItem(CFG + '.key', key); } catch {}
    $('#chat-key-row').hidden = cfg.provider !== 'openai';
    $('#chat-settings-body').hidden = cfg.provider === 'off';
  }
  async function ask(text) {
    const msgs = [{ role: 'system', content: SYSTEM.en + (lang() === 'mk' ? '\n' + SYSTEM.mk : '') }, ...history.slice(-10)];
    const base = cfg.url.replace(/\/+$/, '');
    let res;
    if (cfg.provider === 'ollama') {
      res = await fetch(base + '/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: cfg.model, messages: msgs, stream: false }) });
      if (!res.ok) throw new Error(res.status);
      return (await res.json()).message.content;
    }
    res = await fetch(base + '/v1/chat/completions', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify({ model: cfg.model, messages: msgs }) });
    if (!res.ok) throw new Error(res.status);
    return (await res.json()).choices[0].message.content;
  }
  async function send(e) {
    e.preventDefault();
    const input = $('#chat-input'), text = input.value.trim();
    if (!text) return;
    input.value = '';
    say('you', text);
    const flag = Safety.check(text); // fixed rules first; the model is never asked about these
    if (flag) return say('ai', T[lang()][flag], 'alert');
    if (cfg.provider === 'off') return say('ai', T[lang()].off);
    if (!cfg.consent) return say('ai', T[lang()].need);
    history.push({ role: 'user', content: text });
    const wait = say('ai', T[lang()].thinking);
    try {
      const out = String(await ask(text)).slice(0, 4000);
      wait.remove(); say('ai', out); history.push({ role: 'assistant', content: out });
      if (Safety.check(out) === 'crisis') say('ai', T[lang()].crisis, 'alert');
    } catch { wait.remove(); history.pop(); say('ai', T[lang()].err); }
  }
  $('#chat-form').onsubmit = send;
  $('#chat-clear').onclick = () => { history.length = 0; $('#chat-log').replaceChildren(); };
  ['#chat-provider', '#chat-url', '#chat-model', '#chat-key', '#chat-consent'].forEach(s => $(s).onchange = saveCfg);
  $('#chat-provider').value = cfg.provider; $('#chat-url').value = cfg.url; $('#chat-model').value = cfg.model;
  $('#chat-consent').checked = cfg.consent; $('#chat-key').value = key; saveCfg();
})();
