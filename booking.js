document.addEventListener('DOMContentLoaded', () => {
    // --- Megye select elem feltöltése ---
    const countySelect = document.getElementById('county');

    // Csak akkor töltjük fel, ha létezik a select és a megyek.js be van töltve
    if (countySelect && typeof megyek !== 'undefined') {
        // Kitöröljük az alapértelmezett "Válassz" opción kívüli esetleges maradékot
        countySelect.innerHTML = '<option value="">Válassz megyét...</option>';
        
        megyek.forEach(megye => {
            const option = document.createElement('option');
            option.value = megye;
            option.textContent = megye;
            countySelect.appendChild(option);
        });
    }

    // --- 1. Dinamikus árfolyamváltó ---
    const currencySelect = document.getElementById('currency');
    const exchangeRate = 300 + Math.random() * 100; // 1 EUR = 300-400 HUF

    if (currencySelect) {
        currencySelect.addEventListener('change', () => {
            const isHUF = currencySelect.value === 'HUF';
            
            document.querySelectorAll('#priceTable tbody tr').forEach(row => {
                const eurPrice = parseFloat(row.dataset.priceEur);
                const cell = row.querySelector('.price-cell');
                
                if (isHUF) {
                    const hufPrice = (eurPrice * exchangeRate).toLocaleString('hu-HU');
                    cell.textContent = `${hufPrice} Ft`;
                } else {
                    cell.textContent = `${eurPrice} €`;
                }
            });
        });
    }

    // --- 4. & 5. Sor törlése és újraszámozás ---
    const priceTable = document.querySelector('#priceTable');
    if (priceTable) {
        priceTable.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const row = e.target.closest('tr');
                row.remove();
                reindexRows();
            }
        });
    }

    function reindexRows() {
        const rows = document.querySelectorAll('.row-index');
        rows.forEach((td, index) => {
            td.textContent = index + 1;
        });
    }

    // --- Rendszám mező megjelenítése ---
    const carCheck = document.getElementById('carCheck');
    const licensePlateGroup = document.getElementById('licensePlateGroup');
    if (carCheck && licensePlateGroup) {
        carCheck.addEventListener('change', () => {
            licensePlateGroup.style.display = carCheck.checked ? 'block' : 'none';
            document.getElementById('licensePlate').required = carCheck.checked;
        });
    }

    // --- 2. & 3. Jegykalkulátor és Kupon ---
    const ticketSelect = document.getElementById('calcTicketType');
    const ticketCount = document.getElementById('ticketCount');
    const couponInput = document.getElementById('couponCode');
    const totalDisplay = document.getElementById('finalTotal');

    function calculateTotal() {
        if (!ticketSelect || !totalDisplay) return;
        
        let basePrice = parseFloat(ticketSelect.value);
        let count = parseInt(ticketCount.value) || 0;
        let total = basePrice * count;

        if (couponInput && couponInput.value.toUpperCase() === "FREE20") {
            total = total * 0.8;
        }

        totalDisplay.textContent = total.toLocaleString('hu-HU');
    }

    if (ticketSelect && ticketCount) {
        [ticketSelect, ticketCount, couponInput].forEach(el => {
            if (el) el.addEventListener('input', calculateTotal);
        });
    }

    // --- Karakter számláló ---
    const textArea = document.getElementById('specialNeeds');
    const charCountDisplay = document.getElementById('charCount');
    if (textArea && charCountDisplay) {
        textArea.addEventListener('input', () => {
            charCountDisplay.textContent = textArea.value.length;
        });
    }

    // --- Form validáció és elküldés ---
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Foglalás sikeresen elküldve!');
            form.reset();
            if (licensePlateGroup) licensePlateGroup.style.display = 'none';
            calculateTotal();
        });
    }
});