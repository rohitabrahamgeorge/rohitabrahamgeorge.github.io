/* YouTube: show the thumbnail, load the player only on click.
   Instagram: load the reel embed when it nears the viewport (or its tab opens). */
(function () {
  function ytFrame(id) {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1';
    f.title = 'YouTube video player';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    return f;
  }
  document.querySelectorAll('.yt[data-id]').forEach(function (b) {
    var id = b.dataset.id;
    b.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + id + '/' + (b.classList.contains('short') ? 'hqdefault' : 'maxresdefault') + '.jpg)';
    b.addEventListener('click', function () {
      if (b.querySelector('iframe')) return;
      b.innerHTML = '';
      b.appendChild(ytFrame(id));
    });
  });

  function loadIg(box) {
    if (box.dataset.loaded) return;
    box.dataset.loaded = '1';
    var f = document.createElement('iframe');
    f.src = 'https://www.instagram.com/reel/' + box.dataset.reel + '/embed/';
    f.title = 'Instagram reel';
    f.loading = 'lazy';
    f.scrolling = 'no';
    f.setAttribute('allowtransparency', 'true');
    box.appendChild(f);
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || e.target.closest('[hidden]')) return;
      loadIg(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: '400px' });
  document.querySelectorAll('.ig[data-reel]').forEach(function (b) { io.observe(b); });

  /* Moment tabs */
  document.querySelectorAll('.tabs').forEach(function (tabs) {
    var btns = tabs.querySelectorAll('button');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        btns.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-selected', on);
          var panel = document.getElementById(b.getAttribute('aria-controls'));
          panel.hidden = !on;
          if (on) panel.querySelectorAll('.ig[data-reel]').forEach(loadIg);
        });
      });
    });
  });
})();
