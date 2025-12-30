# AutoStyle Covers - Shopify Headless Frontend

Moderní e-shop pro automobilové potahy a čalounění s headless Shopify integrací.

## 🚀 Technologie

- **Frontend**: React 18.3 + TypeScript 5.8
- **Build Tool**: Vite 5.4
- **E-commerce**: Shopify Storefront API (Headless)
- **Styling**: Tailwind CSS 3.4 + shadcn/ui
- **State Management**: React Context API + TanStack Query
- **Forms**: React Hook Form + Zod
- **Routing**: React Router DOM 6.30

## 📋 Předpoklady

- Node.js 18+ nebo Bun
- Shopify obchod s povoleným Storefront API
- npm, yarn nebo bun package manager

## 🛠️ Shopify Nastavení

### 1. Vytvoření Shopify App

1. Přihlaste se do svého Shopify Admin panelu
2. Jděte na **Settings** > **Apps and sales channels** > **Develop apps**
3. Klikněte na **Create an app**
4. Pojmenujte aplikaci (např. "AutoStyle Covers Frontend")
5. Klikněte na **Create app**

### 2. Konfigurace Storefront API

1. V detailu aplikace jděte na **Configuration**
2. V sekci **Storefront API integration** klikněte na **Configure**
3. Povolte následující scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_product_tags`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_read_checkouts`
   - `unauthenticated_write_customers`
   - `unauthenticated_read_customers`
   - `unauthenticated_read_product_pickup_locations`
4. Uložte změny

### 3. Získání API Credentials

1. Jděte na **API credentials**
2. V sekci **Storefront API access token** klikněte na **Install app**
3. Zkopírujte **Storefront API access token**
4. Poznamenejte si váš **Store domain** (např. `vase-obchod.myshopify.com`)

## ⚙️ Instalace Projektu

### 1. Naklonování a instalace závislostí

```bash
# Naklonování repositáře
git clone [repository-url]
cd potahy

# Instalace závislostí
npm install
# nebo
bun install
```

### 2. Konfigurace prostředí

Vytvořte `.env` soubor v root adresáři projektu:

```bash
cp .env.example .env
```

Upravte `.env` soubor s vašimi Shopify credentials:

```env
# Shopify Storefront API Configuration
VITE_SHOPIFY_STORE_DOMAIN=vase-obchod.myshopify.com
VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN=vaš-storefront-access-token
VITE_SHOPIFY_API_VERSION=2024-01
VITE_SHOPIFY_LANGUAGE=CS
VITE_SHOPIFY_CURRENCY=CZK
```

### 3. Spuštění vývojového serveru

```bash
npm run dev
# nebo
bun dev
```

Aplikace bude dostupná na `http://localhost:8080`

## 🏗️ Build pro produkci

```bash
npm run build
# nebo
bun run build
```

Build soubory budou v `dist/` adresáři.

## 📦 Shopify Produkty - Nastavení Metafields

Pro plnou funkcionalitu aplikace doporučujeme nastavit následující custom metafields ve vašich Shopify produktech:

### Custom Metafields

**Namespace: `custom`**

| Key | Type | Popis |
|-----|------|-------|
| `category` | Single line text | Kategorie produktu: `floorMats` nebo `upholstery` |
| `material` | Single line text | Materiál (např. "EVA", "Alcantara", "Kůže") |
| `colors` | JSON | Pole barev v hex formátu: `["#1a1a1a", "#8B0000"]` |
| `compatibility` | JSON | Pole kompatibilních vozidel: `["BMW", "Audi"]` |
| `is_new` | Boolean | Označení nového produktu |

**Namespace: `translations`**

| Key | Type | Popis |
|-----|------|-------|
| `title_cz` | Single line text | Český název produktu |
| `title_ua` | Single line text | Ukrajinský název produktu |
| `title_ru` | Single line text | Ruský název produktu |
| `description_cz` | Multi-line text | Český popis produktu |
| `description_ua` | Multi-line text | Ukrajinský popis produktu |
| `description_ru` | Multi-line text | Ruský popis produktu |

### Příklad JSON metafields:

```json
{
  "colors": ["#1a1a1a", "#333333", "#8B4513", "#C0C0C0"],
  "compatibility": ["Všechna vozidla", "BMW", "Audi"]
}
```

## 🎨 Funkce Aplikace

### ✅ Implementováno

