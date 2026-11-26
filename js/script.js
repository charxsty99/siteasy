/**
 * ==========================================================================
 * Siteasy — Main Interactive Script
 * ==========================================================================
 */

/**
 * KONFIGURASI KONTAK Siteasy
 * --------------------------------------------------------------------------
 * PENTING: Ganti nomor WhatsApp dan alamat email di bawah ini sebelum website
 * dipublikasikan secara online.
 *
 * Format nomor WhatsApp: gunakan kode negara tanpa tanda "+" atau spasi
 * Contoh Indonesia: 6281234567890
 */
const Siteasy_CONFIG = {
  whatsappNumber: '6281234567890', // <-- GANTI DENGAN NOMOR WHATSAPP AKTIF Siteasy
  emailAddress: 'hello@Siteasy.com', // <-- GANTI DENGAN EMAIL AKTIF Siteasy
  messages: {
    start:
      'Halo Siteasy! Saya tertarik untuk mulai membuat website. Boleh konsultasi mengenai kebutuhan proyek saya?',
    general:
      'Halo Siteasy! Saya ingin bertanya mengenai ketersediaan slot dan layanan pembuatan website.'
  }
};

/**
 * Membangun URL WhatsApp resmi (wa.me) dengan pesan ter-encode otomatis
 * @param {string} message - Teks pesan yang akan diisi otomatis di WhatsApp
 * @returns {string} URL WhatsApp lengkap
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = Siteasy_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

/**
 * Menginisialisasi seluruh link WhatsApp & Email berdasarkan Siteasy_CONFIG
 */
function initContactLinks() {
  // 1. Tombol CTA umum & Start a Project
  const intentButtons = document.querySelectorAll('[data-wa-intent]');
  intentButtons.forEach((btn) => {
    const intent = btn.getAttribute('data-wa-intent');
    const text = Siteasy_CONFIG.messages[intent] || Siteasy_CONFIG.messages.start;
    btn.setAttribute('href', buildWhatsAppUrl(text));
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });

  // 2. Tombol pemilihan paket (Basic, Standard, Custom)
  const packageButtons = document.querySelectorAll('[data-wa-package]');
  packageButtons.forEach((btn) => {
    const packageName = btn.getAttribute('data-wa-package');
    const packageMessage = `Halo Siteasy! Saya tertarik dengan paket *${packageName}* untuk pembuatan website saya. Boleh diskusi lebih lanjut mengenai brief dan estimasinya?`;
    btn.setAttribute('href', buildWhatsAppUrl(packageMessage));
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });

  // 3. Sinkronisasi email dari konfigurasi
  const mailtoHref = `mailto:${Siteasy_CONFIG.emailAddress}?subject=${encodeURIComponent(
    'Inquiry Pembuatan Website - Siteasy'
  )}`;

  const emailContactBtn = document.getElementById('emailContactBtn');
  const emailDisplayText = document.getElementById('emailDisplayText');
  const footerEmailLink = document.getElementById('footerEmailLink');

  if (emailContactBtn) {
    emailContactBtn.setAttribute('href', mailtoHref);
  }
  if (emailDisplayText) {
    emailDisplayText.textContent = Siteasy_CONFIG.emailAddress;
  }
  if (footerEmailLink) {
    footerEmailLink.setAttribute('href', mailtoHref);
    footerEmailLink.textContent = Siteasy_CONFIG.emailAddress;
  }
}

/**
 * Mengatur navigasi mobile (hamburger menu) & efek scroll pada navbar
 */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Tutup menu saat link navigasi diklik di layar mobile
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Tutup menu saat klik di luar area navbar
    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Efek bayangan navbar saat halaman di-scroll
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Active link indicator saat scroll melewati section
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${activeId}`;
              link.classList.toggle('is-active', isMatch);
            });
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/**
 * Menginisialisasi accordion interaktif pada bagian FAQ
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answerPanel = item.querySelector('.faq-answer');

    if (!questionBtn || !answerPanel) return;

    questionBtn.addEventListener('click', () => {
      const isCurrentlyOpen = item.classList.contains('is-open');

      // Tutup item lain agar accordion tetap rapi
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-open');
          const otherBtn = otherItem.querySelector('.faq-question');
          const otherPanel = otherItem.querySelector('.faq-answer');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.setAttribute('hidden', '');
        }
      });

      // Toggle item yang diklik
      if (isCurrentlyOpen) {
        item.classList.remove('is-open');
        questionBtn.setAttribute('aria-expanded', 'false');
        answerPanel.setAttribute('hidden', '');
      } else {
        item.classList.add('is-open');
        questionBtn.setAttribute('aria-expanded', 'true');
        answerPanel.removeAttribute('hidden');
      }
    });
  });
}

/**
 * Animasi kemunculan halus (scroll reveal) saat section masuk ke viewport
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

/**
 * Mengisi tahun copyright secara otomatis di footer
 */
function initDynamicYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

// Jalankan semua inisialisasi saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
  initContactLinks();
  initNavigation();
  initFaqAccordion();
  initScrollReveal();
  initDynamicYear();
});
