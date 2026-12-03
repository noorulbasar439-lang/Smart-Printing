/**
 * Smart Printing — Individual Category Page Controller
 */

import { animateFilteredCards, initAnimations, initCardTilt } from '../animations';
import { escapeHtml, renderProductCard } from '../components';
import { CATEGORIES, getCategoryBySlug, getProductsByCategory } from '../data';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'categories', solidHeader: true });

  const params = new URLSearchParams(window.location.search);
  let currentSlug = params.get('slug') || CATEGORIES[0].slug;
  if (!CATEGORIES.some((c) => c.slug === currentSlug)) {
    currentSlug = CATEGORIES[0].slug;
  }

  let isInitial = true;

  const switcherEl = document.getElementById('category-switcher');
  const heroTitleEl = document.getElementById('category-hero-title');
  const heroLeadEl = document.getElementById('category-hero-lead');
  const breadcrumbEl = document.getElementById('category-breadcrumb-current');
  const spotlightImgEl = document.getElementById('category-spotlight-img') as HTMLImageElement | null;
  const capabilitiesEl = document.getElementById('category-capabilities');
  const productsGridEl = document.getElementById('category-products-grid');
  const quoteLinkEl = document.getElementById('category-quote-link') as HTMLAnchorElement | null;

  const renderCategoryView = (slug: string): void => {
    const category = getCategoryBySlug(slug);
    const items = getProductsByCategory(category.slug);

    document.title = `${category.name} | SMART PRINTING`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', category.heroSummary);
    }

    if (heroTitleEl) heroTitleEl.textContent = category.name;
    if (heroLeadEl) heroLeadEl.textContent = category.heroSummary;
    if (breadcrumbEl) breadcrumbEl.textContent = category.name;
    if (spotlightImgEl) {
      spotlightImgEl.src = category.image;
      spotlightImgEl.alt = category.name;
    }
    if (quoteLinkEl) {
      quoteLinkEl.href = `/quote.html?category=${encodeURIComponent(category.slug)}`;
    }

    if (capabilitiesEl) {
      capabilitiesEl.innerHTML = category.capabilities
        .map(
          (cap) => `
          <li>
            ${iconSvg('check-circle', '', 1.75)}
            <span>${escapeHtml(cap)}</span>
          </li>
        `
        )
        .join('');
    }

    if (productsGridEl) {
      productsGridEl.innerHTML = items.map((p, i) => renderProductCard(p, i, false)).join('');
      initCardTilt();
      if (!isInitial) {
        animateFilteredCards(productsGridEl);
      }
      isInitial = false;
    }

    if (switcherEl) {
      switcherEl.innerHTML = CATEGORIES.map(
        (c) => `
        <button
          type="button"
          class="filter-tab ${c.slug === category.slug ? 'is-active' : ''}"
          data-cat-switch="${c.slug}"
        >
          ${escapeHtml(c.name)}
        </button>
      `
      ).join('');

      switcherEl.querySelectorAll<HTMLButtonElement>('[data-cat-switch]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextSlug = btn.dataset.catSwitch || CATEGORIES[0].slug;
          const nextUrl = new URL(window.location.href);
          nextUrl.searchParams.set('slug', nextSlug);
          window.history.replaceState({}, '', nextUrl.toString());
          renderCategoryView(nextSlug);
        });
      });
    }
  };

  renderCategoryView(currentSlug);
  initAnimations();
});
