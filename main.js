// Joe Freedman portfolio — static site behavior (GitHub Pages mirror)
(function () {
    'use strict';

    // ---------- filmstrip center focus ----------
    var stripEl = document.querySelector('.mn-strip');
    if (stripEl) {
        var stItems = [].slice.call(stripEl.querySelectorAll('.mn-st-item'));
        stItems.forEach(function (i) { i.style.transition = 'none'; i.style.willChange = 'transform, opacity'; });
        var stTicking = false;
        var stripFocus = function () {
            stTicking = false;
            var mid = stripEl.scrollLeft + stripEl.clientWidth / 2;
            stItems.forEach(function (cc) {
                var cMid = cc.offsetLeft + cc.offsetWidth / 2;
                var d = Math.min(1, Math.abs(mid - cMid) / (stripEl.clientWidth * 0.62));
                cc.style.transform = 'scale(' + (1.5 - d * 0.7) + ')';
                cc.style.opacity = String(1 - d * 0.55);
            });
        };
        stripEl.addEventListener('scroll', function () {
            if (!stTicking) { stTicking = true; requestAnimationFrame(stripFocus); }
        }, { passive: true });
        var t = stItems[3];
        if (t) stripEl.scrollLeft = t.offsetLeft + t.offsetWidth / 2 - stripEl.clientWidth / 2;
        stripFocus();
    }

    // ---------- tap-to-open dropdown (touch) ----------
    var navItem = document.querySelector('.mn-nav-item');
    if (navItem) {
        var navLink = navItem.querySelector('a');
        navLink.addEventListener('click', function (e) {
            if (!navItem.classList.contains('mn-open')) {
                e.preventDefault();
                navItem.classList.add('mn-open');
                navLink.setAttribute('aria-expanded', 'true');
            }
        });
        document.addEventListener('click', function (e) {
            if (!navItem.contains(e.target)) navItem.classList.remove('mn-open');
        });
        navItem.querySelectorAll('.mn-drop a').forEach(function (a) {
            a.addEventListener('click', function () { navItem.classList.remove('mn-open'); });
        });
    }

    // ---------- layout toggle ----------
    var layoutBtns = document.querySelectorAll('.mn-layout button');
    layoutBtns.forEach(function (b) {
        b.addEventListener('click', function () {
            var square = b.getAttribute('data-layout') === 'grid';
            layoutBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-layout') === b.getAttribute('data-layout'))); });
            document.querySelectorAll('.mn-grid').forEach(function (g) { g.classList.toggle('mn-grid-square', square); });
        });
    });

    // ---------- mobile menu ----------
    var menuBtn = document.querySelector('.mn-menu-btn');
    var menu = document.querySelector('.mn-menu');
    if (menuBtn && menu) {
        menuBtn.addEventListener('click', function () { menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); });
        menu.querySelector('.mn-menu-x').addEventListener('click', function () { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); });
        menu.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); });
        });
    }

    // ---------- lightbox ----------
    var dlg = document.querySelector('.mn-lightbox');
    if (dlg) {
        var figs = Array.prototype.slice.call(document.querySelectorAll('.mn-grid .mn-ph img'));
        var lbImg = dlg.querySelector('figure img');
        var lbPos = dlg.querySelector('.lb-pos');
        var idx = 0;
        var render = function () {
            var im = figs[idx];
            lbImg.src = im.src;
            lbImg.alt = im.alt;
            lbPos.textContent = (idx + 1) + ' / ' + figs.length;
        };
        var openLb = function (i) { idx = i; render(); dlg.showModal(); };
        var step = function (d) { idx = (idx + d + figs.length) % figs.length; render(); };
        figs.forEach(function (im, i) { im.addEventListener('click', function () { openLb(i); }); });
        dlg.querySelector('.mn-lb-close').addEventListener('click', function () { dlg.close(); });
        dlg.querySelector('.mn-lb-prev').addEventListener('click', function () { step(-1); });
        dlg.querySelector('.mn-lb-next').addEventListener('click', function () { step(1); });
        dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
        dlg.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
            if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
        });
        var touchX = null;
        dlg.addEventListener('touchstart', function (e) { touchX = e.changedTouches[0].clientX; });
        dlg.addEventListener('touchend', function (e) {
            if (touchX === null) return;
            var dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX = null;
        });
    }
})();
