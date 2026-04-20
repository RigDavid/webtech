document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    const submitBtn = document.getElementById('submitBtn');

    function validate() {
        // Név ellenőrzés (Nincs szám, min 2 szó)
        const nameVal = nameInput.value.trim();
        const nameValid = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ\s]+$/.test(nameVal) && nameVal.split(' ').length >= 2;
        nameInput.style.borderColor = nameValid ? "green" : "red";

        // Email ellenőrzés (Regex)
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value);
        emailInput.style.borderColor = emailValid ? "green" : "red";

        // Üzenet ellenőrzés
        const msgLen = messageInput.value.length;
        charCount.textContent = `${msgLen}/500`;
        const msgValid = msgLen > 0 && msgLen <= 500;

        // Gomb aktiválása
        submitBtn.disabled = !(nameValid && emailValid && msgValid);
    }

    [nameInput, emailInput, messageInput].forEach(el => {
        el.addEventListener('input', validate);
    });
});