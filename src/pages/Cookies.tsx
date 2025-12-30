import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';

const cookiesContent = {
  en: {
    title: 'Cookie Policy',
    lastUpdated: 'December 15, 2024',
    sections: [
      {
        title: '1. What Are Cookies?',
        content: `Cookies are small text files that are stored on your device (computer, tablet, or mobile phone) when you visit our website. They help us provide you with a better browsing experience and allow certain features to function properly.

Cookies can be "session" cookies (which expire when you close your browser) or "persistent" cookies (which remain on your device for a set period or until you delete them).`
      },
      {
        title: '2. Types of Cookies We Use',
        content: `**Necessary Cookies (Always Active)**
These cookies are essential for the website to function properly. They enable basic functions like page navigation, access to secure areas, and shopping cart functionality. The website cannot function properly without these cookies.

Examples:
- Session ID cookies
- Shopping cart cookies
- Security cookies

**Analytics Cookies (Optional)**
These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website's performance and user experience.

Examples:
- Google Analytics
- Hotjar

**Marketing Cookies (Optional)**
These cookies are used to track visitors across websites to display relevant advertisements. They are set by our advertising partners with our permission.

Examples:
- Facebook Pixel
- Google Ads`
      },
      {
        title: '3. Cookie Details',
        content: `| Cookie Name | Type | Duration | Purpose |
|-------------|------|----------|---------|
| session_id | Necessary | Session | Maintains user session |
| cart_items | Necessary | 7 days | Stores shopping cart |
| cookie_consent | Necessary | 1 year | Stores cookie preferences |
| _ga | Analytics | 2 years | Google Analytics tracking |
| _gid | Analytics | 24 hours | Google Analytics tracking |
| _fbp | Marketing | 3 months | Facebook Pixel tracking |`
      },
      {
        title: '4. Managing Cookies',
        content: `**Through Our Website:**
You can manage your cookie preferences at any time by clicking on the cookie settings in the footer of our website.

**Through Your Browser:**
Most web browsers allow you to control cookies through their settings. You can:
- View what cookies are stored on your device
- Delete all or specific cookies
- Block all cookies or only third-party cookies
- Set your browser to notify you when a cookie is being set

Please note that blocking certain cookies may impact your experience on our website and limit the services we can provide.

**Browser-Specific Instructions:**
- Chrome: Settings > Privacy and Security > Cookies
- Firefox: Options > Privacy & Security > Cookies
- Safari: Preferences > Privacy > Cookies
- Edge: Settings > Privacy, search, and services > Cookies`
      },
      {
        title: '5. Third-Party Cookies',
        content: `Some cookies on our website are placed by third-party services. We use the following third-party services:

**Google Analytics** - Web analytics service
- Privacy Policy: https://policies.google.com/privacy

**Facebook** - Social media and advertising
- Privacy Policy: https://www.facebook.com/privacy/explanation

These third parties may use cookies in accordance with their own privacy policies.`
      },
      {
        title: '6. Legal Basis',
        content: `We use cookies in accordance with:
- Regulation (EU) 2016/679 (GDPR)
- Directive 2002/58/EC (ePrivacy Directive)
- Czech Act No. 127/2005 Coll., on Electronic Communications

Necessary cookies are used based on our legitimate interest to provide a functional website. Analytics and marketing cookies require your explicit consent.`
      },
      {
        title: '7. Updates to This Policy',
        content: `We may update this Cookie Policy from time to time to reflect changes in the cookies we use or for other operational, legal, or regulatory reasons.

Please revisit this page regularly to stay informed about our use of cookies.`
      },
      {
        title: '8. Contact Us',
        content: `If you have any questions about our use of cookies, please contact us:

Email: privacy@autostyle-covers.cz
Address: AutoStyle Covers s.r.o., Pražská 123, 110 00 Prague 1, Czech Republic`
      }
    ]
  },
  cz: {
    title: 'Zásady cookies',
    lastUpdated: '15. prosince 2024',
    sections: [
      {
        title: '1. Co jsou cookies?',
        content: `Cookies jsou malé textové soubory, které se ukládají na vaše zařízení (počítač, tablet nebo mobilní telefon) při návštěvě našich webových stránek. Pomáhají nám poskytovat vám lepší uživatelský zážitek a umožňují správné fungování určitých funkcí.

Cookies mohou být "dočasné" (které zaniknou po zavření prohlížeče) nebo "trvalé" (které zůstávají na vašem zařízení po stanovenou dobu nebo dokud je nesmažete).`
      },
      {
        title: '2. Typy cookies, které používáme',
        content: `**Nezbytné cookies (vždy aktivní)**
Tyto cookies jsou nezbytné pro správné fungování webových stránek. Umožňují základní funkce jako navigace na stránce, přístup do zabezpečených oblastí a funkčnost nákupního košíku.

Příklady:
- Cookies pro ID relace
- Cookies pro nákupní košík
- Bezpečnostní cookies

**Analytické cookies (volitelné)**
Tyto cookies nám pomáhají pochopit, jak návštěvníci interagují s našimi webovými stránkami, anonymním shromažďováním a hlášením informací.

Příklady:
- Google Analytics
- Hotjar

**Marketingové cookies (volitelné)**
Tyto cookies se používají ke sledování návštěvníků napříč webovými stránkami za účelem zobrazování relevantních reklam.

Příklady:
- Facebook Pixel
- Google Ads`
      },
      {
        title: '3. Detail cookies',
        content: `| Název cookie | Typ | Doba trvání | Účel |
|--------------|-----|-------------|------|
| session_id | Nezbytné | Relace | Udržuje relaci uživatele |
| cart_items | Nezbytné | 7 dní | Ukládá nákupní košík |
| cookie_consent | Nezbytné | 1 rok | Ukládá preference cookies |
| _ga | Analytické | 2 roky | Sledování Google Analytics |
| _gid | Analytické | 24 hodin | Sledování Google Analytics |
| _fbp | Marketingové | 3 měsíce | Sledování Facebook Pixel |`
      },
      {
        title: '4. Správa cookies',
        content: `**Prostřednictvím našich webových stránek:**
Své preference cookies můžete spravovat kdykoli kliknutím na nastavení cookies v patičce našich webových stránek.

**Prostřednictvím prohlížeče:**
Většina webových prohlížečů umožňuje ovládat cookies prostřednictvím jejich nastavení. Můžete:
- Zobrazit, jaké cookies jsou uloženy na vašem zařízení
- Smazat všechny nebo konkrétní cookies
- Blokovat všechny cookies nebo pouze cookies třetích stran
- Nastavit prohlížeč, aby vás upozornil při nastavování cookie

Upozorňujeme, že blokování určitých cookies může ovlivnit váš zážitek na našich webových stránkách.`
      },
      {
        title: '5. Cookies třetích stran',
        content: `Některé cookies na našich webových stránkách jsou umístěny službami třetích stran:

**Google Analytics** - Služba webové analytiky
- Zásady ochrany osobních údajů: https://policies.google.com/privacy

**Facebook** - Sociální sítě a reklama
- Zásady ochrany osobních údajů: https://www.facebook.com/privacy/explanation`
      },
      {
        title: '6. Právní základ',
        content: `Cookies používáme v souladu s:
- Nařízením (EU) 2016/679 (GDPR)
- Směrnicí 2002/58/ES (směrnice o ePrivacy)
- Zákonem č. 127/2005 Sb., o elektronických komunikacích

Nezbytné cookies používáme na základě našeho oprávněného zájmu. Analytické a marketingové cookies vyžadují váš výslovný souhlas.`
      },
      {
        title: '7. Aktualizace těchto zásad',
        content: `Tyto zásady cookies můžeme čas od času aktualizovat, aby odrážely změny v používaných cookies nebo z jiných provozních, právních či regulačních důvodů.

Pravidelně se vracejte na tuto stránku, abyste byli informováni o našem používání cookies.`
      },
      {
        title: '8. Kontaktujte nás',
        content: `Máte-li jakékoli dotazy ohledně našeho používání cookies, kontaktujte nás:

Email: privacy@autostyle-covers.cz
Adresa: AutoStyle Covers s.r.o., Pražská 123, 110 00 Praha 1`
      }
    ]
  },
  ua: {
    title: 'Політика cookies',
    lastUpdated: '15 грудня 2024',
    sections: [
      {
        title: '1. Що таке cookies?',
        content: `Cookies - це невеликі текстові файли, які зберігаються на вашому пристрої при відвідуванні нашого веб-сайту. Вони допомагають нам забезпечити кращий досвід перегляду та дозволяють певним функціям працювати належним чином.`
      },
      {
        title: '2. Типи cookies, які ми використовуємо',
        content: `**Необхідні cookies (завжди активні)**
Ці cookies необхідні для правильного функціонування веб-сайту.

**Аналітичні cookies (необов'язкові)**
Ці cookies допомагають нам зрозуміти, як відвідувачі взаємодіють з нашим веб-сайтом.

**Маркетингові cookies (необов'язкові)**
Ці cookies використовуються для відстеження відвідувачів з метою показу релевантної реклами.`
      },
      {
        title: '3. Управління cookies',
        content: `Ви можете керувати своїми налаштуваннями cookies у будь-який час, натиснувши на налаштування cookies в нижній частині нашого веб-сайту.

Більшість веб-браузерів дозволяють контролювати cookies через їхні налаштування.`
      },
      {
        title: '4. Cookies третіх сторін',
        content: `Деякі cookies на нашому веб-сайті розміщуються сторонніми службами:

**Google Analytics** - Служба веб-аналітики
**Facebook** - Соціальні мережі та реклама`
      },
      {
        title: '5. Правова основа',
        content: `Ми використовуємо cookies відповідно до:
- Регламенту (ЄС) 2016/679 (GDPR)
- Директиви 2002/58/EC (Директива ePrivacy)`
      },
      {
        title: '6. Зв\'яжіться з нами',
        content: `Email: privacy@autostyle-covers.cz
Адреса: AutoStyle Covers s.r.o., Pražská 123, 110 00 Прага 1`
      }
    ]
  },
  ru: {
    title: 'Политика cookies',
    lastUpdated: '15 декабря 2024',
    sections: [
      {
        title: '1. Что такое cookies?',
        content: `Cookies - это небольшие текстовые файлы, которые сохраняются на вашем устройстве при посещении нашего веб-сайта. Они помогают нам обеспечить лучший опыт просмотра и позволяют определённым функциям работать должным образом.`
      },
      {
        title: '2. Типы cookies, которые мы используем',
        content: `**Необходимые cookies (всегда активны)**
Эти cookies необходимы для правильного функционирования веб-сайта.

**Аналитические cookies (необязательные)**
Эти cookies помогают нам понять, как посетители взаимодействуют с нашим веб-сайтом.

**Маркетинговые cookies (необязательные)**
Эти cookies используются для отслеживания посетителей с целью показа релевантной рекламы.`
      },
      {
        title: '3. Управление cookies',
        content: `Вы можете управлять своими настройками cookies в любое время, нажав на настройки cookies в нижней части нашего веб-сайта.

Большинство веб-браузеров позволяют контролировать cookies через их настройки.`
      },
      {
        title: '4. Cookies третьих сторон',
        content: `Некоторые cookies на нашем веб-сайте размещаются сторонними службами:

**Google Analytics** - Служба веб-аналитики
**Facebook** - Социальные сети и реклама`
      },
      {
        title: '5. Правовая основа',
        content: `Мы используем cookies в соответствии с:
- Регламентом (ЕС) 2016/679 (GDPR)
- Директивой 2002/58/EC (Директива ePrivacy)`
      },
      {
        title: '6. Свяжитесь с нами',
        content: `Email: privacy@autostyle-covers.cz
Адрес: AutoStyle Covers s.r.o., Pražská 123, 110 00 Прага 1`
      }
    ]
  }
};

const Cookies = () => {
  const { language, t } = useLanguage();
  const content = cookiesContent[language];

  return (
    <>
      <Helmet>
        <title>{content.title} | AutoStyle Covers</title>
      </Helmet>
      <Layout>
        <div className="min-h-screen bg-background py-12 md:py-16">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-card border border-border rounded-2xl p-6 md:p-10">
              <h1 className="font-display text-3xl md:text-4xl font-black text-foreground mb-2">
                {content.title}
              </h1>
              <p className="font-body text-muted-foreground mb-8">
                {t.legal.lastUpdated}: {content.lastUpdated}
              </p>

              <div className="space-y-8">
                {content.sections.map((section, index) => (
                  <div key={index} className="racing-stripe pl-6">
                    <h2 className="font-display text-xl font-bold text-foreground mb-3">
                      {section.title}
                    </h2>
                    <div className="font-body text-muted-foreground whitespace-pre-line leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
};

export default Cookies;
