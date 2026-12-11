// Events page.
// Why JavaScript: a Register button fills in the event for the user, and the
// form is checked in the browser because there is no server.
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('event-form');
    const select = document.getElementById('e-event');

    document.querySelectorAll('[data-event]').forEach(btn => {
        btn.addEventListener('click', () => {
            select.value = btn.dataset.event;
            select.classList.remove('invalid');
            select.removeAttribute('aria-invalid');
            setTimeout(() => document.getElementById('e-name').focus(), 300);
        });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        let valid = true;
        form.querySelectorAll('[required]').forEach(f => {
            const ok = f.value.trim() !== '' && f.checkValidity();
            f.classList.toggle('invalid', !ok);
            if (ok) f.removeAttribute('aria-invalid'); else f.setAttribute('aria-invalid', 'true');
            if (!ok) valid = false;
        });
        if (!valid) {
            showToast('Please choose an event and enter a valid name and email.', true);
            form.querySelector('.invalid').focus();
            return;
        }
        const event = select.value;
        form.reset();
        showToast(`You are registered for ${event}. Check your email for details.`);
    });
});
