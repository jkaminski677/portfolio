// 1. Efekt poświaty (hover glow) podążający za kursorem na kartach Bento
document.querySelectorAll('.bento-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// 2. Animacja Scroll Reveal (Intersection Observer)
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 3. Obsługa Modali
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
}

function closeModalOnBackdrop(event, id) {
    if (event.target.id === id) {
        closeModal(id);
    }
}

// Zamknięcie modala klawiszem Escape
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(m => {
            m.classList.remove('open');
        });
        document.body.style.overflow = '';
    }
});

// 4. Powiadomienie Toast
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-msg').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// 5. Kopiowanie adresu e-mail (kompatybilne z iframe)
function copyEmail() {
    const email = document.getElementById('email-text').textContent;
    const textarea = document.createElement('textarea');
    textarea.value = email;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
        showToast('Adres e-mail skopiowany: ' + email);
    } catch (err) {
        showToast('Nie udało się skopiować adresu.');
    }
    document.body.removeChild(textarea);
}

// 6. Obsługa formularza kontaktowego (symulacja wysyłki)
function handleFormSubmit(e) {
    e.preventDefault();
    showToast('Dzięki za wiadomość! Formularz działa poprawnie.');
    e.target.reset();
}

// 7. obsłua roku
document.getElementById("copyright-year").textContent = new Date().getFullYear();