(function () {
  // ---------- Dummy data ----------
  const users = [
    { email: 'admin@ut.ac.id', password: 'admin123', name: 'Admin UT' },
    { email: 'gachasplash1@gmail.com', password: '123', name: 'User Contoh' }
  ];

  // ---------- Helpers ----------
  const el = (sel) => document.querySelector(sel);

  // ---------- Modal ----------
  function openModal(html) {
    el('#modal').style.display = 'flex';
    el('#modalContent').innerHTML =
      html +
      '<div style="margin-top:1rem"><button onclick="closeModal()" class="btn">Tutup</button></div>';
  }

  function closeModal() {
    el('#modal').style.display = 'none';
  }

  function showAlert(msg) {
    const err = el('#errorMsg');
    if (err) {
      err.textContent = msg;
      err.style.display = 'block';
    } else {
      alert(msg);
    }
  }

  // ---------- Login logic ----------
  const loginForm = el('#loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = el('#email').value.trim();
      const pwd = el('#password').value;

      // Validasi kosong
      if (!email || !pwd) {
        showAlert('Email dan password harus diisi.');
        return;
      }

      // Cek user
      const u = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === pwd
      );

      if (!u) {
        showAlert('Email atau password salah!');
        return;
      }

      // Simpan sesi
      localStorage.setItem(
        'sitta_user',
        JSON.stringify({ email: u.email, name: u.name })
      );
      alert('Login berhasil! Selamat datang, ' + u.name);
      window.location.href = 'dashboard.html';
    });

    // Hilangkan pesan error saat mengetik ulang
    el('#email').addEventListener('input', () => {
      const err = el('#errorMsg');
      if (err) err.style.display = 'none';
    });
    el('#password').addEventListener('input', () => {
      const err = el('#errorMsg');
      if (err) err.style.display = 'none';
    });

    // ---------- Lupa Password ----------
    const btnForgot = el('#btnForgot');
    if (btnForgot) {
      btnForgot.addEventListener('click', () => {
        openModal(`
          <h3>Lupa Password</h3>
          <p>Masukkan email untuk reset (simulasi)</p>
          <input id="modEmail" placeholder="email" style="width:100%;padding:.5rem;margin-top:.5rem;">
          <div style="margin-top:.5rem">
            <button id="sendReset" class="btn">Kirim</button>
          </div>
        `);

        setTimeout(() => {
          const sendBtn = el('#sendReset');
          if (sendBtn) {
            sendBtn.addEventListener('click', () => {
              const email = el('#modEmail').value.trim();
              if (email === '') {
                alert('Harap isi email Anda.');
              } else {
                alert(`Link reset password telah dikirim ke ${email} (simulasi).`);
                closeModal();
              }
            });
          }
        }, 100);
      });
    }
  }
})();
