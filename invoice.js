// Crawlspace Hero invoice maker, loaded by crm.html. It reads the line items from the
// client's estimate PDF, lets you edit, remove or add items, take off a Google review discount
// and a payment, change the total, then builds the invoice PDF (same layout as the Word/ReportLab one).
(function(){
const LOGO = 'data:image/png;base64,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';
// The tagline band in the logo image is too small to stay sharp, so the PDF uses only the top of the image
// (wordmark and yellow line) and draws the band and tagline as vector text.
let LOGO_TOP = null;
function logoTop(){ if(LOGO_TOP) return Promise.resolve(LOGO_TOP); return new Promise(ok => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = 680; c.height = 94; c.getContext('2d').drawImage(im, 0, 0); LOGO_TOP = c.toDataURL('image/png'); ok(LOGO_TOP); }; im.onerror = () => ok(null); im.src = LOGO; }); }
// Google style G badge, drawn once on a canvas.
const GLOGO = (() => { try{ const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'), r = 33, d = Math.PI / 180;
  x.lineWidth = 17; [['#4285F4', 0, 45], ['#34A853', 45, 135], ['#FBBC05', 135, 225], ['#EA4335', 225, 325]].forEach(([col, a, b]) => { x.strokeStyle = col; x.beginPath(); x.arc(48, 48, r, a * d, b * d); x.stroke(); });
  x.fillStyle = '#4285F4'; x.fillRect(48, 39.5, r + 8.5, 17); return c.toDataURL('image/png'); }catch(e){ return ''; } })();
const CO = {name:'Crawlspace Hero', phone:'615-332-1043', addr:'710 Cleo Miller Dr, Suite 459, Nashville, TN 37206'};
let H, draft = null, last = null, saveT = null;
const css = document.createElement('style'); css.textContent = '.invg{border:2px solid #FBBC05}.invg h3 img{flex:none}.invstars{margin-left:auto;color:#FBBC05;letter-spacing:2px;font-size:20px;line-height:1}'; document.head.appendChild(css);
const m2 = n => (n < 0 ? '-' : '') + '$' + Math.abs(+n || 0).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
const num = v => { if(v == null || v === '') return null; const n = parseFloat(String(v).replace(/[$,\s]/g, '')); return isNaN(n) ? null : n; };
const longDate = s => { const d = s ? new Date(s + 'T12:00') : new Date(); return d.toLocaleDateString('en-US', {month:'long', day:'numeric', year:'numeric'}); };

