// script.js - menangani: nama dinamis, validasi form, tampilan hasil, toggle menu, dark mode, reset nama, scroll top


// 1) Set tahun di footer
document.addEventListener('DOMContentLoaded', function () {

  const y = new Date().getFullYear();
  const yEls = document.querySelectorAll('#year, #year-profile');
  yEls.forEach(e => { if (e) e.textContent = y });


  // 2) Nama dinamis: cek localStorage, jika tidak ada, minta input
  const nameKey = 'visitor_name_example';
  let name = localStorage.getItem(nameKey);

  if (!name) {
    name = prompt('Masukkan nama Anda untuk menyapa (opsional):', '') || 'Nama';
    localStorage.setItem(nameKey, name);
  }

  const placeholder = document.getElementById('username-placeholder');
  if (placeholder) placeholder.textContent = name;


  // 3) Form handling (validasi sederhana)
  const form = document.getElementById('contact-form');
  const result = document.getElementById('form-result');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      const errors = [];
      if (name.length < 2) errors.push('Nama minimal 2 karakter.');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.push('Email tidak valid.');
      if (message.length < 5) errors.push('Pesan minimal 5 karakter.');

      if (errors.length) {
        result.innerHTML = `<strong>Terjadi kesalahan:</strong>
          <ul>${errors.map(x => `<li>${x}</li>`).join('')}</ul>`;
        result.style.border = '1px solid #fde68a';
      } else {
        result.innerHTML = `
          <strong>Pesan terkirim!</strong>
          <p><strong>Nama:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Pesan:</strong> ${escapeHtml(message)}</p>
        `;
        result.style.border = '1px solid #bbf7d0';
        form.reset();
      }
    });
  }


  // 4) Toggle menu mobile
  const btn = document.querySelector('.menu-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      const nav = document.querySelector('.nav-links');
      if (nav) {
        nav.classList.toggle('active');
      }
    });
  }


  // 5) Reset Nama / Logout
  const resetBtn = document.getElementById('reset-name');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      localStorage.removeItem('visitor_name_example');
      alert('Nama berhasil direset. Muat ulang halaman.');
      location.reload();
    });
  }


  // 6) Dark Mode Toggle
  const darkToggle = document.getElementById('dark-toggle');
  const body = document.body;

  const savedTheme = localStorage.getItem('theme-mode');
  if (savedTheme === 'dark') {
    body.classList.add('dark');
  }

  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      body.classList.toggle('dark');

      if (body.classList.contains('dark')) {
        localStorage.setItem('theme-mode', 'dark');
      } else {
        localStorage.setItem('theme-mode', 'light');
      }
    });
  }


  // 7) Tombol Scroll to Top
  const topBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      if (topBtn) topBtn.classList.add('show');
    } else {
      if (topBtn) topBtn.classList.remove('show');
    }
  });

  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

}); // END DOMContentLoaded


// Helper untuk menghindari XSS
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
