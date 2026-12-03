/**
 * Smart Printing — All Products Catalog Controller
 */

import { animateFilteredCards, initAnimations, initCardTilt } from '../animations';
import { renderProductCard } from '../components';
import { CATEGORIES, PRODUCTS, type ProductCollection } from '../data';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'products', solidHeader: true });

  const gridEl = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const searchInput = document.getElementById('catalog-search') as HTMLInputElement | null;
  const sortSelect = document.getElementById('catalog-sort') as HTMLSelectElement | null;
  const categoryTabsEl = document.getElementById('catalog-category-tabs');
  const collectionTabsEl = document.getElementById('catalog-collection-tabs');

  let activeCategory = 'all';
  let activeCollection: 'all' | ProductCollection = 'all';
  let searchQuery = '';
  let sortMode = 'featured';
  let isInitialRender = true;

  // Read initial params if linked from another page
  const params = new URLSearchParams(window.location.search);
  const paramCollection = params.get('collection');
  const paramCategory = params.get('category');
  const paramQuery = params.get('q');
  if (
    paramCollection === 'popular' ||
    paramCollection === 'new-arrivals' ||
    paramCollection === 'premium' ||
    paramCollection === 'reordered'
  ) {
    activeCollection = paramCollection;
  }
  if (paramCategory && CATEGORIES.some((c) => c.slug === paramCategory)) {
    activeCategory = paramCategory;
  }
  if (paramQuery) {
    searchQuery = paramQuery;
    if (searchInput) searchInput.value = paramQuery;
  }

  const syncUrlParams = (): void => {
    const nextUrl = new URL(window.location.href);
    if (activeCategory !== 'all') {
      nextUrl.searchParams.set('category', activeCategory);
    } else {
      nextUrl.searchParams.delete('category');
    }
    if (activeCollection !== 'all') {
      nextUrl.searchParams.set('collection', activeCollection);
    } else {
      nextUrl.searchParams.delete('collection');
    }
    if (searchQuery.trim()) {
      nextUrl.searchParams.set('q', searchQuery.trim());
    } else {
      nextUrl.searchParams.delete('q');
    }
    window.history.replaceState({}, '', nextUrl.toString());
  };

  const renderCategoryTabs = (): void => {
    if (!categoryTabsEl) return;
    const tabs = [
      { slug: 'all', name: 'All Categories' },
      ...CATEGORIES.map((c) => ({ slug: c.slug, name: c.name })),
    ];
    categoryTabsEl.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="filter-tab ${t.slug === activeCategory ? 'is-active' : ''}" data-cat="${t.slug}">${t.name}</button>`
      )
      .join('');

    categoryTabsEl.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat || 'all';
        renderCategoryTabs();
        renderProducts();
      });
    });
  };

  const renderCollectionTabs = (): void => {
    if (!collectionTabsEl) return;
    const collections: { key: 'all' | ProductCollection; label: string }[] = [
      { key: 'all', label: 'All Collections' },
      { key: 'popular', label: 'Most Popular' },
      { key: 'new-arrivals', label: 'New Arrivals' },
      { key: 'premium', label: 'Premium Editions' },
      { key: 'reordered', label: 'Most Reordered' },
    ];
    collectionTabsEl.innerHTML = collections
      .map(
        (col) =>
          `<button type="button" class="filter-tab ${col.key === activeCollection ? 'is-active' : ''}" data-col="${col.key}">${col.label}</button>`
      )
      .join('');

    collectionTabsEl.querySelectorAll<HTMLButtonElement>('[data-col]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCollection = (btn.dataset.col as 'all' | ProductCollection) || 'all';
        renderCollectionTabs();
        renderProducts();
      });
    });
  };

  const renderProducts = (): void => {
    if (!gridEl) return;
    syncUrlParams();

    let list = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.categorySlug === activeCategory;
      const matchesCol = activeCollection === 'all' || p.collections.includes(activeCollection);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.longDesc.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.specs.material.toLowerCase().includes(q);
      return matchesCat && matchesCol && matchesSearch;
    });

    if (sortMode === 'price-asc') {
      list = [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    } else if (sortMode === 'price-desc') {
      list = [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    } else if (sortMode === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (countEl) {
      countEl.textContent = `Showing ${list.length} of ${PRODUCTS.length} printing solutions`;
    }

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>No matching print products found</h3>
          <p>Try clearing your search filter or request a bespoke custom printing quotation.</p>
          <button type="button" class="btn btn--primary btn--sm" id="reset-catalog-filters">
            Reset All Filters
          </button>
        </div>
      `;
      document.getElementById('reset-catalog-filters')?.addEventListener('click', () => {
        activeCategory = 'all';
        activeCollection = 'all';
        searchQuery = '';
        sortMode = 'featured';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        renderCategoryTabs();
        renderCollectionTabs();
        renderProducts();
      });
      return;
    }

    gridEl.innerHTML = list.map((p, i) => renderProductCard(p, i, false)).join('');
    initCardTilt();

    if (!isInitialRender) {
      animateFilteredCards(gridEl);
    }
    isInitialRender = false;
  };

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderProducts();
  });

  sortSelect?.addEventListener('change', () => {
    sortMode = sortSelect.value;
    renderProducts();
  });

  const searchIconEl = document.getElementById('catalog-search-icon');
  if (searchIconEl) {
    searchIconEl.innerHTML = iconSvg('search', '', 1.75);
  }

  renderCategoryTabs();
  renderCollectionTabs();
  renderProducts();
  initAnimations();
});
