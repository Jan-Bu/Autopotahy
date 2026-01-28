export interface Product {
  id: string;
  category: 'floorMats' | 'upholstery';
  name: {
    en: string;
    cz: string;
    ua: string;
    ru: string;
  };
  description: {
    en: string;
    cz: string;
    ua: string;
    ru: string;
  };
  priceOnRequest: boolean;
  image: string;
  images: string[];
  colors: string[];
  material: string;
  compatibility: string[];
  inStock: boolean;
  isNew?: boolean;
}

export const products: Product[] = [
  // EVA FLOOR MATS
  {
    id: 'eva-001',
    category: 'floorMats',
    name: {
      en: 'Classic EVA Floor Mats',
      cz: 'Klasické EVA koberce',
      ua: 'Класичні EVA килимки',
      ru: 'Классические EVA коврики'
    },
    description: {
      en: 'Classic EVA floor mats with custom color options. Choice of mat color and edge stitching according to customer preference. Perfect fit for your vehicle.',
      cz: 'Klasické EVA koberce s možností výběru barvy. Barva koberce i obšívky dle přání zákazníka. Přesné padnutí pro vaše vozidlo.',
      ua: 'Класичні EVA килимки з можливістю вибору кольору. Колір килимка та обшивки за бажанням клієнта. Ідеальна посадка для вашого автомобіля.',
      ru: 'Классические EVA коврики с возможностью выбора цвета. Цвет коврика и окантовки по желанию клиента. Идеальная посадка для вашего автомобиля.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'
    ],
    colors: [
      '#1a1a1a', // 01 Black
      '#3d3d3d', // 02 Dark Grey
      '#4a4a4a', // 03 Dark Grey
      '#6b6b6b', // 04 Grey
      '#4a3728', // 05 Dark Brown
      '#8b7355', // 06 Light Brown
      '#c4b39a', // 07 Beige
      '#d4c4a8', // 08 Beige
      '#1e3a5f', // 09 Dark Blue
      '#4a7c9b', // 10 Light Blue
      '#2d5a4a', // 11 Emerald
      '#5c5c4a', // 12 Dark Khaki
      '#8b8b6b', // 13 Khaki
      '#4a7a4a', // 14 Green
      '#7ab87a', // 15 Light Green
      '#ff8c00', // 16 Orange
      '#cc0000', // 17 Red
      '#6b3fa0', // 18 Purple
      '#ff69b4', // 19 Pink
      '#722f37', // 20 Burgundy
    ],
    material: 'EVA',
    compatibility: ['Všechna vozidla'],
    inStock: true,
    isNew: true
  },
  {
    id: 'eva-002',
    category: 'floorMats',
    name: {
      en: '2D EVA Floor Mats',
      cz: '2D EVA koberce',
      ua: '2D EVA килимки',
      ru: '2D EVA коврики'
    },
    description: {
      en: '2D EVA floor mats with raised edges for better protection. Custom color selection for mats and stitching available.',
      cz: '2D EVA koberce se zvýšenými okraji pro lepší ochranu. Možnost výběru barvy koberců i obšívky.',
      ua: '2D EVA килимки з піднятими краями для кращого захисту. Можливість вибору кольору килимків та обшивки.',
      ru: '2D EVA коврики с приподнятыми краями для лучшей защиты. Возможность выбора цвета ковриков и окантовки.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'
    ],
    colors: [
      '#1a1a1a', // 01 Black
      '#3d3d3d', // 02 Dark Grey
      '#4a4a4a', // 03 Dark Grey
      '#6b6b6b', // 04 Grey
      '#4a3728', // 05 Dark Brown
      '#8b7355', // 06 Light Brown
      '#c4b39a', // 07 Beige
      '#d4c4a8', // 08 Beige
      '#1e3a5f', // 09 Dark Blue
      '#4a7c9b', // 10 Light Blue
      '#2d5a4a', // 11 Emerald
      '#5c5c4a', // 12 Dark Khaki
      '#8b8b6b', // 13 Khaki
      '#4a7a4a', // 14 Green
      '#7ab87a', // 15 Light Green
      '#ff8c00', // 16 Orange
      '#cc0000', // 17 Red
      '#6b3fa0', // 18 Purple
      '#ff69b4', // 19 Pink
      '#722f37', // 20 Burgundy
    ],
    material: 'EVA',
    compatibility: ['Všechna vozidla'],
    inStock: true
  },
  {
    id: 'eva-003',
    category: 'floorMats',
    name: {
      en: '3D EVA Floor Mats',
      cz: '3D EVA koberce',
      ua: '3D EVA килимки',
      ru: '3D EVA коврики'
    },
    description: {
      en: 'Premium 3D EVA floor mats with full coverage and raised edges. Maximum protection with custom color options for mats and edge stitching.',
      cz: 'Prémiové 3D EVA koberce s plným pokrytím a zvýšenými okraji. Maximální ochrana s možností výběru barvy koberců i obšívky.',
      ua: 'Преміальні 3D EVA килимки з повним покриттям та піднятими краями. Максимальний захист з можливістю вибору кольору килимків та обшивки.',
      ru: 'Премиальные 3D EVA коврики с полным покрытием и приподнятыми краями. Максимальная защита с возможностью выбора цвета ковриков и окантовки.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'
    ],
    colors: [
      '#1a1a1a', // 01 Black
      '#3d3d3d', // 02 Dark Grey
      '#4a4a4a', // 03 Dark Grey
      '#6b6b6b', // 04 Grey
      '#4a3728', // 05 Dark Brown
      '#8b7355', // 06 Light Brown
      '#c4b39a', // 07 Beige
      '#d4c4a8', // 08 Beige
      '#1e3a5f', // 09 Dark Blue
      '#4a7c9b', // 10 Light Blue
      '#2d5a4a', // 11 Emerald
      '#5c5c4a', // 12 Dark Khaki
      '#8b8b6b', // 13 Khaki
      '#4a7a4a', // 14 Green
      '#7ab87a', // 15 Light Green
      '#ff8c00', // 16 Orange
      '#cc0000', // 17 Red
      '#6b3fa0', // 18 Purple
      '#ff69b4', // 19 Pink
      '#722f37', // 20 Burgundy
    ],
    material: 'EVA',
    compatibility: ['Všechna vozidla'],
    inStock: true,
    isNew: true
  },
  // CLASSIC FLOOR MATS (non-EVA)
  {
    id: 'floor-001',
    category: 'floorMats',
    name: {
      en: 'Classic Floor Mats',
      cz: 'Klasické koberce',
      ua: 'Класичні килимки',
      ru: 'Классические коврики'
    },
    description: {
      en: 'Classic floor mats made from premium materials. Choose from velour, textile, rubber, TPE, leather, eco-leather, or Alcantara. Custom fit for your vehicle.',
      cz: 'Klasické koberce z prémiových materiálů. Na výběr: velur, textil, guma, TPE, kůže, eko-kůže nebo Alcantara. Přesné padnutí pro vaše vozidlo.',
      ua: 'Класичні килимки з преміальних матеріалів. На вибір: велюр, текстиль, гума, TPE, шкіра, еко-шкіра або Алькантара. Ідеальна посадка для вашого автомобіля.',
      ru: 'Классические коврики из премиальных материалов. На выбор: велюр, текстиль, резина, TPE, кожа, эко-кожа или Алькантара. Идеальная посадка для вашего автомобиля.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'
    ],
    colors: [],
    material: 'Velur / Textil / Guma / TPE / Kůže / Eko-kůže / Alcantara',
    compatibility: ['Všechna vozidla'],
    inStock: true
  },
  // UPHOLSTERY SERVICES
  {
    id: 'up-001',
    category: 'upholstery',
    name: {
      en: 'Complete Interior Upholstery',
      cz: 'Kompletní čalounění interiéru',
      ua: 'Повне перетягування салону',
      ru: 'Полная перетяжка салона'
    },
    description: {
      en: 'Complete vehicle interior upholstery service. We customize the interior exactly according to your wishes. Materials: Alcantara, Antara, leather, eco-leather, and textile.',
      cz: 'Kompletní čalounění interiéru vozu. Interiér upravíme přesně podle přání zákazníka. Materiály: Alcantara, Antara, kůže, eko-kůže a textil.',
      ua: 'Повне перетягування салону автомобіля. Налаштуємо салон точно за вашим бажанням. Матеріали: Алькантара, Антара, шкіра, еко-шкіра та текстиль.',
      ru: 'Полная перетяжка салона автомобиля. Настроим салон точно по вашему желанию. Материалы: Алькантара, Антара, кожа, эко-кожа и текстиль.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80'
    ],
    colors: [],
    material: 'Alcantara / Antara / Kůže / Eko-kůže / Textil',
    compatibility: ['Všechna vozidla'],
    inStock: true,
    isNew: true
  },
  {
    id: 'up-002',
    category: 'upholstery',
    name: {
      en: 'Partial Upholstery',
      cz: 'Částečné čalounění',
      ua: 'Часткове перетягування',
      ru: 'Частичная перетяжка'
    },
    description: {
      en: 'Partial upholstery service for selected car parts. Choose the part you want to upholster: seats, ceiling, door panels, armrests, or steering wheel. Premium materials available.',
      cz: 'Částečné čalounění vybraných částí vozu. Vyberte si část, kterou chcete přečalounit: sedadla, strop, výplně dveří, loketní opěrky nebo volant. Prémiové materiály k dispozici.',
      ua: 'Часткове перетягування вибраних частин авто. Оберіть частину для перетягування: сидіння, стеля, обшивка дверей, підлокітники або кермо. Преміальні матеріали.',
      ru: 'Частичная перетяжка выбранных частей авто. Выберите часть для перетяжки: сиденья, потолок, обшивка дверей, подлокотники или руль. Премиальные материалы.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80'
    ],
    colors: [],
    material: 'Alcantara / Antara / Kůže / Eko-kůže / Textil',
    compatibility: ['Všechna vozidla'],
    inStock: true
  }
];
