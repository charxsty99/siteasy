
/**
 * ==========================================================================
 * Siteasy — Main Interactive Script
 * ==========================================================================
 */

/**
 * KONFIGURASI KONTAK Siteasy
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
 * LANGUAGE HELPER
 */
function getSiteasyLanguage() {
  return localStorage.getItem('siteasy-language') === 'en' ? 'en' : 'id';
}

/**
 * WhatsApp URL
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = Siteasy_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * CONTACT LINKS
 */
function initContactLinks() {
  document.querySelectorAll('[data-wa-intent]').forEach((btn) => {
    const intent = btn.getAttribute('data-wa-intent');
    const message = Siteasy_CONFIG.messages[intent] || Siteasy_CONFIG.messages.start;

    btn.setAttribute('href', buildWhatsAppUrl(message));
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });

  document.querySelectorAll('[data-wa-package]').forEach((btn) => {
    const packageName = btn.getAttribute('data-wa-package');
    const message =
      `Halo Siteasy! Saya tertarik dengan paket *${packageName}* untuk pembuatan website saya. Boleh diskusi lebih lanjut mengenai brief dan estimasinya?`;

    btn.setAttribute('href', buildWhatsAppUrl(message));
    btn.setAttribute('target', '_blank');
    btn.setAttribute('rel', 'noopener noreferrer');
  });

  const mailtoHref =
    `mailto:${Siteasy_CONFIG.emailAddress}?subject=${encodeURIComponent('Inquiry Pembuatan Website - Siteasy')}`;

  const emailContactBtn = document.getElementById('emailKontakBtn');
  const emailDisplayText = document.getElementById('emailDisplayText');
  const footerEmailLink = document.getElementById('footerEmailLink');

  if (emailContactBtn) emailContactBtn.setAttribute('href', mailtoHref);
  if (emailDisplayText) emailDisplayText.textContent = Siteasy_CONFIG.emailAddress;

  if (footerEmailLink) {
    footerEmailLink.setAttribute('href', mailtoHref);
    footerEmailLink.textContent = Siteasy_CONFIG.emailAddress;
  }
}

/**
 * NAVIGATION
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

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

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

  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 16);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    const linkPage = href.split('#')[0];
    const isHome = currentPage === '' || currentPage === 'index.html';

    const isActive = isHome
      ? href === 'index.html' || href === './'
      : linkPage === currentPage;

    link.classList.toggle('is-active', isActive);
  });
}

/**
 * FAQ ACCORDION
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const answerPanel = item.querySelector('.faq-answer');

    if (!questionBtn || !answerPanel) return;

    questionBtn.addEventListener('click', () => {
      const isCurrentlyOpen = item.classList.contains('is-open');

      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove('is-open');

          const otherBtn = otherItem.querySelector('.faq-question');
          const otherPanel = otherItem.querySelector('.faq-answer');

          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.setAttribute('hidden', '');
        }
      });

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
 * SCROLL REVEAL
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
 * DYNAMIC YEAR
 */
function initDynamicYear() {
  const yearEl = document.getElementById('currentYear');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * FLOATING WHATSAPP
 */
function initFloatingWhatsApp() {
  const widget = document.getElementById('siteasyFloat');
  const toggle = document.getElementById('siteasyFloatToggle');
  const whatsappLink = document.getElementById('siteasyFloatWhatsApp');

  if (!widget || !toggle || !whatsappLink) return;

  whatsappLink.href = buildWhatsAppUrl(Siteasy_CONFIG.messages.general);

  if (widget.dataset.initialized === 'true') return;
  widget.dataset.initialized = 'true';

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();

    const isOpen = widget.classList.toggle('is-open');

    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu chat Siteasy' : 'Buka menu chat Siteasy'
    );
  });

  document.addEventListener('click', (event) => {
    if (!widget.contains(event.target)) {
      widget.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Buka menu chat Siteasy');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      widget.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Buka menu chat Siteasy');
    }
  });
}

/**
 * INITIALIZATION
 */
document.addEventListener('DOMContentLoaded', () => {
  initContactLinks();
  initNavigation();
  initFaqAccordion();
  initScrollReveal();
  initDynamicYear();
  initFloatingWhatsApp();
});

