/* Olite : icônes, apparition au défilement, compteurs. Aucune dépendance. */
(function () {
  var P = {
    search: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m17 17l4 4m-2-10a8 8 0 1 0-16 0a8 8 0 0 0 16 0"/>',
    layers: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="m8.643 3.146l-1.705.788C4.313 5.147 3 5.754 3 6.75s1.313 1.603 3.938 2.816l1.705.788c1.652.764 2.478 1.146 3.357 1.146s1.705-.382 3.357-1.146l1.705-.788C19.687 8.353 21 7.746 21 6.75s-1.313-1.603-3.938-2.816l-1.705-.788C13.705 2.382 12.879 2 12 2s-1.705.382-3.357 1.146"/><path d="M20.788 11.097c.141.199.212.406.212.634c0 .982-1.313 1.58-3.938 2.776l-1.705.777c-1.652.753-2.478 1.13-3.357 1.13s-1.705-.377-3.357-1.13l-1.705-.777C4.313 13.311 3 12.713 3 11.731c0-.228.07-.435.212-.634"/><path d="M20.377 16.266c.415.331.623.661.623 1.052c0 .981-1.313 1.58-3.938 2.776l-1.705.777C13.705 21.624 12.879 22 12 22s-1.705-.376-3.357-1.13l-1.705-.776C4.313 18.898 3 18.299 3 17.318c0-.391.208-.72.623-1.052"/></g>',
    pin: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13.618 21.367A2.37 2.37 0 0 1 12 22a2.37 2.37 0 0 1-1.617-.633C6.412 17.626 1.09 13.447 3.685 7.38C5.09 4.1 8.458 2 12.001 2s6.912 2.1 8.315 5.38c2.592 6.06-2.717 10.259-6.698 13.987Z"/><path d="M15.5 11a3.5 3.5 0 1 1-7 0a3.5 3.5 0 0 1 7 0Z"/></g>',
    arrow: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18.5 12H5m8 6s6-4.419 6-6s-6-6-6-6"/>',
    up: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 6.65s6.938-.542 7.915.435S17.35 15 17.35 15m-.85-7.5l-10 10"/>',
    book: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M15.5 7h-7m3.999 4h-4M20 22H6a2 2 0 0 1-2-2m0 0a2 2 0 0 1 2-2h14V6c0-1.886 0-2.828-.586-3.414S17.886 2 16 2h-6c-2.828 0-4.243 0-5.121.879C4 3.757 4 5.172 4 8z"/><path d="M19.5 18s-1 .763-1 2s1 2 1 2"/></g>',
    health: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2 12.563c0-3.094 0-4.64 1.025-5.602C4.05 6 5.7 6 9 6h6c3.3 0 4.95 0 5.975.961S22 9.47 22 12.563v1.874c0 3.094 0 4.64-1.025 5.602C19.95 21 18.3 21 15 21H9c-3.3 0-4.95 0-5.975-.961S2 17.53 2 14.437zm7 .937h6m-3-3v6M17 6c0-2.482-.518-3-3-3h-4c-2.482 0-3 .518-3 3"/>',
    sprout: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M18 10s-6 4-6 11m-2.651-9.817a4.114 4.114 0 0 1-5.37-.388C1.555 8.372 2.039 3.04 2.039 3.04s5.333-.485 7.756 1.939a4.1 4.1 0 0 1 1.16 3.521"/><path d="M14.964 12.818a3.656 3.656 0 0 1 .107-5.06c2.154-2.154 6.894-1.723 6.894-1.723s.43 4.74-1.724 6.894a3.65 3.65 0 0 1-2.741 1.068M6 7s6 5 6 14"/></g>',
    users: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18.5 20.5c-.234-2.931-2.658-5.252-5.692-5.448L11.999 15q-.431.012-.811.03C8.18 15.172 5.73 17.597 5.5 20.5m9.75-11.25a3.25 3.25 0 1 1-6.5 0a3.25 3.25 0 0 1 6.5 0M5.502 8.5A3.25 3.25 0 0 1 9.5 3.752M18.496 8.5A3.25 3.25 0 0 0 14.5 3.752M22 18c-.18-2.263-2-4.5-4-5M2 18c.18-2.263 2-4.5 4-5"/>',
    leaf: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5"><path stroke-linejoin="round" d="M7.646 15.71A6 6 0 0 1 7 13c0-3.215 2.5-5.5 6-6c4.082-.583 5.833-2.833 7-4c3.5 13-3 16-7 16a6 6 0 0 1-3-.803"/><path d="M3 21c.5-3 2.458-4.864 7-6c3.217-.804 5.463-2.82 7-4.945"/></g>',
    drop: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3.5 13.678c0-4.184 3.58-8.319 6.094-10.706a3.463 3.463 0 0 1 4.812 0C16.919 5.36 20.5 9.494 20.5 13.678C20.5 17.78 17.281 22 12 22s-8.5-4.22-8.5-8.322Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M16 14a4 4 0 0 1-4 4"/></g>',
    shield: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M18.709 3.495C16.817 2.554 14.5 2 12 2s-4.816.554-6.709 1.495c-.928.462-1.392.693-1.841 1.419S3 6.342 3 7.748v3.49c0 5.683 4.542 8.842 7.173 10.196c.734.377 1.1.566 1.827.566s1.093-.189 1.827-.566C16.457 20.08 21 16.92 21 11.237V7.748c0-1.406 0-2.108-.45-2.834s-.913-.957-1.841-1.419"/><path d="M15 11a3 3 0 1 1-6 0a3 3 0 0 1 6 0"/></g>',
    landmark: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M12.125 5.75H12m.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0M9 9v10m-4 0V9m14 0v10m-4 0V9"/><path d="M2.648 9h18.704a.658.658 0 0 0 .353-1.205l-6.435-4.23C13.683 2.522 12.89 2 12 2s-1.683.522-3.27 1.565l-6.435 4.23A.657.657 0 0 0 2.648 9m17.704 10.586l.688.707c.706.726 1.06 1.09.935 1.398c-.124.309-.624.309-1.623.309H3.648c-1 0-1.5 0-1.623-.309c-.125-.308.229-.672.935-1.398l.688-.707c.281-.29.422-.434.6-.51c.18-.076.378-.076.776-.076h13.952c.398 0 .597 0 .775.076c.18.076.32.22.6.51"/></g>',
    work: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M2.001 8.5L2 13.997c-.001 3.3-.002 4.951 1.023 5.977S5.698 21 9 21h6c3.3 0 4.949 0 5.974-1.025S22 17.3 22 14.001l.001-5.501m-13.502-2c0-1.404 0-2.107.337-2.611a2 2 0 0 1 .551-.552C9.892 3 10.594 3 12 3c1.404 0 2.106 0 2.61.337a2 2 0 0 1 .553.552c.337.504.337 1.207.337 2.611"/><path d="M3.999 6.5h15.999a2 2 0 0 1 2 2a4 4 0 0 1-4 4H5.999a4 4 0 0 1-4-4a2 2 0 0 1 2-2m6 6v1c0 .465 0 .697.05.888a1.5 1.5 0 0 0 1.061 1.06c.191.052.424.052.889.052s.697 0 .888-.051a1.5 1.5 0 0 0 1.06-1.06c.052-.191.052-.424.052-.889v-1"/></g>',
    building: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linejoin="round" d="m16 10l2.15.645c1.373.412 2.06.618 2.455 1.15c.395.53.395 1.248.395 2.681V22"/><path stroke-linecap="round" stroke-linejoin="round" d="M8 9h3m-3 4h3"/><path stroke-linejoin="round" d="M12 22v-3c0-.943 0-1.414-.293-1.707S10.943 17 10 17H9c-.943 0-1.414 0-1.707.293S7 18.057 7 19v3"/><path stroke-linecap="round" d="M2 22h20"/><path stroke-linecap="round" stroke-linejoin="round" d="M3 22V6.717c0-2.51 0-3.766.791-4.389s1.956-.284 4.287.392l5 1.451c1.406.408 2.109.612 2.515 1.169C16 5.896 16 6.653 16 8.169V22"/></g>',
    compass: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M10 10L5 22m9-12l5 12M12 4V2"/><circle cx="12" cy="7" r="3"/><path stroke-linecap="round" d="M3 13c1.99 3.024 5.28 5 9 5s7.01-1.976 9-5"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 17v2"/></g>',
    cal: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M16 2v4M8 2v4m5-2h-2C7.229 4 5.343 4 4.172 5.172S3 8.229 3 12v2c0 3.771 0 5.657 1.172 6.828S7.229 22 11 22h2c3.771 0 5.657 0 6.828-1.172S21 17.771 21 14v-2c0-3.771 0-5.657-1.172-6.828S16.771 4 13 4M3 10h18"/><path d="M12.126 14H12m.125 4H12m-4.376-4H7.5m.125 4H7.5m9.125-4H16.5m-4.25 0a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m0 4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m-4.5-4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m0 4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0m9-4a.25.25 0 1 1-.5 0a.25.25 0 0 1 .5 0"/></g>',
    check: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10s10-4.477 10-10Z"/><path stroke-linecap="round" stroke-linejoin="round" d="m8 12.5l2.5 2.5L16 9"/></g>',
    badge: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18.99 19H19m-.01 0c-.622.617-1.75.464-2.542.464c-.972 0-1.44.19-2.133.883C13.725 20.937 12.934 22 12 22s-1.725-1.063-2.315-1.653c-.694-.693-1.162-.883-2.133-.883c-.791 0-1.92.154-2.543-.464c-.627-.622-.473-1.756-.473-2.552c0-1.007-.22-1.47-.937-2.186C2.533 13.196 2 12.662 2 12s.533-1.196 1.6-2.262c.64-.64.936-1.274.936-2.186c0-.791-.154-1.92.464-2.543c.622-.627 1.756-.473 2.552-.473c.912 0 1.546-.297 2.186-.937C10.804 2.533 11.338 2 12 2s1.196.533 2.262 1.6c.64.64 1.274.936 2.186.936c.791 0 1.92-.154 2.543.464c.627.622.473 1.756.473 2.552c0 1.007.22 1.47.937 2.186C21.467 10.804 22 11.338 22 12s-.533 1.196-1.6 2.262c-.716.717-.936 1.18-.936 2.186c0 .796.154 1.93-.473 2.552Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.893s1.2.652 1.8 1.607c0 0 1.8-3.75 4.2-5"/></g>',
    clock: '<g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l2 2"/></g>',
    chev: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M18 9s-4.419 6-6 6s-6-6-6-6"/>',
    chart: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4 15v4m8-10v10m10 3H2m18-9v6"/><path d="M5.6 8.8a2 2 0 1 0-3.2 2.4a2 2 0 0 0 3.2-2.4Zm0 0l4.8-3.6m3.39-.305a2 2 0 1 0-3.578-1.79a2 2 0 0 0 3.577 1.79Zm0 0l4.42 2.21m0 0a2 2 0 1 0 3.578 1.79a2 2 0 0 0-3.577-1.79Z"/></g>',
    file: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7h8m-8 4h4m1 10.5V21c0-2.828 0-4.243.879-5.121C14.757 15 16.172 15 19 15h.5m.5-1.657V10c0-3.771 0-5.657-1.172-6.828S15.771 2 12 2S6.343 2 5.172 3.172S4 6.229 4 10v4.544c0 3.245 0 4.868.886 5.967a4 4 0 0 0 .603.603C6.59 22 8.211 22 11.456 22c.705 0 1.058 0 1.381-.114q.1-.036.197-.082c.31-.148.559-.397 1.058-.896l4.736-4.736c.579-.578.867-.867 1.02-1.235c.152-.368.152-.776.152-1.594"/>',
    mail: '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="m21.5 8l-7.448 3.56a5 5 0 0 1-4.104 0L2.5 8"/><path d="M9 4h6c3.3 0 4.95 0 5.975 1.025S22 7.7 22 11v2c0 3.3 0 4.95-1.025 5.975S18.3 20 15 20H9c-3.3 0-4.95 0-5.975-1.025S2 16.3 2 13v-2c0-3.3 0-4.95 1.025-5.975S5.7 4 9 4"/></g>',
    globe: '<g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path stroke-linejoin="round" d="M8 12c0 6 4 10 4 10s4-4 4-10s-4-10-4-10s-4 4-4 10Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 15H3m18-6H3"/></g>',
    heart: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M2 8.694c0 4.34 5.59 9.164 8.41 11.274c.95.71 2.23.71 3.18 0C16.41 17.858 22 13.035 22 8.694C22 5.826 19.895 3.5 17 3.5c-1.5 0-3 .5-5 2.5c-2-2-3.5-2.5-5-2.5c-2.895 0-5 2.326-5 5.194"/>',
    dl: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 17c0 .93 0 1.395.102 1.777a3 3 0 0 0 2.121 2.121C5.605 21 6.07 21 7 21h10c.93 0 1.395 0 1.776-.102a3 3 0 0 0 2.122-2.121C21 18.395 21 17.93 21 17m-4.5-5.5S13.186 16 12 16s-4.5-4.5-4.5-4.5M12 15V3"/>',
    bell: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15.5 18a3.5 3.5 0 1 1-7 0m10.731 0H4.77a1.769 1.769 0 0 1-1.25-3.02l.602-.603A3 3 0 0 0 5 12.256V9.5a7 7 0 0 1 14 0v2.756a3 3 0 0 0 .879 2.121l.603.603a1.77 1.77 0 0 1-1.25 3.02"/>',
    mark: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.5 18.212V8.235c0-2.703 0-4.055.824-4.895s2.15-.84 4.801-.84h3.75c2.652 0 3.977 0 4.801.84s.824 2.192.824 4.895v9.977c0 1.915 0 2.873-.601 3.196c-.602.322-1.376-.22-2.924-1.306l-1.85-1.297c-1.029-.72-1.543-1.081-2.125-1.081s-1.096.36-2.124 1.081l-1.851 1.297C6.477 21.187 5.703 21.73 5.1 21.408c-.601-.323-.601-1.28-.601-3.196"/>',
    send: '<g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21.048 3.053C18.87.707 2.486 6.453 2.5 8.55c.015 2.379 6.398 3.11 8.167 3.607c1.064.299 1.349.604 1.594 1.72c1.111 5.052 1.67 7.566 2.94 7.622c2.027.09 7.972-16.158 5.847-18.447Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M11.5 12.5L15 9"/></g>',
    plus: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12.001 4.001v16m8-8h-16"/>'
  };
  window.icon = function (n, c) { return '<svg class="ic ' + (c || '') + '" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">';
  for (var k in P) s += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + '</symbol>';
  document.body.insertAdjacentHTML('afterbegin', s + '</svg>');

  document.documentElement.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* icônes automatiques : secteurs, liens fléchés, états */
  var sec = { 'santé': 'health', 'éducation': 'book', 'environnement': 'leaf', 'agriculture': 'sprout', 'emploi': 'work', 'protection': 'shield', 'gouvernance': 'landmark', 'genre': 'users', 'paix': 'globe', 'eau et hygiène': 'drop', 'humanitaire': 'heart', 'citoyenneté': 'landmark', 'droits des femmes': 'users' };
  document.querySelectorAll('.tag').forEach(function (t) { var i = sec[t.textContent.trim().toLowerCase()]; if (i && !t.querySelector('.ic')) t.insertAdjacentHTML('afterbegin', icon(i, 'sm')); });
  document.querySelectorAll('.link').forEach(function (a) { var x = a.textContent; if (/→\s*$/.test(x) && !a.querySelector('.ic')) { a.textContent = x.replace(/\s*→\s*$/, ''); a.insertAdjacentHTML('beforeend', icon('arrow', 'sm')); } });
  document.querySelectorAll('.done').forEach(function (d) { if (!d.querySelector('.ic')) d.insertAdjacentHTML('afterbegin', icon('check', 'sm')); });
  document.querySelectorAll('.crumb a').forEach(function (a) { a.textContent = a.textContent.replace(/^←\s*/, ''); a.insertAdjacentHTML('afterbegin', icon('arrow', 'sm back')); });

  /* en-tête : ombre au défilement */
  var h = document.querySelector('header');
  if (h) { var f = function () { h.classList.toggle('sc', scrollY > 8); }; f(); addEventListener('scroll', f, { passive: true }); }

  /* apparition au défilement */
  var sel = '.rv, .tri .card, .vs-r, .pcard, .acard, .plan, .head, .sec, .figs > div, .path, .steps .card, .ap, .org, .faq details, .cta, .stats > div, .list .card, .fiche .card, .flow > *';
  var els = document.querySelectorAll(sel);
  var seen = function (e) { e.classList.add('in'); setTimeout(function () { e.classList.remove('rv', 'in'); e.style.removeProperty('--d'); }, 1000); };
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.remove('rv'); }); }
  else {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { seen(x.target); io.unobserve(x.target); } }); }, { threshold: .12 });
    els.forEach(function (e, i) { if (!e.classList.contains('rv')) e.classList.add('rv'); var sib = Array.prototype.indexOf.call(e.parentNode.children, e); e.style.setProperty('--d', Math.min(sib, 5) * 70 + 'ms'); io.observe(e); });
  }

  /* compteurs */
  document.querySelectorAll('[data-count]').forEach(function (e) {
    var n = +e.dataset.count; if (reduce) return;
    var go = function () { var t0 = performance.now(); (function step(t) { var p = Math.min(1, (t - t0) / 1300), v = Math.round(n * (1 - Math.pow(1 - p, 3))); e.textContent = v.toLocaleString('fr-FR'); if (p < 1) requestAnimationFrame(step); })(t0); };
    if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { go(); o.disconnect(); } }, { threshold: .4 }); o.observe(e); } else go();
  });
})();
/* pages intérieures : icônes sur les titres de blocs et les boutons */
(function () {
  var hm = { 'mission': 'compass', 'projets': 'file', 'identité légale': 'badge', 'contacter': 'mail', 'vous travaillez': 'badge', 'appels': 'cal' };
  document.querySelectorAll('.card h2').forEach(function (h) { var t = h.textContent.trim().toLowerCase(); for (var k in hm) if (t.indexOf(k) === 0 && !h.querySelector('.ic')) { h.insertAdjacentHTML('afterbegin', icon(hm[k], 'sm')); break; } });
  var bm = { 'envoyer': 'send', 'garder': 'mark', "c'est mon": 'badge', 'comparer': 'layers', 'chercher': 'search', 'continuer': 'arrow', 'retour': 'arrow', 'créer': 'arrow', 'demander': 'arrow', 'postuler': 'up' };
  document.querySelectorAll('.btn:not(:has(.ic))').forEach(function (b) { var t = b.textContent.trim().toLowerCase(); for (var k in bm) if (t.indexOf(k) === 0) { b.insertAdjacentHTML(k === 'garder' ? 'afterbegin' : 'beforeend', icon(bm[k])); if (k === 'garder') b.lastChild; break; } });
})();
/* palette mémorisée (maquette) */
(function () {
  var t = localStorage.getItem('olite-theme'); if (t && t !== 'encre') document.documentElement.setAttribute('data-theme', t);
  var sw = document.getElementById('tsw'); if (!sw) return;
  var set = function (n) { if (n === 'encre') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', n); localStorage.setItem('olite-theme', n); sw.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.t === n); }); };
  sw.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', function () { set(b.dataset.t); }); });
  set(t || 'encre');
})();
/* méthode : étapes et variantes du cadre */
(function () {
  var box = document.getElementById('msteps'); if (!box) return;
  var sec = document.getElementById('methode'), frame = sec.querySelector('.m2-frame');
  var steps = box.querySelectorAll('.ms'), cur = 0, paused = false, shown = false, timer;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function go(i) {
    cur = i;
    steps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
    sec.querySelectorAll('.mpanel').forEach(function (p) { p.classList.toggle('on', +p.dataset.i === i); });
    document.getElementById('mnum').textContent = '0' + (i + 1);
    document.getElementById('mname').textContent = steps[i].querySelector('h3').textContent;
  }
  function loop() { clearInterval(timer); if (!reduce) timer = setInterval(function () { if (!paused && shown) go((cur + 1) % steps.length); }, 4500); }
  steps.forEach(function (s, k) { s.addEventListener('click', function () { go(k); loop(); }); });
  var grid = sec.querySelector('.m2-grid');
  grid.addEventListener('mouseenter', function () { paused = true; }); grid.addEventListener('mouseleave', function () { paused = false; });
  var btns = sec.querySelectorAll('.vsw button');
  function variant(v) { frame.dataset.v = v; btns.forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); }); localStorage.setItem('olite-cadre', v); }
  btns.forEach(function (b) { b.addEventListener('click', function () { variant(b.dataset.v); }); });
  variant(localStorage.getItem('olite-cadre') || 'photo');
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { shown = en[0].isIntersecting; }, { threshold: .3 }).observe(sec); else shown = true;
  loop();
})();

