/**
 * Smart Printing — About Us & Services Page Controller
 */

import { initAnimations } from '../animations';
import { iconSvg } from '../icons';
import { initLayout } from '../layout';

document.addEventListener('DOMContentLoaded', () => {
  initLayout({ activeNav: 'about', solidHeader: true });

  document.querySelectorAll<HTMLElement>('[data-icon]').forEach((el) => {
    const name = el.dataset.icon as Parameters<typeof iconSvg>[0];
    if (name) {
      el.innerHTML = iconSvg(name, '', 1.75);
    }
  });

  initAnimations();
});