/**
 * PACKAGE SELECTION MODAL
 */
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
    const isEnglish = getSiteasyLanguage() === 'en';

    priceElements.forEach((price) => {
      if (deployment === 'Deploy dengan Domain Berbayar') {
        price.textContent = isEnglish
          ? 'Price depends on domain'
          : 'Harga menyesuaikan domain';
        return;
      }

      const amount = deployment === 'Deploy dengan Free Hosting'
        ? price.dataset.deploy
        : price.dataset.local;

      price.textContent = isEnglish
        ? `Starting from ${amount}`
        : `Mulai dari ${amount}`;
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

  closeButtons.forEach((button) => {
    button.addEventListener('click', closeModal);
  });

  deploymentSelect.addEventListener('change', () => {
    updatePrices();
    updateDomainOptions();
  });

  packageButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedPackage = button.dataset.package;
      const deployment = deploymentSelect.value;
      const isEnglish = getSiteasyLanguage() === 'en';

      const domainName =
        deployment === 'Deploy dengan Domain Berbayar'
          ? packageDomainName.value.trim()
          : '';

      const domainDetails =
        deployment === 'Deploy dengan Domain Berbayar'
          ? isEnglish
            ? `\nPreferred domain: ${domainName || 'Not specified'}`
            : `\nDomain yang diinginkan: ${domainName || 'Belum ditentukan'}`
          : '';

      const message = isEnglish
        ? `Hello, Siteasy! I am interested in the ${selectedPackage} package.` +
          `\nDevelopment method: ${deployment}.` +
          domainDetails +
          `\nCould I get more information?`
        : `Halo, Siteasy! Saya tertarik memilih paket ${selectedPackage}.` +
          `\nMetode pengerjaan: ${deployment}.` +
          domainDetails +
          `\nBoleh saya mendapatkan informasi lebih lanjut?`;

      window.open(buildWhatsAppUrl(message), '_blank');
    });
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-lang]')) {
      updatePrices();
    }
  });
})();

/**
 * ==========================================================================
 * BUILD YOUR OWN WEBSITE PRICE CALCULATOR
 * ==========================================================================
 */
