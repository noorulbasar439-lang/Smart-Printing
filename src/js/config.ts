/**
 * Smart Printing — Editable Site Configuration
 * Update WhatsApp number, contact channels, and client testimonials here.
 */

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  position: string;
  company: string;
  city: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'SMART PRINTING',
  tagline: 'Precision Commercial Printing & Corporate Branding Solutions',
  whatsappNumber: '966500000000', // Replace with active Saudi WhatsApp business number (country code + digits, no +)
  phoneDisplay: '+966 50 000 0000',
  email: 'quotes@smartprinting.sa',
  address: 'Al Olaya Industrial & Print District, Riyadh 12214, Saudi Arabia',
  workingHours: 'Sunday – Thursday, 8:30 AM – 6:30 PM (AST)',
  deliveryCoverage: 'Riyadh, Jeddah, Dammam, Khobar, Makkah, Madinah & all 13 Saudi regions',
  social: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    x: 'https://x.com',
  },
  testimonials: [
    {
      id: 't1',
      quote:
        'Switching our executive stationery and client welcome boxes to Smart Printing standardized color accuracy across every branch in Riyadh and Jeddah. Delivery arrived two days ahead of our annual summit.',
      authorName: 'Tariq Al-Mansour',
      position: 'Head of Brand Operations',
      company: 'Al-Noor Real Estate Partners',
      city: 'Riyadh',
    },
    {
      id: 't2',
      quote:
        'Their rigid packaging and gold-foiled catalogues elevated our seasonal retail launch immediately. Having one production partner handle print proofs, finishing, and store signage saved weeks of coordination.',
      authorName: 'Laila Al-Harbi',
      position: 'Marketing Director',
      company: 'Mirath Luxury Hospitality',
      city: 'Jeddah',
    },
    {
      id: 't3',
      quote:
        'For our industrial trade exhibitions in Dammam, Smart Printing produced backlit fabric walls, roll-up stands, and 5,000 product brochures with zero color shift between large-format and offset runs.',
      authorName: 'Faisal Al-Qahtani',
      position: 'Corporate Communications Lead',
      company: 'Eastern Gulf Engineering',
      city: 'Dammam',
    },
  ] as TestimonialItem[],
  faqs: [
    {
      question: 'What artwork file formats do you accept for commercial printing?',
      answer:
        'We recommend press-ready PDF (PDF/X-1a or PDF/X-4) in CMYK color mode at 300 DPI with 3mm bleed and outlined fonts. We also accept Adobe Illustrator (.AI), EPS, and high-resolution PSD or PNG files—our prepress team reviews every file before production.',
    },
    {
      question: 'How fast is production and delivery across Saudi Arabia?',
      answer:
        'Standard digital business cards, flyers, and roll-up banners ship within 24 to 48 hours in Riyadh. Offset catalogues, custom rigid boxes, and large-format exhibition builds typically complete in 4 to 7 working days with tracked courier delivery across all 13 Saudi regions.',
    },
    {
      question: 'Do you provide physical proofs or paper stock samples before bulk orders?',
      answer:
        'Yes. For corporate contracts, custom packaging runs, and multi-page catalogues, we provide calibrated digital soft proofs for every order and can arrange physical press proofs or our cotton/specialty paper swatch kit upon request.',
    },
    {
      question: 'What luxury finishing options are available?',
      answer:
        'Our finishing studio offers hot foil stamping (champagne gold, rose gold, silver, matte black), blind debossing and embossing, velvet soft-touch lamination, raised spot UV varnish, gilded edge painting, and custom die-cutting.',
    },
    {
      question: 'Can I order low minimum quantities for bespoke packaging or apparel?',
      answer:
        'Digital mailer boxes, branded apparel, ceramic mugs, and corporate gift sets start from 25 to 50 units, while offset litho runs and custom rigid magnetic boxes offer tiered volume pricing starting from 100 units.',
    },
    {
      question: 'How do I request a custom corporate quotation?',
      answer:
        'Use any Request Quote button on our product pages or fill out the quotation form with your quantity, specifications, and optional artwork file. Our estimators respond within 4 business hours with an itemized quote and turnaround schedule.',
    },
  ] as FaqItem[],
};

export function buildWhatsAppUrl(message: string): string {
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
