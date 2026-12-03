/**
 * Smart Printing — Product Categories & Complete Catalog Data
 */

export type ProductCollection = 'popular' | 'new-arrivals' | 'premium' | 'reordered';

export interface Category {
  slug: string;
  name: string;
  shortDesc: string;
  heroSummary: string;
  image: string;
  featured?: boolean;
  capabilities: string[];
}

export interface Product {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDesc: string;
  longDesc: string;
  startingPrice: number;
  unitLabel: string;
  minQty: number;
  leadTime: string;
  image: string;
  objectPosition?: string;
  collections: ProductCollection[];
  specs: {
    material: string;
    finish: string;
    dimensions: string;
    printMethod: string;
  };
  finishingOptions: string[];
  quantityTiers: { qty: number; multiplier: number }[];
}

export const IMAGES = {
  hero: '/src/assets/images/hero_print_suite_1796282515417.jpg',
  stationery: '/src/assets/images/cat_business_stationery_1796282516232.jpg',
  packaging: '/src/assets/images/cat_packaging_boxes_1796282516283.jpg',
  marketing: '/src/assets/images/cat_marketing_brochures_1796282518259.jpg',
  largeFormat: '/src/assets/images/cat_large_format_signage_1796282518284.jpg',
  merch: '/src/assets/images/cat_promotional_apparel_1796282518162.jpg',
};

export const CATEGORIES: Category[] = [
  {
    slug: 'business-stationery',
    name: 'Business & Stationery',
    shortDesc:
      'Cotton business cards, letterheads, folders, notepads, and carbonless invoice books.',
    heroSummary:
      'Tactile corporate stationery crafted on European cotton stocks, uncoated archival papers, and custom foil-stamped boards.',
    image: IMAGES.stationery,
    featured: true,
    capabilities: [
      '350gsm to 700gsm duplex cotton & silk boards',
      'Hot foil stamping, blind emboss & painted edges',
      'Precision Pantone color matching for corporate identity',
    ],
  },
  {
    slug: 'marketing-print-ads',
    name: 'Marketing & Print Ads',
    shortDesc:
      'Catalogues, bi-fold brochures, event flyers, rack cards, menus, and corporate newsletters.',
    heroSummary:
      'High-definition offset and digital collateral engineered for product launches, retail promotions, and executive briefings.',
    image: IMAGES.marketing,
    capabilities: [
      'Saddle-stitched, PUR perfect bound & wire-o bindings',
      'Matte, silk, soft-touch velvet & spot UV coatings',
      'Same-day digital runs or high-volume litho press',
    ],
  },
  {
    slug: 'large-format',
    name: 'Large Format',
    shortDesc:
      'Wall murals, vehicle wraps, window graphics, floor graphics, and architectural posters.',
    heroSummary:
      'UV-cured wide-format production using 3M cast vinyls, architectural wallcoverings, and weather-rated outdoor inks.',
    image: IMAGES.largeFormat,
    capabilities: [
      'Up to 3.2m seamless roll width in ultra-high DPI',
      'UV, scratch, and Saudi summer heat resistant films',
      'Professional site survey and installation across KSA',
    ],
  },
  {
    slug: 'packaging-labels',
    name: 'Packaging & Labels',
    shortDesc:
      'Rigid gift boxes, custom mailer boxes, corrugated shippers, and branded tissue paper.',
    heroSummary:
      'Structural packaging designed and fabricated in-house with bespoke foam inserts, magnetic closures, and foil branding.',
    image: IMAGES.packaging,
    featured: true,
    capabilities: [
      'Custom CAD dieline prototyping prior to bulk production',
      '1200gsm greyboard rigid boxes & E-flute corrugated mailers',
      'Food-safe & luxury retail finishing standards',
    ],
  },
  {
    slug: 'promotional-gifts',
    name: 'Promotional & Corporate Gifts',
    shortDesc:
      'Engraved metal pens, ceramic mugs, executive notebooks, and custom metal USB drives.',
    heroSummary:
      'Curated corporate gifting suites customized with fiber laser engraving, UV rotary print, and debossed leatherette.',
    image: IMAGES.merch,
    capabilities: [
      'Precision laser engraving & full-color UV branding',
      'Ready-to-gift boxed corporate onboarding sets',
      'Fast bulk fulfillment for conferences & Ramadan gifts',
    ],
  },
  {
    slug: 'branded-apparel',
    name: 'Branded Apparel',
    shortDesc:
      'Heavyweight printed t-shirts, embroidered corporate caps, and event team uniforms.',
    heroSummary:
      'Combed ring-spun cotton garments and structured twill headwear finished with high-density embroidery or screen printing.',
    image: IMAGES.merch,
    capabilities: [
      'DTG, screen printing, and multi-head 3D embroidery',
      '220gsm–260gsm luxury cotton blanks in corporate palettes',
      'Individual polybagging & size-assorted dispatch',
    ],
  },
  {
    slug: 'signage-displays',
    name: 'Signage & Displays',
    shortDesc:
      'Anodized roll-up banners, backlit SEG fabric lightboxes, and point-of-sale displays.',
    heroSummary:
      'Modular exhibition stands, aluminum tension-fabric walls, and portable display hardware built for repeated trade shows.',
    image: IMAGES.largeFormat,
    capabilities: [
      'Tool-free tension fabric & SEG LED backlit frames',
      'Heavy-duty broad-base anodized aluminum cassettes',
      'Anti-curl blockout polyester & textile media',
    ],
  },
];