- ✅ Responzivní design (mobile-first)
- ✅ Multilingual podpora (CZ, EN, UA, RU)
- ✅ Shopify Storefront API integrace
- ✅ Produktový katalog s filtrováním
- ✅ Detail produktu
- ✅ Nákupní košík (local storage + Shopify Cart API)
- ✅ Shopify Checkout integrace
- ✅ React Query pro caching
- ✅ Dark mode ready
- ✅ SEO optimalizace (React Helmet)
- ✅ Cookie consent
- ✅ Fallback na statická data (pokud Shopify není nakonfigurován)

### 🔄 Fallback Mode

Aplikace automaticky pracuje v fallback módu, pokud Shopify není nakonfigurován:
- Používá statická data z `src/data/products.ts`
- Košík funguje pouze lokálně (bez checkout)
- Zobrazí upozornění v košíku

## 📁 Struktura Projektu

```
potahy/
├── src/
│   ├── components/          # React komponenty
│   │   ├── layout/         # Header, Footer, Layout
│   │   ├── products/       # ProductCard
│   │   ├── sections/       # Hero, Reviews, About
│   │   └── ui/             # shadcn/ui komponenty
│   ├── contexts/           # React Contexts
│   │   ├── CartContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data/               # Statická data (fallback)
│   │   └── products.ts
│   ├── hooks/              # Custom React hooks
│   │   ├── useShopifyProducts.ts
│   │   └── use-toast.ts
│   ├── lib/                # Utility knihovny
│   │   ├── shopify/        # Shopify API integrace
│   │   │   ├── api.ts      # High-level API funkce
│   │   │   ├── client.ts   # GraphQL klient
│   │   │   ├── config.ts   # Konfigurace
│   │   │   ├── queries.ts  # GraphQL queries
│   │   │   └── index.ts
│   │   └── utils.ts
│   ├── locales/            # Jazykové překlady
│   │   ├── en.ts
│   │   ├── cz.ts
│   │   ├── ua.ts
│   │   └── ru.ts
│   ├── pages/              # Stránky aplikace
│   │   ├── Index.tsx       # Homepage
│   │   ├── Catalogue.tsx   # Katalog produktů
│   │   ├── Product.tsx     # Detail produktu
│   │   ├── Cart.tsx        # Košík
│   │   └── ...
│   ├── types/              # TypeScript typy
│   │   └── shopify.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── .env.example            # Šablona environment variables
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🔧 Shopify GraphQL API

Aplikace používá Shopify Storefront API 2024-01 s následujícími hlavními operacemi:

### Products
- `getProducts()` - Získání všech produktů
- `getProductByHandle(handle)` - Detail produktu
- `getProductsByCollection(handle)` - Produkty v kolekci
- `searchProducts(query)` - Vyhledávání produktů

### Cart
- `createCart(lines)` - Vytvoření košíku
- `addToCart(cartId, lines)` - Přidání do košíku
- `updateCartLine(cartId, lineId, quantity)` - Aktualizace množství
- `removeFromCart(cartId, lineIds)` - Odstranění z košíku
- `getCart(cartId)` - Získání košíku

## 🌍 Jazyková Podpora

Aplikace podporuje 4 jazyky:
- 🇨🇿 Čeština (výchozí)
- 🇬🇧 Angličtina
- 🇺🇦 Ukrajinština
- 🇷🇺 Ruština

Překlady jsou v `src/locales/` adresáři.

## 🎯 Doporučené Další Kroky

1. **Nahraďte placeholder data** v kontaktních informacích
2. **Nastavte reálné Shopify produkty** s metafields
3. **Konfigurace emailového systému** pro kontaktní formulář
4. **Google Analytics** integrace
5. **SEO optimalizace** - meta tags, structured data
6. **Testování** - unit, integration, E2E testy
7. **Performance monitoring** - Lighthouse, Core Web Vitals

## 🐛 Troubleshooting

### Shopify API chyby

**Error: "Shopify is not configured"**
- Zkontrolujte `.env` soubor
- Ujistěte se, že proměnné začínají `VITE_`
- Restartujte dev server

**Error: "Access denied"**
- Zkontrolujte Storefront API permissions
- Ujistěte se, že token je správný
- Zkontrolujte API version (2024-01)

**Products se nenačítají**
- Zkontrolujte, zda jsou produkty publikované
- Ověřte metafields namespace a keys
- Zkontrolujte konzoli prohlížeče pro chyby

## 📄 Licence

MIT

## 👥 Kontakt

Pro otázky a podporu kontaktujte [info@autostyle-covers.cz](mailto:info@autostyle-covers.cz)
