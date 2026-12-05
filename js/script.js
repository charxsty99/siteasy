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
  whatsappNumber: '6288983469112',
  emailAddress: 'hellositeasy@gmail.com',

  messages: {
    start:
      'Halo, Siteasy! Saya tertarik untuk mulai membuat website. Boleh konsultasi mengenai kebutuhan proyek saya?',

    general:
      'Halo, Siteasy! Saya ingin bertanya atau menyampaikan sesuatu. Apakah bisa dibantu?'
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
  // 1. Tombol CTA umum dan Mulai Proyek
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

  const emailContactBtn = document.getElementById('emailKontakBtn');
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

function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Hamburger menu
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Tutup menu setelah link diklik
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Tutup menu saat klik di luar navbar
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

  // Efek navbar saat halaman di-scroll
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Active link berdasarkan halaman yang sedang dibuka
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const linkPage = href.split('#')[0];
    const isHome = currentPage === '' || currentPage === 'index.html';

    let isActive = false;

    if (isHome) {
      isActive = href === 'index.html' || href === './';
    } else {
      isActive = linkPage === currentPage;
    }

    link.classList.toggle('is-active', isActive);
  });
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


// Package Selection Modal
(() => {
  const modal = document.getElementById('packagesModal');
  const openButton = document.getElementById('openPackagesModal');

  if (!modal || !openButton) return;

  const closeButtons = modal.querySelectorAll('[data-close-modal]');
  const packageButtons = modal.querySelectorAll('.package-select');
  const deploymentSelect = document.getElementById('packageDeployment');
  const paidDomainOptions = document.getElementById('paidDomainOptions');
const packageDomainName = document.getElementById('packageDomainName');

function updateDomainOptions() {
  const isPaidDomain =
    deploymentSelect.value === 'Deploy dengan Domain Berbayar';

  paidDomainOptions.hidden = !isPaidDomain;

  if (!isPaidDomain) {
    packageDomainName.value = '';
  }
}
  const priceElements = modal.querySelectorAll('.package-modal__price[data-local]');

 function updatePrices() {
  const deployment = deploymentSelect.value;

  priceElements.forEach(price => {
    if (deployment === 'Deploy dengan Domain Berbayar') {
      price.textContent = 'Harga menyesuaikan domain';
      return;
    }

    const amount = deployment === 'Deploy dengan Free Hosting'
      ? price.dataset.deploy
      : price.dataset.local;

    price.textContent = `Mulai dari ${amount}`;
  });
}

function openModal() {
  updatePrices();
  updateDomainOptions();

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  openButton.addEventListener('click', openModal);

  closeButtons.forEach(button => {
    button.addEventListener('click', closeModal);
  });

 deploymentSelect.addEventListener('change', () => {
  updatePrices();
  updateDomainOptions();
});

  packageButtons.forEach(button => {
    button.addEventListener('click', () => {
      const selectedPackage = button.dataset.package;
      const deployment = deploymentSelect.value;
      const domainName =
  deployment === 'Deploy dengan Domain Berbayar'
    ? packageDomainName.value.trim()
    : '';

const domainDetails =
  deployment === 'Deploy dengan Domain Berbayar'
    ? `\nDomain yang diinginkan: ${domainName || 'Belum ditentukan'}`
    : '';
const message =
  `Halo, Siteasy! Saya tertarik memilih paket ${selectedPackage}.` +
  `\nMetode pengerjaan: ${deployment}.` +
  domainDetails +
  `\nBoleh saya mendapatkan informasi lebih lanjut?`;

      const whatsappURL =
        `https://wa.me/6288983469112?text=${encodeURIComponent(message)}`;

      window.open(whatsappURL, '_blank');
    });
  });
})();


/* ==========================================================================
   Siteasy — Build Your Own Website Price Calculator
   ========================================================================== */

(() => {
  const form = document.getElementById('buildWebsiteForm');
  if (!form) return;

  const priceDisplay = document.getElementById('estimatedPrice');
  const noteDisplay = document.getElementById('estimateNote');
  const pageCount = document.getElementById('pageCount');

  // Harga dasar berdasarkan jenis website.
  // Harga dasar sudah termasuk 1 halaman.
  const BASE_PRICES = {
    'tugas kuliah / proyek mahasiswa': 100000,
    'portofolio pribadi': 150000,
    'website event': 175000,
    'landing page promosi': 250000,
    'portofolio profesional': 350000,
    'website organisasi / komunitas': 400000,
    'company profile umkm': 500000,
    'katalog produk statis': 500000
  };

  // Harga tambahan berdasarkan katalog Siteasy.
  const EXTRA_PAGE_PRICE = 75000;
  const SIMPLE_SECTION_PRICE = 25000;
  const DESIGN_HELP_PRICE = 25000;
  const DEPLOY_PRICE = 75000;
  const SITEASY_EMAIL_PRICE = 5000;

  const formatRupiah = amount =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amount);

  function getValue(name) {
    return form.querySelector(`[name="${name}"]:checked`)?.value || '';
  }

  function getSelected(name) {
    return [...form.querySelectorAll(`[name="${name}"]:checked`)]
      .map(input => input.value);
  }

  function getBasePrice(type) {
    const normalized = type.trim().toLowerCase();
    return BASE_PRICES[normalized] ?? null;
  }

  function updateEstimate() {
    const websiteType = document.getElementById('websiteType').value;
    const structure = getValue('structure');
    const deployment = getValue('deployment');
    const designHelp = getValue('designHelp');
    const additional = getValue('additional');
    const emailOption = getValue('emailOption');
    const sections = getSelected('sections');

    if (!websiteType || !structure || !deployment || !emailOption || !pageCount.value) {
      priceDisplay.textContent = 'Menunggu pilihan kamu';
      noteDisplay.textContent =
        'Lengkapi jenis website, metode pengerjaan, struktur, dan jumlah halaman untuk melihat estimasi.';
      return null;
    }

    const basePrice = getBasePrice(websiteType);

    if (basePrice === null) {
      priceDisplay.textContent = 'Perlu konfirmasi harga';
      noteDisplay.textContent =
        'Jenis website belum dikenali. Silakan hubungi tim Siteasy lewat WhatsApp.';
      return null;
    }

    const pages = pageCount.value;

    if (structure === 'One Page' && pages !== '1') {
      priceDisplay.textContent = 'Cek jumlah halaman';
      noteDisplay.textContent =
        'Untuk struktur satu halaman, pilih jumlah 1 halaman.';
      return null;
    }

    if (structure === 'Multi-Page' && pages === '1') {
      priceDisplay.textContent = 'Cek jumlah halaman';
      noteDisplay.textContent =
        'Untuk struktur beberapa halaman, pilih minimal 2 halaman.';
      return null;
    }

    const isFivePlus = pages === '5+';
    const pageNumber = isFivePlus ? 5 : Number(pages);

    // Halaman pertama sudah termasuk harga dasar.
    const extraPageCount = Math.max(0, pageNumber - 1);
    const extraPageCost = extraPageCount * EXTRA_PAGE_PRICE;

    // Setiap bagian tambahan dihitung sebagai bagian sederhana.
    // Pilihan "Other" perlu ditinjau terlebih dahulu.
    const paidSections = sections.filter(section => section !== 'Other');
    const sectionCount = paidSections.length;
    const sectionCost = sectionCount * SIMPLE_SECTION_PRICE;
    const needsOtherReview = sections.includes('Other');

    const designCost = designHelp === 'Ya'
  ? DESIGN_HELP_PRICE
  : 0;

const deployCost = deployment === 'Deploy dengan Free Hosting'
  ? DEPLOY_PRICE
  : 0;

const emailCost = emailOption === 'Email buatan Siteasy'
  ? SITEASY_EMAIL_PRICE
  : 0;

const total =
  basePrice +
  extraPageCost +
  sectionCost +
  designCost +
  deployCost +
  emailCost;

    const needsReview =
      isFivePlus ||
      needsOtherReview ||
      additional === 'Ya';

    priceDisplay.textContent = isFivePlus
      ? `Mulai ${formatRupiah(total)}`
      : formatRupiah(total);

    // Rincian biaya yang ditampilkan pada halaman.
    const breakdown = [
      `Harga dasar website: ${formatRupiah(basePrice)} (termasuk 1 halaman)`
    ];

    if (extraPageCount > 0) {
      breakdown.push(
        `${extraPageCount} halaman tambahan: ${formatRupiah(extraPageCost)}`
      );
    }

    if (sectionCount > 0) {
      breakdown.push(
        `${sectionCount} bagian tambahan: ${formatRupiah(sectionCost)}`
      );
    }

   if (designCost > 0) {
  breakdown.push(
    `Bantuan desain Siteasy: ${formatRupiah(designCost)}`
  );
}
 breakdown.push(
  `Layanan publikasi: ${formatRupiah(deployCost)}`
);

breakdown.push(
  `Email (${emailOption}): ${formatRupiah(emailCost)}`
);

    if (additional === 'Ya') {
      breakdown.push('Fitur tambahan: belum dihitung, menunggu konsultasi melalui WhatsApp');
    }

    if (needsOtherReview) {
      breakdown.push('Bagian khusus: perlu ditinjau oleh tim Siteasy');
    }

    breakdown.push(
      `Total estimasi sementara: ${formatRupiah(total)}`
    );

    noteDisplay.innerHTML = breakdown
      .map(item => `<div>${item}</div>`)
      .join('');

    if (needsReview) {
      noteDisplay.innerHTML +=
        '<div style="margin-top:8px;">Catatan: Harga akhir dapat berubah setelah kebutuhan tambahan ditinjau oleh tim Siteasy.</div>';
    }

    return {
      websiteType,
      basePrice,
      extraPageCount,
      extraPageCost,
      sectionCount,
      sectionCost,
      sections,
      designHelp,
      designCost,
      deployCost,
      emailOption,
      emailCost,
      additional,
      total,
      needsReview,
      isFivePlus
    };
  }

  function updatePageOptions() {
    const structure = getValue('structure');
    const onePage = structure === 'One Page';

    [...pageCount.options].forEach(option => {
      if (option.value === '1') {
        option.disabled = !onePage;
      }

      if (['2', '3', '4', '5+'].includes(option.value)) {
        option.disabled = onePage;
      }
    });

    if (onePage) {
      pageCount.value = '1';
    } else if (pageCount.value === '1') {
      pageCount.value = '';
    }

    updateEstimate();
  }

  form.addEventListener('change', event => {
    if (event.target.name === 'structure') {
      updatePageOptions();
    } else {
      updateEstimate();
    }
  });

  pageCount.addEventListener('change', updateEstimate);

  form.addEventListener('submit', event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const estimate = updateEstimate();
    if (!estimate) return;

    const materials = getSelected('materials');
    const designReference = getValue('designReference');

    const priceDetails = [
  `Harga dasar website: ${formatRupiah(estimate.basePrice)} (termasuk 1 halaman)`,
  `Halaman tambahan (${estimate.extraPageCount}): ${formatRupiah(estimate.extraPageCost)}`,
  `Bagian tambahan (${estimate.sectionCount}): ${formatRupiah(estimate.sectionCost)}`,
  `Bantuan desain: ${formatRupiah(estimate.designCost)}`,
  `Layanan publikasi: ${formatRupiah(estimate.deployCost)}`,
  `Email (${estimate.emailOption}): ${formatRupiah(estimate.emailCost)}`
];

    if (estimate.additional === 'Ya') {
      priceDetails.push(
        'Fitur tambahan: belum dihitung, menunggu konsultasi melalui WhatsApp'
      );
    }

    if (estimate.isFivePlus) {
      priceDetails.push(
        'Catatan: Kebutuhan 5 halaman atau lebih perlu evaluasi tim.'
      );
    }

    if (estimate.needsReview && !estimate.isFivePlus) {
      priceDetails.push(
        'Catatan: Kebutuhan tambahan perlu ditinjau kembali oleh tim Siteasy.'
      );
    }

    priceDetails.push(
      `TOTAL ESTIMASI SEMENTARA: ${formatRupiah(estimate.total)}`
    );

    const message = [
      'Halo, Siteasy! Saya ingin membuat website sendiri.',
      '',
      'KEBUTUHAN WEBSITE',
      `Jenis website: ${estimate.websiteType}`,
      `Penggunaan email: ${estimate.emailOption}`,
      `Struktur: ${getValue('structure')}`,
      `Jumlah halaman: ${pageCount.value}`,
      `Bagian tambahan: ${estimate.sections.join(', ') || 'Tidak ada'}`,
      '',
      'DESAIN DAN KONTEN',
      `Referensi desain: ${designReference || 'Belum dipilih'}`,
      `Materi yang dimiliki: ${materials.join(', ') || 'Belum dipilih'}`,
      `Bantuan desain Siteasy: ${estimate.designHelp || 'Belum dipilih'}`,
      `Fitur tambahan: ${estimate.additional || 'Belum dipilih'}`,
      '',
      'RINCIAN PERKIRAAN BIAYA',
      ...priceDetails,
      '',
      'Mohon informasi lebih lanjut mengenai kebutuhan website saya. Terima kasih!'
    ].join('\n');

    const whatsappURL =
      `https://wa.me/6288983469112?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, '_blank');
  });

  updateEstimate();
})();
