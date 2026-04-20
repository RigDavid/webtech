document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const eventContainer = document.getElementById('eventContainer');
    const cards = Array.from(document.querySelectorAll('.event-card'));
    const noResults = document.getElementById('noResults');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');

    // --- 1. ÉLŐ KERESÉS ---
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        let hasMatch = false;

        cards.forEach(card => {
            const title = card.querySelector('h2').textContent.toLowerCase();
            if (title.includes(query)) {
                card.style.display = "block";
                hasMatch = true;
            } else {
                card.style.display = "none";
            }
        });

        noResults.style.display = hasMatch ? "none" : "block";
    });

    // --- 2. KATEGÓRIA SZŰRÉS ---
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-cat');
            
            cards.forEach(card => {
                card.style.display = "block"; // Alaphelyzetbe állítás
                if (category !== 'all' && !card.classList.contains(category)) {
                    card.style.display = "none";
                }
            });
        });
    });

    // --- 3. RENDEZÉS (Sorting) ---
    sortSelect.addEventListener('change', () => {
        const mode = sortSelect.value;
        const sortedCards = [...cards];

        if (mode === 'name') {
            sortedCards.sort((a, b) => {
                return a.querySelector('h2').textContent.localeCompare(b.querySelector('h2').textContent);
            });
        } else if (mode === 'date') {
            sortedCards.sort((a, b) => {
                return new Date(a.dataset.date) - new Date(b.dataset.date);
            });
        }

        // Újrarendezés a DOM-ban
        sortedCards.forEach(card => eventContainer.appendChild(card));
    });

    // --- 4. VISSZASZÁMLÁLÓ ---
    const countdownTarget = new Date("2026-07-15T20:00:00").getTime();
    const timerDisplay = document.getElementById('countdown-timer');

    const timerInterval = setInterval(() => {
        const now = new Date().getTime();
        const diff = countdownTarget - now;

        if (diff <= 0) {
            clearInterval(timerInterval);
            timerDisplay.innerHTML = "<b>Az esemény elkezdődött!</b>";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        timerDisplay.innerHTML = `Következő eseményig: ${days} nap ${hours} óra ${minutes} perc ${seconds} mp`;
    }, 1000);
});