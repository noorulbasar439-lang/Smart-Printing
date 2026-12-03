/**
 * Smart Printing — Shared Header, Mobile Drawer & Footer Shell
 */

import { SITE_CONFIG, buildWhatsAppUrl } from './config';
import { CATEGORIES } from './data';
import { iconSvg } from './icons';

export type NavKey = 'home' | 'about' | 'products' | 'categories' | 'services' | 'contact' | 'quote';

export interface LayoutOptions {
  activeNav: NavKey;
  solidHeader?: boolean;
}

const NAV_ITEMS: { key: NavKey; label: string; href: string }[] = [
  { key: 'home', label: 'Home', href: '/index.html' },
  { key: 'about', label: 'About', href: '/about.html' },
  { key: 'products', label: 'Products', href: '/products.html' },
  { key: 'categories', label: 'Categories', href: '/category.html' },
  { key: 'services', label: 'Services', href: '/about.html#services' },
  { key: 'contact', label: 'Contact', href: '/contact.html' },
];

export function initLayout(options: LayoutOptions): void {
  const headerMount = document.getElementById('site-header');
  const footerMount = document.getElementById('site-footer');

  const resolveActiveNav = (): NavKey => {
    if (options.activeNav === 'about' && window.location.hash === '#services') {
      return 'services';
    }
    return options.activeNav;
  };

  if (headerMount) {
    headerMount.innerHTML = renderHeaderMarkup(resolveActiveNav(), Boolean(options.solidHeader));
    setupHeaderScrollBehavior(Boolean(options.solidHeader));
    setupMobileDrawer();

    window.addEventListener('hashchange', () => {
      const activeKey = resolveActiveNav();
      headerMount.querySelectorAll<HTMLAnchorElement>('.header-nav-link, .mobile-drawer-link').forEach((link) => {
        const key = link.dataset.navKey as NavKey | undefined;
        link.classList.toggle('is-active', key === activeKey);
      });
    });
  }

  if (footerMount) {
    footerMount.innerHTML = renderFooterMarkup();
  }
}

function renderHeaderMarkup(activeNav: NavKey, solidHeader: boolean): string {
  const linksHtml = NAV_ITEMS.map(
    (item) =>
      `<a href="${item.href}" data-nav-key="${item.key}" class="header-nav-link ${item.key === activeNav ? 'is-active' : ''}">${item.label}</a>`
  ).join('');

  const mobileLinksHtml = NAV_ITEMS.map(
    (item) => `
      <a href="${item.href}" data-nav-key="${item.key}" class="mobile-drawer-link ${item.key === activeNav ? 'is-active' : ''}">
        <span>${item.label}</span>
        ${iconSvg('chevron-right', '', 1.75)}
      </a>
    `
  ).join('');

  return `
    <header class="site-header ${solidHeader ? 'is-solid' : ''}" id="main-header">
      <div class="container header-inner">
        <a href="/index.html" class="brand-wordmark">${SITE_CONFIG.brandName}</a>

        <nav class="header-nav" aria-label="Primary Navigation">
          ${linksHtml}
        </nav>

        <div class="header-actions">
          <a href="/quote.html" class="btn btn--sm header-quote-btn">
            Get a Quote
          </a>
          <button
            type="button"
            class="mobile-menu-toggle"
            id="mobile-menu-open"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            ${iconSvg('menu', '', 1.9)}
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
    <aside
      class="mobile-drawer"
      id="mobile-drawer"
      aria-label="Mobile Navigation"
      aria-hidden="true"
    >
      <div>
        <div class="mobile-drawer-top">
          <span class="brand-wordmark">${SITE_CONFIG.brandName}</span>
          <button
            type="button"
            class="mobile-drawer-close"
            id="mobile-menu-close"
            aria-label="Close navigation menu"
          >
            ${iconSvg('x', '', 1.9)}
          </button>
        </div>

        <nav class="mobile-drawer-nav" aria-label="Mobile Links">
          ${mobileLinksHtml}
        </nav>
      </div>

      <div class="mobile-drawer-footer">
        <a href="/quote.html" class="btn btn--gold">
          Get a Quote ${iconSvg('arrow-right', '', 1.75)}
        </a>
        <a
          href="${buildWhatsAppUrl('Hello Smart Printing, I would like to discuss a printing order.')}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--outline-light"
        >
          ${iconSvg('message-circle', '', 1.75)} Chat on WhatsApp
        </a>
      </div>
    </aside>
  `;
}

