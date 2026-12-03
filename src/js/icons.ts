/**
 * Smart Printing — Lucide SVG Icon Helper
 * Uses official `lucide` icon definitions for UI icons and crisp inline brand marks for social links.
 */

import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  Globe,
  Layers,
  Mail,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Package,
  Palette,
  Phone,
  Plus,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
  createElement,
} from 'lucide';

const ICONS = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  award: Award,
  check: Check,
  'check-circle': CheckCircle2,
  'chevron-right': ChevronRight,
  clock: Clock,
  'file-check': FileCheck2,
  globe: Globe,
  layers: Layers,
  mail: Mail,
  'map-pin': MapPin,
  maximize: Maximize2,
  menu: Menu,
  'message-circle': MessageCircle,
  package: Package,
  palette: Palette,
  phone: Phone,
  plus: Plus,
  printer: Printer,
  search: Search,
  'shield-check': ShieldCheck,
  sparkles: Sparkles,
  trash: Trash2,
  'upload-cloud': UploadCloud,
  x: X,
} as const;

const BRAND_SVGS: Record<'instagram' | 'linkedin' | 'twitter', string> = {
  instagram: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
  linkedin: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  twitter: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>`,
};

export type IconName = keyof typeof ICONS | keyof typeof BRAND_SVGS;

export function iconSvg(name: IconName, className = '', strokeWidth = 1.75): string {
  if (name === 'instagram' || name === 'linkedin' || name === 'twitter') {
    return BRAND_SVGS[name];
  }

  const iconNode = ICONS[name];
  const el = createElement(iconNode, {
    class: className,
    'stroke-width': strokeWidth,
    'aria-hidden': 'true',
  });
  return el.outerHTML;
}
