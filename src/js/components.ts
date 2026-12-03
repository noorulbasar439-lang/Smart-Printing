/**
 * Smart Printing — Reusable UI Component Templates
 */

import { SITE_CONFIG, type FaqItem, type TestimonialItem } from './config';
import { CATEGORIES, PRODUCTS, type Category, type Product } from './data';
import { iconSvg } from './icons';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderProductCard(product: Product, index = 0, darkTheme = false): string {
  const quoteHref = `/quote.html?category=${encodeURIComponent(product.categorySlug)}&product=${encodeURIComponent(product.name)}`;
  const detailHref = `/product.html?slug=${encodeURIComponent(product.slug)}`;
  const objectPos = product.objectPosition || 'center center';
  const btnClass = darkTheme ? 'btn btn--gold btn--sm' : 'btn btn--outline-dark btn--sm';

  return `
    <article class="product-card" data-animate="card" data-tilt="true" data-index="${index}">
      <a class="product-card-media" href="${detailHref}" aria-label="View ${escapeHtml(product.name)} details">
        <div class="product-card-fallback" hidden>
          ${iconSvg('printer', '', 1.5)}
          <span>${escapeHtml(product.name)}</span>
        </div>
        <img
          src="${escapeHtml(product.image)}"
          alt="${escapeHtml(product.name)} — ${escapeHtml(product.categoryName)}"
          loading="lazy"
          referrerpolicy="no-referrer"
          style="object-position: ${escapeHtml(objectPos)};"
          onerror="this.style.display='none'; this.previousElementSibling.hidden=false;"
        />
      </a>
      <div class="product-card-body">
        <div class="product-card-meta">
          <span>${escapeHtml(product.categoryName)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(product.leadTime)}</span>
        </div>
        <h3 class="product-card-title">
          <a href="${detailHref}">${escapeHtml(product.name)}</a>
        </h3>
        <p class="product-card-desc">${escapeHtml(product.shortDesc)}</p>
        <div class="product-card-footer">
          <div class="product-card-price">
            <span class="product-card-price-label">Starting From</span>
            <span class="product-card-price-value tabular-nums">SAR ${product.startingPrice.toLocaleString('en-US')}</span>
          </div>
          <a href="${quoteHref}" class="${btnClass}">
            Request Quote
          </a>
        </div>
      </div>
    </article>
  `;
}

export function renderCategoryCard(category: Category, index: number): string {
  const num = String(index + 1).padStart(2, '0');
  const featuredClass = category.featured ? 'category-card--featured' : '';
  const href = `/category.html?slug=${encodeURIComponent(category.slug)}`;

  return `
    <a href="${href}" class="category-card ${featuredClass}" data-animate="card">
      <img
        class="category-card-bg"
        src="${escapeHtml(category.image)}"
        alt="${escapeHtml(category.name)}"
        loading="lazy"
        referrerpolicy="no-referrer"
      />
      <div class="category-card-scrim" aria-hidden="true"></div>
      <div class="category-card-content">
        <span class="category-card-index">${num}</span>
        <h3 class="category-card-title">${escapeHtml(category.name)}</h3>
        <p class="category-card-desc">${escapeHtml(category.shortDesc)}</p>
        <span class="category-card-link">
          Explore Category ${iconSvg('arrow-right', '', 1.8)}
        </span>
      </div>
    </a>
  `;
}

export function renderTestimonialCard(item: TestimonialItem): string {
  return `
    <article class="testimonial-card" data-animate="card">
      <p class="testimonial-quote">“${escapeHtml(item.quote)}”</p>
      <div class="testimonial-author">
        <div class="testimonial-name">${escapeHtml(item.authorName)}</div>
        <div class="testimonial-role">${escapeHtml(item.position)} · ${escapeHtml(item.company)}, ${escapeHtml(item.city)}</div>
      </div>
    </article>
  `;
}

