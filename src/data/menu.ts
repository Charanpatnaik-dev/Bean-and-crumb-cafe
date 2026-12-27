export type MenuCategory = 'All' | 'Coffee' | 'Morning Bakes' | 'Seasonal' | 'Beans';

export type ItemCategory = Exclude<MenuCategory, 'All'>;

export interface MenuItem {
  id: string;
  name: string;
  category: ItemCategory;
  description: string;
  price: number;
  regularPrice?: number;
  image?: string;
  pairedImages?: [string, string];
  illustration?: 'almond-tart';
  servingNote?: string;
}

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export const CAFE_INFO = {
  name: 'Bean & Crumb Cafe',
  shortName: 'Bean & Crumb',
  neighborhood: 'Indiranagar, Bengaluru',
  address: '14, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
  hours: 'Open daily · 7:30 AM – 9:30 PM',
  hoursShort: 'Daily · 7:30 AM – 9:30 PM',
  whatsappNumber: '91XXXXXXXXXX',
  phoneDisplay: '+91 98450 00000',
  email: 'hello@beanandcrumb.cafe',
  heroImage: '/src/assets/images/hero_bean_crumb_cafe_1797686137138.jpg',
};

export const CRAFT_IMAGES = {
  roastery: '/src/assets/images/craft_roastery_beans_1797990834776.jpg',
  pastry: '/src/assets/images/craft_laminating_pastry_1797990836974.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Coffee',
  'Morning Bakes',
  'Seasonal',
  'Beans',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'single-origin-pour-over',
    name: 'Single-Origin Pour Over',
    category: 'Coffee',
    description:
      'Hand-brewed Chikmagalur medium roast with toasted hazelnut, raw honey, and bright orange peel notes.',
    price: 220,
    image: '/src/assets/images/menu_pour_over_1797686137297.jpg',
    servingNote: '250 ml · Hot',
  },
  {
    id: 'classic-flat-white',
    name: 'Classic Flat White',
    category: 'Coffee',
    description:
      'Double ristretto folded beneath velvety micro-foamed milk with a balanced dark cocoa finish.',
    price: 195,
    image: '/src/assets/images/menu_flat_white_1797686135265.jpg',
    servingNote: '180 ml · Hot',
  },
  {
    id: 'cold-brew-tonic',
    name: 'Cold Brew Tonic',
    category: 'Coffee',
    description:
      'Eighteen-hour slow-steeped dark roast layered over crisp botanical tonic, dried orange, and rosemary.',
    price: 240,
    image: '/src/assets/images/menu_cold_brew_tonic_1797686137130.jpg',
    servingNote: '300 ml · Iced',
  },
  {
    id: 'brown-butter-croissant',
    name: 'Brown Butter Croissant',
    category: 'Morning Bakes',
    description:
      'Slow-fermented laminated pastry baked fresh each morning until shattering, airy, and deeply golden.',
    price: 165,
    image: '/src/assets/images/menu_croissant_1797686136949.jpg',
    servingNote: 'Baked daily',
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Cardamom Morning Bun',
    category: 'Morning Bakes',
    description:
      'Crisp croissant dough spiraled with freshly crushed green cardamom and caramelized raw cane sugar.',
    price: 150,
    image: '/src/assets/images/menu_cardamom_bun_1797686137619.jpg',
    servingNote: 'Warm from the oven',
  },
  {
    id: 'almond-frangipane-tart',
    name: 'Almond Frangipane Tart',
    category: 'Morning Bakes',
    description:
      'Buttery shortcrust shell filled with roasted almond cream, subtle vanilla bean, and toasted flaked almonds.',
    price: 210,
    illustration: 'almond-tart',
    servingNote: 'Single slice · Eggless',
  },
  {
    id: 'the-morning-ritual',
    name: 'The Morning Ritual',
    category: 'Seasonal',
    description:
      'Our Classic Flat White served alongside a freshly baked Brown Butter Croissant for an unhurried start.',
    price: 320,
    regularPrice: 360,
    pairedImages: [
      '/src/assets/images/menu_flat_white_1797686135265.jpg',
      '/src/assets/images/menu_croissant_1797686136949.jpg',
    ],
    servingNote: 'Coffee + Pastry',
  },
  {
    id: 'afternoon-pairing',
    name: 'Afternoon Pairing',
    category: 'Seasonal',
    description:
      'Crisp Cold Brew Tonic paired with a warm Cardamom Morning Bun, ideal for a sunlit afternoon pause.',
    price: 345,
    regularPrice: 390,
    pairedImages: [
      '/src/assets/images/menu_cold_brew_tonic_1797686137130.jpg',
      '/src/assets/images/menu_cardamom_bun_1797686137619.jpg',
    ],
    servingNote: 'Iced Coffee + Bake',
  },
  {
    id: 'chikmagalur-estate-reserve',
    name: 'Chikmagalur Estate Reserve',
    category: 'Beans',
    description:
      'Washed single-estate medium roast with toasted almond, soft caramel sweetness, and delicate mandarin notes.',
    price: 620,
    image: '/src/assets/images/menu_beans_estate_1797990836464.jpg',
    servingNote: '250g · Whole Bean',
  },
  {
    id: 'indiranagar-house-espresso',
    name: 'Indiranagar House Espresso',
    category: 'Beans',
    description:
      'Small-batch dark roast crafted for velvety crema, bittersweet cacao, and lingering roasted hazelnut depth.',
    price: 680,
    image: '/src/assets/images/menu_beans_espresso_1797990837042.jpg',
    servingNote: '250g · Whole Bean',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildOrderMessage(entries: CartEntry[], note: string): string {
  const lines = entries.map(({ item, quantity }) => {
    const lineTotal = item.price * quantity;
    return `• ${quantity} × ${item.name} — ${formatINR(lineTotal)}`;
  });

  const total = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const trimmedNote = note.trim();

  const sections = [
    `Hello ${CAFE_INFO.name}! I'd like to place an order:`,
    '',
    ...lines,
    '',
    `Total: ${formatINR(total)}`,
  ];

  if (trimmedNote) {
    sections.push(`Name & Table / Delivery Note: ${trimmedNote}`);
  } else {
    sections.push('Name & Table / Delivery Note: (Please confirm)');
  }

  return sections.join('\n');
}

export function buildWhatsAppUrl(entries: CartEntry[], note: string): string {
  const message = buildOrderMessage(entries, note);
  return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