// ---- reading the estimate table ----
async function parseEstimate(data){
  const doc = await pdfjsLib.getDocument({data, isEvalSupported:false}).promise;
  const raw = []; let cols = null, curItem = null, done = false;
  for(let pn = 1; pn <= doc.numPages && !done; pn++){
    const pg = await doc.getPage(pn), tc = await pg.getTextContent();
    const frags = tc.items.filter(t => t.str !== '' && !/https?:|\.github\.io/i.test(t.str)).map(t => ({x:t.transform[4], y:t.transform[5], w:t.width, s:t.str, h:Math.abs(t.transform[3]) || 9}));
    const rows = [];
    frags.forEach(f => { const r = rows.find(r => Math.abs(r.y - f.y) < 2); if(r) r.f.push(f); else rows.push({y:f.y, f:[f]}); });
    rows.sort((a, b) => b.y - a.y); rows.forEach(r => r.f.sort((a, b) => a.x - b.x));
    const join = fs => { let out = '', end = null; fs.forEach(f => { if(end != null && f.x - end > f.h * 0.18 && !out.endsWith(' ')) out += ' '; out += f.s; end = f.x + f.w; }); return out.replace(/\s+/g, ' ').trim(); };
    for(const r of rows){
      const flat = r.f.map(f => f.s).join('').replace(/\s+/g, '');
      if(/\d{1,2}\/\d{1,2}\/\d{2,4},?\d{1,2}:\d{2}|^\d+\/\d+$/.test(flat)) continue; // browser print header or footer
      if(cols && /^Product\/ServiceDescription/i.test(flat)) continue; // table header repeated on the next page
      if(!cols){
        if(/Product\/ServiceDescription/i.test(flat)){
          let acc = '', xs = [];
          r.f.forEach(f => { const s = f.s.replace(/\s+/g, ''); for(let i = 0; i < s.length; i++){ acc += s[i]; xs.push(f.x + f.w * i / Math.max(1, s.length)); } });
          const at = w => { const i = acc.indexOf(w); return i >= 0 ? xs[i] : null; };
          const st = {desc:at('Description'), qty:at('Qty'), unit:at('UnitPrice'), total:at('Total')};
          if(st.desc != null && st.qty != null && st.total != null){ if(st.unit == null) st.unit = st.total - 0.01; cols = st; } // newer estimates have no Unit Price column
        }
        continue;
      }
      if(/^(Thescopeabove|Scopeabovewith|CHOOSEYOUR|Totalforthescope|StandardTerms)/i.test(flat)){ done = true; break; }
      const part = {name:[], desc:[], qty:[], unit:[], total:[]};
      r.f.forEach(f => { const re = f.x + f.w; part[f.x < cols.desc - 2 ? 'name' : re <= cols.qty - 1 ? 'desc' : re <= cols.unit ? 'qty' : re <= cols.total ? 'unit' : 'total'].push(f); });
      const t = {}; Object.keys(part).forEach(k => t[k] = join(part[k]));
      if(/\$[\d,]+/.test(t.total)){ curItem = {name:t.name, desc:t.desc, qty:t.qty, unit:t.unit, total:t.total}; raw.push(curItem); }
      else if(curItem){ if(t.name) curItem.name += ' ' + t.name; if(t.desc) curItem.desc += ' ' + t.desc; }
    }
  }
  return raw.map(i => {
    const tier = /ENCAPSULATION OPTION/i.test(i.name);
    // Some PDF fonts store punctuation as private symbols: a lone one between spaces is the dash before a
    // sub-title, one opening a word that later closes with ) is a bracket, anything else is a hyphen.
    const clean = i.name.replace(/ENCAPSULATION OPTION/i, '').replace(/\s[\u2013\u2014\uE000-\uF8FF]\s/g, ' | ').replace(/[\uE000-\uF8FF](?=[^\s)]*\s*[^)]*\))/g, '(').replace(/[\uE000-\uF8FF]/g, '-');
    const name = clean.split(/\s*\|\s*|\s{2,}/).map(s => s.trim()).filter(Boolean);
    if(name[1] && /^R-?\d+$/i.test(name[1])) name[0] += ' (' + name[1] + ')';
    return {name:name[0] || '', full:name.join(' — '), desc:i.desc.replace(/\s+/g, ' ').trim(), qty:num(i.qty), unit:num(i.unit) != null ? num(i.unit) : (num(i.qty) ? num(i.total) / num(i.qty) : num(i.total)), sqft:/sq/i.test(i.unit) || tier, total:num(i.total), tier};
  }).filter(i => i.name && i.total != null);
}

// Invoice wording for the common items (past tense, shorter). Anything else keeps the estimate wording.
function invoiceDesc(it){
  const n = it.name.toLowerCase(), d = it.desc || '';
  const mil = /(\d+)\s*mil/i.exec(it.name);
  if(/encapsulation/.test(n) && mil){
    const warr = /no extended/i.test(d) ? ' No extended encapsulation warranty.' : (/(\d+)-year warranty/i.exec(d) ? ' Includes a ' + /(\d+)-year warranty/i.exec(d)[1] + '-year warranty on the encapsulation system.' : '');
    return 'Reinforced ' + mil[1] + ' Mil vapor barrier, taped and overlapping at all joints, sealed along the foundation walls and around all columns. Crawlspace vents sealed with insulation board.' + warr;
  }
  const ap = /aprilaire\s*(e\d+)/i.exec(it.name);
  if(ap) return 'Aprilaire ' + ap[1].toUpperCase() + ' dehumidifier purchased and installed in a central area of the crawlspace. Built-in condensate pump. Backed by the Aprilaire manufacturer warranty.';
  if(/mold remediation/.test(n) && !/spot/.test(n)) return 'EPA-approved fungicide applied with an airless sprayer to clean and treat all joists and subfloor surfaces. Some staining may remain after treatment.';
  if(/insulation removal/.test(n)) return 'Removal of existing crawlspace insulation from between subfloor joists.' + (/hauled/i.test(d) ? ' Bagged and hauled off site; jobsite left clean.' : '');
  return d.replace(/^Installation of a /, 'Installed a ');
}