export function renderFaqAccordion(items: FaqItem[] = SITE_CONFIG.faqs): string {
  return `
    <div class="faq-list" data-faq-list>
      ${items
        .map(
          (faq, idx) => `
          <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${idx === 0 ? 'true' : 'false'}"
              aria-controls="faq-panel-${idx}"
              id="faq-trigger-${idx}"
            >
              <span>${escapeHtml(faq.question)}</span>
              <span class="faq-trigger-icon">${iconSvg('plus', '', 1.75)}</span>
            </button>
            <div
              class="faq-panel"
              id="faq-panel-${idx}"
              role="region"
              aria-labelledby="faq-trigger-${idx}"
            >
              <div class="faq-panel-inner">
                <p class="faq-answer">${escapeHtml(faq.answer)}</p>
              </div>
            </div>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

export function renderQuoteFormMarkup(formId = 'quote-request-form'): string {
  const categoryOptions = CATEGORIES.map(
    (c) => `<option value="${escapeHtml(c.slug)}">${escapeHtml(c.name)}</option>`
  ).join('');

  const productOptions = PRODUCTS.map(
    (p) =>
      `<option value="${escapeHtml(p.name)}" data-category="${escapeHtml(p.categorySlug)}">${escapeHtml(p.name)}</option>`
  ).join('');

  return `
    <form id="${formId}" class="quote-form-card" novalidate data-quote-form>
      <div class="form-grid form-grid--two">
        <div class="form-field">
          <label class="form-label" for="${formId}-name">
            Customer Name <span class="form-label-required">*</span>
          </label>
          <input
            class="form-input"
            type="text"
            id="${formId}-name"
            name="customerName"
            placeholder="e.g. Abdullah Al-Rashid"
            required
          />
          <span class="form-error" data-error-for="customerName"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="${formId}-email">
            Business Email <span class="form-label-required">*</span>
          </label>
          <input
            class="form-input"
            type="email"
            id="${formId}-email"
            name="email"
            placeholder="name@company.sa"
            required
          />
          <span class="form-error" data-error-for="email"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="${formId}-whatsapp">
            WhatsApp Number <span class="form-label-required">*</span>
          </label>
          <input
            class="form-input"
            type="tel"
            id="${formId}-whatsapp"
            name="whatsapp"
            placeholder="+966 5X XXX XXXX"
            required
          />
          <span class="form-error" data-error-for="whatsapp"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="${formId}-category">
            Product Category <span class="form-label-required">*</span>
          </label>
          <select class="form-select" id="${formId}-category" name="category" required>
            <option value="">Select a category</option>
            ${categoryOptions}
          </select>
          <span class="form-error" data-error-for="category"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="${formId}-product">
            Product Name <span class="form-label-required">*</span>
          </label>
          <select class="form-select" id="${formId}-product" name="productName" required>
            <option value="">Select a product</option>
            ${productOptions}
            <option value="Custom Bespoke Print Project">Custom Bespoke Print Project</option>
          </select>
          <span class="form-error" data-error-for="productName"></span>
        </div>

        <div class="form-field">
          <label class="form-label" for="${formId}-quantity">
            Quantity <span class="form-label-required">*</span>
          </label>
          <input
            class="form-input tabular-nums"
            type="number"
            min="1"
            id="${formId}-quantity"
            name="quantity"
            placeholder="e.g. 500"
            required
          />
          <span class="form-error" data-error-for="quantity"></span>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="${formId}-specs">
            Printing Specifications <span class="form-label-required">*</span>
          </label>
          <input
            class="form-input"
            type="text"
            id="${formId}-specs"
            name="specifications"
            placeholder="Size, paper stock (gsm), lamination, gold foil, double-sided print, etc."
            required
          />
          <span class="form-error" data-error-for="specifications"></span>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="${formId}-artwork">
            Upload Artwork (Optional — PDF, AI, EPS, PNG, JPG up to 25MB)
          </label>
          <div class="upload-dropzone" data-dropzone>
            <input
              type="file"
              id="${formId}-artwork"
              name="artwork"
              class="upload-dropzone-input"
              accept=".pdf,.ai,.eps,.png,.jpg,.jpeg,.svg"
            />
            <div class="upload-dropzone-content">
              <span class="upload-dropzone-icon">${iconSvg('upload-cloud', '', 1.75)}</span>
              <span class="upload-dropzone-title">Drag & drop print artwork here, or click to browse</span>
              <span class="upload-dropzone-hint">Press-ready CMYK PDF preferred · 300 DPI with 3mm bleed</span>
            </div>
          </div>
          <div class="upload-file-preview" data-file-preview hidden></div>
          <span class="form-error" data-error-for="artwork"></span>
        </div>

        <div class="form-field form-field--full">
          <label class="form-label" for="${formId}-details">
            Additional Details & Delivery City
          </label>
          <textarea
            class="form-textarea"
            id="${formId}-details"
            name="details"
            rows="3"
            placeholder="Share target delivery city in Saudi Arabia, deadline, or finishing requests..."
          ></textarea>
        </div>

        <div class="form-field form-field--full">
          <button type="submit" class="btn btn--primary btn--lg">
            Submit Quotation Request ${iconSvg('arrow-right', '', 1.8)}
          </button>
        </div>
      </div>

      <div class="form-status-banner" data-form-status hidden aria-live="polite"></div>
    </form>
  `;
}
