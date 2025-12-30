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
    colors: ['#1a1a1a', '#333333', '#8B4513', '#C0C0C0', '#1E3A5F', '#8B0000'],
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
    colors: ['#1a1a1a', '#333333', '#8B4513', '#C0C0C0', '#1E3A5F', '#8B0000'],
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
    colors: ['#1a1a1a', '#333333', '#8B4513', '#C0C0C0', '#1E3A5F', '#8B0000'],
    material: 'EVA',
    compatibility: ['Všechna vozidla'],
    inStock: true,
    isNew: true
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
      en: 'Seat Upholstery',
      cz: 'Čalounění sedadel',
      ua: 'Перетягування сидінь',
      ru: 'Перетяжка сидений'
    },
    description: {
      en: 'Professional seat upholstery service. Choice of materials: Alcantara, Antara, leather, eco-leather, and textile. Customized according to your preferences.',
      cz: 'Profesionální čalounění sedadel. Výběr materiálů: Alcantara, Antara, kůže, eko-kůže a textil. Upraveno podle vašich přání.',
      ua: 'Професійне перетягування сидінь. Вибір матеріалів: Алькантара, Антара, шкіра, еко-шкіра та текстиль. Налаштовано за вашими побажаннями.',
      ru: 'Профессиональная перетяжка сидений. Выбор материалов: Алькантара, Антара, кожа, эко-кожа и текстиль. Настроено по вашим пожеланиям.'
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
  },
  {
    id: 'up-003',
    category: 'upholstery',
    name: {
      en: 'Ceiling Upholstery',
      cz: 'Čalounění stropu',
      ua: 'Перетягування стелі',
      ru: 'Перетяжка потолка'
    },
    description: {
      en: 'Headliner upholstery service. Restore or customize your vehicle ceiling with premium materials: Alcantara, Antara, or textile.',
      cz: 'Čalounění stropu vozidla. Obnovte nebo upravte strop vašeho vozu prémiovými materiály: Alcantara, Antara nebo textil.',
      ua: 'Перетягування стелі автомобіля. Відновіть або налаштуйте стелю вашого авто преміальними матеріалами: Алькантара, Антара або текстиль.',
      ru: 'Перетяжка потолка автомобиля. Восстановите или настройте потолок вашего авто премиальными материалами: Алькантара, Антара или текстиль.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80'
    ],
    colors: [],
    material: 'Alcantara / Antara / Textil',
    compatibility: ['Všechna vozidla'],
    inStock: true
  },
  {
    id: 'up-004',
    category: 'upholstery',
    name: {
      en: 'Door Panel Upholstery',
      cz: 'Výplně dveří',
      ua: 'Обшивка дверей',
      ru: 'Обшивка дверей'
    },
    description: {
      en: 'Door panel upholstery and restoration. Premium materials and expert craftsmanship for a complete interior transformation.',
      cz: 'Čalounění a renovace výplní dveří. Prémiové materiály a odborné řemeslné zpracování pro kompletní proměnu interiéru.',
      ua: 'Обшивка та реставрація дверних панелей. Преміальні матеріали та експертна майстерність для повної трансформації салону.',
      ru: 'Обшивка и реставрация дверных панелей. Премиальные материалы и экспертное мастерство для полной трансформации салона.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&q=80'
    ],
    colors: [],
    material: 'Alcantara / Antara / Kůže / Eko-kůže / Textil',
    compatibility: ['Všechna vozidla'],
    inStock: true
  },
  {
    id: 'up-005',
    category: 'upholstery',
    name: {
      en: 'Armrest Upholstery',
      cz: 'Loketní opěrky',
      ua: 'Підлокітники',
      ru: 'Подлокотники'
    },
    description: {
      en: 'Armrest upholstery and restoration. Renew worn armrests with premium materials matching your interior.',
      cz: 'Čalounění a renovace loketních opěrek. Obnovte opotřebené opěrky prémiovými materiály laděnými s vaším interiérem.',
      ua: 'Обшивка та реставрація підлокітників. Оновіть зношені підлокітники преміальними матеріалами, що відповідають вашому салону.',
      ru: 'Обшивка и реставрация подлокотников. Обновите изношенные подлокотники премиальными материалами, подходящими к вашему салону.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?w=800&q=80'
    ],
    colors: [],
    material: 'Alcantara / Antara / Kůže / Eko-kůže',
    compatibility: ['Všechna vozidla'],
    inStock: true
  },
  {
    id: 'up-006',
    category: 'upholstery',
    name: {
      en: 'Steering Wheel Upholstery',
      cz: 'Přečalounění volantu',
      ua: 'Перетягування керма',
      ru: 'Перетяжка руля'
    },
    description: {
      en: 'Custom steering wheel upholstery. Improve grip and aesthetics with Alcantara, Antara, or leather wrap.',
      cz: 'Přečalounění volantu na míru. Zlepšete úchop a estetiku s Alcantarou, Antarou nebo kůží.',
      ua: 'Індивідуальне перетягування керма. Покращте хват та естетику з Алькантарою, Антарою або шкірою.',
      ru: 'Индивидуальная перетяжка руля. Улучшите хват и эстетику с Алькантарой, Антарой или кожей.'
    },
    priceOnRequest: true,
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=80'
    ],
    colors: ['#1a1a1a', '#8B4513', '#8B0000'],
    material: 'Alcantara / Antara / Kůže',
    compatibility: ['Všechna vozidla'],
    inStock: true,
    isNew: true
  }
];
