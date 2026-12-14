// Links the proposal generator to the Crawlspace Hero jobs app (crm.html).
// Adds a "Fill from your clients" button above the client fields. It lists every
// client (Kevin's and William's) from the jobs app, with the ones still waiting
// on a proposal at the top, plus a search box so an older client is always
// findable no matter how long the inspection took to happen. Filling sets name,
// address, phone, email, and Prepared by with whoever this phone is set up for.
(function () {
  var nameInput = document.getElementById('clientName');
  if (!nameInput) return; // customer quote view: do nothing

  var API_URL = 'https://script.google.com/macros/s/AKfycbwhMYk43dtfIDzvAuKRi61O2lYtUbAjjFnwSgeBGdYb4jSArPfgIrbIB0HwQF6wlNXaJQ/exec';
  var CRM_URL = 'crm.html';
  var RECENT_CAP = 20; // how many already-estimated clients to show before searching
  function get(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }

  var all = null;   // every client from the jobs app, cached after the first load
  var me = '';

  var box = document.createElement('div');
  box.style.cssText = 'margin:0 0 12px';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-secondary';
  btn.textContent = 'Fill from your clients';
  btn.style.cssText = 'width:100%;min-height:44px;border-radius:10px;font-weight:700;cursor:pointer;font-size:15px';
  var search = document.createElement('input');
  search.type = 'search';
  search.placeholder = 'Search name, address or phone';
  search.setAttribute('aria-label', 'Search your clients');
  search.style.cssText = 'display:none;width:100%;min-height:44px;margin-top:8px;padding:0 12px;border:1px solid #ddd;border-radius:10px;font-size:16px;box-sizing:border-box';
  var list = document.createElement('div');
  list.style.cssText = 'display:grid;gap:6px;margin-top:8px';
  box.appendChild(btn);
  box.appendChild(search);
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

  function close() {
    list.textContent = '';
    search.style.display = 'none';
    search.value = '';
  }

  function fill(c) {
    setVal('clientName', c.name);
    setVal('propAddress', c.address);
    setVal('clientPhone', c.phone);
    setVal('clientEmail', c.email);
    if (me) setVal('preparedBy', me);
    if (typeof window.render === 'function') { try { window.render(); } catch (e) {} }
    close();
    btn.textContent = 'Filled: ' + (c.name || '') + '. Tap to pick another';
  }

  // A client still needs a proposal until an estimate has been put on them.
  function needsProposal(c) {
    var est = c.est || {};
    return !(est.assetId || (est.options || []).length);
  }
  function newestFirst(a, b) {
    return (b.createdAt || 0) - (a.createdAt || 0);
  }
  function hay(c) {
    return [c.name, c.address, c.phone, c.email].join(' ').toLowerCase();
  }

  function heading(text) {
    var h = document.createElement('div');
    h.style.cssText = 'font-size:12px;font-weight:700;color:#777;text-transform:uppercase;letter-spacing:.04em;margin-top:4px';
    h.textContent = text;
    return h;
  }

  function row(c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'text-align:left;padding:10px 12px;border:1px solid #ddd;border-radius:10px;background:#fff;cursor:pointer;min-height:44px;font-size:15px';
    var n = document.createElement('b'); n.textContent = c.name || 'No name';
    var s = document.createElement('div'); s.style.cssText = 'font-size:13px;color:#666;font-weight:400';
    var who = c.insp && c.insp.by;
    s.textContent = (who ? who + "'s client · " : '') + (c.address || 'No address');
    b.appendChild(n); b.appendChild(s);
    b.addEventListener('click', function () { fill(c); });
    return b;
  }

  function draw() {
    var q = search.value.trim().toLowerCase();
    list.textContent = '';
    if (!all) return;

    if (q) {
      var hits = all.filter(function (c) { return hay(c).indexOf(q) > -1; }).sort(newestFirst);
      if (!hits.length) { msg('No client matches that. Check the spelling, or add them in the jobs app.', true); return; }
      hits.forEach(function (c) { list.appendChild(row(c)); });
      return;
    }

    var waiting = all.filter(needsProposal).sort(newestFirst);
    var done = all.filter(function (c) { return !needsProposal(c); }).sort(newestFirst);

    if (waiting.length) {
      list.appendChild(heading('Waiting on a proposal'));
      waiting.forEach(function (c) { list.appendChild(row(c)); });
    }
    if (done.length) {
      list.appendChild(heading('Already sent an estimate'));
      done.slice(0, RECENT_CAP).forEach(function (c) { list.appendChild(row(c)); });
      if (done.length > RECENT_CAP) {
        var more = document.createElement('div');
        more.style.cssText = 'font-size:13px;color:#555';
        more.textContent = 'Plus ' + (done.length - RECENT_CAP) + ' older. Use the search box to find them.';
        list.appendChild(more);
      }
    }
    if (!waiting.length && !done.length) msg('No clients yet.', true);
  }

  search.addEventListener('input', draw);

  btn.addEventListener('click', function () {
    if (list.firstChild) { close(); return; }
    var pin = get('ch_crmPin');
    me = get('ch_crmMe');
    if (!pin || !me) { msg('Set up the jobs app on this phone first.', true); return; }

    if (all) { search.style.display = 'block'; draw(); return; }

    msg('Loading clients...');
    fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: pin, action: 'list' }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.ok) { msg(/pin/i.test(j.error || '') ? 'The jobs PIN on this phone is out of date.' : 'Could not load clients.', true); return; }
        all = (j.clients || []).filter(function (c) {
          return !(c.job && c.job.closed === false); // leave out the ones marked not going ahead
        });
        search.style.display = 'block';
        draw();
      })
      .catch(function () { all = null; msg('Could not reach the client list. Check your signal.'); });
  });
})();
