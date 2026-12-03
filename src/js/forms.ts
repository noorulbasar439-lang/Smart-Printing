/**
 * Smart Printing — Quote Form, Artwork Uploader (with Type & Size Validation), FAQ Accordion & Carousel Controllers
 */

import { escapeHtml } from './components';
import { buildWhatsAppUrl } from './config';
import { PRODUCTS } from './data';
import { iconSvg } from './icons';

const ALLOWED_ARTWORK_EXTENSIONS = ['pdf', 'ai', 'eps', 'png', 'jpg', 'jpeg', 'svg'];
const ALLOWED_ARTWORK_MIME_TYPES = [
  'application/pdf',
  'application/postscript',
  'application/illustrator',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
];
const MAX_ARTWORK_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

export function validateArtworkFile(file: File): string | null {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  const hasValidExt = ALLOWED_ARTWORK_EXTENSIONS.includes(ext);
  const hasValidMime = !file.type || ALLOWED_ARTWORK_MIME_TYPES.includes(file.type);

  if (!hasValidExt || (!hasValidMime && !hasValidExt)) {
    return 'Unsupported file format. Please upload PDF, AI, EPS, SVG, PNG, or JPG.';
  }
  if (file.size === 0) {
    return 'Selected file appears to be empty. Please choose a valid artwork file.';
  }
  if (file.size > MAX_ARTWORK_SIZE_BYTES) {
    return 'File exceeds the 25 MB upload limit. Please compress or share a link in Additional Details.';
  }
  return null;
}

