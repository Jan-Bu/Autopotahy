import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';

const termsContent = {
  en: {
    title: 'Terms & Conditions',
    lastUpdated: 'December 15, 2024',
    sections: [
      {
        title: '1. General Provisions',
        content: `These Terms and Conditions (hereinafter referred to as "Terms") govern the rights and obligations of the seller, AutoStyle Covers s.r.o., with registered office at Pražská 123, 110 00 Prague 1, Czech Republic, Company ID: 12345678 (hereinafter referred to as "Seller"), and the buyer (hereinafter referred to as "Buyer") in the sale of goods through the online store at www.autostyle-covers.cz (hereinafter referred to as "E-shop").

By placing an order in the E-shop, the Buyer confirms that they have read these Terms and agree to them.`
      },
      {
        title: '2. Order and Contract Formation',
        content: `2.1 The presentation of goods in the E-shop is informational in nature and does not constitute an offer to enter into a contract within the meaning of Section 1732 paragraph 2 of the Civil Code.

2.2 For an order to be valid, the Buyer must fill in all mandatory data in the order form and confirm the order by clicking the "Confirm Order" button.

2.3 The purchase contract is concluded upon the Seller's confirmation of receipt of the order, which is sent to the Buyer's email address provided in the order.

2.4 The Seller reserves the right to reject an order in justified cases (e.g., goods out of stock, price error, etc.).`
      },
      {
        title: '3. Price and Payment Terms',
        content: `3.1 All prices listed in the E-shop are final prices including VAT.

3.2 The Seller accepts the following payment methods:
- Cash on delivery
- Bank transfer
- Payment card online

3.3 In case of payment by bank transfer, the Buyer is obliged to pay the purchase price within 7 days from the order confirmation.

3.4 The goods remain the property of the Seller until full payment of the purchase price.`
      },
      {
        title: '4. Delivery Terms',
        content: `4.1 The goods are shipped throughout the Czech Republic, Slovakia, and other EU countries.

4.2 Standard delivery time is 3-5 business days within the Czech Republic, 5-10 business days for other EU countries.

4.3 Shipping is free for orders over 2,000 CZK within the Czech Republic.

4.4 The risk of damage to the goods passes to the Buyer upon receipt of the goods from the carrier.`
      },
      {
        title: '5. Right of Withdrawal',
        content: `5.1 The consumer has the right to withdraw from the contract within 14 days of receipt of the goods without giving any reason.

5.2 To exercise the right of withdrawal, the consumer must inform the Seller of their decision to withdraw from the contract by a clear statement (e.g., by email or post).

5.3 In case of withdrawal, the consumer shall return the goods within 14 days of withdrawal. The goods must be complete, undamaged, and preferably in original packaging.

5.4 The Seller shall refund all payments received from the consumer within 14 days of receiving the returned goods.

5.5 The right of withdrawal does not apply to goods made to the consumer's specifications or clearly personalized.`
      },
      {
        title: '6. Warranty and Claims',
        content: `6.1 The Seller provides a 24-month warranty for all goods.

6.2 The warranty period begins on the date of receipt of the goods by the Buyer.

6.3 The claim can be made by email at reklamace@autostyle-covers.cz or by post to the Seller's address.

6.4 The Seller shall handle the claim within 30 days of its receipt, unless a longer period is agreed with the Buyer.`
      },
      {
        title: '7. Personal Data Protection',
        content: `7.1 Information about the processing of personal data is contained in a separate Privacy Policy document.

7.2 By placing an order, the Buyer confirms that they have read the Privacy Policy and agree to the processing of their personal data.`
      },
      {
        title: '8. Final Provisions',
        content: `8.1 These Terms become effective on December 15, 2024.

8.2 Legal relations not regulated by these Terms are governed by the relevant provisions of the Civil Code and the Consumer Protection Act.

8.3 The Seller reserves the right to change these Terms. The amended Terms become effective upon their publication in the E-shop.

8.4 In case of a dispute, the parties will first attempt to resolve the dispute amicably.`
      }
    ]
  },
  cz: {
    title: 'Obchodní podmínky',
    lastUpdated: '15. prosince 2024',
    sections: [
      {
        title: '1. Úvodní ustanovení',
        content: `Tyto obchodní podmínky (dále jen „Podmínky") upravují práva a povinnosti prodávajícího, společnosti AutoStyle Covers s.r.o., se sídlem Pražská 123, 110 00 Praha 1, IČO: 12345678 (dále jen „Prodávající"), a kupujícího (dále jen „Kupující") při prodeji zboží prostřednictvím internetového obchodu na adrese www.autostyle-covers.cz (dále jen „E-shop").

Odesláním objednávky v E-shopu Kupující potvrzuje, že se s těmito Podmínkami seznámil a souhlasí s nimi.`
      },
      {
        title: '2. Objednávka a uzavření smlouvy',
        content: `2.1 Prezentace zboží v E-shopu má informativní charakter a nejedná se o nabídku k uzavření smlouvy ve smyslu § 1732 odst. 2 občanského zákoníku.

2.2 Pro platnost objednávky je nutné vyplnit všechny povinné údaje v objednávkovém formuláři a objednávku potvrdit kliknutím na tlačítko „Potvrdit objednávku".

2.3 Kupní smlouva je uzavřena potvrzením objednávky ze strany Prodávajícího, které je zasláno na e-mailovou adresu Kupujícího uvedenou v objednávce.

2.4 Prodávající si vyhrazuje právo objednávku odmítnout v odůvodněných případech (např. zboží není skladem, chyba v ceně apod.).`
      },
      {
        title: '3. Cena a platební podmínky',
        content: `3.1 Všechny ceny uvedené v E-shopu jsou konečné ceny včetně DPH.

3.2 Prodávající přijímá následující způsoby platby:
- Dobírka
- Bankovní převod
- Platba kartou online

3.3 V případě platby bankovním převodem je Kupující povinen uhradit kupní cenu do 7 dnů od potvrzení objednávky.

3.4 Zboží zůstává majetkem Prodávajícího až do úplného zaplacení kupní ceny.`
      },
      {
        title: '4. Dodací podmínky',
        content: `4.1 Zboží je expedováno po celé České republice, Slovensku a dalších zemích EU.

4.2 Standardní dodací lhůta je 3-5 pracovních dnů v rámci České republiky, 5-10 pracovních dnů pro ostatní země EU.

4.3 Doprava zdarma u objednávek nad 2 000 Kč v rámci České republiky.

4.4 Nebezpečí škody na zboží přechází na Kupujícího okamžikem převzetí zboží od dopravce.`
      },
      {
        title: '5. Odstoupení od smlouvy',
        content: `5.1 Spotřebitel má právo odstoupit od smlouvy bez udání důvodu do 14 dnů od převzetí zboží.

5.2 Pro uplatnění práva na odstoupení od smlouvy musí spotřebitel informovat Prodávajícího o svém rozhodnutí odstoupit od smlouvy jednoznačným prohlášením (např. e-mailem nebo poštou).

5.3 V případě odstoupení spotřebitel vrátí zboží do 14 dnů od odstoupení. Zboží musí být kompletní, nepoškozené a nejlépe v originálním obalu.

5.4 Prodávající vrátí spotřebiteli všechny přijaté platby do 14 dnů od obdržení vráceného zboží.

5.5 Právo na odstoupení od smlouvy se nevztahuje na zboží vyrobené podle přání spotřebitele nebo zboží upravené na míru.`
      },
      {
        title: '6. Záruka a reklamace',
        content: `6.1 Prodávající poskytuje na veškeré zboží záruku 24 měsíců.

6.2 Záruční doba počíná běžet dnem převzetí zboží Kupujícím.

6.3 Reklamaci lze uplatnit e-mailem na adrese reklamace@autostyle-covers.cz nebo poštou na adresu sídla Prodávajícího.

6.4 Prodávající vyřídí reklamaci do 30 dnů od jejího uplatnění, pokud se s Kupujícím nedohodne na delší lhůtě.`
      },
      {
        title: '7. Ochrana osobních údajů',
        content: `7.1 Informace o zpracování osobních údajů jsou obsaženy v samostatném dokumentu Zásady ochrany osobních údajů.

7.2 Odesláním objednávky Kupující potvrzuje, že se seznámil se Zásadami ochrany osobních údajů a souhlasí se zpracováním svých osobních údajů.`
      },
      {
        title: '8. Závěrečná ustanovení',
        content: `8.1 Tyto Podmínky nabývají účinnosti dnem 15. prosince 2024.

8.2 Právní vztahy neupravené těmito Podmínkami se řídí příslušnými ustanoveními občanského zákoníku a zákona o ochraně spotřebitele.

8.3 Prodávající si vyhrazuje právo tyto Podmínky změnit. Změněné Podmínky nabývají účinnosti jejich zveřejněním v E-shopu.

8.4 V případě sporu se strany pokusí nejprve spor vyřešit smírnou cestou.`
      }
    ]
  },
  ua: {
    title: 'Умови та положення',
    lastUpdated: '15 грудня 2024',
    sections: [
      {
        title: '1. Загальні положення',
        content: `Ці Умови та положення (далі — «Умови») регулюють права та обов'язки продавця, AutoStyle Covers s.r.o., з юридичною адресою: Pražská 123, 110 00 Прага 1, Чеська Республіка, ІПН: 12345678 (далі — «Продавець»), та покупця (далі — «Покупець») при продажу товарів через інтернет-магазин за адресою www.autostyle-covers.cz (далі — «Інтернет-магазин»).

Оформляючи замовлення в Інтернет-магазині, Покупець підтверджує, що ознайомився з цими Умовами та погоджується з ними.`
      },
      {
        title: '2. Замовлення та укладення договору',
        content: `2.1 Представлення товарів в Інтернет-магазині має інформаційний характер і не є пропозицією укласти договір.

2.2 Для дійсності замовлення Покупець повинен заповнити всі обов'язкові дані у формі замовлення та підтвердити замовлення, натиснувши кнопку «Підтвердити замовлення».

2.3 Договір купівлі-продажу укладається після підтвердження Продавцем отримання замовлення, яке надсилається на електронну адресу Покупця, вказану в замовленні.

2.4 Продавець залишає за собою право відхилити замовлення в обґрунтованих випадках.`
      },
      {
        title: '3. Ціна та умови оплати',
        content: `3.1 Усі ціни, вказані в Інтернет-магазині, є остаточними цінами, включаючи ПДВ.

3.2 Продавець приймає такі способи оплати:
- Накладений платіж
- Банківський переказ
- Оплата карткою онлайн

3.3 У разі оплати банківським переказом Покупець зобов'язаний сплатити ціну покупки протягом 7 днів з моменту підтвердження замовлення.

3.4 Товар залишається власністю Продавця до повної оплати ціни покупки.`
      },
      {
        title: '4. Умови доставки',
        content: `4.1 Товар доставляється по всій Чеській Республіці, Словаччині та інших країнах ЄС.

4.2 Стандартний термін доставки становить 3-5 робочих днів у межах Чеської Республіки, 5-10 робочих днів для інших країн ЄС.

4.3 Безкоштовна доставка для замовлень понад 2 000 CZK у межах Чеської Республіки.

4.4 Ризик пошкодження товару переходить до Покупця при отриманні товару від перевізника.`
      },
      {
        title: '5. Право на відмову',
        content: `5.1 Споживач має право відмовитися від договору протягом 14 днів з моменту отримання товару без пояснення причин.

5.2 Для реалізації права на відмову споживач повинен повідомити Продавця про своє рішення відмовитися від договору чітким зверненням (наприклад, електронною поштою або поштою).

5.3 У разі відмови споживач повертає товар протягом 14 днів з моменту відмови. Товар повинен бути повним, непошкодженим і бажано в оригінальній упаковці.

5.4 Продавець поверне споживачу всі отримані платежі протягом 14 днів з моменту отримання повернутого товару.`
      },
      {
        title: '6. Гарантія та рекламації',
        content: `6.1 Продавець надає гарантію 24 місяці на всі товари.

6.2 Гарантійний термін починається з дати отримання товару Покупцем.

6.3 Рекламацію можна подати електронною поштою на адресу reklamace@autostyle-covers.cz або поштою на адресу Продавця.

6.4 Продавець розгляне рекламацію протягом 30 днів з моменту її отримання.`
      },
      {
        title: '7. Захист персональних даних',
        content: `7.1 Інформація про обробку персональних даних міститься в окремому документі Політика конфіденційності.

7.2 Оформляючи замовлення, Покупець підтверджує, що ознайомився з Політикою конфіденційності та погоджується на обробку своїх персональних даних.`
      },
      {
        title: '8. Заключні положення',
        content: `8.1 Ці Умови набувають чинності 15 грудня 2024 року.

8.2 Правові відносини, не врегульовані цими Умовами, регулюються відповідними положеннями Цивільного кодексу.

8.3 Продавець залишає за собою право змінювати ці Умови. Змінені Умови набувають чинності з моменту їх публікації в Інтернет-магазині.`
      }
    ]
  },
  ru: {
    title: 'Условия и положения',
    lastUpdated: '15 декабря 2024',
    sections: [
      {
        title: '1. Общие положения',
        content: `Настоящие Условия и положения (далее — «Условия») регулируют права и обязанности продавца, AutoStyle Covers s.r.o., с юридическим адресом: Pražská 123, 110 00 Прага 1, Чешская Республика, ИНН: 12345678 (далее — «Продавец»), и покупателя (далее — «Покупатель») при продаже товаров через интернет-магазин по адресу www.autostyle-covers.cz (далее — «Интернет-магазин»).

Оформляя заказ в Интернет-магазине, Покупатель подтверждает, что ознакомился с настоящими Условиями и согласен с ними.`
      },
      {
        title: '2. Заказ и заключение договора',
        content: `2.1 Представление товаров в Интернет-магазине носит информационный характер и не является предложением заключить договор.

2.2 Для действительности заказа Покупатель должен заполнить все обязательные данные в форме заказа и подтвердить заказ, нажав кнопку «Подтвердить заказ».

2.3 Договор купли-продажи заключается после подтверждения Продавцом получения заказа, которое направляется на электронный адрес Покупателя, указанный в заказе.

2.4 Продавец оставляет за собой право отклонить заказ в обоснованных случаях.`
      },
      {
        title: '3. Цена и условия оплаты',
        content: `3.1 Все цены, указанные в Интернет-магазине, являются окончательными ценами, включая НДС.

3.2 Продавец принимает следующие способы оплаты:
- Наложенный платёж
- Банковский перевод
- Оплата картой онлайн

3.3 В случае оплаты банковским переводом Покупатель обязан оплатить цену покупки в течение 7 дней с момента подтверждения заказа.

3.4 Товар остаётся собственностью Продавца до полной оплаты цены покупки.`
      },
      {
        title: '4. Условия доставки',
        content: `4.1 Товар доставляется по всей Чешской Республике, Словакии и другим странам ЕС.

4.2 Стандартный срок доставки составляет 3-5 рабочих дней в пределах Чешской Республики, 5-10 рабочих дней для других стран ЕС.

4.3 Бесплатная доставка для заказов свыше 2 000 CZK в пределах Чешской Республики.

4.4 Риск повреждения товара переходит к Покупателю при получении товара от перевозчика.`
      },
      {
        title: '5. Право на отказ',
        content: `5.1 Потребитель имеет право отказаться от договора в течение 14 дней с момента получения товара без объяснения причин.

5.2 Для реализации права на отказ потребитель должен уведомить Продавца о своём решении отказаться от договора чётким обращением (например, по электронной почте или почтой).

5.3 В случае отказа потребитель возвращает товар в течение 14 дней с момента отказа. Товар должен быть полным, неповреждённым и желательно в оригинальной упаковке.

5.4 Продавец вернёт потребителю все полученные платежи в течение 14 дней с момента получения возвращённого товара.`
      },
      {
        title: '6. Гарантия и рекламации',
        content: `6.1 Продавец предоставляет гарантию 24 месяца на все товары.

6.2 Гарантийный срок начинается с даты получения товара Покупателем.

6.3 Рекламацию можно подать по электронной почте на адрес reklamace@autostyle-covers.cz или почтой на адрес Продавца.

6.4 Продавец рассмотрит рекламацию в течение 30 дней с момента её получения.`
      },
      {
        title: '7. Защита персональных данных',
        content: `7.1 Информация об обработке персональных данных содержится в отдельном документе Политика конфиденциальности.

7.2 Оформляя заказ, Покупатель подтверждает, что ознакомился с Политикой конфиденциальности и согласен на обработку своих персональных данных.`
      },
      {
        title: '8. Заключительные положения',
        content: `8.1 Настоящие Условия вступают в силу 15 декабря 2024 года.

8.2 Правовые отношения, не урегулированные настоящими Условиями, регулируются соответствующими положениями Гражданского кодекса.

8.3 Продавец оставляет за собой право изменять настоящие Условия. Изменённые Условия вступают в силу с момента их публикации в Интернет-магазине.`
      }
    ]
  }
};

const Terms = () => {
  const { language, t } = useLanguage();
  const content = termsContent[language];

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

export default Terms;
