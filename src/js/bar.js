/**
 * /bar — gate de senha (client-side) + filtro de drinks.
 *
 * NOTA: o gate é client-side. Ele esconde o menu visualmente, mas o
 * conteúdo trafega no HTML e pode ser lido por quem abrir o código-fonte.
 * Para bloqueio real, usar proteção no servidor (ex.: Netlify password
 * protection / Basic Auth / edge function).
 */
(function () {
    'use strict';

    var PASSWORD = '404';
    var KEY = 'bar-unlocked';

    var gate    = document.getElementById('gate');
    var form    = document.getElementById('gateForm');
    var input   = document.getElementById('gatePass');
    var errorEl = document.getElementById('gateError');

    function unlock() {
        try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
        if (gate) gate.hidden = true;
        document.body.classList.remove('gate-open');
    }

    function isUnlocked() {
        try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; }
    }

    if (isUnlocked()) {
        unlock();
    } else {
        document.body.classList.add('gate-open');
        if (input) { try { input.focus(); } catch (e) {} }
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var value = (input && input.value ? input.value : '').trim();
            if (value === PASSWORD) {
                if (errorEl) errorEl.textContent = '';
                unlock();
            } else {
                if (errorEl) errorEl.textContent = '// 401 Unauthorized — senha incorreta';
                if (input) { input.value = ''; input.focus(); }
            }
        });
    }

    /* ---- filtro de drinks ---- */
    var chips = Array.prototype.slice.call(document.querySelectorAll('.bar-chip'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.bar-drink'));
    var count = document.getElementById('barCount');

    function applyFilter(filter) {
        var n = 0;
        cards.forEach(function (c) {
            var show = filter === 'all' || c.getAttribute('data-cat') === filter;
            c.hidden = !show;
            if (show) n++;
        });
        chips.forEach(function (ch) {
            ch.setAttribute('aria-pressed', ch.getAttribute('data-filter') === filter ? 'true' : 'false');
        });
        if (count) count.textContent = '// ' + n + ' servindo';
    }

    chips.forEach(function (ch) {
        ch.addEventListener('click', function () { applyFilter(ch.getAttribute('data-filter')); });
    });

    /* ---- ano do rodapé (reaproveita o padrão do site) ---- */
    var year = document.getElementById('footerYear');
    if (year) year.textContent = new Date().getFullYear();
})();
