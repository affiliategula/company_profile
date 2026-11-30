// =========================================================
// Samvara Software House - Interaktivitas (Fase 3: JavaScript)
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initPortfolioFilter();
  initContactForm();
  initFooterYear();
});

/**
 * Mengatur buka/tutup menu navigasi pada tampilan mobile.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (!menuToggle || !primaryNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Tutup menu otomatis saat salah satu tautan navigasi diklik
  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Menyaring kartu portofolio berdasarkan kategori (Semua, Web, Mobile, Cloud).
 */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  if (!filterButtons.length || !portfolioItems.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter || "all";

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      portfolioItems.forEach((item) => {
        const category = item.dataset.category;
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        item.hidden = !shouldShow;
      });
    });
  });
}

/**
 * Menangani pengiriman formulir kontak dan menampilkan status konfirmasi.
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const serviceSelect = form.service;
    const serviceLabel = serviceSelect.options[serviceSelect.selectedIndex]?.text || "";
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Mohon lengkapi nama, email, dan detail proyek Anda.";
      return;
    }

    statusEl.textContent = `Terima kasih, ${name}! Permintaan konsultasi "${serviceLabel}" Anda telah kami terima. Tim Samvara akan menghubungi ${email} segera.`;
    form.reset();
  });
}

/**
 * Memperbarui tahun hak cipta di footer secara otomatis.
 */
function initFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

