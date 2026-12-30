/* ==========================================================================
   GLOBAL LANDERS LLC — Site JavaScript
   Sections: config · nav · reveal · counters · FAQ · portfolio · form · misc
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
     1. CONFIG  —  edit these two values and nothing else
     ---------------------------------------------------------------
     FORM_ENDPOINT: where the contact form posts.
       Default uses FormSubmit (free, no account needed).
       The FIRST time someone submits, FormSubmit emails you a link —
       click it once to activate, and every message after that arrives
       straight in your inbox. See README.md for other options.
     CONTACT_EMAIL: used for the mailto fallback if the network fails.
  --------------------------------------------------------------- */
  var FORM_ENDPOINT = 'https://formsubmit.co/ajax/contactglanders@gmail.com';
  var CONTACT_EMAIL = 'contactglanders@gmail.com';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- 2. HEADER + MOBILE NAV ---------- */
  function initNav() {
    var header = $('.header');
    var burger = $('.burger');
    var menu   = $('.mobile-menu');

    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 40);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (burger && menu) {
      var icon = $('i', burger);
      var setOpen = function (open) {
        menu.classList.toggle('open', open);
        document.body.style.overflow = open ? 'hidden' : '';
        burger.setAttribute('aria-expanded', String(open));
        if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      };
      burger.addEventListener('click', function () {
        setOpen(!menu.classList.contains('open'));
      });
      $$('a', menu).forEach(function (a) {
        a.addEventListener('click', function () { setOpen(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('open')) setOpen(false);
      });
    }
  }

  /* ---------- 3. SCROLL REVEAL ---------- */
  function initReveal() {
    var items = $$('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. ANIMATED COUNTERS ---------- */
  function initCounters() {
    var nums = $$('[data-count]');
    if (!nums.length || !('IntersectionObserver' in window)) {
      nums.forEach(function (el) {
        el.textContent = (el.dataset.prefix || '') + el.dataset.count + (el.dataset.suffix || '');
      });
      return;
    }
    var run = function (el) {
      var target = parseFloat(el.dataset.count);
      var pre    = el.dataset.prefix || '';
      var suf    = el.dataset.suffix || '';
      var dur    = 1500;
      var start  = null;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = target % 1 === 0
          ? Math.round(target * eased)
          : (target * eased).toFixed(1);
        el.textContent = pre + val + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 5. FAQ ACCORDION ---------- */
  function initFaq() {
    $$('.faq-item').forEach(function (item) {
      var q = $('.faq-q', item);
      var a = $('.faq-a', item);
      if (!q || !a) return;
      q.setAttribute('aria-expanded', 'false');
      q.addEventListener('click', function () {
        var open = item.classList.contains('open');
        // close siblings in the same group
        var group = item.parentElement;
        $$('.faq-item.open', group).forEach(function (other) {
          if (other !== item) {
            other.classList.remove('open');
            $('.faq-a', other).style.maxHeight = null;
            $('.faq-q', other).setAttribute('aria-expanded', 'false');
          }
        });
        item.classList.toggle('open', !open);
        q.setAttribute('aria-expanded', String(!open));
        a.style.maxHeight = open ? null : a.scrollHeight + 'px';
      });
    });
    // keep open panels correct on resize
    window.addEventListener('resize', function () {
      $$('.faq-item.open').forEach(function (item) {
        var a = $('.faq-a', item);
        if (a) a.style.maxHeight = a.scrollHeight + 'px';
      });
    });
  }

  /* ---------- 6. PORTFOLIO FILTER ---------- */
  function initPortfolio() {
    var filters = $$('.pf-filter');
    var cards   = $$('.pf-card');
    var countEl = $('#pfCount');
    if (!filters.length || !cards.length) return;

    var apply = function (cat) {
      var shown = 0;
      cards.forEach(function (card) {
        var cats = (card.dataset.cat || '').split(' ');
        var show = cat === 'all' || cats.indexOf(cat) > -1;
        card.classList.toggle('pf-hidden', !show);
        if (show) shown++;
      });
      if (countEl) {
        countEl.textContent = 'Showing ' + shown + ' of ' + cards.length + ' projects';
      }
    };

    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filters.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        apply(btn.dataset.filter);
      });
    });
    apply('all');
  }

  /* ---------- 7. CONTACT FORM ---------- */
  function initForm() {
    var form = $('#contactForm');
    if (!form) return;

    var okBox  = $('#formOk');
    var errBox = $('#formErr');
    var btn    = $('#formSubmit');
    var btnTxt = btn ? btn.innerHTML : '';

    var emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

    var setErr = function (field, msg) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.add('invalid');
      var e = $('.err', wrap);
      if (e && msg) e.textContent = msg;
    };
    var clearErr = function (field) {
      var wrap = field.closest('.field');
      if (wrap) wrap.classList.remove('invalid');
    };

    // live clearing
    $$('input, textarea, select', form).forEach(function (f) {
      f.addEventListener('input', function () { clearErr(f); });
      f.addEventListener('change', function () { clearErr(f); });
    });

    var validate = function () {
      var ok = true;
      var first = null;
      $$('[required]', form).forEach(function (f) {
        var v = (f.value || '').trim();
        var bad = false;
        if (!v) bad = true;
        else if (f.type === 'email' && !emailRe.test(v)) bad = true;
        else if (f.name === 'message' && v.length < 10) bad = true;
        if (bad) {
          setErr(f);
          ok = false;
          if (!first) first = f;
        } else {
          clearErr(f);
        }
      });
      if (first) first.focus();
      return ok;
    };

    var show = function (box) {
      [okBox, errBox].forEach(function (b) { if (b) b.classList.remove('show'); });
      if (box) {
        box.classList.add('show');
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    var loading = function (on) {
      if (!btn) return;
      btn.classList.toggle('is-loading', on);
      btn.disabled = on;
      btn.innerHTML = on
        ? '<i class="fa-solid fa-circle-notch"></i> Sending…'
        : btnTxt;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;

      // honeypot — silently succeed for bots
      var hp = $('input[name="_honey"]', form);
      if (hp && hp.value) { show(okBox); form.reset(); return; }

      loading(true);
      var data = new FormData(form);

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('bad status ' + res.status);
          return res.json().catch(function () { return {}; });
        })
        .then(function () {
          loading(false);
          show(okBox);
          form.reset();
        })
        .catch(function () {
          loading(false);
          // graceful fallback — open the user's mail client, pre-filled
          var name = (data.get('name') || '').toString();
          var msg  = (data.get('message') || '').toString();
          var svc  = (data.get('service') || '').toString();
          var phone = (data.get('phone') || '').toString();
          var body = encodeURIComponent(
            'Name: ' + name +
            '\nEmail: ' + (data.get('email') || '') +
            '\nPhone: ' + phone +
            '\nService: ' + svc +
            '\n\n' + msg
          );
          var subject = encodeURIComponent('Website enquiry from ' + name);
          if (errBox) {
            errBox.innerHTML =
              'We could not send that automatically. ' +
              '<a href="mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + body + '">' +
              'Click here to send it by email instead</a> — your message is already filled in. ' +
              'Or call <a href="tel:+17867411714">+1 786-741-1714</a>.';
          }
          show(errBox);
        });
    });
  }

  /* ---------- 8. BACK TO TOP ---------- */
  function initToTop() {
    var btn = $('.to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('show', window.scrollY > 560);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 9. MISC ---------- */
  function initMisc() {
    // auto year in footers
    $$('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
    // mark current page in nav
    var path = location.pathname.split('/').pop() || 'index.html';
    $$('.nav-links a, .mobile-menu a.m-link').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0];
      if (href && href === path) a.classList.add('active');
    });
    // external links open safely in a new tab
    $$('a[target="_blank"]').forEach(function (a) {
      if (!a.getAttribute('rel')) a.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /* ---------- BOOT ---------- */
  function boot() {
    initNav();
    initReveal();
    initCounters();
    initFaq();
    initPortfolio();
    initForm();
    initToTop();
    initMisc();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
