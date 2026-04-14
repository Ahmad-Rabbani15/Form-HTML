const form = document.getElementById('registrationForm');
const btn = document.getElementById('btnSubmit');
const statusBox = document.getElementById('statusMessage');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;
    const requiredInputs = form.querySelectorAll('input[required], select[required]');

    // Reset error UI
    requiredInputs.forEach(input => input.parentElement.classList.remove('invalid'));

    // Validasi input kosong
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            input.parentElement.classList.add('invalid');
            isValid = false;
        }
    });

    if (!isValid) {
        showStatus("Mohon lengkapi semua data yang bertanda bintang.", "error");
        return;
    }

    // Kirim Data via AJAX
    btn.disabled = true;
    btn.innerText = "Memproses...";

    const formData = new FormData(form);
    const object = Object.fromEntries(formData.entries());

    fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(object)
    })
    .then(async (res) => {
        if (res.ok) {
            showStatus("Sukses! Data pendaftaran Anda sudah kami terima.", "success");
            form.reset();
        } else {
            showStatus("Gagal mengirim. Silakan coba lagi.", "error");
        }
    })
    .catch(() => showStatus("Koneksi terputus.", "error"))
    .finally(() => {
        btn.disabled = false;
        btn.innerText = "Konfirmasi Pendaftaran";
    });
});

function showStatus(msg, type) {
    statusBox.innerText = msg;
    statusBox.className = `status-box ${type}`;
}