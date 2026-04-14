const proForm = document.getElementById('proForm');
const submitBtn = document.getElementById('submitBtn');
const statusDiv = document.getElementById('status');

proForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;
    const inputs = proForm.querySelectorAll('input, select');

    // 1. Validasi
    inputs.forEach(input => {
        input.classList.remove('shake');
        if (!input.value) {
            isValid = false;
            input.classList.add('shake');
        }
    });

    if (!isValid) return;

    // 2. Loading State
    submitBtn.disabled = true;
    submitBtn.innerHTML = `Mengirim... <i class="fas fa-spinner fa-spin"></i>`;

    // 3. Kirim via FormSubmit AJAX
    const formData = new FormData(proForm);
    const data = Object.fromEntries(formData.entries());

    fetch(proForm.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (response.ok) {
            // EFEK CONFETTI (PERAYAAN)
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#6366f1', '#a855f7', '#ffffff']
            });

            statusDiv.innerHTML = "🎉 Pendaftaran Berhasil! Cek email kamu.";
            statusDiv.className = "success-msg";
            proForm.reset();
        } else {
            statusDiv.innerHTML = "Terjadi kesalahan. Coba lagi.";
            statusDiv.className = "error-msg";
        }
    })
    .catch(() => {
        statusDiv.innerHTML = "Koneksi bermasalah.";
        statusDiv.className = "error-msg";
    })
    .finally(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Daftar Sekarang <i class="fas fa-arrow-right"></i>`;
    });
});