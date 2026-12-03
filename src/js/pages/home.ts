/**
 * Smart Printing — Home Page Controller
 */

import { initAnimations } from '../animations';
import {
  renderCategoryCard,
  renderFaqAccordion,
  renderProductCard,
  renderQuoteFormMarkup,
  renderTestimonialCard,
} from '../components';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config';
import { CATEGORIES, getProductsByCollection } from '../data';
import { initCarousel, initFaqAccordions, initQuoteForm } from '../forms';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'home', solidHeader: false });

  // Most Popular Products (10)
  const popularGrid = document.getElementById('popular-products-grid');
  if (popularGrid) {
    popularGrid.innerHTML = getProductsByCollection('popular')
      .map((product, i) => renderProductCard(product, i, false))
      .join('');
  }

  // New Arrivals (10)
  const arrivalsGrid = document.getElementById('new-arrivals-grid');
  if (arrivalsGrid) {
    arrivalsGrid.innerHTML = getProductsByCollection('new-arrivals')
      .map((product, i) => renderProductCard(product, i, false))
      .join('');
  }

  // Premium Products (10)
  const premiumGrid = document.getElementById('premium-products-grid');
  if (premiumGrid) {
    premiumGrid.innerHTML = getProductsByCollection('premium')
      .map((product, i) => renderProductCard(product, i, true))
      .join('');
  }

  // 7 Product Categories
  const categoriesGrid = document.getElementById('categories-grid');
  if (categoriesGrid) {
    categoriesGrid.innerHTML = CATEGORIES.map((cat, idx) => renderCategoryCard(cat, idx)).join('');
  }

  // Most Reordered Horizontal Carousel
  const reorderedTrack = document.getElementById('reordered-carousel-track');
  if (reorderedTrack) {
    reorderedTrack.innerHTML = getProductsByCollection('reordered')
      .map(
        (product, i) =>
          `<div class="carousel-slide">${renderProductCard(product, i, false)}</div>`
      )
      .join('');
    initCarousel('reordered-carousel');
  }

  // Testimonials
  const testimonialsGrid = document.getElementById('testimonials-grid');
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = SITE_CONFIG.testimonials
      .map((item) => renderTestimonialCard(item))
      .join('');
  }

  // FAQ Accordion
  const faqMount = document.getElementById('faq-accordion-mount');
  if (faqMount) {
    faqMount.innerHTML = renderFaqAccordion();
    initFaqAccordions();
  }

  // Home Quote Request Section
  const quoteMount = document.getElementById('home-quote-form-mount');
  if (quoteMount) {
    quoteMount.innerHTML = renderQuoteFormMarkup('home-quote-form');
    initQuoteForm('#home-quote-form');
  }

  // WhatsApp shortcut on quote aside
  const waBtn = document.getElementById('home-quote-whatsapp');
  if (waBtn instanceof HTMLAnchorElement) {
    waBtn.href = buildWhatsAppUrl(
      'Hello Smart Printing, I would like a quick commercial printing quote.'
    );
  }

  // Inject crisp Lucide icons into static icon slots
  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon as Parameters<typeof iconSvg>[0];
    if (name) {
      el.innerHTML = iconSvg(name, '', 1.75);
    }
  });

  initAnimations();
});