function setupHeaderScrollBehavior(solidHeader: boolean): void {
  const header = document.getElementById('main-header');
  if (!header) return;

  if (solidHeader) {
    header.classList.add('is-solid');
    return;
  }

  const updateScroll = (): void => {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
}

function setupMobileDrawer(): void {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('mobile-drawer-backdrop');

  if (!openBtn || !closeBtn || !drawer || !backdrop) return;

  const setOpen = (isOpen: boolean): void => {
    drawer.classList.toggle('is-open', isOpen);
    backdrop.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) {
      closeBtn.focus();
    } else {
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => setOpen(true));
  closeBtn.addEventListener('click', () => setOpen(false));
  backdrop.addEventListener('click', () => setOpen(false));

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }
  });
}

function renderFooterMarkup(): string {
  const categoryLinks = CATEGORIES.map(
    (c) =>
      `<li><a href="/category.html?slug=${encodeURIComponent(c.slug)}" class="footer-link">${c.name}</a></li>`
  ).join('');

  const whatsappHref = buildWhatsAppUrl('Hello Smart Printing, I have an inquiry about your printing services.');

  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand">${SITE_CONFIG.brandName}</div>
            <p class="footer-about">
              Commercial offset, digital, large-format, and luxury packaging production serving corporate brands, hospitality groups, and retailers across Saudi Arabia.
            </p>
            <div class="footer-socials">
              <a href="${SITE_CONFIG.social.instagram}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Instagram">
                ${iconSvg('instagram', '', 1.75)}
              </a>
              <a href="${SITE_CONFIG.social.linkedin}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="LinkedIn">
                ${iconSvg('linkedin', '', 1.75)}
              </a>
              <a href="${SITE_CONFIG.social.x}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="X">
                ${iconSvg('twitter', '', 1.75)}
              </a>
              <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="WhatsApp">
                ${iconSvg('message-circle', '', 1.75)}
              </a>
            </div>
          </div>

          <div>
            <h3 class="footer-heading">Product Categories</h3>
            <ul class="footer-links">
              ${categoryLinks}
            </ul>
          </div>

          <div>
            <h3 class="footer-heading">Company & Links</h3>
            <ul class="footer-links">
              <li><a href="/index.html" class="footer-link">Home</a></li>
              <li><a href="/about.html" class="footer-link">About Smart Printing</a></li>
              <li><a href="/about.html#services" class="footer-link">Production Services</a></li>
              <li><a href="/products.html" class="footer-link">All Products</a></li>
              <li><a href="/quote.html" class="footer-link">Request a Quote</a></li>
              <li><a href="/contact.html" class="footer-link">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-heading">Contact Riyadh Studio</h3>
            <div class="footer-contact-item">
              ${iconSvg('map-pin', '', 1.75)}
              <span>${SITE_CONFIG.address}</span>
            </div>
            <div class="footer-contact-item">
              ${iconSvg('phone', '', 1.75)}
              <a href="tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}">${SITE_CONFIG.phoneDisplay}</a>
            </div>
            <div class="footer-contact-item">
              ${iconSvg('mail', '', 1.75)}
              <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
            </div>
            <div class="footer-contact-item">
              ${iconSvg('clock', '', 1.75)}
              <span>${SITE_CONFIG.workingHours}</span>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 ${SITE_CONFIG.brandName}. All rights reserved.</span>
          <span>Nationwide Commercial Delivery Across Saudi Arabia</span>
        </div>
      </div>
    </footer>
  `;
}
