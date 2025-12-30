import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';

const privacyContent = {
  en: {
    title: 'Privacy Policy (GDPR)',
    lastUpdated: 'December 15, 2024',
    sections: [
      {
        title: '1. Data Controller',
        content: `The data controller for the processing of your personal data is:

AutoStyle Covers s.r.o.
Pražská 123, 110 00 Prague 1
Czech Republic
Company ID: 12345678
Email: privacy@autostyle-covers.cz
Phone: +420 123 456 789

This privacy policy explains how we collect, use, and protect your personal data in accordance with Regulation (EU) 2016/679 (GDPR) and Czech Law No. 110/2019 Coll., on personal data processing.`
      },
      {
        title: '2. Personal Data We Collect',
        content: `We collect the following categories of personal data:

**Identification Data:**
- Name and surname
- Delivery address
- Billing address
- Email address
- Phone number

**Order Data:**
- Order history
- Payment information (processed by secure payment providers)
- Communication related to orders

**Technical Data:**
- IP address
- Browser type and version
- Device information
- Cookies and similar technologies

**Marketing Data (with consent):**
- Newsletter subscription preferences
- Marketing communication preferences`
      },
      {
        title: '3. Purpose and Legal Basis',
        content: `We process your personal data for the following purposes:

**Contract Performance (Art. 6(1)(b) GDPR):**
- Processing and fulfilling your orders
- Delivery of goods
- Customer support and communication
- Handling returns and complaints

**Legal Obligations (Art. 6(1)(c) GDPR):**
- Tax and accounting requirements
- Consumer protection laws
- Anti-money laundering regulations

**Legitimate Interests (Art. 6(1)(f) GDPR):**
- Fraud prevention
- Website security
- Business analytics (anonymized)

**Consent (Art. 6(1)(a) GDPR):**
- Marketing communications
- Non-essential cookies
- Newsletter subscription`
      },
      {
        title: '4. Data Retention',
        content: `We retain your personal data for the following periods:

- **Order Data:** 10 years (tax and accounting requirements under Czech law)
- **Account Data:** Until account deletion or 3 years of inactivity
- **Marketing Data:** Until consent withdrawal
- **Technical Logs:** 90 days
- **Cookie Data:** As specified in our Cookie Policy

After the retention period, data is securely deleted or anonymized.`
      },
      {
        title: '5. Data Sharing',
        content: `We may share your personal data with:

**Service Providers:**
- Shipping carriers (PPL, Czech Post, DPD)
- Payment processors
- Email service providers
- Cloud hosting providers

**Legal Requirements:**
- Tax authorities
- Courts and law enforcement (when legally required)

All service providers are bound by data processing agreements ensuring GDPR compliance. We do not sell your personal data to third parties.`
      },
      {
        title: '6. International Transfers',
        content: `Your data is primarily processed within the European Economic Area (EEA). When data is transferred outside the EEA, we ensure adequate protection through:

- European Commission adequacy decisions
- Standard Contractual Clauses (SCCs)
- Appropriate technical and organizational measures`
      },
      {
        title: '7. Your Rights',
        content: `Under GDPR, you have the following rights:

**Right of Access (Art. 15):** Request a copy of your personal data
**Right to Rectification (Art. 16):** Correct inaccurate data
**Right to Erasure (Art. 17):** Request deletion of your data
**Right to Restriction (Art. 18):** Limit how we use your data
**Right to Data Portability (Art. 20):** Receive your data in a portable format
**Right to Object (Art. 21):** Object to processing based on legitimate interests
**Right to Withdraw Consent:** Withdraw consent at any time

To exercise your rights, contact us at privacy@autostyle-covers.cz`
      },
      {
        title: '8. Data Security',
        content: `We implement appropriate technical and organizational measures to protect your personal data:

- SSL/TLS encryption for data transmission
- Secure server infrastructure
- Access controls and authentication
- Regular security assessments
- Employee training on data protection

In case of a data breach, we will notify the relevant supervisory authority and affected individuals as required by law.`
      },
      {
        title: '9. Supervisory Authority',
        content: `If you believe your data protection rights have been violated, you have the right to lodge a complaint with the supervisory authority:

Office for Personal Data Protection (ÚOOÚ)
Pplk. Sochora 27
170 00 Prague 7
Czech Republic
Website: www.uoou.cz
Email: posta@uoou.cz`
      },
      {
        title: '10. Changes to This Policy',
        content: `We may update this privacy policy from time to time. We will notify you of any significant changes by email or through our website. The current version is always available on our website.`
      }
    ]
  },
  cz: {
    title: 'Ochrana osobních údajů (GDPR)',
    lastUpdated: '15. prosince 2024',
    sections: [
      {
        title: '1. Správce osobních údajů',
        content: `Správcem vašich osobních údajů je:

AutoStyle Covers s.r.o.
Pražská 123, 110 00 Praha 1
Česká republika
IČO: 12345678
Email: privacy@autostyle-covers.cz
Telefon: +420 123 456 789

Tyto zásady ochrany osobních údajů vysvětlují, jak shromažďujeme, používáme a chráníme vaše osobní údaje v souladu s nařízením (EU) 2016/679 (GDPR) a zákonem č. 110/2019 Sb., o zpracování osobních údajů.`
      },
      {
        title: '2. Osobní údaje, které shromažďujeme',
        content: `Shromažďujeme následující kategorie osobních údajů:

**Identifikační údaje:**
- Jméno a příjmení
- Doručovací adresa
- Fakturační adresa
- E-mailová adresa
- Telefonní číslo

**Údaje o objednávkách:**
- Historie objednávek
- Platební informace (zpracovávané zabezpečenými poskytovateli plateb)
- Komunikace související s objednávkami

**Technické údaje:**
- IP adresa
- Typ a verze prohlížeče
- Informace o zařízení
- Cookies a podobné technologie

**Marketingové údaje (se souhlasem):**
- Preference odběru newsletteru
- Preference marketingové komunikace`
      },
      {
        title: '3. Účel a právní základ',
        content: `Vaše osobní údaje zpracováváme pro následující účely:

**Plnění smlouvy (čl. 6 odst. 1 písm. b) GDPR):**
- Zpracování a plnění vašich objednávek
- Doručení zboží
- Zákaznická podpora a komunikace
- Vyřizování vratek a reklamací

**Právní povinnosti (čl. 6 odst. 1 písm. c) GDPR):**
- Daňové a účetní požadavky
- Zákony na ochranu spotřebitele
- Předpisy proti praní špinavých peněz

**Oprávněné zájmy (čl. 6 odst. 1 písm. f) GDPR):**
- Prevence podvodů
- Bezpečnost webových stránek
- Obchodní analytika (anonymizovaná)

**Souhlas (čl. 6 odst. 1 písm. a) GDPR):**
- Marketingová komunikace
- Nezbytné cookies
- Odběr newsletteru`
      },
      {
        title: '4. Doba uchovávání údajů',
        content: `Vaše osobní údaje uchováváme po následující dobu:

- **Údaje o objednávkách:** 10 let (daňové a účetní požadavky podle českého práva)
- **Údaje o účtu:** Do smazání účtu nebo 3 roky nečinnosti
- **Marketingové údaje:** Do odvolání souhlasu
- **Technické záznamy:** 90 dní
- **Údaje z cookies:** Jak je uvedeno v našich zásadách cookies

Po uplynutí doby uchovávání jsou údaje bezpečně smazány nebo anonymizovány.`
      },
      {
        title: '5. Sdílení údajů',
        content: `Vaše osobní údaje můžeme sdílet s:

**Poskytovatelé služeb:**
- Přepravní společnosti (PPL, Česká pošta, DPD)
- Zpracovatelé plateb
- Poskytovatelé e-mailových služeb
- Poskytovatelé cloudového hostingu

**Právní požadavky:**
- Finanční úřady
- Soudy a orgány činné v trestním řízení (pokud to vyžaduje zákon)

Všichni poskytovatelé služeb jsou vázáni smlouvami o zpracování údajů zajišťujícími soulad s GDPR. Vaše osobní údaje neprodáváme třetím stranám.`
      },
      {
        title: '6. Mezinárodní přenosy',
        content: `Vaše údaje jsou primárně zpracovávány v rámci Evropského hospodářského prostoru (EHP). Při přenosu údajů mimo EHP zajišťujeme odpovídající ochranu prostřednictvím:

- Rozhodnutí Evropské komise o odpovídající úrovni ochrany
- Standardních smluvních doložek (SCC)
- Odpovídajících technických a organizačních opatření`
      },
      {
        title: '7. Vaše práva',
        content: `Podle GDPR máte následující práva:

**Právo na přístup (čl. 15):** Požádat o kopii vašich osobních údajů
**Právo na opravu (čl. 16):** Opravit nepřesné údaje
**Právo na výmaz (čl. 17):** Požádat o smazání vašich údajů
**Právo na omezení (čl. 18):** Omezit způsob, jakým používáme vaše údaje
**Právo na přenositelnost údajů (čl. 20):** Obdržet vaše údaje v přenosném formátu
**Právo vznést námitku (čl. 21):** Námitka proti zpracování na základě oprávněných zájmů
**Právo odvolat souhlas:** Kdykoli odvolat souhlas

Pro uplatnění vašich práv nás kontaktujte na privacy@autostyle-covers.cz`
      },
      {
        title: '8. Zabezpečení údajů',
        content: `Zavádíme odpovídající technická a organizační opatření k ochraně vašich osobních údajů:

- SSL/TLS šifrování pro přenos dat
- Zabezpečená serverová infrastruktura
- Řízení přístupu a autentizace
- Pravidelné bezpečnostní audity
- Školení zaměstnanců v oblasti ochrany údajů

V případě porušení zabezpečení údajů oznámíme příslušnému dozorovému úřadu a dotčeným osobám podle zákonných požadavků.`
      },
      {
        title: '9. Dozorový úřad',
        content: `Pokud se domníváte, že byla porušena vaše práva na ochranu údajů, máte právo podat stížnost dozorovému úřadu:

Úřad pro ochranu osobních údajů (ÚOOÚ)
Pplk. Sochora 27
170 00 Praha 7
Česká republika
Web: www.uoou.cz
Email: posta@uoou.cz`
      },
      {
        title: '10. Změny těchto zásad',
        content: `Tyto zásady ochrany osobních údajů můžeme čas od času aktualizovat. O významných změnách vás budeme informovat e-mailem nebo prostřednictvím našich webových stránek. Aktuální verze je vždy k dispozici na našich webových stránkách.`
      }
    ]
  },
  ua: {
    title: 'Політика конфіденційності (GDPR)',
    lastUpdated: '15 грудня 2024',
    sections: [
      {
        title: '1. Контролер даних',
        content: `Контролером ваших персональних даних є:

AutoStyle Covers s.r.o.
Pražská 123, 110 00 Прага 1
Чеська Республіка
ІПН: 12345678
Email: privacy@autostyle-covers.cz
Телефон: +420 123 456 789

Ця політика конфіденційності пояснює, як ми збираємо, використовуємо та захищаємо ваші персональні дані відповідно до Регламенту (ЄС) 2016/679 (GDPR).`
      },
      {
        title: '2. Персональні дані, які ми збираємо',
        content: `Ми збираємо такі категорії персональних даних:

**Ідентифікаційні дані:**
- Ім'я та прізвище
- Адреса доставки
- Адреса для виставлення рахунків
- Електронна адреса
- Номер телефону

**Дані замовлень:**
- Історія замовлень
- Платіжна інформація
- Комунікація щодо замовлень

**Технічні дані:**
- IP-адреса
- Тип та версія браузера
- Інформація про пристрій
- Cookies та подібні технології`
      },
      {
        title: '3. Мета та правова основа',
        content: `Ми обробляємо ваші персональні дані для таких цілей:

**Виконання договору (ст. 6(1)(b) GDPR):**
- Обробка та виконання ваших замовлень
- Доставка товарів
- Підтримка клієнтів та комунікація

**Юридичні зобов'язання (ст. 6(1)(c) GDPR):**
- Податкові та бухгалтерські вимоги
- Закони про захист прав споживачів

**Законні інтереси (ст. 6(1)(f) GDPR):**
- Запобігання шахрайству
- Безпека веб-сайту

**Згода (ст. 6(1)(a) GDPR):**
- Маркетингові комунікації
- Необов'язкові cookies`
      },
      {
        title: '4. Термін зберігання даних',
        content: `Ми зберігаємо ваші персональні дані протягом таких періодів:

- **Дані замовлень:** 10 років
- **Дані облікового запису:** До видалення або 3 роки неактивності
- **Маркетингові дані:** До відкликання згоди
- **Технічні журнали:** 90 днів`
      },
      {
        title: '5. Обмін даними',
        content: `Ми можемо ділитися вашими персональними даними з:

**Постачальники послуг:**
- Транспортні компанії
- Платіжні процесори
- Постачальники хмарного хостингу

Усі постачальники послуг зобов'язані угодами про обробку даних, що забезпечують відповідність GDPR.`
      },
      {
        title: '6. Ваші права',
        content: `Згідно з GDPR, ви маєте такі права:

**Право на доступ (ст. 15):** Запросити копію ваших персональних даних
**Право на виправлення (ст. 16):** Виправити неточні дані
**Право на видалення (ст. 17):** Запросити видалення ваших даних
**Право на обмеження (ст. 18):** Обмежити використання ваших даних
**Право на переносимість даних (ст. 20):** Отримати ваші дані у портативному форматі
**Право на заперечення (ст. 21):** Заперечити проти обробки

Для реалізації ваших прав зв'яжіться з нами: privacy@autostyle-covers.cz`
      },
      {
        title: '7. Безпека даних',
        content: `Ми впроваджуємо відповідні технічні та організаційні заходи для захисту ваших персональних даних:

- SSL/TLS шифрування
- Захищена серверна інфраструктура
- Контроль доступу та автентифікація
- Регулярні оцінки безпеки`
      },
      {
        title: '8. Наглядовий орган',
        content: `Якщо ви вважаєте, що ваші права на захист даних були порушені, ви маєте право подати скаргу до наглядового органу:

Úřad pro ochranu osobních údajů (ÚOOÚ)
Pplk. Sochora 27
170 00 Прага 7
Чеська Республіка
Web: www.uoou.cz`
      }
    ]
  },
  ru: {
    title: 'Политика конфиденциальности (GDPR)',
    lastUpdated: '15 декабря 2024',
    sections: [
      {
        title: '1. Контролёр данных',
        content: `Контролёром ваших персональных данных является:

AutoStyle Covers s.r.o.
Pražská 123, 110 00 Прага 1
Чешская Республика
ИНН: 12345678
Email: privacy@autostyle-covers.cz
Телефон: +420 123 456 789

Настоящая политика конфиденциальности объясняет, как мы собираем, используем и защищаем ваши персональные данные в соответствии с Регламентом (ЕС) 2016/679 (GDPR).`
      },
      {
        title: '2. Персональные данные, которые мы собираем',
        content: `Мы собираем следующие категории персональных данных:

**Идентификационные данные:**
- Имя и фамилия
- Адрес доставки
- Адрес для выставления счетов
- Электронный адрес
- Номер телефона

**Данные заказов:**
- История заказов
- Платёжная информация
- Коммуникация по заказам

**Технические данные:**
- IP-адрес
- Тип и версия браузера
- Информация об устройстве
- Cookies и подобные технологии`
      },
      {
        title: '3. Цель и правовая основа',
        content: `Мы обрабатываем ваши персональные данные для следующих целей:

**Исполнение договора (ст. 6(1)(b) GDPR):**
- Обработка и выполнение ваших заказов
- Доставка товаров
- Поддержка клиентов и коммуникация

**Юридические обязательства (ст. 6(1)(c) GDPR):**
- Налоговые и бухгалтерские требования
- Законы о защите прав потребителей

**Законные интересы (ст. 6(1)(f) GDPR):**
- Предотвращение мошенничества
- Безопасность веб-сайта

**Согласие (ст. 6(1)(a) GDPR):**
- Маркетинговые коммуникации
- Необязательные cookies`
      },
      {
        title: '4. Срок хранения данных',
        content: `Мы храним ваши персональные данные в течение следующих периодов:

- **Данные заказов:** 10 лет
- **Данные учётной записи:** До удаления или 3 года неактивности
- **Маркетинговые данные:** До отзыва согласия
- **Технические журналы:** 90 дней`
      },
      {
        title: '5. Обмен данными',
        content: `Мы можем делиться вашими персональными данными с:

**Поставщики услуг:**
- Транспортные компании
- Платёжные процессоры
- Поставщики облачного хостинга

Все поставщики услуг связаны соглашениями об обработке данных, обеспечивающими соответствие GDPR.`
      },
      {
        title: '6. Ваши права',
        content: `Согласно GDPR, вы имеете следующие права:

**Право на доступ (ст. 15):** Запросить копию ваших персональных данных
**Право на исправление (ст. 16):** Исправить неточные данные
**Право на удаление (ст. 17):** Запросить удаление ваших данных
**Право на ограничение (ст. 18):** Ограничить использование ваших данных
**Право на переносимость данных (ст. 20):** Получить ваши данные в портативном формате
**Право на возражение (ст. 21):** Возразить против обработки

Для реализации ваших прав свяжитесь с нами: privacy@autostyle-covers.cz`
      },
      {
        title: '7. Безопасность данных',
        content: `Мы внедряем соответствующие технические и организационные меры для защиты ваших персональных данных:

- SSL/TLS шифрование
- Защищённая серверная инфраструктура
- Контроль доступа и аутентификация
- Регулярные оценки безопасности`
      },
      {
        title: '8. Надзорный орган',
        content: `Если вы считаете, что ваши права на защиту данных были нарушены, вы имеете право подать жалобу в надзорный орган:

Úřad pro ochranu osobních údajů (ÚOOÚ)
Pplk. Sochora 27
170 00 Прага 7
Чешская Республика
Web: www.uoou.cz`
      }
    ]
  }
};

const Privacy = () => {
  const { language, t } = useLanguage();
  const content = privacyContent[language];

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

export default Privacy;
