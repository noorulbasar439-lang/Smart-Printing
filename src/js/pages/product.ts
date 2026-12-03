/**
 * Smart Printing — Individual Product Detail Page (PDP) Controller
 */

import { initAnimations, initCardTilt } from '../animations';
import { escapeHtml, renderProductCard } from '../components';
import { buildWhatsAppUrl } from '../config';
import { PRODUCTS, getProductBySlug } from '../data';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'products', solidHeader: true });

  const params = new URLSearchParams(window.location.search);
  const product = getProductBySlug(params.get('slug'));

  document.title = `${product.name} | SMART PRINTING`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', product.shortDesc);
  }

  let selectedFinish = product.finishingOptions[0] || 'Standard Commercial Finish';
  let selectedTier = product.quantityTiers[0] || { qty: product.minQty, multiplier: 1 };

  const breadcrumbCat = document.getElementById('pdp-breadcrumb-cat') as HTMLAnchorElement | null;
  const breadcrumbName = document.getElementById('pdp-breadcrumb-name');
  const mainImg = document.getElementById('pdp-main-img') as HTMLImageElement | null;
  const categoryLine = document.getElementById('pdp-category-line');
  const titleEl = document.getElementById('pdp-title');
  const leadEl = document.getElementById('pdp-desc');
  const priceEl = document.getElementById('pdp-price');
  const unitEl = document.getElementById('pdp-unit');
  const finishGroup = document.getElementById('pdp-finish-options');
  const qtyGroup = document.getElementById('pdp-qty-options');
  const quoteBtn = document.getElementById('pdp-quote-btn') as HTMLAnchorElement | null;
  const waBtn = document.getElementById('pdp-whatsapp-btn') as HTMLAnchorElement | null;
  const specsGrid = document.getElementById('pdp-specs-grid');
  const relatedGrid = document.getElementById('pdp-related-grid');

  if (breadcrumbCat) {
    breadcrumbCat.textContent = product.categoryName;
    breadcrumbCat.href = `/category.html?slug=${encodeURIComponent(product.categorySlug)}`;
  }
  if (breadcrumbName) breadcrumbName.textContent = product.name;
  if (mainImg) {
    mainImg.src = product.image;
    mainImg.alt = product.name;
    mainImg.style.objectPosition = product.objectPosition || 'center center';
  }
  if (categoryLine) categoryLine.textContent = `${product.categoryName} · ${product.leadTime}`;
  if (titleEl) titleEl.textContent = product.name;
  if (leadEl) leadEl.textContent = product.longDesc;

  if (specsGrid) {
    specsGrid.innerHTML = `
      <div class="pdp-spec-box">
        <span class="pdp-spec-label">Paper / Material</span>
        <span class="pdp-spec-value">${escapeHtml(product.specs.material)}</span>
      </div>
      <div class="pdp-spec-box">
        <span class="pdp-spec-label">Standard Finish</span>
        <span class="pdp-spec-value">${escapeHtml(product.specs.finish)}</span>
      </div>
      <div class="pdp-spec-box">
        <span class="pdp-spec-label">Dimensions</span>
        <span class="pdp-spec-value">${escapeHtml(product.specs.dimensions)}</span>
      </div>
      <div class="pdp-spec-box">
        <span class="pdp-spec-label">Production Press</span>
        <span class="pdp-spec-value">${escapeHtml(product.specs.printMethod)}</span>
      </div>
    `;
  }

  const updateConfiguredActions = (): void => {
    const estimatedTotal = Math.round(product.startingPrice * selectedTier.multiplier);
    const perUnit = estimatedTotal / Math.max(1, selectedTier.qty);
    const perUnitText = perUnit >= 10 ? perUnit.toFixed(0) : perUnit.toFixed(2);

    if (priceEl) {
      priceEl.textContent = `SAR ${estimatedTotal.toLocaleString('en-US')}`;
    }
    if (unitEl) {
      unitEl.textContent = `For ${selectedTier.qty.toLocaleString('en-US')} units (SAR ${perUnitText}/unit) · ${selectedFinish}`;
    }
    if (quoteBtn) {
      quoteBtn.href = `/quote.html?category=${encodeURIComponent(product.categorySlug)}&product=${encodeURIComponent(product.name)}&qty=${selectedTier.qty}&finish=${encodeURIComponent(selectedFinish)}`;
    }
    if (waBtn) {
      const msg = `Hello Smart Printing, I would like to order or get a quote for:\n• Product: ${product.name}\n• Quantity: ${selectedTier.qty}\n• Finish: ${selectedFinish}\n• Reference Estimate: SAR ${estimatedTotal}`;
      waBtn.href = buildWhatsAppUrl(msg);
    }
  };

  const renderFinishButtons = (): void => {
    if (!finishGroup) return;
    finishGroup.innerHTML = product.finishingOptions
      .map(
        (opt) => `
        <button type="button" class="filter-tab ${opt === selectedFinish ? 'is-active' : ''}" data-finish="${escapeHtml(opt)}">
          ${escapeHtml(opt)}
        </button>
      `
      )
      .join('');

    finishGroup.querySelectorAll<HTMLButtonElement>('[data-finish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedFinish = btn.dataset.finish || selectedFinish;
        renderFinishButtons();
        updateConfiguredActions();
      });
    });
  };

  const renderQtyButtons = (): void => {
    if (!qtyGroup) return;
    qtyGroup.innerHTML = product.quantityTiers
      .map(
        (tier) => `
        <button type="button" class="filter-tab tabular-nums ${tier.qty === selectedTier.qty ? 'is-active' : ''}" data-qty="${tier.qty}">
          ${tier.qty.toLocaleString('en-US')} units
        </button>
      `
      )
      .join('');

    qtyGroup.querySelectorAll<HTMLButtonElement>('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qtyNum = Number(btn.dataset.qty);
        const found = product.quantityTiers.find((t) => t.qty === qtyNum);
        if (found) {
          selectedTier = found;
          renderQtyButtons();
          updateConfiguredActions();
        }
      });
    });
  };

  // Related Products
  if (relatedGrid) {
    const related = PRODUCTS.filter(
      (p) => p.categorySlug === product.categorySlug && p.slug !== product.slug
    ).slice(0, 3);
    const fallbackRelated =
      related.length >= 3
        ? related
        : [...related, ...PRODUCTS.filter((p) => p.slug !== product.slug)].slice(0, 3);

    relatedGrid.innerHTML = fallbackRelated.map((p, i) => renderProductCard(p, i, false)).join('');
  }

  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon as Parameters<typeof iconSvg>[0];
    if (name) el.innerHTML = iconSvg(name, '', 1.75);
  });

  renderFinishButtons();
  renderQtyButtons();
  updateConfiguredActions();
  initAnimations();
  initCardTilt();
});