export const PRODUCTS: Product[] = [
  // MOST POPULAR (10)
  {
    slug: 'premium-business-cards',
    name: 'Premium Business Cards',
    categorySlug: 'business-stationery',
    categoryName: 'Business & Stationery',
    shortDesc: '400gsm velvet-laminated cards with crisp corners and optional spot UV highlights.',
    longDesc:
      'Engineered to leave a lasting first impression, our Premium Business Cards pair heavy 400gsm silk art board with velvety soft-touch matte lamination and razor-sharp guillotine finishing.',
    startingPrice: 140,
    unitLabel: 'per 250 cards',
    minQty: 250,
    leadTime: '24–48 Hours',
    image: IMAGES.hero,
    objectPosition: 'center center',
    collections: ['popular', 'reordered'],
    specs: {
      material: '400gsm Italian Silk Cardstock',
      finish: 'Soft-Touch Matte + Raised Spot UV',
      dimensions: '90 × 54 mm (Standard) / 85 × 55 mm',
      printMethod: 'HD Offset / Indigo Digital CMYK',
    },
    finishingOptions: ['Matte Velvet', 'Raised Spot UV', 'Gold Foil Accent', 'Rounded Corners'],
    quantityTiers: [
      { qty: 250, multiplier: 1 },
      { qty: 500, multiplier: 1.65 },
      { qty: 1000, multiplier: 2.7 },
      { qty: 2500, multiplier: 5.5 },
    ],
  },
  {
    slug: 'event-flyers',
    name: 'Event Flyers',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'Vibrant full-bleed A5 and A4 promotional flyers on crisp 170gsm–300gsm coated stock.',
    longDesc:
      'High-impact promotional flyers printed with calibrated rich blacks and luminous color saturation, ideal for retail openings, exhibitions, and corporate roadshows.',
    startingPrice: 180,
    unitLabel: 'per 500 flyers',
    minQty: 500,
    leadTime: '24–48 Hours',
    image: IMAGES.marketing,
    objectPosition: 'right center',
    collections: ['popular', 'reordered'],
    specs: {
      material: '170gsm / 250gsm Gloss or Silk Art Paper',
      finish: 'Aqueous Protective Coating',
      dimensions: 'A5 (148 × 210 mm) or A4 (210 × 297 mm)',
      printMethod: '4-Color Offset Lithography',
    },
    finishingOptions: ['Silk Matte', 'High Gloss', 'Matte Lamination (300gsm)'],
    quantityTiers: [
      { qty: 500, multiplier: 1 },
      { qty: 1000, multiplier: 1.55 },
      { qty: 2500, multiplier: 2.9 },
      { qty: 5000, multiplier: 4.8 },
    ],
  },
  {
    slug: 'roll-up-banners',
    name: 'Roll-Up Banners',
    categorySlug: 'signage-displays',
    categoryName: 'Signage & Displays',
    shortDesc: 'Heavy-base anodized aluminum stand with anti-curl blockout graphic and carry case.',
    longDesc:
      'Designed for conferences, hotel lobbies, and retail showrooms, featuring a stable wide-footprint aluminum cassette and light-blocking matte polyester print.',
    startingPrice: 220,
    unitLabel: 'per unit (complete kit)',
    minQty: 1,
    leadTime: '24 Hours',
    image: IMAGES.largeFormat,
    objectPosition: 'center center',
    collections: ['popular', 'reordered'],
    specs: {
      material: '320gsm Grey-Back Anti-Curl Blockout Film',
      finish: 'Non-Glare Satin Scratch-Resistant',
      dimensions: '85 × 200 cm / 100 × 200 cm',
      printMethod: '1440 DPI Eco-Solvent / UV Ink',
    },
    finishingOptions: ['85 × 200 cm Luxury Base', '100 × 200 cm Wide Base', 'Double-Sided Cassette'],
    quantityTiers: [
      { qty: 1, multiplier: 1 },
      { qty: 5, multiplier: 4.5 },
      { qty: 10, multiplier: 8.4 },
      { qty: 25, multiplier: 19 },
    ],
  },
  {
    slug: 'custom-mailer-boxes',
    name: 'Custom Mailer Boxes',
    categorySlug: 'packaging-labels',
    categoryName: 'Packaging & Labels',
    shortDesc: 'Self-locking E-flute corrugated e-commerce boxes with inside & outside custom print.',
    longDesc:
      'Deliver an unforgettable unboxing experience with precision die-cut corrugated mailers engineered to withstand nationwide courier transit while showcasing your brand inside and out.',
    startingPrice: 680,
    unitLabel: 'per 100 boxes',
    minQty: 100,
    leadTime: '5–7 Working Days',
    image: IMAGES.packaging,
    objectPosition: 'right bottom',
    collections: ['popular', 'reordered'],
    specs: {
      material: '1.5mm E-Flute Kraft or White Corrugated Board',
      finish: 'Matte Scuff-Proof Varnish / Lamination',
      dimensions: 'Custom Sizing (e.g. 25 × 20 × 8 cm)',
      printMethod: 'Direct CMYK Litho Lamination',
    },
    finishingOptions: ['Exterior Print Only', 'Double-Sided Interior Print', 'Gold Foil Logo'],
    quantityTiers: [
      { qty: 100, multiplier: 1 },
      { qty: 250, multiplier: 2.15 },
      { qty: 500, multiplier: 3.8 },
      { qty: 1000, multiplier: 6.7 },
    ],
  },
  {
    slug: 'branded-pens',
    name: 'Branded Pens',
    categorySlug: 'promotional-gifts',
    categoryName: 'Promotional & Corporate Gifts',
    shortDesc: 'Weighted anodized metal ballpoint pens with precision fiber laser engraving.',
    longDesc:
      'Sleek aluminum-barrel executive pens balanced for daily comfort, permanently laser-engraved or UV-printed with your company wordmark.',
    startingPrice: 350,
    unitLabel: 'per 100 pens',
    minQty: 100,
    leadTime: '3–4 Working Days',
    image: IMAGES.merch,
    objectPosition: 'center bottom',
    collections: ['popular', 'reordered'],
    specs: {
      material: 'Brushed Anodized Aluminum / Brass Clip',
      finish: 'Matte Navy, Charcoal, or Champagne Metal',
      dimensions: '140 × 10 mm · German Black Ink Refill',
      printMethod: 'Fiber Laser Engraving / UV Pad Print',
    },
    finishingOptions: ['Laser Engraving', 'Full-Color UV Print', 'Individual Velvet Sleeve'],
    quantityTiers: [
      { qty: 100, multiplier: 1 },
      { qty: 250, multiplier: 2.2 },
      { qty: 500, multiplier: 3.9 },
      { qty: 1000, multiplier: 7.1 },
    ],
  },
  {
    slug: 'ceramic-mugs',
    name: 'Ceramic Mugs',
    categorySlug: 'promotional-gifts',
    categoryName: 'Promotional & Corporate Gifts',
    shortDesc: 'Matte and gloss 11oz corporate stoneware mugs with dishwasher-safe branding.',
    longDesc:
      'High-fired ceramic mugs tailored for office hospitality, client welcome kits, and branded merchandise, complete with optional kraft gift cartons.',
    startingPrice: 420,
    unitLabel: 'per 50 mugs',
    minQty: 50,
    leadTime: '3–5 Working Days',
    image: IMAGES.merch,
    objectPosition: 'left center',
    collections: ['popular'],
    specs: {
      material: 'Grade-A Stoneware Ceramic (330ml / 11oz)',
      finish: 'Matte Satin Glaze or High-Gloss Ceramic',
      dimensions: '95 mm Height × 82 mm Diameter',
      printMethod: 'Sublimation Wrap / Kiln Decal Print',
    },
    finishingOptions: ['Matte Navy Exterior', 'Classic White Full Wrap', 'Custom Gift Box'],
    quantityTiers: [
      { qty: 50, multiplier: 1 },
      { qty: 100, multiplier: 1.8 },
      { qty: 250, multiplier: 3.9 },
      { qty: 500, multiplier: 7.0 },
    ],
  },
  {
    slug: 'printed-t-shirts',
    name: 'Printed T-Shirts',
    categorySlug: 'branded-apparel',
    categoryName: 'Branded Apparel',
    shortDesc: '220gsm combed cotton crewnecks with crisp screen print or dense embroidery.',
    longDesc:
      'Breathable, pre-shrunk heavyweight cotton tees tailored for corporate events, retail teams, and brand merchandise lines across Saudi Arabia.',
    startingPrice: 750,
    unitLabel: 'per 25 shirts',
    minQty: 25,
    leadTime: '4–6 Working Days',
    image: IMAGES.merch,
    objectPosition: 'center center',
    collections: ['popular', 'reordered'],
    specs: {
      material: '100% Combed Ring-Spun Cotton (220gsm)',
      finish: 'Enzyme-Washed Soft Hand Feel',
      dimensions: 'Unisex XS – 3XL Size Run',
      printMethod: 'Plastisol Screen Print / DTG / Embroidery',
    },
    finishingOptions: ['Front & Back Screen Print', 'Chest Embroidery', 'Woven Neck Label'],
    quantityTiers: [
      { qty: 25, multiplier: 1 },
      { qty: 50, multiplier: 1.85 },
      { qty: 100, multiplier: 3.4 },
      { qty: 250, multiplier: 7.5 },
    ],
  },
  {
    slug: 'rack-cards',
    name: 'Rack Cards',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'Sleek DL and 4×9" counter display cards for hospitality, clinics, and tourism.',
    longDesc:
      'Thick 350gsm display rack cards engineered to stand upright in reception counters without curling, finished with crisp double-sided color.',
    startingPrice: 165,
    unitLabel: 'per 500 cards',
    minQty: 500,
    leadTime: '48 Hours',
    image: IMAGES.marketing,
    objectPosition: 'center bottom',
    collections: ['popular'],
    specs: {
      material: '350gsm Silk Art Board',
      finish: 'Matte or Gloss Lamination Both Sides',
      dimensions: '99 × 210 mm (DL) / 100 × 225 mm',
      printMethod: 'Double-Sided Offset CMYK',
    },
    finishingOptions: ['Matte Lamination', 'Gloss Lamination', 'Spot UV Highlight'],
    quantityTiers: [
      { qty: 500, multiplier: 1 },
      { qty: 1000, multiplier: 1.6 },
      { qty: 2500, multiplier: 3.1 },
      { qty: 5000, multiplier: 5.2 },
    ],
  },
  {
    slug: 'company-newsletters',
    name: 'Company Newsletters',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'Multi-page saddle-stitched quarterly bulletins and stakeholder reports.',
    longDesc:
      'Editorial-grade corporate newsletters and internal magazines printed on tactile uncoated or silk paper stocks with crisp saddle stitching.',
    startingPrice: 640,
    unitLabel: 'per 250 copies (8pp)',
    minQty: 250,
    leadTime: '3–5 Working Days',
    image: IMAGES.marketing,
    objectPosition: 'left top',
    collections: ['popular'],
    specs: {
      material: '150gsm Silk Text + 250gsm Cover',
      finish: '2-Staple Saddle Stitch & Square Fold',
      dimensions: 'A4 Finished (210 × 297 mm)',
      printMethod: 'Offset Sheetfed Lithography',
    },
    finishingOptions: ['8 Pages', '12 Pages', '16 Pages', 'Uncoated Archival Stock'],
    quantityTiers: [
      { qty: 250, multiplier: 1 },
      { qty: 500, multiplier: 1.6 },
      { qty: 1000, multiplier: 2.7 },
      { qty: 2500, multiplier: 5.4 },
    ],
  },
  {
    slug: 'wall-murals',
    name: 'Wall Murals',
    categorySlug: 'large-format',
    categoryName: 'Large Format',
    shortDesc: 'Custom architectural vinyl & textured canvas wallcoverings for offices and retail.',
    longDesc:
      'Transform corporate reception lobbies, boardrooms, and retail flagships with seamless high-resolution architectural wall murals printed with odorless Greenguard-certified inks.',
    startingPrice: 95,
    unitLabel: 'per sq. meter',
    minQty: 4,
    leadTime: '2–4 Working Days',
    image: IMAGES.largeFormat,
    objectPosition: 'center top',
    collections: ['popular'],
    specs: {
      material: 'Textured Matte Canvas Vinyl (300 micron)',
      finish: 'Anti-Glare Architectural Matte',
      dimensions: 'Custom Wall-to-Wall Paneling',
      printMethod: 'UV-Gel / Latex Odorless Wide Format',
    },
    finishingOptions: ['Smooth Matte Vinyl', 'Linen Canvas Texture', 'On-Site Riyadh Install'],
    quantityTiers: [
      { qty: 4, multiplier: 4 },
      { qty: 10, multiplier: 9.2 },
      { qty: 25, multiplier: 21 },
      { qty: 50, multiplier: 39 },
    ],
  },

  // NEW ARRIVALS (10)
  {
    slug: 'branded-notepads',
    name: 'Branded Notepads',
    categorySlug: 'business-stationery',
    categoryName: 'Business & Stationery',
    shortDesc: '50-sheet glued top-bound A5 and A4 desk pads with rigid greyboard backing.',
    longDesc:
      'Practical daily desk stationery featuring smooth 100gsm fountain-pen friendly writing paper, custom header branding, and sturdy cardboard backing.',
    startingPrice: 280,
    unitLabel: 'per 100 pads',
    minQty: 100,
    leadTime: '3–4 Working Days',
    image: IMAGES.stationery,
    objectPosition: 'center bottom',
    collections: ['new-arrivals'],
    specs: {
      material: '100gsm Uncoated Woodfree + 600gsm Backing',
      finish: 'Clean Tear-Off Top Glue Binding',
      dimensions: 'A5 (148 × 210 mm) or A4 (210 × 297 mm)',
      printMethod: 'Offset 1–4 Color Corporate Print',
    },
    finishingOptions: ['50 Sheets per Pad', '100 Sheets per Pad', 'Rounded Corners'],
    quantityTiers: [
      { qty: 100, multiplier: 1 },
      { qty: 250, multiplier: 2.1 },
      { qty: 500, multiplier: 3.7 },
      { qty: 1000, multiplier: 6.4 },
    ],
  },
  {
    slug: 'point-of-sale-posters',
    name: 'Point of Sale Posters',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'High-contrast retail campaign posters on rigid foamboard or 220gsm satin paper.',
    longDesc:
      'Sharp, glare-controlled retail campaign posters designed for storefronts, mall kiosks, and showroom display frames.',
    startingPrice: 190,
    unitLabel: 'per 25 posters',
    minQty: 25,
    leadTime: '24–48 Hours',
    image: IMAGES.marketing,
    objectPosition: 'center center',
    collections: ['new-arrivals'],
    specs: {
      material: '220gsm Satin Photo Paper / 5mm Foamboard',
      finish: 'Anti-Reflective Satin Lamination',
      dimensions: 'A2 (420 × 594 mm) / A1 (594 × 841 mm)',
      printMethod: '12-Color Pigment Wide Format',
    },
    finishingOptions: ['220gsm Poster Roll', 'Mounted on 5mm Foamboard', 'Snap-Frame Ready'],
    quantityTiers: [
      { qty: 25, multiplier: 1 },
      { qty: 50, multiplier: 1.75 },
      { qty: 100, multiplier: 3.1 },
      { qty: 250, multiplier: 6.8 },
    ],
  },
  {
    slug: 'window-graphics',
    name: 'Window Graphics',
    categorySlug: 'large-format',
    categoryName: 'Large Format',
    shortDesc: 'Frosted architectural privacy films, clear static clings, and one-way vision vinyl.',
    longDesc:
      'Precision contour-cut frosted glass decals, storefront promotional graphics, and perforated one-way vision films built for Saudi sunlight exposure.',
    startingPrice: 110,
    unitLabel: 'per sq. meter',
    minQty: 2,
    leadTime: '2–3 Working Days',
    image: IMAGES.largeFormat,
    objectPosition: 'left center',
    collections: ['new-arrivals'],
    specs: {
      material: '3M Frosted Etch / Clear Vinyl / One-Way Vision',
      finish: 'UV Protective Overlaminate',
      dimensions: 'Custom Glass Dimensions',
      printMethod: 'White-Ink + CMYK UV Print & Plotter Cut',
    },
    finishingOptions: ['Frosted Office Privacy Film', 'Clear Reverse-Print', 'One-Way Vision'],
    quantityTiers: [
      { qty: 2, multiplier: 2 },
      { qty: 6, multiplier: 5.4 },
      { qty: 15, multiplier: 12.5 },
      { qty: 30, multiplier: 23 },
    ],
  },
  {
    slug: 'rigid-gift-boxes',
    name: 'Rigid Gift Boxes',
    categorySlug: 'packaging-labels',
    categoryName: 'Packaging & Labels',
    shortDesc: 'Magnetic-closure rigid presentation boxes with custom velvet EVA inserts and gold foil.',
    longDesc:
      'Our flagship luxury packaging solution: 1200gsm solid board wrapped in dyed textured specialty paper, concealed neodymium magnets, and custom die-cut foam cavities.',
    startingPrice: 1450,
    unitLabel: 'per 50 boxes',
    minQty: 50,
    leadTime: '7–10 Working Days',
    image: IMAGES.packaging,
    objectPosition: 'left center',
    collections: ['new-arrivals', 'premium', 'reordered'],
    specs: {
      material: '1200gsm Rigid Greyboard + Textured Linen Wrap',
      finish: 'Soft-Touch Matte + Champagne Gold Hot Foil',
      dimensions: 'Bespoke Dimensions (e.g. 30 × 22 × 10 cm)',
      printMethod: 'Offset Wrap + Hot Foil Stamping & Deboss',
    },
    finishingOptions: ['Magnetic Lid Closure', 'Two-Piece Lift Lid', 'Custom Velvet Foam Insert'],
    quantityTiers: [
      { qty: 50, multiplier: 1 },
      { qty: 100, multiplier: 1.78 },
      { qty: 250, multiplier: 3.9 },
      { qty: 500, multiplier: 7.1 },
    ],
  },
  {
    slug: 'branded-notebooks',
    name: 'Branded Notebooks',
    categorySlug: 'promotional-gifts',
    categoryName: 'Promotional & Corporate Gifts',
    shortDesc: 'Hardcover PU leatherette A5 journals with blind debossing, ribbon marker, and band.',
    longDesc:
      'Executive 192-page ruled cream paper notebooks with blind-debossed or gold-foiled covers, expandable back pocket, and color-matched elastic closure.',
    startingPrice: 890,
    unitLabel: 'per 50 notebooks',
    minQty: 50,
    leadTime: '4–6 Working Days',
    image: IMAGES.stationery,
    objectPosition: 'center center',
    collections: ['new-arrivals', 'reordered'],
    specs: {
      material: 'Soft-Grain PU Cover + 90gsm Ivory Ruled Pages',
      finish: 'Blind Deboss or Metallic Foil Stamping',
      dimensions: 'A5 (145 × 210 mm) · 192 Pages',
      printMethod: 'Heated Brass Die Debossing / UV Print',
    },
    finishingOptions: ['Blind Deboss Cover', 'Gold Foil Cover', 'Custom Printed Belly Band'],
    quantityTiers: [
      { qty: 50, multiplier: 1 },
      { qty: 100, multiplier: 1.82 },
      { qty: 250, multiplier: 4.1 },
      { qty: 500, multiplier: 7.4 },
    ],
  },
  {
    slug: 'branded-caps',
    name: 'Branded Caps',
    categorySlug: 'branded-apparel',
    categoryName: 'Branded Apparel',
    shortDesc: '6-panel brushed cotton twill caps with 3D raised embroidery and metal buckle strap.',
    longDesc:
      'Structured low-profile corporate caps crafted from heavy brushed cotton twill, custom embroidered with high-stitch-count dimensional logos.',
    startingPrice: 625,
    unitLabel: 'per 25 caps',
    minQty: 25,
    leadTime: '4–6 Working Days',
    image: IMAGES.merch,
    objectPosition: 'right center',
    collections: ['new-arrivals'],
    specs: {
      material: '100% Heavy Brushed Cotton Twill',
      finish: 'Brass Clasp Strap & Embroidered Eyelets',
      dimensions: 'Adjustable One-Size Corporate Fit',
      printMethod: 'Multi-Head 3D Puff or Flat Embroidery',
    },
    finishingOptions: ['Flat Stitch Embroidery', '3D Raised Puff Logo', 'Side Panel Monogram'],
    quantityTiers: [
      { qty: 25, multiplier: 1 },
      { qty: 50, multiplier: 1.85 },
      { qty: 100, multiplier: 3.35 },
      { qty: 250, multiplier: 7.4 },
    ],
  },
  {
    slug: 'presentation-folders',
    name: 'Presentation Folders',
    categorySlug: 'business-stationery',
    categoryName: 'Business & Stationery',
    shortDesc: 'Die-cut A4 pocket folders with business card slits and reinforced spine.',
    longDesc:
      'Organize client proposals, contracts, and architectural briefs inside custom die-cut 350gsm pocket folders finished in velvety matte lamination.',
    startingPrice: 540,
    unitLabel: 'per 100 folders',
    minQty: 100,
    leadTime: '3–5 Working Days',
    image: IMAGES.stationery,
    objectPosition: 'center top',
    collections: ['new-arrivals', 'reordered'],
    specs: {
      material: '350gsm Heavy Art Card',
      finish: 'Soft-Touch Matte + Business Card Die-Cut',
      dimensions: '220 × 310 mm (Fits A4 Sheets)',
      printMethod: 'Offset Double-Sided + Die Cutting',
    },
    finishingOptions: ['Single Glued Pocket', '5mm Gusset Spine', 'Foil Stamped Crest'],
    quantityTiers: [
      { qty: 100, multiplier: 1 },
      { qty: 250, multiplier: 1.95 },
      { qty: 500, multiplier: 3.3 },
      { qty: 1000, multiplier: 5.6 },
    ],
  },
  {
    slug: 'invoice-books',
    name: 'Invoice Books',
    categorySlug: 'business-stationery',
    categoryName: 'Business & Stationery',
    shortDesc: 'Sequential numbered NCR carbonless receipt & delivery voucher books (2-ply or 3-ply).',
    longDesc:
      'Custom bilingual Arabic/English NCR carbonless books with sequential red numbering, clean micro-perforation, and protective wrap-around writing cover.',
    startingPrice: 320,
    unitLabel: 'per 10 books',
    minQty: 10,
    leadTime: '3–4 Working Days',
    image: IMAGES.stationery,
    objectPosition: 'left bottom',
    collections: ['new-arrivals'],
    specs: {
      material: '60gsm NCR Carbonless (White/Yellow/Pink)',
      finish: 'Perforated Spine + Red Sequential Numbering',
      dimensions: 'A4 or A5 (50 Sets per Book)',
      printMethod: 'Offset Litho + Crash Numbering',
    },
    finishingOptions: ['Duplicate (2-Ply)', 'Triplicate (3-Ply)', 'Bilingual Arabic/English Layout'],
    quantityTiers: [
      { qty: 10, multiplier: 1 },
      { qty: 25, multiplier: 2.1 },
      { qty: 50, multiplier: 3.6 },
      { qty: 100, multiplier: 6.2 },
    ],
  },
  {
    slug: 'restaurant-menus',
    name: 'Restaurant Menus',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'Wipe-clean waterproof synthetic menus, stitched booklets, and leatherette menu covers.',
    longDesc:
      'Built to withstand daily dining service while showcasing your culinary photography on tear-proof matte synthetic stock or bound editorial menus.',
    startingPrice: 460,
    unitLabel: 'per 50 menus',
    minQty: 50,
    leadTime: '3–5 Working Days',
    image: IMAGES.marketing,
    objectPosition: 'left bottom',
    collections: ['new-arrivals'],
    specs: {
      material: '300 micron Waterproof Synthetic / 350gsm Silk',
      finish: 'Grease & Moisture Resistant Matte Seal',
      dimensions: 'A4 / Slim Tall / Folded A3',
      printMethod: 'HD Indigo Digital Press',
    },
    finishingOptions: ['Waterproof Synthetic Sheet', 'Saddle-Stitched Booklet', 'Brass Screw-Post'],
    quantityTiers: [
      { qty: 50, multiplier: 1 },
      { qty: 100, multiplier: 1.75 },
      { qty: 250, multiplier: 3.8 },
      { qty: 500, multiplier: 6.6 },
    ],
  },
  {
    slug: 'backlit-fabric-banners',
    name: 'Backlit Fabric Banners',
    categorySlug: 'signage-displays',
    categoryName: 'Signage & Displays',
    shortDesc: 'Illuminated SEG tension-fabric lightbox walls with razor-sharp dye-sublimation graphics.',
    longDesc:
      'Seamless silicone-edge fabric lightboxes engineered for exhibition pavilions, flagship stores, and corporate reception walls with uniform perimeter LED illumination.',
    startingPrice: 1350,
    unitLabel: 'per complete lightbox frame',
    minQty: 1,
    leadTime: '4–5 Working Days',
    image: IMAGES.largeFormat,
    objectPosition: 'right center',
    collections: ['new-arrivals', 'reordered'],
    specs: {
      material: '190gsm Backlit Stretch Tension Textile + SEG Edge',
      finish: '80mm Anodized Aluminum Frame + Osram LEDs',
      dimensions: '100 × 200 cm / 200 × 240 cm / Custom',
      printMethod: 'Direct 1440 DPI Dye-Sublimation',
    },
    finishingOptions: ['Single-Sided Wall Mount', 'Double-Sided Freestanding', 'Replacement Fabric Skin'],
    quantityTiers: [
      { qty: 1, multiplier: 1 },
      { qty: 2, multiplier: 1.9 },
      { qty: 5, multiplier: 4.4 },
      { qty: 10, multiplier: 8.2 },
    ],
  },

  // PREMIUM PRODUCTS (10 — plus Rigid Gift Boxes shared above)
  {
    slug: 'luxury-business-cards',
    name: 'Luxury Business Cards',
    categorySlug: 'business-stationery',
    categoryName: 'Business & Stationery',
    shortDesc: '700gsm duplexed cotton stock with champagne gold hot foil and gilded edge painting.',
    longDesc:
      'Executive architectural cards laminated from dual plies of 350gsm pure cotton board, finished with deep metallic hot foil stamping and hand-painted gilded edges.',
    startingPrice: 490,
    unitLabel: 'per 250 cards',
    minQty: 250,
    leadTime: '4–5 Working Days',
    image: IMAGES.hero,
    objectPosition: 'center top',
    collections: ['premium', 'reordered'],
    specs: {
      material: '700gsm Duplexed 100% Cotton Board',
      finish: 'Hot Foil Stamping + Gold Painted Edges',
      dimensions: '90 × 54 mm (Ultra-Thick 0.9mm)',
      printMethod: 'Letterpress / Hot Foil / Blind Deboss',
    },
    finishingOptions: ['Gold Edge Painting', 'Champagne Foil Both Sides', 'Blind Letterpress'],
    quantityTiers: [
      { qty: 250, multiplier: 1 },
      { qty: 500, multiplier: 1.68 },
      { qty: 1000, multiplier: 2.85 },
      { qty: 2500, multiplier: 5.9 },
    ],
  },
  {
    slug: 'product-catalogues',
    name: 'Product Catalogues',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'PUR perfect-bound corporate lookbooks and annual architectural portfolios.',
    longDesc:
      'Museum-grade multi-page catalogues printed on heavy silk interior sheets with lay-flat PUR binding, velvety laminated covers, and optional foil title stamping.',
    startingPrice: 1250,
    unitLabel: 'per 100 catalogues (32pp)',
    minQty: 100,
    leadTime: '5–7 Working Days',
    image: IMAGES.marketing,
    objectPosition: 'left center',
    collections: ['premium'],
    specs: {
      material: '170gsm Silk Inner + 350gsm Laminated Cover',
      finish: 'PUR Lay-Flat Perfect Binding + Soft Touch',
      dimensions: 'A4 Portrait / Landscape (24–120 Pages)',
      printMethod: 'Heidelberg Speedmaster Offset CMYK',
    },
    finishingOptions: ['PUR Perfect Bound', 'Thread-Sewn Hardcover', 'Foil Stamped Cover'],
    quantityTiers: [
      { qty: 100, multiplier: 1 },
      { qty: 250, multiplier: 2.05 },
      { qty: 500, multiplier: 3.6 },
      { qty: 1000, multiplier: 6.2 },
    ],
  },
  {
    slug: 'vehicle-wraps',
    name: 'Vehicle Wraps',
    categorySlug: 'large-format',
    categoryName: 'Large Format',
    shortDesc: '3M cast vinyl full and partial fleet wraps engineered for extreme Gulf heat.',
    longDesc:
      'Turn commercial vans, executive sedans, and logistics fleets into mobile brand landmarks with conformable 3M IJ180mC cast vinyl and UV gloss or satin overlaminate.',
    startingPrice: 1850,
    unitLabel: 'per partial wrap',
    minQty: 1,
    leadTime: '3–5 Working Days',
    image: IMAGES.largeFormat,
    objectPosition: 'center bottom',
    collections: ['premium'],
    specs: {
      material: '3M IJ180mC Cast Air-Release Vinyl',
      finish: 'UV Cast Overlaminate (5-Year Outdoor Rated)',
      dimensions: 'Custom Fleet Template Fit',
      printMethod: 'Weather-Proof Latex / UV Wide Format',
    },
    finishingOptions: ['Partial Side Branding', 'Full Commercial Van Wrap', 'Fleet Installation'],
    quantityTiers: [
      { qty: 1, multiplier: 1 },
      { qty: 3, multiplier: 2.85 },
      { qty: 5, multiplier: 4.5 },
      { qty: 10, multiplier: 8.6 },
    ],
  },
  {
    slug: 'branded-usb-drives',
    name: 'Branded USB Drives',
    categorySlug: 'promotional-gifts',
    categoryName: 'Promotional & Corporate Gifts',
    shortDesc: 'Brushed steel 32GB/64GB USB 3.0 flash drives presented in custom foam boxes.',
    longDesc:
      'Precision laser-engraved metal USB drives pre-loaded with your corporate catalogue or pitch deck, ideal for investor briefings and VIP conference kits.',
    startingPrice: 1150,
    unitLabel: 'per 50 drives (32GB)',
    minQty: 50,
    leadTime: '4–6 Working Days',
    image: IMAGES.merch,
    objectPosition: 'left bottom',
    collections: ['premium'],
    specs: {
      material: 'Brushed Stainless Steel / Matte Alloy',
      finish: 'Precision Fiber Laser Engraving',
      dimensions: '58 × 17 × 8 mm · USB 3.0 High Speed',
      printMethod: 'Laser Engraving + Optional Data Preload',
    },
    finishingOptions: ['32GB USB 3.0', '64GB USB 3.0', 'Magnetic Presentation Tin'],
    quantityTiers: [
      { qty: 50, multiplier: 1 },
      { qty: 100, multiplier: 1.85 },
      { qty: 250, multiplier: 4.1 },
      { qty: 500, multiplier: 7.5 },
    ],
  },
  {
    slug: 'bi-fold-brochures',
    name: 'Bi-Fold Brochures',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'Architectural A3-to-A4 scored and folded corporate overview brochures.',
    longDesc:
      'Crisp creasing without paper cracking on heavy 250gsm–300gsm matte art board, delivering clean two-panel storytelling for luxury real estate and B2B services.',
    startingPrice: 310,
    unitLabel: 'per 250 brochures',
    minQty: 250,
    leadTime: '48 Hours',
    image: IMAGES.marketing,
    objectPosition: 'center bottom',
    collections: ['premium', 'reordered'],
    specs: {
      material: '250gsm / 300gsm Matte Art Board',
      finish: 'Creased & Folded + Soft-Touch Lamination',
      dimensions: 'A3 Open → A4 Closed (210 × 297 mm)',
      printMethod: 'Precision Offset CMYK + Spot UV',
    },
    finishingOptions: ['Matte Lamination', 'Spot UV Cover', 'Gold Foil Headline'],
    quantityTiers: [
      { qty: 250, multiplier: 1 },
      { qty: 500, multiplier: 1.6 },
      { qty: 1000, multiplier: 2.65 },
      { qty: 2500, multiplier: 5.2 },
    ],
  },
  {
    slug: 'event-posters',
    name: 'Event Posters',
    categorySlug: 'marketing-print-ads',
    categoryName: 'Marketing & Print Ads',
    shortDesc: 'Gallery-grade large format exhibition and keynote posters on heavy archival stock.',
    longDesc:
      'Deep tonal range and razor-sharp typography on 240gsm museum matte paper, tailored for cultural summits, gallery openings, and VIP corporate announcements.',
    startingPrice: 240,
    unitLabel: 'per 25 posters',
    minQty: 25,
    leadTime: '24–48 Hours',
    image: IMAGES.hero,
    objectPosition: 'left bottom',
    collections: ['premium'],
    specs: {
      material: '240gsm Archival Smooth Matte Paper',
      finish: 'Museum Non-Glare Finish',
      dimensions: '50 × 70 cm / A1 (594 × 841 mm)',
      printMethod: '12-Color Fine Art Pigment Print',
    },
    finishingOptions: ['50 × 70 cm Gallery Size', 'A1 Exhibition Size', 'Gold Foil Accent'],
    quantityTiers: [
      { qty: 25, multiplier: 1 },
      { qty: 50, multiplier: 1.8 },
      { qty: 100, multiplier: 3.2 },
      { qty: 250, multiplier: 6.9 },
    ],
  },
  {
    slug: 'floor-graphics',
    name: 'Floor Graphics',
    categorySlug: 'large-format',
    categoryName: 'Large Format',
    shortDesc: 'Slip-certified R10 laminated directional & promotional floor decals for malls and expos.',
    longDesc:
      'High-tack removable vinyl paired with heavy-duty textured anti-slip floor overlaminate designed to endure heavy foot traffic on marble, concrete, and tile.',
    startingPrice: 135,
    unitLabel: 'per sq. meter',
    minQty: 2,
    leadTime: '48 Hours',
    image: IMAGES.largeFormat,
    objectPosition: 'center bottom',
    collections: ['premium'],
    specs: {
      material: 'High-Tack Removable Floor Vinyl + R10 Laminate',
      finish: 'Textured Matte Anti-Slip Protection',
      dimensions: 'Custom Contour Die-Cut Shapes',
      printMethod: 'UV-Cured Scratch Resistant Ink',
    },
    finishingOptions: ['Circular Wayfinding Decals', 'Rectangular Carpet/Tile Strips', 'Custom Contour Cut'],
    quantityTiers: [
      { qty: 2, multiplier: 2 },
      { qty: 6, multiplier: 5.5 },
      { qty: 15, multiplier: 12.8 },
      { qty: 30, multiplier: 24 },
    ],
  },
  {
    slug: 'corrugated-shipping-boxes',
    name: 'Corrugated Shipping Boxes',
    categorySlug: 'packaging-labels',
    categoryName: 'Packaging & Labels',
    shortDesc: 'Heavy-duty B-flute and BC-flute branded outer cartons for retail and wholesale freight.',
    longDesc:
      'Reinforced double-wall and single-wall RSC shipping cartons engineered for pallet stacking strength while maintaining clean single or full-color corporate exterior branding.',
    startingPrice: 920,
    unitLabel: 'per 100 cartons',
    minQty: 100,
    leadTime: '5–7 Working Days',
    image: IMAGES.packaging,
    objectPosition: 'right center',
    collections: ['premium'],
    specs: {
      material: 'Heavy B-Flute or Double-Wall BC Kraft Board',
      finish: 'Natural Kraft or White Top Liner',
      dimensions: 'Custom Carton Dimensions',
      printMethod: 'Flexographic / Litho-Laminated Print',
    },
    finishingOptions: ['1-Color Black/Navy Print', 'Full-Color Litho Wrap', 'Custom Tape Included'],
    quantityTiers: [
      { qty: 100, multiplier: 1 },
      { qty: 250, multiplier: 2.2 },
      { qty: 500, multiplier: 3.9 },
      { qty: 1000, multiplier: 6.9 },
    ],
  },
  {
    slug: 'branded-tissue-paper',
    name: 'Branded Tissue Paper',
    categorySlug: 'packaging-labels',
    categoryName: 'Packaging & Labels',
    shortDesc: '17gsm acid-free translucent wrapping tissue printed with custom step-and-repeat logos.',
    longDesc:
      'Elevate garment, perfume, and gift box unboxing with delicate acid-free tissue paper printed in metallic gold, deep navy, or custom Pantone inks.',
    startingPrice: 390,
    unitLabel: 'per 500 sheets',
    minQty: 500,
    leadTime: '4–6 Working Days',
    image: IMAGES.packaging,
    objectPosition: 'center bottom',
    collections: ['premium'],
    specs: {
      material: '17gsm Acid-Free MF Translucent Tissue',
      finish: 'Soy-Based Non-Transfer Ink',
      dimensions: '50 × 75 cm Full Sheet',
      printMethod: '1–2 Color Step-and-Repeat Offset',
    },
    finishingOptions: ['Metallic Gold Ink', 'Deep Navy Monogram', 'Custom Pantone Match'],
    quantityTiers: [
      { qty: 500, multiplier: 1 },
      { qty: 1000, multiplier: 1.65 },
      { qty: 2500, multiplier: 3.3 },
      { qty: 5000, multiplier: 5.7 },
    ],
  },
];

export function getCategoryBySlug(slug: string | null): Category {
  return CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
}

export function getProductBySlug(slug: string | null): Product {
  return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
}

export function getProductsByCollection(collection: ProductCollection): Product[] {
  return PRODUCTS.filter((p) => p.collections.includes(collection));
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}
