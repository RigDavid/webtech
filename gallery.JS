document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('gallerySearch');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const bigImage = document.getElementById('bigImage');
    const closeBtn = document.querySelector('.close-lightbox');
    const captionText = document.getElementById('caption');

    // --- 1. Keresés funkció (Figcaption alapján) ---
    searchInput.addEventListener('input', () => {
        const filter = searchInput.value.toLowerCase().trim();

        galleryItems.forEach(item => {
            const caption = item.querySelector('figcaption').textContent.toLowerCase();
            if (caption.includes(filter)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });

    // --- 2. Lightbox (Képnézegető) funkció ---
    galleryItems.forEach(item => {
        const img = item.querySelector('img');
        const cap = item.querySelector('figcaption');

        img.addEventListener('click', () => {
            lightbox.style.display = "flex";
            bigImage.src = img.src; // Átmásoljuk a kép forrását
            captionText.innerHTML = cap.innerHTML; // Átmásoljuk a feliratot
        });
    });

    // Bezárás az X gombra kattintva
    closeBtn.addEventListener('click', () => {
        lightbox.style.display = "none";
    });

    // Bezárás a sötét háttérre kattintva
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });
});