(() => {
  const form = document.getElementById('buildWebsiteForm');
  if (!form) return;

  const priceDisplay = document.getElementById('estimatedPrice');
  const noteDisplay = document.getElementById('estimateNote');
  const pageCount = document.getElementById('pageCount');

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

  const EXTRA_PAGE_PRICE = 75000;
  const SIMPLE_SECTION_PRICE = 25000;
  const DESIGN_HELP_PRICE = 25000;
  const DEPLOY_PRICE = 75000;
  const SITEASY_EMAIL_PRICE = 5000;

  const formatRupiah = (amount) =>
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
      .map((input) => input.value);
  }

  function getBasePrice(type) {
    return BASE_PRICES[type.trim().toLowerCase()] ?? null;
  }

  function updateEstimate() {
    const isEnglish = getSiteasyLanguage() === 'en';

    const websiteType = document.getElementById('websiteType').value;
    const structure = getValue('structure');
    const deployment = getValue('deployment');
    const designHelp = getValue('designHelp');
    const additional = getValue('additional');
    const emailOption = getValue('emailOption');
    const sections = getSelected('sections');

    const text = isEnglish
      ? {
          waiting: 'Waiting for your selections',
          complete: 'Complete the website type, development method, structure, and page count to see the estimate.',
          unknown: 'Price confirmation required',
          unknownNote: 'This website type is not recognized. Please contact the Siteasy team via WhatsApp.',
          checkPages: 'Check page count',
          onePageNote: 'For a one-page structure, select 1 page.',
          multiPageNote: 'For a multi-page structure, select at least 2 pages.',
          base: 'Base website price',
          included: 'including 1 page',
          extraPages: 'additional pages',
          extraSections: 'additional sections',
          design: 'Siteasy design assistance',
          publishing: 'Publishing service',
          email: 'Email',
          extraFeatures: 'Additional features: not included in the estimate; consultation via WhatsApp is required',
          specialSection: 'Special section: requires review by the Siteasy team',
          total: 'Estimated total',
          starting: 'Starting from',
          note: 'Note: The final price may change after the Siteasy team reviews your additional requirements.'
        }
      : {
          waiting: 'Menunggu pilihan kamu',
          complete: 'Lengkapi jenis website, metode pengerjaan, struktur, dan jumlah halaman untuk melihat estimasi.',
          unknown: 'Perlu konfirmasi harga',
          unknownNote: 'Jenis website belum dikenali. Silakan hubungi tim Siteasy lewat WhatsApp.',
          checkPages: 'Cek jumlah halaman',
          onePageNote: 'Untuk struktur satu halaman, pilih jumlah 1 halaman.',
          multiPageNote: 'Untuk struktur beberapa halaman, pilih minimal 2 halaman.',
          base: 'Harga dasar website',
          included: 'termasuk 1 halaman',
          extraPages: 'halaman tambahan',
          extraSections: 'bagian tambahan',
          design: 'Bantuan desain Siteasy',
          publishing: 'Layanan publikasi',
          email: 'Email',
          extraFeatures: 'Fitur tambahan: belum dihitung, menunggu konsultasi melalui WhatsApp',
          specialSection: 'Bagian khusus: perlu ditinjau oleh tim Siteasy',
          total: 'Total estimasi sementara',
          starting: 'Mulai',
          note: 'Catatan: Harga akhir dapat berubah setelah kebutuhan tambahan ditinjau oleh tim Siteasy.'
        };

    if (!websiteType || !structure || !deployment || !emailOption || !pageCount.value) {
      priceDisplay.textContent = text.waiting;
      noteDisplay.textContent = text.complete;
      return null;
    }

    const basePrice = getBasePrice(websiteType);

    if (basePrice === null) {
      priceDisplay.textContent = text.unknown;
      noteDisplay.textContent = text.unknownNote;
      return null;
    }

    const pages = pageCount.value;

    if (structure === 'One Page' && pages !== '1') {
      priceDisplay.textContent = text.checkPages;
      noteDisplay.textContent = text.onePageNote;
      return null;
    }

    if (structure === 'Multi-Page' && pages === '1') {
      priceDisplay.textContent = text.checkPages;
      noteDisplay.textContent = text.multiPageNote;
      return null;
    }

    const isFivePlus = pages === '5+';
    const pageNumber = isFivePlus ? 5 : Number(pages);

    const extraPageCount = Math.max(0, pageNumber - 1);
    const extraPageCost = extraPageCount * EXTRA_PAGE_PRICE;

    const paidSections = sections.filter((section) => section !== 'Other');
    const sectionCount = paidSections.length;
    const sectionCost = sectionCount * SIMPLE_SECTION_PRICE;
    const needsOtherReview = sections.includes('Other');

    const designCost = designHelp === 'Ya' ? DESIGN_HELP_PRICE : 0;
    const deployCost = deployment === 'Deploy dengan Free Hosting' ? DEPLOY_PRICE : 0;
    const emailCost = emailOption === 'Email buatan Siteasy' ? SITEASY_EMAIL_PRICE : 0;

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
      ? `${text.starting} ${formatRupiah(total)}`
      : formatRupiah(total);

    const breakdown = [
      `${text.base}: ${formatRupiah(basePrice)} (${text.included})`
    ];

    if (extraPageCount > 0) {
      breakdown.push(
        `${extraPageCount} ${text.extraPages}: ${formatRupiah(extraPageCost)}`
      );
    }

    if (sectionCount > 0) {
      breakdown.push(
        `${sectionCount} ${text.extraSections}: ${formatRupiah(sectionCost)}`
      );
    }

    if (designCost > 0) {
      breakdown.push(`${text.design}: ${formatRupiah(designCost)}`);
    }

    breakdown.push(`${text.publishing}: ${formatRupiah(deployCost)}`);
    breakdown.push(`${text.email} (${emailOption}): ${formatRupiah(emailCost)}`);

    if (additional === 'Ya') {
      breakdown.push(text.extraFeatures);
    }

    if (needsOtherReview) {
      breakdown.push(text.specialSection);
    }

    breakdown.push(`${text.total}: ${formatRupiah(total)}`);

    noteDisplay.innerHTML = breakdown
      .map((item) => `<div>${item}</div>`)
      .join('');

    if (needsReview) {
      noteDisplay.innerHTML +=
        `<div style="margin-top:8px;">${text.note}</div>`;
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

    [...pageCount.options].forEach((option) => {
      if (option.value === '1') option.disabled = !onePage;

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

  form.addEventListener('change', (event) => {
    if (event.target.name === 'structure') {
      updatePageOptions();
    } else {
      updateEstimate();
    }
  });

  pageCount.addEventListener('change', updateEstimate);

  /**
   * UPDATE CALCULATOR WHEN LANGUAGE CHANGES
   */
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-lang]')) {
      updateEstimate();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const estimate = updateEstimate();
    if (!estimate) return;

    const isEnglish = getSiteasyLanguage() === 'en';

    const materials = getSelected('materials');
    const designReference = getValue('designReference');

    const priceDetails = isEnglish
      ? [
          `Base website price: ${formatRupiah(estimate.basePrice)} (including 1 page)`,
          `Additional pages (${estimate.extraPageCount}): ${formatRupiah(estimate.extraPageCost)}`,
          `Additional sections (${estimate.sectionCount}): ${formatRupiah(estimate.sectionCost)}`,
          `Design assistance: ${formatRupiah(estimate.designCost)}`,
          `Publishing service: ${formatRupiah(estimate.deployCost)}`,
          `Email (${estimate.emailOption}): ${formatRupiah(estimate.emailCost)}`
        ]
      : [
          `Harga dasar website: ${formatRupiah(estimate.basePrice)} (termasuk 1 halaman)`,
          `Halaman tambahan (${estimate.extraPageCount}): ${formatRupiah(estimate.extraPageCost)}`,
          `Bagian tambahan (${estimate.sectionCount}): ${formatRupiah(estimate.sectionCost)}`,
          `Bantuan desain: ${formatRupiah(estimate.designCost)}`,
          `Layanan publikasi: ${formatRupiah(estimate.deployCost)}`,
          `Email (${estimate.emailOption}): ${formatRupiah(estimate.emailCost)}`
        ];

    if (estimate.additional === 'Ya') {
      priceDetails.push(
        isEnglish
          ? 'Additional features: not included in the estimate; consultation via WhatsApp is required'
          : 'Fitur tambahan: belum dihitung, menunggu konsultasi melalui WhatsApp'
      );
    }

    if (estimate.isFivePlus) {
      priceDetails.push(
        isEnglish
          ? 'Note: Requirements for 5 or more pages need to be evaluated by the team.'
          : 'Catatan: Kebutuhan 5 halaman atau lebih perlu evaluasi tim.'
      );
    }

    if (estimate.needsReview && !estimate.isFivePlus) {
      priceDetails.push(
        isEnglish
          ? 'Note: Additional requirements need further review by the Siteasy team.'
          : 'Catatan: Kebutuhan tambahan perlu ditinjau kembali oleh tim Siteasy.'
      );
    }

    priceDetails.push(
      isEnglish
        ? `ESTIMATED TOTAL: ${formatRupiah(estimate.total)}`
        : `TOTAL ESTIMASI SEMENTARA: ${formatRupiah(estimate.total)}`
    );

    const message = isEnglish
      ? [
          'Hello, Siteasy! I would like to create my own website.',
          '',
          'WEBSITE REQUIREMENTS',
          `Website type: ${estimate.websiteType}`,
          `Email option: ${estimate.emailOption}`,
          `Structure: ${getValue('structure')}`,
          `Number of pages: ${pageCount.value}`,
          `Additional sections: ${estimate.sections.join(', ') || 'None'}`,
          '',
          'DESIGN AND CONTENT',
          `Design reference: ${designReference || 'Not selected'}`,
          `Available materials: ${materials.join(', ') || 'Not selected'}`,
          `Siteasy design assistance: ${estimate.designHelp || 'Not selected'}`,
          `Additional features: ${estimate.additional || 'Not selected'}`,
          '',
          'ESTIMATED COST BREAKDOWN',
          ...priceDetails,
          '',
          'I would appreciate more information about my website requirements. Thank you!'
        ].join('\n')
      : [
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

    window.open(buildWhatsAppUrl(message), '_blank');
  });

  updateEstimate();
})();
