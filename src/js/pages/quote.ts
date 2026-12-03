/**
 * Smart Printing — Dedicated Request a Quote Page Controller
 */

import { initAnimations } from '../animations';
import { renderQuoteFormMarkup } from '../components';
import { buildWhatsAppUrl } from '../config';
import { initQuoteForm } from '../forms';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'quote', solidHeader: true });

  const formMount = document.getElementById('quote-page-form-mount');
  if (formMount) {
    formMount.innerHTML = renderQuoteFormMarkup('dedicated-quote-form');
    initQuoteForm('#dedicated-quote-form');
  }

  const waBtn = document.getElementById('quote-page-whatsapp');
  if (waBtn instanceof HTMLAnchorElement) {
    waBtn.href = buildWhatsAppUrl(
      'Hello Smart Printing, I would like to request a custom printing quotation.'
    );
  }

  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon as Parameters<typeof iconSvg>[0];
    if (name) {
      el.innerHTML = iconSvg(name, '', 1.75);
    }
  });

  initAnimations();
});