function itemsFor(c){
  const est = c.est || {}, j = c.job || {}, list = est.items || [];
  if(!list.length) return [{name:'Crawlspace work', desc:est.scope || '', qty:1, unit:j.total || 0, sqft:false}];
  const tiers = list.filter(i => i.tier);
  let pick = tiers.find(t => j.option && j.option.toLowerCase().includes(t.name.toLowerCase()));
  if(!pick && tiers.length) pick = tiers.find(t => (est.options || []).some(o => o.total === j.total && o.label.toLowerCase().includes(t.name.toLowerCase()))) || tiers[0];
  return list.filter(i => !i.tier || i === pick).map(i => ({name:i.name, desc:invoiceDesc(i), qty:i.qty || 1, unit:i.unit != null ? i.unit : i.total, sqft:!!i.sqft}));
}

function fresh(c){
  return {no:'', date:H.today(), billName:c.name || '', billAddr:c.address || '', billPhone:c.phone || '', billEmail:c.email || '', items:itemsFor(c), disc:{on:false, amt:''}, paid:'', total:'', add:{name:'', desc:'', amt:''}};
}
const lineTotal = it => (num(it.qty) == null ? 1 : num(it.qty)) * (num(it.unit) || 0);
function sums(d){
  const sub = d.items.reduce((a, it) => a + lineTotal(it), 0);
  const disc = d.disc.on ? (num(d.disc.amt) || 0) : 0, paid = num(d.paid) || 0;
  const calc = Math.round((sub - disc - paid) * 100) / 100;
  const due = num(d.total) != null ? num(d.total) : calc;
  return {sub, disc, paid, calc, due};
}

