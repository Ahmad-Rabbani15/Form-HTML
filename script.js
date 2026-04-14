const form = document.getElementById('mainForm');
const btn = document.getElementById('btnSubmit');
const statusBox = document.getElementById('statusMessage');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    let isAllValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

    // 1. Validasi manual semua field
    inputs.forEach(input => {
        const group = input.parentElement;
        if (input.value.trim() === "") {
            group.classList.add('invalid');
            isAllValid = false;
        } else {
            group.classList.remove('invalid');
        }

        // Cek format email khusus
        if (input.type === 'email' && input.value !== "") {
            const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!pattern.test(input.value)) {
                group.classList.add('invalid');
                isAllValid = false;
            }
        }
    });

    if (!isAllValid) {
        showStatus("Harap lengkapi formulir dengan benar!", "error");
        return;
    }

    // 2. Jika valid, kirim data via AJAX
    btn.disabled = true;
    btn.innerText = "Mengirim...";

    const formData = new FormData(form);
    const dataObj = Object.fromEntries(formData.entries());

    fetch(form.action, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify(dataObj)
    })
    .then(async (response) => {
        if (response.ok) {
            showStatus("🎉 Pendaftaran Berhasil Terkirim!", "success");
            form.reset();
        } else {
            const errorData = await response.json();
            showStatus("Gagal: " + errorData.message, "error");
        }
    })
    .catch(() => {
        showStatus("Terjadi kesalahan koneksi.", "error");
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerText = "Daftar Sekarang";
    });
});

function showStatus(msg, type) {
    statusBox.innerText = msg;
    statusBox.className = `status-box status-${type}`;
}