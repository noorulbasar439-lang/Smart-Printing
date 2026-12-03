/**
 * Smart Printing — Contact Us Page Controller
 */

import { initAnimations } from '../animations';
import { escapeHtml } from '../components';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'contact', solidHeader: true });

  const phoneEl = document.getElementById('contact-phone-link') as HTMLAnchorElement | null;
  const emailEl = document.getElementById('contact-email-link') as HTMLAnchorElement | null;
  const addressEl = document.getElementById('contact-address-text');
  const hoursEl = document.getElementById('contact-hours-text');
  const waBtn = document.getElementById('contact-whatsapp-btn') as HTMLAnchorElement | null;

  if (phoneEl) {
    phoneEl.textContent = SITE_CONFIG.phoneDisplay;
    phoneEl.href = `tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`;
  }
  if (emailEl) {
    emailEl.textContent = SITE_CONFIG.email;
    emailEl.href = `mailto:${SITE_CONFIG.email}`;
  }
  if (addressEl) addressEl.textContent = SITE_CONFIG.address;
  if (hoursEl) hoursEl.textContent = SITE_CONFIG.workingHours;
  if (waBtn) {
    waBtn.href = buildWhatsAppUrl(
      'Hello Smart Printing, I would like to connect with your Riyadh corporate team.'
    );
  }

  const form = document.getElementById('contact-inquiry-form') as HTMLFormElement | null;
  const statusEl = document.getElementById('contact-form-status');

  form?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      field.classList.remove('is-invalid');
      const errEl = form.querySelector<HTMLElement>(`[data-error-for="${field.name}"]`);
      if (errEl) errEl.textContent = '';
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.';
    if (phone.replace(/\D/g, '').length < 8) errors.phone = 'Please enter a valid phone or WhatsApp number.';
    if (message.length < 10) errors.message = 'Please share a brief overview of your inquiry.';

    form.querySelectorAll<HTMLElement>('.form-error').forEach((el) => {
      el.textContent = '';
    });
    form.querySelectorAll('.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
    });

    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, msg]) => {
        const errEl = form.querySelector<HTMLElement>(`[data-error-for="${field}"]`);
        const inputEl = form.querySelector<HTMLElement>(`[name="${field}"]`);
        if (errEl) errEl.textContent = msg;
        if (inputEl) inputEl.classList.add('is-invalid');
      });
      return;
    }

    if (statusEl) {
      statusEl.hidden = false;
      const waText = `Hello Smart Printing, inquiry from ${name} (${phone}): ${message}`;
      statusEl.innerHTML = `
        <h4>Message Sent Successfully</h4>
        <p>Thank you, <strong>${escapeHtml(name)}</strong>. Our account desk will reply to <strong>${escapeHtml(email)}</strong> shortly.</p>
        <div class="form-status-actions">
          <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
            ${iconSvg('message-circle', '', 1.75)} Continue on WhatsApp
          </a>
        </div>
      `;
    }
    form.reset();
  });

  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon as Parameters<typeof iconSvg>[0];
    if (name) el.innerHTML = iconSvg(name, '', 1.75);
  });

  initAnimations();
});