/* répertoire : filtres déroulants (maquette : les résultats ne sont pas recalculés) */
(function () {
  var bar = document.querySelector('.fbar'); if (!bar) return;
  var dds = bar.querySelectorAll('.dd'), chips = document.getElementById('fchips'), open = bar.querySelector('.f-open');
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  function val(d) { var c = d.querySelector('input:checked'); return c ? c.value : ''; }
  function refresh() {
    var n = 0; chips.innerHTML = '';
    var pays = val(bar.querySelector('[data-k=pays]'));
    var z = bar.querySelector('[data-k=zone]'), other = pays !== 'Mali';
    z.querySelector('.list-o').hidden = other; z.querySelector('.dd-none').hidden = !other; z.querySelector('.dd-q').hidden = other;
    if (other) z.querySelector('input[value=""]').checked = true;
    dds.forEach(function (d) {
      var v = val(d); d.querySelector('summary b').textContent = v || d.dataset.all; d.classList.toggle('set', !!v);
      if (!v) return; n++;
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = v + '  ✕'; b.setAttribute('aria-label', 'Retirer le filtre ' + v);
      b.addEventListener('click', function () { d.querySelector('input[value=""]').checked = true; refresh(); });
      chips.appendChild(b);
    });
    if (n) { var r = document.createElement('button'); r.type = 'button'; r.className = 'f-reset'; r.textContent = 'Tout effacer';
      r.addEventListener('click', function () { dds.forEach(function (d) { d.querySelector('input[value=""]').checked = true; }); refresh(); }); chips.appendChild(r); }
    document.getElementById('fn').textContent = n;
  }
  function sheet(on) { bar.classList.toggle('open', on); open.setAttribute('aria-expanded', on); document.body.classList.toggle('locked', on); }
  open.addEventListener('click', function () { sheet(true); });
  bar.querySelector('.f-close').addEventListener('click', function () { sheet(false); });
  bar.querySelector('.f-apply').addEventListener('click', function () { sheet(false); });
  dds.forEach(function (d) {
    d.addEventListener('toggle', function () { if (d.open) dds.forEach(function (o) { if (o !== d) o.open = false; }); });
    d.addEventListener('change', function () { refresh(); d.open = false; });
    var q = d.querySelector('.dd-q');
    if (q) q.addEventListener('input', function () { var t = norm(q.value); d.querySelectorAll('.list-o label').forEach(function (l) { l.hidden = norm(l.textContent).indexOf(t) < 0; }); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.dd') && !e.target.closest('.chip')) dds.forEach(function (d) { d.open = false; }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dds.forEach(function (d) { d.open = false; }); sheet(false); } });
  refresh();
})();
