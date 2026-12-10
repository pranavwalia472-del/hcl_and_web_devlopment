// A± and Contrast buttons on every page.
// Why JavaScript: the choice is saved in localStorage so it stays on every page
// and after a reload, and aria-pressed tells screen readers the current state.
(() => {
    const root = document.documentElement;
    const zoomButton = document.getElementById('zoom-toggle');
    const contrastButton = document.getElementById('contrast-toggle');
    let zoomed = false;
    let highContrast = false;

    try {
        const saved = JSON.parse(localStorage.getItem('mediconnect-display'));
        zoomed = saved?.zoomed === true;
        highContrast = saved?.contrast === 'high';
    } catch { /* Storage is optional. */ }

    function render() {
        root.classList.toggle('zoomed', zoomed);
        root.dataset.contrast = highContrast ? 'high' : 'standard';
        zoomButton.setAttribute('aria-pressed', String(zoomed));
        contrastButton.setAttribute('aria-pressed', String(highContrast));
    }

    function save() {
        try {
            localStorage.setItem('mediconnect-display', JSON.stringify({ zoomed, contrast: root.dataset.contrast }));
        } catch { /* The controls still work for this visit. */ }
    }

    zoomButton.addEventListener('click', () => {
        zoomed = !zoomed;
        render();
        save();
    });
    contrastButton.addEventListener('click', () => {
        highContrast = !highContrast;
        render();
        save();
    });
    render();
})();