// ---- screen ----
function view(c){
  const d = draft, s = sums(d), j = c.job || {};
  const loading = d.loading ? '<div class="note">Reading the line items from the estimate...</div>' : '';
  let h = loading + `<div class="box"><h3>Invoice details</h3><label for="v_date">Date</label><input id="v_date" data-v="date" type="date" value="${H.esc(d.date)}">
    <label for="v_bn">Bill to</label><input id="v_bn" data-v="billName" value="${H.esc(d.billName)}"><input data-v="billAddr" value="${H.esc(d.billAddr)}" aria-label="Address" placeholder="Address"><input data-v="billPhone" value="${H.esc(d.billPhone)}" aria-label="Phone" placeholder="Phone"><input data-v="billEmail" type="email" value="${H.esc(d.billEmail)}" aria-label="Email" placeholder="Email"></div>`;
  h += `<div class="box"><h3>Services</h3>${d.items.length ? '' : '<p class="muted">No services. Add one below.</p>'}${d.items.map((it, i) => `<div class="invi"><div class="invh"><input data-it="${i}" data-f="name" value="${H.esc(it.name)}" aria-label="Service name"><button class="invx" data-invdel="${i}" aria-label="Remove ${H.esc(it.name)}">Remove</button></div>
      <textarea data-it="${i}" data-f="desc" aria-label="Description">${H.esc(it.desc)}</textarea>
      <div class="inv3"><div><label>Qty${it.sqft ? ' (sq ft)' : ''}</label><input data-it="${i}" data-f="qty" inputmode="decimal" value="${H.esc(it.qty)}"></div><div><label>Price${it.sqft ? ' per sq ft' : ''}</label><input data-it="${i}" data-f="unit" inputmode="decimal" value="${H.esc(it.unit)}"></div><div><label>Total</label><div class="invt" id="lt${i}">${m2(lineTotal(it))}</div></div></div></div>`).join('')}</div>`;
  h += `<div class="box"><h3>Add an item</h3><label for="a_name">Item</label><input id="a_name" data-a="name" value="${H.esc(d.add.name)}" placeholder="Example: Extra downspout extension"><label for="a_desc">Description (optional)</label><input id="a_desc" data-a="desc" value="${H.esc(d.add.desc)}"><label for="a_amt">Amount</label><input id="a_amt" data-a="amt" inputmode="decimal" value="${H.esc(d.add.amt)}" placeholder="Use a minus for a credit, like -300"><button class="btn ghost" data-inv="add">Add to invoice</button></div>`;
  h += `<div class="box invg"><h3><img src="${GLOGO}" alt="" width="22" height="22">Google review discount<span class="invstars" aria-label="5 stars">★★★★★</span></h3><label class="invchk"><input type="checkbox" id="d_on" ${d.disc.on ? 'checked' : ''}> Take off a discount for a Google review</label>${d.disc.on ? `<label for="d_amt">Discount amount</label><input id="d_amt" data-d="amt" inputmode="decimal" value="${H.esc(d.disc.amt)}" placeholder="Example: 100">` : ''}</div>`;
  h += `<div class="box"><h3>Totals</h3><div class="invsum"><span>Services</span><b id="s_sub">${m2(s.sub)}</b></div>${d.disc.on ? `<div class="invsum"><span>Google review discount</span><b id="s_disc">-${m2(s.disc)}</b></div>` : ''}
    <label for="v_paid">Payment already received (deposit)</label><input id="v_paid" data-v="paid" inputmode="decimal" value="${H.esc(d.paid)}" placeholder="0">
    <label for="v_total">Total due</label><input id="v_total" data-v="total" inputmode="decimal" value="${H.esc(d.total)}" placeholder="${H.esc(s.calc.toFixed(2))}">
    <p class="muted" id="s_note">${num(d.total) != null ? `You set the total. Adds up to ${m2(s.calc)}. <button class="link" data-inv="resetTotal">Use ${m2(s.calc)}</button>` : 'Works itself out from the lines above. Type a number to set it yourself.'}</p>
    ${j.total != null && Math.abs(s.sub - j.total) > 0.5 ? `<p class="muted">The services add up to ${m2(s.sub)}. The price on this job is ${m2(j.total)}.</p>` : ''}
    <button class="btn" data-inv="make">Make the invoice PDF</button>${last ? `<div class="two" style="margin-top:12px"><button class="btn dark" data-inv="share">${navigator.canShare ? 'Send / share' : 'Open PDF'}</button><a class="btn ghost" href="${last.url}" download="${H.esc(last.name)}">Download</a></div>` : ''}
    ${c.invoice && c.invoice.url ? `<p class="muted">Last invoice saved ${H.esc(c.invoice.made ? new Date(c.invoice.made).toLocaleDateString() : '')}: <a href="${H.esc(c.invoice.url)}" target="_blank" rel="noopener">open it in Drive</a></p>` : ''}
    <button class="link" data-inv="restart">Start over from the estimate</button></div>`;
  return h;
}
function liveTotals(){
  const s = sums(draft), q = id => document.getElementById(id);
  draft.items.forEach((it, i) => { const el = q('lt' + i); if(el) el.textContent = m2(lineTotal(it)); });
  if(q('s_sub')) q('s_sub').textContent = m2(s.sub);
  if(q('s_disc')) q('s_disc').textContent = '-' + m2(s.disc);
  if(q('v_total')) q('v_total').placeholder = s.calc.toFixed(2);
  const n = q('s_note'); if(n) n.innerHTML = num(draft.total) != null ? `You set the total. Adds up to ${m2(s.calc)}. <button class="link" data-inv="resetTotal">Use ${m2(s.calc)}</button>` : 'Works itself out from the lines above. Type a number to set it yourself.';
}
function keep(c){ clearTimeout(saveT); const snap = JSON.parse(JSON.stringify(draft)); delete snap.loading; saveT = setTimeout(() => H.save(c.id, {invoice: Object.assign({}, c.invoice || {}, {draft: snap})}), 1500); }

