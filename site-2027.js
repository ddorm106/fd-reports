/* site-2027.js — Shared month-color theming for fdtraining.org pages (2027 look).
   Mirrors window.cfdMonthColors in index.html: applies last visit's colors from
   localStorage ('cfd_month_colors') immediately before paint, then refreshes from
   /training-2027.json. Department orange (#F26A1B) remains the fallback. */
(function () {
    'use strict';

    function hexRgb(h) {
        var n = parseInt(h.slice(1), 16);
        return ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255);
    }

    function relLum(h) {
        var n = parseInt(h.slice(1), 16);
        var parts = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2];
    }

    function pickOnAccent(hex) {
        var l = relLum(hex);
        var crWhite = 1.05 / (l + 0.05);
        var crDark = (l + 0.05) / 0.0529; /* contrast vs #0a0c0f */
        return crWhite >= crDark ? '#ffffff' : '#0a0c0f';
    }

    window.cfdMonthColors = function (c, keep) {
        if (!c || !/^#[0-9a-f]{6}$/i.test(c.a || '')) return;
        var r = document.documentElement.style;
        var hl = /^#[0-9a-f]{6}$/i.test(c.hl || '') ? c.hl : c.a;
        var onAccent = pickOnAccent(c.a);
        var rgbA = hexRgb(c.a);
        r.setProperty('--cfd-red', c.a);
        r.setProperty('--cfd-red-glow', 'rgba(' + rgbA + ',0.30)');
        r.setProperty('--cfd-gold', hl);
        r.setProperty('--cfd-gold-dim', 'rgba(' + hexRgb(hl) + ',0.14)');
        r.setProperty('--cfd-on-accent', onAccent);
        r.setProperty('--cfd-accent-soft', 'rgba(' + rgbA + ',0.16)');
        r.setProperty('--cfd-accent-ring', 'rgba(' + rgbA + ',0.35)');
        if (c.deep && /^#[0-9a-f]{6}$/i.test(c.deep)) r.setProperty('--hd-deep', c.deep);
        if (c.ad && /^#[0-9a-f]{6}$/i.test(c.ad)) r.setProperty('--hd-ad', c.ad);
        if (keep) {
            try {
                localStorage.setItem('cfd_month_colors', JSON.stringify({
                    m: keep,
                    c: { a: c.a, ad: c.ad, deep: c.deep, hl: c.hl }
                }));
            } catch (e) {}
        }
    };

    try {
        var nowSync = new Date();
        var mc = JSON.parse(localStorage.getItem('cfd_month_colors') || 'null');
        var nowM = nowSync.getFullYear() + '-' + (nowSync.getMonth() + 1);
        if (mc && mc.m === nowM) window.cfdMonthColors(mc.c);
    } catch (e) {}

    if (!window.fetch) return;
    fetch('/training-2027.json', { cache: 'no-cache' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
            if (!d || !d.months || !d.months.length) return;
            var now = new Date();
            var today = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
            var m = d.months[0];
            for (var i = 0; i < d.months.length; i++) {
                if (d.months[i].start <= today) m = d.months[i];
            }
            if (today > d.months[d.months.length - 1].due) return;
            window.cfdMonthColors(m.colors, now.getFullYear() + '-' + (now.getMonth() + 1));
        })
        .catch(function () {});
})();
