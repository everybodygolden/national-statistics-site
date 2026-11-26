/* Tally UK — hash router, navigation state, phone menu and theme toggle. */
(function () {
  var main = document.getElementById('main');
  var nav = document.getElementById('site-nav');
  var menuBtn = document.getElementById('menu-toggle');

  function notFound() {
    main.innerHTML = '<section class="hero topic-hero"><div class="wrap"><p class="kicker">Page not found</p><h1>We could not find that page</h1>' +
      '<p class="lede">The address may be mistyped. Try the <a href="#/">overview</a> or search every figure on <a href="#/sources">Data &amp; sources</a>.</p></div></section>';
    return 'Page not found';
  }

  function route() {
    var raw = location.hash.replace(/^#\/?/, '');
    var parts = raw.split('#'), path = parts[0].replace(/\/$/, ''), anchor = parts[1];
    Tally.ui.reset();
    var title;
    if (!path) title = Tally.pages.home(main);
    else if (Tally.topics[path]) title = Tally.pages.topic(main, path);
    else if (path === 'regions') title = Tally.pages.regions(main);
    else if (path === 'sources') title = Tally.pages.sources(main);
    else title = notFound();
    document.title = (path ? title + ' — ' : '') + 'Tally UK — the United Kingdom in numbers';

    nav.querySelectorAll('a').forEach(function (a) {
      var on = a.getAttribute('href') === '#/' + path;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    closeMenu();

    var jump = anchor || Tally.pendingJump;
    Tally.pendingJump = null;
    var target = jump && document.getElementById(jump);
    if (target) setTimeout(function () { target.scrollIntoView({ block: 'start' }); }, 30);
    else { window.scrollTo(0, 0); main.focus({ preventScroll: true }); }
  }

  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  document.getElementById('theme-toggle').addEventListener('click', function () {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('tally-theme', root.dataset.theme); } catch (e) { /* storage may be blocked */ }
  });

  window.addEventListener('hashchange', route);
  route();
})();
