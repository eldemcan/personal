(function () {
  var header = document.querySelector('.site-header');
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('site-menu');

  if (!header || !menuToggle) {
    return;
  }

  function setMenu(open) {
    header.classList.toggle('is-nav-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.textContent = open ? 'Close' : 'Menu';
  }

  menuToggle.addEventListener('click', function () {
    setMenu(!header.classList.contains('is-nav-open'));
  });

  if (mobileNav) {
    mobileNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        setMenu(false);
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('is-nav-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  var navMedia = window.matchMedia ? window.matchMedia('(max-width: 30rem)') : null;
  if (navMedia && navMedia.addEventListener) {
    navMedia.addEventListener('change', function (event) {
      if (!event.matches) {
        setMenu(false);
      }
    });
  }
})();