export function initQuoteForm(rootSelector = '[data-quote-form]'): void {
  const forms = document.querySelectorAll<HTMLFormElement>(rootSelector);

  forms.forEach((form) => {
    const categorySelect = form.querySelector<HTMLSelectElement>('select[name="category"]');
    const productSelect = form.querySelector<HTMLSelectElement>('select[name="productName"]');
    const quantityInput = form.querySelector<HTMLInputElement>('input[name="quantity"]');
    const specsInput = form.querySelector<HTMLInputElement>('input[name="specifications"]');
    const fileInput = form.querySelector<HTMLInputElement>('input[type="file"]');
    const dropzone = form.querySelector<HTMLElement>('[data-dropzone]');
    const filePreview = form.querySelector<HTMLElement>('[data-file-preview]');
    const artworkErrorEl = form.querySelector<HTMLElement>('[data-error-for="artwork"]');
    const statusBanner = form.querySelector<HTMLElement>('[data-form-status]');

    let uploadedFile: File | null = null;

    const filterProductsByCategory = (selectedCat: string, preserveSelection = true): void => {
      if (!productSelect) return;
      Array.from(productSelect.options).forEach((opt) => {
        if (!opt.value || opt.value === 'Custom Bespoke Print Project') {
          opt.hidden = false;
          return;
        }
        opt.hidden = Boolean(selectedCat && opt.dataset.category !== selectedCat);
      });
      if (
        !preserveSelection ||
        (productSelect.selectedOptions[0] && productSelect.selectedOptions[0].hidden)
      ) {
        productSelect.value = '';
      }
    };

    // Pre-fill from URL query parameters if available
    const params = new URLSearchParams(window.location.search);
    const paramCategory = params.get('category');
    const paramProduct = params.get('product');
    const paramQty = params.get('qty');
    const paramFinish = params.get('finish');

    if (categorySelect && paramCategory) {
      categorySelect.value = paramCategory;
      filterProductsByCategory(paramCategory, true);
    }
    if (productSelect && paramProduct) {
      const matchingOpt = Array.from(productSelect.options).find(
        (opt) => opt.value.toLowerCase() === paramProduct.toLowerCase()
      );
      if (matchingOpt) {
        productSelect.value = matchingOpt.value;
        const cat = matchingOpt.dataset.category;
        if (categorySelect && cat && !paramCategory) {
          categorySelect.value = cat;
          filterProductsByCategory(cat, true);
        }
      }
    }
    if (quantityInput && paramQty) {
      quantityInput.value = paramQty;
    }
    if (specsInput && paramFinish) {
      specsInput.value = `Preferred Finish: ${paramFinish}`;
    }

    // Clear inline errors immediately when user edits a field
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      'input:not([type="file"]), select, textarea'
    ).forEach((field) => {
      const clearFieldError = (): void => {
        field.classList.remove('is-invalid');
        const errEl = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
        if (errEl) errEl.textContent = '';
      };
      field.addEventListener('input', clearFieldError);
      field.addEventListener('change', clearFieldError);
    });

    if (categorySelect && productSelect) {
      categorySelect.addEventListener('change', () => {
        filterProductsByCategory(categorySelect.value, true);
      });

      productSelect.addEventListener('change', () => {
        const matched = PRODUCTS.find((p) => p.name === productSelect.value);
        if (matched && !categorySelect.value) {
          categorySelect.value = matched.categorySlug;
        }
        if (matched && quantityInput && !quantityInput.value) {
          quantityInput.value = String(matched.minQty);
        }
      });
    }

    // Artwork file upload & drag-drop validation + preview
    const renderFilePreview = (file: File | null): void => {
      if (!filePreview) return;
      if (!file) {
        filePreview.hidden = true;
        filePreview.innerHTML = '';
        return;
      }

      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      const sizeText =
        file.size < 1024 * 1024
          ? `${Math.max(1, Math.round(file.size / 1024))} KB`
          : `${sizeMb} MB`;
      const isImage = file.type.startsWith('image/');

      filePreview.hidden = false;
      filePreview.innerHTML = `
        <div class="upload-file-info">
          ${
            isImage
              ? `<img class="upload-file-thumb" alt="Artwork preview" id="artwork-thumb-preview" />`
              : `<span class="upload-dropzone-icon">${iconSvg('file-check', '', 1.75)}</span>`
          }
          <div style="min-width: 0;">
            <div class="upload-file-name">${escapeHtml(file.name)}</div>
            <div class="upload-file-size tabular-nums">${sizeText} · Validated for prepress</div>
          </div>
        </div>
        <button type="button" class="btn btn--outline-dark btn--sm" data-clear-file aria-label="Remove uploaded file">
          ${iconSvg('trash', '', 1.75)} Remove
        </button>
      `;

      if (isImage) {
        const thumb = filePreview.querySelector<HTMLImageElement>('#artwork-thumb-preview');
        if (thumb) {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result === 'string') {
              thumb.src = reader.result;
            }
          };
          reader.readAsDataURL(file);
        }
      }

      const clearBtn = filePreview.querySelector<HTMLButtonElement>('[data-clear-file]');
      clearBtn?.addEventListener('click', () => {
        uploadedFile = null;
        if (fileInput) fileInput.value = '';
        if (artworkErrorEl) artworkErrorEl.textContent = '';
        dropzone?.classList.remove('is-invalid');
        renderFilePreview(null);
      });
    };

    const handleSelectedArtwork = (candidate: File | null): void => {
      if (!candidate) return;
      const errorMsg = validateArtworkFile(candidate);
      if (errorMsg) {
        uploadedFile = null;
        if (fileInput) fileInput.value = '';
        renderFilePreview(null);
        dropzone?.classList.add('is-invalid');
        if (artworkErrorEl) artworkErrorEl.textContent = errorMsg;
        return;
      }

      dropzone?.classList.remove('is-invalid');
      if (artworkErrorEl) artworkErrorEl.textContent = '';
      uploadedFile = candidate;
      renderFilePreview(candidate);
    };

    if (fileInput && dropzone) {
      fileInput.addEventListener('change', () => {
        handleSelectedArtwork(fileInput.files?.[0] || null);
      });

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragging');
      });

      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('is-dragging');
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragging');
        handleSelectedArtwork(e.dataTransfer?.files?.[0] || null);
      });
    }

    // Form Validation & Submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const customerName = String(data.get('customerName') || '').trim();
      const email = String(data.get('email') || '').trim();
      const whatsapp = String(data.get('whatsapp') || '').trim();
      const category = String(data.get('category') || '').trim();
      const productName = String(data.get('productName') || '').trim();
      const quantity = Number(data.get('quantity') || 0);
      const specifications = String(data.get('specifications') || '').trim();
      const details = String(data.get('details') || '').trim();

      const errors: Record<string, string> = {};
      const phoneDigits = whatsapp.replace(/\D/g, '');

      if (customerName.length < 2) {
        errors.customerName = 'Please enter your full name.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.email = 'Please enter a valid business email address.';
      }
      if (phoneDigits.length < 8 || phoneDigits.length > 15) {
        errors.whatsapp = 'Please enter a valid WhatsApp phone number (8–15 digits).';
      }
      if (!category) {
        errors.category = 'Please choose a product category.';
      }
      if (!productName) {
        errors.productName = 'Please choose a product name.';
      }
      if (!Number.isFinite(quantity) || quantity < 1) {
        errors.quantity = 'Please enter a valid quantity (minimum 1).';
      }
      if (specifications.length < 4) {
        errors.specifications = 'Please include basic size, stock, or finishing specs.';
      }

      // Clear previous non-artwork field errors
      form.querySelectorAll<HTMLElement>('.form-error').forEach((el) => {
        if (el.dataset.errorFor !== 'artwork') {
          el.textContent = '';
        }
      });
      form.querySelectorAll('.is-invalid').forEach((el) => {
        if (!el.hasAttribute('data-dropzone')) {
          el.classList.remove('is-invalid');
        }
      });

      if (Object.keys(errors).length > 0) {
        Object.entries(errors).forEach(([field, msg]) => {
          const errEl = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
          const inputEl = form.querySelector<HTMLElement>(`[name="${field}"]`);
          if (errEl) errEl.textContent = msg;
          if (inputEl) inputEl.classList.add('is-invalid');
        });
        const firstInvalid = form.querySelector<HTMLElement>('.is-invalid');
        firstInvalid?.focus();
        return;
      }

      const refCode = `SP-${Date.now().toString().slice(-6)}`;
      const waSummary = [
        `Hello Smart Printing, I submitted Quotation ${refCode}:`,
        `• Name: ${customerName}`,
        `• Product: ${productName} (${category})`,
        `• Quantity: ${quantity}`,
        `• Specs: ${specifications}`,
        uploadedFile ? `• Artwork Attached: ${uploadedFile.name}` : '',
        details ? `• Notes: ${details}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      if (statusBanner) {
        statusBanner.hidden = false;
        statusBanner.innerHTML = `
          <h4>Quotation Request Recorded (${escapeHtml(refCode)})</h4>
          <p>
            Thank you, <strong>${escapeHtml(customerName)}</strong>. Our Riyadh estimating desk has logged your request for <strong>${quantity.toLocaleString('en-US')} × ${escapeHtml(productName)}</strong>${uploadedFile ? ` with artwork <strong>${escapeHtml(uploadedFile.name)}</strong>` : ''}. Expect a formal itemized quotation at <strong>${escapeHtml(email)}</strong> within 4 business hours.
          </p>
          <div class="form-status-actions">
            <a href="${buildWhatsAppUrl(waSummary)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
              ${iconSvg('message-circle', '', 1.75)} Fast-Track via WhatsApp
            </a>
            <button type="button" class="btn btn--outline-dark btn--sm" data-reset-quote>
              Submit Another Request
            </button>
          </div>
        `;

        statusBanner.querySelector('[data-reset-quote]')?.addEventListener('click', () => {
          form.reset();
          filterProductsByCategory('', false);
          uploadedFile = null;
          if (artworkErrorEl) artworkErrorEl.textContent = '';
          dropzone?.classList.remove('is-invalid');
          renderFilePreview(null);
          statusBanner.hidden = true;
        });

        statusBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
}

export function initFaqAccordions(): void {
  document.querySelectorAll<HTMLElement>('[data-faq-list]').forEach((list) => {
    const triggers = list.querySelectorAll<HTMLButtonElement>('.faq-trigger');
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;

        const isOpen = item.classList.contains('is-open');
        list.querySelectorAll('.faq-item').forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
}

export function initCarousel(carouselId: string): void {
  const root = document.getElementById(carouselId);
  if (!root) return;

  const viewport = root.querySelector<HTMLElement>('[data-carousel-viewport]');
  const prevBtn = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const progressBar = root.querySelector<HTMLElement>('[data-carousel-progress]');

  if (!viewport || !prevBtn || !nextBtn) return;

  const updateControls = (): void => {
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const ratio = viewport.scrollLeft / maxScroll;

    prevBtn.disabled = viewport.scrollLeft <= 4;
    nextBtn.disabled = viewport.scrollLeft >= maxScroll - 4;

    if (progressBar) {
      const translate = ratio * 255;
      progressBar.style.transform = `translateX(${translate}%)`;
    }
  };

  const scrollStep = (dir: number): void => {
    const slide = viewport.querySelector<HTMLElement>('.carousel-slide');
    const step = slide ? slide.offsetWidth + 24 : viewport.clientWidth * 0.8;
    viewport.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  prevBtn.addEventListener('click', () => scrollStep(-1));
  nextBtn.addEventListener('click', () => scrollStep(1));
  viewport.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);

  updateControls();
}