async function open(c){
  last = null;
  draft = c.invoice && c.invoice.draft ? JSON.parse(JSON.stringify(c.invoice.draft)) : null;
  if(draft && draft.billEmail === undefined) draft.billEmail = c.email || '';
  if(!draft){
    draft = fresh(c);
    const est = c.est || {};
    if(!est.items && est.assetId){
      draft.loading = true; H.rerender();
      try{ const r = await H.api('file', {id: est.assetId}); const bin = atob(r.b64), buf = new Uint8Array(bin.length); for(let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
        const items = await parseEstimate(buf);
        if(items.length){ await H.save(c.id, {est: Object.assign({}, c.est, {items})}); draft = fresh(H.cur() || c); }
      }catch(e){ H.toast('Could not read the estimate, so fill the services in by hand'); }
      draft.loading = false;
    }
  }
  H.rerender();
}

// ---- the PDF ----
let jsLoad = null;
function needPdf(){ if(window.jspdf) return Promise.resolve(); if(!jsLoad) jsLoad = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload = ok; s.onerror = () => { jsLoad = null; no(new Error('no connection')); }; document.head.appendChild(s); }); return jsLoad; }
function build(d, top){
  const {jsPDF} = window.jspdf, doc = new jsPDF({unit:'pt', format:'letter'});
  const L = 60, R = 552, Y = [255,198,41];
  const font = (st, sz, col) => { doc.setFont('helvetica', st); doc.setFontSize(sz); doc.setTextColor(...(col || [0,0,0])); };
  const star = (cx, cy, r) => { const pts = []; for(let k = 0; k < 10; k++){ const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    doc.lines(pts.slice(1).map((p, k) => [p[0] - pts[k][0], p[1] - pts[k][1]]), pts[0][0], pts[0][1], [1,1], 'F', true); };
  const ls = 260 / 680, lx = px => L + px * ls, ly = py => 30 + py * ls;
  if(top) doc.addImage(top, 'PNG', L, 30, 260, 94 * ls); else doc.addImage(LOGO, 'PNG', L, 30, 260, 122 * ls);
  doc.setFillColor(0,0,0); doc.lines([[674 * ls, 0], [-33 * ls, 28 * ls], [-608 * ls, 0]], lx(3), ly(94), [1,1], 'F', true);
  font('bold', 5.3, [255,255,255]);
  [['ENCAPSULATION',70,217],['HUMIDITY CONTROL',259,418],['DRAINAGE',460,547],['REPAIR',583,640]].forEach(([wd, a, b]) => { const cs = ((b - a) * ls - doc.getTextWidth(wd)) / (wd.length - 1); doc.text(wd, lx(a), ly(111.4), {charSpace: cs}); });
  doc.setFillColor(...Y); [239.5, 440, 567].forEach(cx => doc.circle(lx(cx), ly(107), 3.6 * ls, 'F'));
  font('normal', 10, [119,119,119]); doc.text(CO.name + ' ' + CO.phone, L, 95); doc.text(CO.addr, L, 110);
  font('bold', 24); doc.text('INVOICE', L, 147);
  doc.setDrawColor(...Y); doc.setLineWidth(3); doc.line(L, 158.6, R, 158.6);
  font('normal', 10, [119,119,119]); doc.text('DATE: ' + longDate(d.date), L, 175);
  font('bold', 10.5, [184,134,11]); doc.text('BILL TO', L, 198);
  font('normal', 10.5); const bill = [d.billName, d.billAddr, d.billPhone, d.billEmail].filter(s => String(s || '').trim());
  bill.forEach((s, i) => doc.text(String(s), L, 216 + i * 15));
  const tableTop = Math.max(258.6, 216 + (bill.length - 1) * 15 + 12.6);
  const head = top => { doc.setFillColor(0,0,0); doc.rect(L, top, R - L, 24, 'F'); font('bold', 10, Y); doc.text('Product/Service', 66, top + 16.4); doc.text('Description', 166, top + 16.4); doc.text('Qty.', 414, top + 16.4, {align:'right'}); doc.text('Unit Price', 479, top + 16.4, {align:'right'}); doc.text('Total', 546, top + 16.4, {align:'right'}); return top + 24; };
  let y = head(tableTop);
  d.items.forEach((it, i) => {
    font('bold', 9.5); const nl = doc.splitTextToSize(String(it.name || ''), 92);
    font('normal', 9); const dl = doc.splitTextToSize(String(it.desc || ''), 214);
    const rh = Math.max(nl.length, dl.length, 1) * 12.5 + 12;
    if(y + rh > 740){ doc.addPage(); y = head(50); }
    doc.setFillColor(...(i % 2 ? [255,255,255] : [253,244,220])); doc.rect(L, y, R - L, rh, 'F');
    font('bold', 9.5); doc.text(nl, 66, y + 15.4, {lineHeightFactor: 12.5 / 9.5});
    font('normal', 9); doc.text(dl, 166, y + 15.4, {lineHeightFactor: 12.5 / 9});
    const q = num(it.qty) == null ? 1 : num(it.qty), u = num(it.unit) || 0;
    font('normal', 9.5); doc.text(q.toLocaleString('en-US'), 414, y + 15.4, {align:'right'});
    doc.text(it.sqft ? m2(u) + '/sqft' : m2(u), 479, y + 15.4, {align:'right'});
    doc.text(m2(q * u), 546, y + 15.4, {align:'right'});
    y += rh;
  });
  const s = sums(d);
  if(y + 130 > 770){ doc.addPage(); y = 50; }
  y += 14; doc.setDrawColor(...Y); doc.setLineWidth(3); doc.line(L, y, R, y);
  y += 19; font('normal', 11);
  if(s.disc){
    doc.text('Subtotal: ' + m2(s.sub), R, y, {align:'right'}); y += 10;
    const bx = 262, bw = R - bx, bh = 28;
    doc.setFillColor(253,244,220); doc.setDrawColor(...Y); doc.setLineWidth(1); doc.roundedRect(bx, y, bw, bh, 6, 6, 'FD');
    if(GLOGO) doc.addImage(GLOGO, 'PNG', bx + 9, y + 6, 16, 16);
    doc.setFillColor(251,188,5); for(let k = 0; k < 5; k++) star(bx + 37 + k * 11.5, y + 14, 5.2);
    font('bold', 10); doc.text('Google Review Discount', bx + 98, y + 17.6);
    font('bold', 11); doc.text('-' + m2(s.disc), R - 9, y + 17.8, {align:'right'});
    font('normal', 11); y += bh + 17;
  }
  if(s.paid){ doc.text('Payment Received: -' + m2(s.paid), R, y, {align:'right'}); y += 17; }
  y += 5; font('bold', 16); doc.text('Total Due ' + m2(s.due), R, y, {align:'right'});
  y += 30; font('normal', 10.5); doc.text('Thank you for choosing Crawlspace Hero.', L, y);
  y += 23; font('bold', 10.5); doc.text(CO.name, L, y); y += 15; font('normal', 10.5); doc.text(CO.phone, L, y);
  return doc;
}
async function make(c){
  try{ await needPdf(); }catch(e){ H.toast('Could not load the PDF maker. Check your signal.'); return; }
  const doc = build(draft, await logoTop()), name = 'Invoice ' + (draft.billName || c.name).trim() + '.pdf';
  const blob = doc.output('blob');
  if(last) URL.revokeObjectURL(last.url);
  last = {blob, name, url: URL.createObjectURL(blob)};
  H.rerender(); H.toast('Invoice ready');
  try{
    const b64 = doc.output('datauristring').split(',')[1];
    const up = await H.api('upload', {kind:'invoice', name, b64});
    const snap = JSON.parse(JSON.stringify(draft)); delete snap.loading;
    await H.save(c.id, {invoice:{draft:snap, url:up.url, id:up.id, made:Date.now(), due:sums(draft).due}});
    H.rerender();
  }catch(e){ H.toast('Made the PDF, but could not save a copy to Drive'); }
}
async function share(){
  if(!last) return;
  const file = new File([last.blob], last.name, {type:'application/pdf'});
  if(navigator.canShare && navigator.canShare({files:[file]})){ try{ await navigator.share({files:[file], title:last.name}); }catch(e){} return; }
  window.open(last.url, '_blank');
}

window.CHInvoice = {
  init(h){ H = h; },
  parseEstimate,
  open,
  title: c => 'Invoice: ' + c.name,
  render: c => draft ? view(c) : '',
  async click(t, c){
    const a = t.dataset.inv;
    if(t.dataset.invdel != null){ draft.items.splice(+t.dataset.invdel, 1); keep(c); H.rerender(); return true; }
    if(!a) return false;
    if(a === 'add'){ const amt = num(draft.add.amt); if(!draft.add.name.trim() || amt == null){ H.toast('Add the item and an amount'); return true; } draft.items.push({name:draft.add.name.trim(), desc:draft.add.desc.trim(), qty:1, unit:amt, sqft:false}); draft.add = {name:'', desc:'', amt:''}; keep(c); H.rerender(); return true; }
    if(a === 'resetTotal'){ draft.total = ''; keep(c); H.rerender(); return true; }
    if(a === 'restart'){ const keepNo = draft.no; draft = fresh(c); draft.no = keepNo; last = null; keep(c); H.rerender(); return true; }
    if(a === 'make'){ await make(c); return true; }
    if(a === 'share'){ await share(); return true; }
    return false;
  },
  input(e, c){
    const t = e.target; if(!draft) return false;
    if(t.dataset.it != null){ draft.items[+t.dataset.it][t.dataset.f] = t.value; }
    else if(t.dataset.v){ draft[t.dataset.v] = t.value; }
    else if(t.dataset.a){ draft.add[t.dataset.a] = t.value; return true; }
    else if(t.dataset.d){ draft.disc.amt = t.value; }
    else if(t.id === 'd_on'){ draft.disc.on = t.checked; keep(c); H.rerender(); return true; }
    else return false;
    liveTotals(); keep(c); return true;
  }
};
})();
