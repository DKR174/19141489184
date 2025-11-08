// Interactividad para la carta y páginas relacionadas
(function () {
    // helpers
    function $(id) { return document.getElementById(id); }

    const particlesRoot = $('particles');

    function safeText(el, text) {
        if (!el) return;
        el.textContent = text;
    }

    // Nombre personalizado (guardado en localStorage)
    function ensureName() {
        const nameEl = $('name');
        if (!nameEl) return;
        let n = localStorage.getItem('carta_name');
        if (!n) {
            n = 'Francisca';
            localStorage.setItem('carta_name', n);
        }
        nameEl.textContent = n;
    }

    // Efecto de escritura sencillo
    function typeText(el, text, speed = 30) {
        if (!el) return;
        el.textContent = '';
        let i = 0;
        const interval = setInterval(() => {
            el.textContent += text.charAt(i);
            i++;
            if (i >= text.length) clearInterval(interval);
        }, speed);
        return interval;
    }

    // Crear partículas de corazón
    function burst(x, y, count = 18) {
        if (!particlesRoot) return;
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = 'particle';
            // position relative to stage; ensure numbers
            el.style.left = (x + (Math.random() * 80 - 40)) + 'px';
            el.style.top = y + 'px';
            el.style.color = ['#ff6b81', '#ff8fa3', '#ff4d6d'][Math.floor(Math.random() * 3)];
            el.style.fontSize = (10 + Math.random() * 24) + 'px';
            el.textContent = '❤';
            particlesRoot.appendChild(el);
            const dur = 1500 + Math.random() * 1200;
            el.style.animationDuration = dur + 'ms';
            setTimeout(() => { el.remove(); }, dur + 60);
        }
    }

    // Page-specific inits
    function initIndex() {
        // Animación de corazones al cargar
        setTimeout(() => {
            const card = document.querySelector('.card');
            if (card) {
                const rect = card.getBoundingClientRect();
                burst(rect.left + rect.width / 2, rect.top + 40, 18);
            }
        }, 600);

        // Animación al hacer clic en la carta
        const card = document.querySelector('.card');
        if (card) {
            card.addEventListener('click', (e) => {
                const rect = card.getBoundingClientRect();
                burst(rect.left + rect.width / 2, rect.top + 40, 22);
            });
        }
    }

    function initPoem() {
        ensureName();
        const el = $('poemText');
        if (!el) return;
        const full = el.dataset.full || el.textContent.trim();
        el.textContent = '';
        // graceful replay
        const playBtn = $('playPoem');
        const start = () => typeText(el, full, 28);
        start();
        if (playBtn) playBtn.addEventListener('click', () => {
            el.textContent = '';
            start();
            const r = el.getBoundingClientRect();
            burst(r.left - document.body.getBoundingClientRect().left + r.width / 2, r.top - document.body.getBoundingClientRect().top + 10, 12);
        });
    }

    function initRecuerdos() {
        ensureName();
        // simple click-to-like effect on photo cards
        document.querySelectorAll('.photo-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const r = card.getBoundingClientRect();
                burst(r.left - document.body.getBoundingClientRect().left + r.width / 2, r.top - document.body.getBoundingClientRect().top + 12, 10);
            });
        });
    }

    // initialize by page
    document.addEventListener('DOMContentLoaded', () => {
        const page = document.body.dataset.page || 'index';
        if (page === 'index') initIndex();
        if (page === 'poema') initPoem();
        if (page === 'recuerdos') initRecuerdos();
        if (page === 'carta') {
            // show typed letter if present
            const letter = $('letterText');
            if (letter) {
                const full = letter.dataset.full || letter.textContent.trim();
                letter.textContent = '';
                setTimeout(() => typeText(letter, full, 20), 500);
            }
        }
    });

})();
