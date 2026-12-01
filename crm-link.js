// Links the proposal generator to the Crawlspace Hero jobs app (crm.html).
// Adds a "Fill from recent clients" button above the client fields. It lists the
// 10 newest clients (Kevin's and William's) from the jobs app, and fills name,
// address, phone, email, and Prepared by with whoever this phone is set up for.
(function () {
  var nameInput = document.getElementById('clientName');
  if (!nameInput) return; // customer quote view: do nothing

  var API_URL = 'https://script.google.com/macros/s/AKfycbwhMYk43dtfIDzvAuKRi61O2lYtUbAjjFnwSgeBGdYb4jSArPfgIrbIB0HwQF6wlNXaJQ/exec';
  var CRM_URL = 'crm.html';
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }

  var box = document.createElement('div');
  box.style.cssText = 'margin:0 0 12px';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-secondary';
  btn.textContent = 'Fill from recent clients';
  btn.style.cssText = 'width:100%;min-height:44px;border-radius:10px;font-weight:700;cursor:pointer;font-size:15px';
  var list = document.createElement('div');
  list.style.cssText = 'display:grid;gap:6px;margin-top:8px';
  box.appendChild(btn);
  box.appendChild(list);
  var fieldset = nameInput.closest('fieldset');
  var legend = fieldset && fieldset.querySelector('legend');
  if (legend) legend.insertAdjacentElement('afterend', box);
  else nameInput.closest('label').insertAdjacentElement('beforebegin', box);

  function msg(text, link) {
    list.textContent = '';
    var p = document.createElement('div');
    p.style.cssText = 'font-size:13px;color:#555';
    p.textContent = text + ' ';
    if (link) {
      var a = document.createElement('a');
      a.href = CRM_URL; a.textContent = 'Open the jobs app';
      p.appendChild(a);
    }
    list.appendChild(p);
  }

  function setVal(id, v) {
    var el = document.getElementById(id);
    if (!el) return;
    el.value = v || '';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function fill(c, me) {
    setVal('clientName', c.name);
    setVal('propAddress', c.address);
    setVal('clientPhone', c.phone);
    setVal('clientEmail', c.email);
    if (me) setVal('preparedBy', me);
    if (typeof window.render === 'function') { try { window.render(); } catch (e) {} }
    list.textContent = '';
    btn.textContent = 'Filled: ' + (c.name || '') + '. Tap to pick another';
  }

  btn.addEventListener('click', function () {
    if (list.querySelector('button')) { list.textContent = ''; return; }
    var pin = get('ch_crmPin'), me = get('ch_crmMe');
    if (!pin || !me) { msg('Set up the jobs app on this phone first.', true); return; }
    msg('Loading clients...');
    fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: pin, action: 'list' }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) { msg(/pin/i.test(j.error || '') ? 'The jobs PIN on this phone is out of date.' : 'Could not load clients.', true); return; }
        var mine = (j.clients || []).filter(function (c) {
          var by = c.insp && c.insp.by;
          var lost = c.job && c.job.closed === false;
          return !lost;
        }).sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 10);
        list.textContent = '';
        if (!mine.length) { msg('No clients yet.', true); return; }
        mine.forEach(function (c) {
          var b = document.createElement('button');
          b.type = 'button';
          b.style.cssText = 'text-align:left;padding:10px 12px;border:1px solid #ddd;border-radius:10px;background:#fff;cursor:pointer;min-height:44px;font-size:15px';
          var n = document.createElement('b'); n.textContent = c.name || 'No name';
          var s = document.createElement('div'); s.style.cssText = 'font-size:13px;color:#666;font-weight:400';
          var who = c.insp && c.insp.by;
          s.textContent = (who ? who + "'s client \u00b7 " : '') + (c.address || 'No address');
          b.appendChild(n); b.appendChild(s);
          b.addEventListener('click', function () { fill(c, me); });
          list.appendChild(b);
        });
      })
      .catch(function () { msg('Could not reach the client list. Check your signal.'); });
  });
})();
