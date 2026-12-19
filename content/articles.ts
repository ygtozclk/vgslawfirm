export interface ArticleFaqItem {
  question: string
  answer: string
}

export interface Article {
  slug: string
  categories: string[]
  featured?: boolean
  // true → page stays reachable at its URL but is noindex, left out of the
  // sitemap, the publications list, /ilaclar and every related-content block.
  // Used while an article's full text is still pending.
  noindex?: boolean
  author: string
  authorSlug: string
  authorTitle: string
  authorBar: string
  publishedAt: string
  // Last real content change (YYYY-MM-DD). Drives the visible "Son
  // güncelleme" line, JSON-LD dateModified and the sitemap. Falls back to
  // publishedAt when unset.
  updatedAt?: string
  // Set only for articles about a specific named drug — drives the dynamic
  // homepage title/description and the /ilaclar hub page. Leave unset for
  // non-drug publications (e.g. KVKK) so they're excluded automatically.
  drugName?: {
    tr: string
    en: string
  }
  related?: {
    articles?: string[]
    ictihat?: string[]
    kararlar?: string[]
  }
  tr: {
    title: string
    summary: string
    // "Kısa Cevap" / "Short Answer" box under the H1 — also used in llms.txt.
    shortAnswer?: string
    abstract?: string
    content: string
    seoTitle: string
    seoDescription: string
    faq?: ArticleFaqItem[]
    merakEdilenler?: ArticleFaqItem[]
  }
  en: {
    title: string
    summary: string
    // "Kısa Cevap" / "Short Answer" box under the H1 — also used in llms.txt.
    shortAnswer?: string
    abstract?: string
    content: string
    seoTitle: string
    seoDescription: string
    faq?: ArticleFaqItem[]
    merakEdilenler?: ArticleFaqItem[]
  }
}

export const articles: Article[] = [
  {
    slug: 'enhertu-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: true,
    drugName: { tr: 'Enhertu (Trastuzumab Derukstekan)', en: 'Enhertu (Trastuzumab Deruxtecan)' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-02',
    related: {
      articles: ['perjeta-sgk-karsiliyor-mu', 'trodelvy-sgk-karsiliyor-mu'],
      kararlar: [
        'meme-kanseri-enhertu-is-mahkemesi-karari',
        'mide-kanseri-enhertu-idare-mahkemesi-karari',
        'adenoid-kistik-karsinom-enhertu-is-mahkemesi-karari',
        'meme-kanseri-enhertu-is-mahkemesi-ihtiyati-tedbir-karari',
      ],
    },
    tr: {
      shortAnswer:
        "Hayır. Enhertu 27 Mayıs 2024'ten beri Türkiye'de ruhsatlıdır ancak SUT'ta ödeme koşulu bulunmadığından hiçbir endikasyonda SGK tarafından karşılanmaz. Bedel için SGK'ya başvurup ret üzerine iş veya idare mahkemesinde dava açılabilir ve ihtiyati tedbir istenebilir.",
      title: "Enhertu (Trastuzumab Derukstekan) SGK Karşılıyor mu? 2026 Fiyatı ve Dava Süreci",
      summary:
        "Enhertu'nun SGK tarafından karşılanıp karşılanmadığı, Türkiye'deki ruhsatlı endikasyonları, 2026 fiyatı ve ilaç bedelinin dava yoluyla talep edilmesi.",
      content: `
**Enhertu (trastuzumab derukstekan)**, HER2 hedefli yeni nesil bir kanser ilacıdır ve Türkiye'de 27 Mayıs 2024 tarihinde ruhsat almıştır. Ancak ilaç, Sağlık Uygulama Tebliği'nde (SUT) bir ödeme koşuluna bağlanmadığı için **bugün itibarıyla hiçbir endikasyonda SGK tarafından doğrudan karşılanmamaktadır.** Bu nedenle Enhertu reçete edilen hastalar ilacı kendi imkanlarıyla almak ya da SGK'nın ret işlemine karşı dava açmak durumunda kalmaktadır. Bu yazıda Enhertu'nun ne için kullanıldığını, SGK'nın neden ödeme yapmadığını, güncel fiyatını ve ilaç bedelinin hukuki yoldan nasıl talep edilebileceğini ele alıyoruz.

## Enhertu (Trastuzumab Derukstekan) Nedir?

Enhertu, bir **antikor-ilaç konjugatıdır (ADC)**. HER2 proteinini hedefleyen trastuzumab antikoru ile derukstekan adlı kemoterapötik ajanın birleştirilmesinden oluşur. Antikor ilacı HER2 taşıyan kanser hücresine yönlendirir, kemoterapötik bileşen ise hücrenin içinde etki gösterir. İlacın ruhsat sahibi Daiichi Sankyo'dur.

Türkiye'deki Kısa Ürün Bilgisi'ne (KÜB) göre Enhertu'nun ruhsatlı olduğu başlıca endikasyonlar şunlardır:

- **HER2 pozitif** metastatik veya rezeke edilemeyen meme kanseri
- **HER2 düşük** metastatik veya rezeke edilemeyen meme kanseri
- **HER2 pozitif** ileri evre mide veya gastroözofageal bileşke kanseri
- **HER2 mutasyonlu** ileri evre küçük hücreli dışı akciğer kanseri

Bunların dışındaki kullanımlar (örneğin farklı bir tümör türünde, farklı bir tedavi basamağında veya ruhsatta yer almayan bir kombinasyonda) **endikasyon dışı kullanım** sayılır ve Sağlık Bakanlığı'nın hasta bazında vereceği onaya tabidir.

## SGK Enhertu'yu Karşılıyor mu?

Hayır. Enhertu Türkiye'de ruhsatlı olmasına rağmen, SUT'un "Özel Düzenleme Yapılan İlaçlar" başlıklı 4.2.14.C maddesinde trastuzumab derukstekan için tanımlanmış bir ödeme koşulu bulunmamaktadır. HER2 hedefli ilaçlardan SUT'ta ödeme koşulu tanımlı olanlar trastuzumab ve trastuzumab emtansin gibi ilaçlardır. Bu nedenle:

- SGK, Enhertu bedelinin karşılanması için yapılan başvuruları **ilacın ödeme listesinde ve SUT'ta yer almadığı** gerekçesiyle reddetmektedir.
- Ret, hastanın hangi kanser türünde ve hangi tedavi basamağında olduğundan bağımsız olarak verilmektedir.
- İlaç ruhsatlı endikasyonunda reçete edilse bile durum değişmemektedir; ruhsat ile geri ödeme ayrı süreçlerdir.

Uygulamada hastalar ilacı eczaneden kendi bütçeleriyle temin etmekte, ardından ilacın ileriye dönük olarak karşılanması ve ödedikleri bedelin iadesi için hukuki yola başvurmaktadır.

## Enhertu 100 mg Fiyatı 2026 (Trastuzumab Deruxtecan)

Güncel ilaç fiyat listesine göre **Enhertu 100 mg** flakonun perakende satış fiyatı **44.538,10 TL**'dir (2026 yılı ilk yarısı itibarıyla). Fiyat, ilacın Türkiye'ye girdiği Ağustos 2024'te yaklaşık 27.160 TL iken döviz kuruna bağlı güncellemelerle yükselmiştir.

Doz, hastanın vücut ağırlığına göre hesaplanır ve ilaç genellikle **üç haftada bir** uygulanır. Örnek olarak 70 kg bir hastada meme kanseri dozuyla bir kürde yaklaşık 4 flakon kullanıldığında, tek kürün maliyeti **175.000 TL'nin üzerine** çıkmaktadır. Tedavi aylarca sürebildiğinden toplam maliyet çoğu hasta için karşılanamaz düzeydedir. Güncel fiyat için ilacı temin edeceğiniz eczaneden teyit almanızı öneririz.

## SGK Ret Verdiğinde İzlenecek Hukuki Yol

Enhertu bedelinin SGK'dan talep edilebilmesi için genel olarak şu adımlar izlenir:

1. **Sağlık kurulu raporu ve reçete:** Tedaviyi yürüten onkoloji uzmanlarınca ilacın hasta için gerekli olduğunu, standart tedavilerle sonuç alınamadığını ve muadilinin bulunmadığını belirten bir sağlık kurulu raporu düzenlenir.
2. **Endikasyon dışı onay (gerekiyorsa):** İlaç ruhsat dışı bir endikasyonda kullanılacaksa, Türkiye İlaç ve Tıbbi Cihaz Kurumu'ndan (TİTCK) hasta bazında onay alınır.
3. **SGK'ya yazılı başvuru:** Rapor, reçete ve varsa TİTCK onayı ile ilaç bedelinin karşılanması için SGK'ya başvurulur. Daha önce cepten ödenen bedeller varsa faturalar da eklenir.
4. **Dava açılması:** SGK'nın ret cevabı veya süresinde cevap vermemesi üzerine, hastanın sigortalılık statüsüne göre **iş mahkemesinde** veya **idare mahkemesinde** dava açılır.
5. **Geçici koruma talebi:** Dava dilekçesiyle birlikte iş mahkemesinde **ihtiyati tedbir**, idare mahkemesinde **yürütmenin durdurulması** talep edilerek dava sürerken ilacın karşılanması istenir.
6. **Bilirkişi / sağlık kurulu incelemesi ve karar:** Mahkeme, ilacın hasta için tıbben gerekli olup olmadığını onkoloji uzmanlarından oluşan bir kurula değerlendirtir ve buna göre karar verir.

### İş Mahkemesi mi, İdare Mahkemesi mi?

Uygulamada 4/a (SSK) ve 4/b (Bağ-Kur) kapsamındaki sigortalılar ile bakmakla yükümlü oldukları kişiler bakımından davalar iş mahkemesinde, kamu görevlileri ve Emekli Sandığı kapsamındaki kişiler bakımından ise idare mahkemesinde görülmektedir. Takip ettiğimiz Enhertu dosyalarında her iki yargı yolunda da karar verildiği görülmektedir.

## Takip Ettiğimiz Enhertu Davalarından Kararlar

VGS Hukuk & Danışmanlık olarak takip ettiğimiz dosyalarda Enhertu'ya ilişkin verilen kararların anonimleştirilmiş tam metinlerini yayımlıyoruz:

- [Meme kanseri — Ankara 33. İş Mahkemesi gerekçeli kararı](/tr/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-karari): Mahkeme, sağlık kurulu raporunda ilacın hayati öneme haiz olduğu ve muadilinin bulunmadığının belirtilmesi üzerine ilaç bedelinin kesintisiz karşılanması gerektiğinin tespitine ve dava öncesi ödenen bedelin yasal faiziyle iadesine karar vermiştir.
- [Mide kanseri — İdare mahkemesi yürütmenin durdurulması kararı](/tr/kararlarimiz/mide-kanseri-enhertu-idare-mahkemesi-karari): Ret işleminin yürütmesi teminatsız olarak durdurulmuştur.
- [Adenoid kistik karsinom — Ankara 87. İş Mahkemesi ihtiyati tedbir kararı](/tr/kararlarimiz/adenoid-kistik-karsinom-enhertu-is-mahkemesi-karari): İlacın 6 ay süreyle SGK tarafından karşılanmasına tedbiren karar verilmiştir.
- [Meme kanseri — Ankara 27. İş Mahkemesi ihtiyati tedbir kararı](/tr/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-ihtiyati-tedbir-karari): İlaç bedelinin ön inceleme duruşmasına kadar SGK tarafından karşılanmasına tedbiren karar verilmiştir.

Tedbir ve yürütmenin durdurulması kararları geçici nitelikte ara kararlardır; davanın esasına ilişkin kesin bir sonuç anlamına gelmez. Her dosya kendi tıbbi ve hukuki koşulları içinde değerlendirilir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | İlacın gerekliliğini, muadil bulunmadığını ve kullanılmaması halindeki riskleri belirtmelidir |
| Patoloji raporu | HER2 durumunu (pozitif, düşük veya mutasyon) gösterir |
| Epikriz ve tedavi geçmişi | Önceki tedavi basamaklarını ve hastalığın seyrini gösterir |
| Reçete | Tedaviyi yürüten uzman hekim tarafından düzenlenir |
| TİTCK onayı | Endikasyon dışı kullanımlarda gereklidir |
| SGK başvurusu ve ret yazısı | Dava şartı olan ön başvurunun ispatıdır |
| Fatura ve ödeme belgeleri | İlaç cepten alındıysa iade talebinin dayanağıdır |

Bu içerik genel bilgilendirme amaçlıdır ve hukuki görüş niteliği taşımaz. Fiyat bilgileri yayın tarihi itibarıyla geçerlidir ve değişebilir. Enhertu'nun SGK tarafından karşılanmasına ilişkin somut durumunuzun değerlendirilmesi için VGS Hukuk & Danışmanlık ile iletişime geçebilirsiniz.
      `.trim(),
      seoTitle: 'Enhertu Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Enhertu 100 mg flakon fiyatı 44.538,10 TL (2026). İlaç SGK ödeme listesinde değil; bedelin SGK'dan alınması için dava yolu ve ihtiyati tedbir.",
      faq: [
        {
          question: "Enhertu SGK ödeme listesinde var mı?",
          answer:
            "Hayır. Enhertu Türkiye'de ruhsatlıdır ancak SUT'ta trastuzumab derukstekan için tanımlanmış bir ödeme koşulu bulunmadığından SGK tarafından doğrudan karşılanmamaktadır.",
        },
        {
          question: "Enhertu ile Herceptin (trastuzumab) aynı ilaç mı?",
          answer:
            "Hayır. İkisi de HER2'yi hedefler, ancak Enhertu trastuzumab antikoruna bağlanmış bir kemoterapötik ajan içeren farklı bir ilaçtır. Trastuzumab'ın SUT'ta ödeme koşulu bulunması, Enhertu'nun da ödeneceği anlamına gelmez.",
        },
        {
          question: "HER2 düşük meme kanserinde Enhertu için dava açılabilir mi?",
          answer:
            "HER2 düşük metastatik meme kanseri Türkiye'de ruhsatlı endikasyonlar arasındadır. SGK ödeme yapmadığı için bu hastalar da ret işlemine karşı dava yoluna başvurabilir.",
        },
        {
          question: "Enhertu için ödediğim parayı geri alabilir miyim?",
          answer:
            "Dava öncesinde ödenen ilaç bedellerinin iadesi de davada talep edilebilir. Takip ettiğimiz bir dosyada mahkeme, dava öncesi ödenen bedelin yasal faiziyle iadesine karar vermiştir. Bunun için fatura ve ödeme belgelerinin saklanması gerekir.",
        },
        {
          question: "Dava sürerken Enhertu'ya nasıl ulaşırım?",
          answer:
            "Dava dilekçesiyle birlikte ihtiyati tedbir veya yürütmenin durdurulması talep edilebilir. Talebin kabulü halinde ilaç bedeli kararda belirtilen süre boyunca SGK tarafından karşılanır.",
        },
      ],
      merakEdilenler: [
        {
          question: "Enhertu SGK başvurusu dilekçesi nasıl hazırlanır?",
          answer:
            "Başvuruda hastanın kimlik ve sigortalılık bilgileri, tanı, ilacın adı ve dozu açıkça yazılır. Dilekçeye sağlık kurulu raporu, HER2 durumunu gösteren patoloji raporu, reçete, varsa TİTCK onayı ve daha önce ödenen bedellere ait faturalar eklenir. Başvurunun yazılı yapılması ve evrak kayıt numarasının saklanması, ileride dava şartının ispatı için önemlidir.",
        },
        {
          question: "Enhertu Türkiye'de nereden temin edilir?",
          answer:
            "Enhertu Türkiye'de ruhsatlı olduğundan eczaneler aracılığıyla temin edilebilir. SGK ödeme yapmadığı için bedel hasta tarafından karşılanır; tedbir kararı alınması halinde ise ödeme kararda belirtilen şekilde SGK tarafından yapılır.",
        },
        {
          question: "SGK Enhertu talebini neden reddeder?",
          answer:
            "Ret gerekçesi neredeyse her dosyada aynıdır: ilacın Bedeli Ödenecek İlaçlar Listesi'nde ve SUT'ta tanımlı bir ödeme koşulunun bulunmaması. Endikasyon dışı kullanımlarda TİTCK onayının eksikliği de ret gerekçesi olarak gösterilebilir.",
        },
        {
          question: "Enhertu davası ne kadar sürer?",
          answer:
            "Geçici koruma talepleri genellikle dava açıldıktan kısa süre sonra değerlendirilir. Davanın esasına ilişkin karar ise mahkemenin iş yüküne ve sağlık kurulu incelemesine göre aylar sürebilir.",
        },
        {
          question: "Enhertu davası hangi mahkemede görülür?",
          answer:
            "4/a ve 4/b kapsamındaki sigortalılar için iş mahkemesinde, kamu görevlileri ve Emekli Sandığı kapsamındaki kişiler için idare mahkemesinde görülür.",
        },
      ],
    },
    en: {
      shortAnswer:
        "No. Enhertu has been licensed in Turkey since 27 May 2024, but because the SUT sets no reimbursement conditions for it, SGK does not cover it for any indication. A claim for the cost can be made to SGK and, if it is refused, a lawsuit can be filed before the labour or administrative court and an interim injunction requested.",
      title: 'Does SGK Cover Enhertu (Trastuzumab Deruxtecan)? 2026 Price and Litigation',
      summary:
        "Whether Enhertu is covered by SGK, its authorised indications in Turkey, its 2026 price, and claiming the drug cost through litigation.",
      content: `
**Enhertu (trastuzumab deruxtecan)** is a next-generation HER2-targeted cancer drug that received marketing authorisation in Turkey on 27 May 2024. However, because no reimbursement condition has been defined for it in the Health Implementation Communiqué (SUT), **as of today it is not directly covered by SGK in any indication.** Patients prescribed Enhertu are therefore left either to obtain the drug at their own expense or to file a lawsuit against SGK's refusal. In this article we explain what Enhertu is used for, why SGK does not pay for it, its current price, and how the cost of the drug can be claimed through legal action.

## What Is Enhertu (Trastuzumab Deruxtecan)?

Enhertu is an **antibody-drug conjugate (ADC)**. It combines trastuzumab, an antibody that targets the HER2 protein, with a chemotherapeutic agent called deruxtecan. The antibody guides the drug to cancer cells carrying HER2, and the chemotherapeutic component acts inside the cell. The marketing authorisation holder is Daiichi Sankyo.

According to the Turkish Summary of Product Characteristics (KÜB), the main indications for which Enhertu is authorised are:

- **HER2-positive** metastatic or unresectable breast cancer
- **HER2-low** metastatic or unresectable breast cancer
- **HER2-positive** advanced gastric or gastro-oesophageal junction cancer
- **HER2-mutant** advanced non-small cell lung cancer

Any other use (for example in a different tumour type, a different line of treatment, or a combination not included in the authorisation) counts as **off-label use** and is subject to patient-specific approval by the Ministry of Health.

## Does SGK Cover Enhertu?

No. Although Enhertu is authorised in Turkey, Article 4.2.14.C of the SUT, titled "Drugs Subject to Special Arrangements", does not define any reimbursement condition for trastuzumab deruxtecan. Among HER2-targeted drugs, those with defined reimbursement conditions in the SUT include trastuzumab and trastuzumab emtansine. As a result:

- SGK rejects applications for coverage of Enhertu on the grounds that **the drug is not on the reimbursement list or in the SUT**.
- The refusal is issued regardless of the patient's cancer type or line of treatment.
- The situation does not change even if the drug is prescribed within its authorised indication; marketing authorisation and reimbursement are separate processes.

In practice, patients buy the drug from the pharmacy with their own funds and then take legal action to have the drug covered going forward and to recover the amounts they have paid.

## Enhertu 100 mg Price 2026 (Trastuzumab Deruxtecan)

According to the current drug price list, the retail price of an **Enhertu 100 mg** vial is **44,538.10 TL** (as of the first half of 2026). The price was approximately 27,160 TL when the drug entered Turkey in August 2024 and has risen with exchange-rate-linked updates.

The dose is calculated according to the patient's body weight, and the drug is generally administered **every three weeks**. For example, if about 4 vials are used per cycle at the breast cancer dose for a 70 kg patient, the cost of a single cycle exceeds **175,000 TL**. Since treatment can last for months, the total cost is unaffordable for most patients. We recommend confirming the current price with the pharmacy from which you will obtain the drug.

## Legal Route When SGK Refuses

To claim the cost of Enhertu from SGK, the following steps are generally followed:

1. **Health board report and prescription:** The treating oncology specialists issue a health board report stating that the drug is necessary for the patient, that standard treatments have not been effective, and that no equivalent exists.
2. **Off-label approval (if required):** If the drug will be used in an off-label indication, patient-specific approval is obtained from the Turkish Medicines and Medical Devices Agency (TİTCK).
3. **Written application to SGK:** An application is made to SGK for coverage of the drug, together with the report, the prescription and any TİTCK approval. Invoices are also attached if costs have already been paid out of pocket.
4. **Filing the lawsuit:** Upon SGK's refusal or its failure to respond in time, a case is filed before the **labour court** or the **administrative court**, depending on the patient's insurance status.
5. **Request for interim protection:** Together with the statement of claim, an **interim injunction** is requested before the labour court, or a **stay of execution** before the administrative court, so that the drug is covered while the case is pending.
6. **Expert / health board examination and decision:** The court has a panel of oncology specialists assess whether the drug is medically necessary for the patient and decides accordingly.

### Labour Court or Administrative Court?

In practice, cases concerning insured persons under 4/a (SSK) and 4/b (Bağ-Kur) and their dependants are heard by the labour courts, while cases concerning civil servants and persons covered by the Emekli Sandığı (Retirement Fund) are heard by the administrative courts. In the Enhertu cases we handle, decisions have been issued in both jurisdictions.

## Decisions From the Enhertu Cases We Handle

At VGS Hukuk & Danışmanlık, we publish the anonymised full texts of decisions concerning Enhertu issued in the cases we handle (the decision texts are in Turkish):

- [Breast cancer — reasoned judgment of the Ankara 33rd Labour Court](/tr/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-karari): Upon the health board report stating that the drug was of vital importance and had no equivalent, the court ruled that the drug cost must be covered without interruption and that the amount paid before the lawsuit be refunded with statutory interest.
- [Gastric cancer — stay of execution decision of the administrative court](/tr/kararlarimiz/mide-kanseri-enhertu-idare-mahkemesi-karari): The execution of the refusal was stayed without security.
- [Adenoid cystic carcinoma — interim injunction of the Ankara 87th Labour Court](/tr/kararlarimiz/adenoid-kistik-karsinom-enhertu-is-mahkemesi-karari): The court ordered, as an interim measure, that the drug be covered by SGK for 6 months.
- [Breast cancer — interim injunction of the Ankara 27th Labour Court](/tr/kararlarimiz/meme-kanseri-enhertu-is-mahkemesi-ihtiyati-tedbir-karari): The court ordered, as an interim measure, that the drug cost be covered by SGK until the preliminary hearing.

Interim injunctions and stay of execution decisions are temporary interlocutory decisions; they do not constitute a final outcome on the merits of the case. Each file is assessed within its own medical and legal circumstances.

## Required Documents

| Document | Description |
|---|---|
| Health board report | Should state the necessity of the drug, the absence of an equivalent and the risks of not using it |
| Pathology report | Shows the HER2 status (positive, low or mutant) |
| Discharge summary and treatment history | Shows previous lines of treatment and the course of the disease |
| Prescription | Issued by the treating specialist physician |
| TİTCK approval | Required for off-label use |
| SGK application and refusal letter | Proof of the prior application, which is a precondition for the lawsuit |
| Invoices and payment records | Basis for the refund claim if the drug was paid for out of pocket |

This content is for general informational purposes only and does not constitute legal advice. Price information is valid as of the publication date and may change. You can contact VGS Hukuk & Danışmanlık to have your specific situation regarding SGK coverage of Enhertu assessed.
      `.trim(),
      seoTitle: 'Does SGK Cover Enhertu? 2026 Price and Litigation | VGS Law',
      seoDescription:
        "Whether Enhertu is covered by SGK, its authorised indications in Turkey, its 2026 price, and claiming the drug cost through litigation.",
      faq: [
        {
          question: "Is Enhertu on the SGK reimbursement list?",
          answer:
            "No. Enhertu is authorised in Turkey, but since no reimbursement condition has been defined for trastuzumab deruxtecan in the SUT, it is not directly covered by SGK.",
        },
        {
          question: "Are Enhertu and Herceptin (trastuzumab) the same drug?",
          answer:
            "No. Both target HER2, but Enhertu is a different drug containing a chemotherapeutic agent attached to the trastuzumab antibody. The fact that trastuzumab has a reimbursement condition in the SUT does not mean that Enhertu will also be covered.",
        },
        {
          question: "Can a lawsuit be filed for Enhertu in HER2-low breast cancer?",
          answer:
            "HER2-low metastatic breast cancer is among the authorised indications in Turkey. Since SGK does not pay, these patients can also take legal action against the refusal.",
        },
        {
          question: "Can I recover the money I paid for Enhertu?",
          answer:
            "The refund of drug costs paid before the lawsuit can also be claimed in the case. In one of the cases we handle, the court ordered the amount paid before the lawsuit to be refunded with statutory interest. Invoices and payment records must be kept for this purpose.",
        },
        {
          question: "How can I access Enhertu while the case is ongoing?",
          answer:
            "An interim injunction or a stay of execution can be requested together with the statement of claim. If the request is granted, the drug cost is covered by SGK for the period specified in the decision.",
        },
      ],
      merakEdilenler: [
        {
          question: "How Should an Enhertu SGK Application Petition Be Prepared?",
          answer:
            "The application should clearly state the patient's identity and insurance details, the diagnosis, and the name and dose of the drug. The health board report, the pathology report showing HER2 status, the prescription, any TİTCK approval and invoices for amounts already paid are attached. Making the application in writing and keeping the registry number is important for later proving that the precondition for the lawsuit has been met.",
        },
        {
          question: "Where Can Enhertu Be Obtained in Turkey?",
          answer:
            "Since Enhertu is authorised in Turkey, it can be obtained through pharmacies. Because SGK does not pay for it, the cost is borne by the patient; if an interim injunction is obtained, payment is made by SGK as specified in the decision.",
        },
        {
          question: "Why Does SGK Refuse Enhertu Requests?",
          answer:
            "The ground for refusal is almost the same in every file: the drug is not on the Reimbursable Drugs List and no reimbursement condition is defined in the SUT. In off-label use, the absence of TİTCK approval may also be cited as a ground for refusal.",
        },
        {
          question: "How Long Does an Enhertu Case Take?",
          answer:
            "Requests for interim protection are generally assessed shortly after the case is filed. A decision on the merits, however, may take months depending on the court's workload and the health board examination.",
        },
        {
          question: "Which Court Hears an Enhertu Case?",
          answer:
            "It is heard by the labour court for insured persons under 4/a and 4/b, and by the administrative court for civil servants and persons covered by the Emekli Sandığı.",
        },
      ],
    },
  },
  {
    slug: 'keytruda-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Keytruda (Pembrolizumab)', en: 'Keytruda (Pembrolizumab)' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-02',
    related: {
      articles: ['enhertu-sgk-karsiliyor-mu', 'prexet-sgk-karsiliyor-mu'],
      kararlar: [
        'mide-kanseri-keytruda-idare-mahkemesi-karari',
        'meme-kanseri-keytruda-idare-mahkemesi-karari',
      ],
    },
    tr: {
      shortAnswer:
        "Kısmen. Keytruda Temmuz 2025'ten beri yalnızca altı kullanımda (belirli akciğer, üçlü negatif meme ve baş-boyun kanseri durumları) SGK tarafından karşılanır. Mide, mesane, böbrek ve melanom gibi diğer ruhsatlı kullanımlarda ödeme yapılmaz; bu durumda dava yoluna başvurulabilir.",
      title: "Keytruda (Pembrolizumab) SGK Karşılıyor mu? 2026 Fiyatı ve Dava Süreci",
      summary:
        "Keytruda'nın SGK tarafından hangi kanser türlerinde karşılandığı, ödeme kapsamı dışında kalan kullanımlar, 2026 fiyatı ve ilaç bedelinin dava yoluyla talep edilmesi.",
      content: `
**Keytruda (pembrolizumab)**, Türkiye'de en sık reçete edilen immünoterapi ilaçlarından biridir. SGK, Temmuz 2025'te Keytruda'yı belirli endikasyonlarda geri ödeme kapsamına almıştır. Ancak bu kapsam sınırlıdır: ilaç **yalnızca Sağlık Uygulama Tebliği'nde (SUT) sayılan kanser türlerinde ve koşullarda** SGK tarafından karşılanmakta, ruhsatlı olduğu diğer pek çok kullanımda ise ödeme yapılmamaktadır. Bu yazıda Keytruda'nın hangi durumlarda karşılandığını, hangi durumlarda karşılanmadığını, güncel fiyatını ve ödeme yapılmadığında izlenebilecek hukuki yolu ele alıyoruz.

## Keytruda (Pembrolizumab) Nedir?

Keytruda, bağışıklık sisteminin kanser hücrelerini tanımasını engelleyen **PD-1** reseptörünü bloke eden bir immünoterapi ilacıdır. Ruhsat sahibi Merck Sharp & Dohme'dir ve Türkiye'de 2016 yılından bu yana ruhsatlıdır. Türkiye ruhsatı kapsamındaki başlıca kullanım alanları şunlardır:

- Malign melanom
- Küçük hücreli dışı akciğer kanseri (KHDAK)
- Üçlü negatif meme kanseri
- Baş-boyun yassı hücreli kanseri
- Ürotelyal (mesane) kanser
- Böbrek kanseri
- Yemek borusu (özofagus) kanseri
- Kolorektal kanser ve MSI-H/dMMR tümörler
- Klasik Hodgkin lenfoma

Bu listedeki her kullanım ruhsatlıdır, ancak **ruhsatlı olmak SGK'nın ödeme yapacağı anlamına gelmez.** Geri ödeme yalnızca SUT'ta ayrıca tanımlanan durumlarda yapılır.

## SGK Keytruda'yı Hangi Durumlarda Karşılıyor?

Temmuz 2025'ten itibaren SGK, Keytruda'yı aşağıdaki kullanımlarda SUT'ta belirlenen koşullarla karşılamaktadır:

| Kullanım | Başlıca koşullar |
|---|---|
| Metastatik yassı hücreli olmayan KHDAK, birinci basamak | Platin ve pemetreksed ile birlikte; PD-L1 %50'nin altında; EGFR, ALK, ROS1 değişikliği yok |
| Metastatik yassı hücreli KHDAK, birinci basamak | Karboplatin ve paklitaksel ile birlikte; PD-L1 %50'nin altında |
| Metastatik KHDAK, birinci basamak, tek başına | PD-L1 %50 ve üzeri |
| Erken evre yüksek riskli üçlü negatif meme kanseri | Ameliyat öncesi kemoterapi ile birlikte ve ameliyat sonrasında |
| Metastatik veya ameliyat edilemeyen nüks üçlü negatif meme kanseri, birinci basamak | PD-L1 CPS ≥10; kemoterapi ile birlikte |
| Nazofarenks dışı baş-boyun yassı hücreli kanser, birinci basamak | PD-L1 CPS ≥1; süre sınırı ile |

Bu kullanımlarda ayrıca genel koşullar aranır: hastanın genel durumunun tedaviye elverişli olması (ECOG 0-1), tedavinin tıbbi onkoloji uzmanınca sağlık kurulu raporuna dayanılarak reçete edilmesi ve SUT'ta belirlenen kür veya süre sınırlarına uyulması.

## SGK Keytruda'yı Hangi Durumlarda Karşılamıyor?

Yukarıdaki tabloda yer almayan **tüm kullanımlar** SGK ödeme kapsamı dışındadır. Uygulamada en sık karşılaşılan durumlar şunlardır:

- **Mide kanseri**, yemek borusu kanseri, mesane kanseri, böbrek kanseri, melanom ve kolorektal kanser gibi ruhsatlı ancak SUT'ta ödeme koşulu tanımlanmamış endikasyonlar,
- SUT'ta sayılan bir kanser türünde, ancak **PD-L1 değeri, tedavi basamağı veya kombinasyon** koşulunun sağlanmadığı durumlar,
- SUT'ta öngörülen **kür veya süre sınırının aşılması** gereken durumlar,
- Ruhsat dışı (endikasyon dışı) kullanımlar.

Bu durumlarda SGK başvuruyu reddetmekte ve hasta ilacı kendi imkanlarıyla temin etmek zorunda kalmaktadır.

## Keytruda 100 mg Fiyatı 2026 (Pembrolizumab)

Güncel ilaç fiyat listesine göre **Keytruda 100 mg/4 ml** flakonun perakende satış fiyatı **88.783,52 TL**'dir (2026 yılı ilk yarısı itibarıyla). Standart doz olan 200 mg için her kürde 2 flakon kullanıldığından **tek kürün maliyeti yaklaşık 177.500 TL**'dir. İlaç genellikle üç haftada bir uygulandığından birkaç aylık tedavinin maliyeti milyonlarca liraya ulaşabilir. Güncel fiyat için ilacı temin edeceğiniz eczaneden teyit almanızı öneririz.

## SGK Ret Verdiğinde İzlenecek Hukuki Yol

1. **Sağlık kurulu raporu ve reçete:** Tedaviyi yürüten onkoloji uzmanlarınca ilacın hasta için gerekli olduğunu ve muadilinin bulunmadığını belirten rapor düzenlenir. PD-L1 sonucu ve tedavi geçmişi raporda açıkça yer almalıdır.
2. **Endikasyon dışı onay (gerekiyorsa):** Kullanım ruhsat dışıysa Türkiye İlaç ve Tıbbi Cihaz Kurumu'ndan (TİTCK) hasta bazında onay alınır.
3. **SGK'ya yazılı başvuru:** İlaç bedelinin karşılanması için rapor, reçete ve varsa ödeme belgeleriyle SGK'ya başvurulur.
4. **Dava açılması:** Ret veya süresinde cevap verilmemesi üzerine, sigortalılık statüsüne göre **iş mahkemesinde** veya **idare mahkemesinde** dava açılır.
5. **Geçici koruma talebi:** Dava dilekçesiyle birlikte ihtiyati tedbir (iş mahkemesi) veya yürütmenin durdurulması (idare mahkemesi) talep edilir.
6. **Sağlık kurulu / bilirkişi incelemesi ve karar:** Mahkeme, ilacın hasta için tıbben gerekli olup olmadığını onkoloji uzmanlarına değerlendirtir ve buna göre karar verir.

Kısmen ödeme kapsamında olan bir ilaçta, SGK'nın reddinin **hangi gerekçeye dayandığı** (SUT'ta hiç tanımlanmamış endikasyon mu, PD-L1 veya basamak koşulu mu, kür sınırı mı) davanın kurgulanması bakımından belirleyicidir. Bu nedenle ret yazısının dikkatle incelenmesi gerekir.

## Takip Ettiğimiz Keytruda Davalarından Kararlar

VGS Hukuk & Danışmanlık olarak takip ettiğimiz dosyalarda Keytruda'ya ilişkin verilen kararların anonimleştirilmiş tam metinlerini yayımlıyoruz:

- [Mide kanseri — İdare mahkemesi kararı](/tr/kararlarimiz/mide-kanseri-keytruda-idare-mahkemesi-karari): Mide kanseri, SUT'ta Keytruda için ödeme koşulu tanımlanmamış bir kullanımdır. Mahkeme, SGK'nın ret işlemini iptal ederek davacının ödediği ilaç bedelinin yasal faiziyle iadesine karar vermiştir.
- [Meme kanseri — Ankara 18. İdare Mahkemesi kararı](/tr/kararlarimiz/meme-kanseri-keytruda-idare-mahkemesi-karari): Keytruda'nın ödeme kapsamına alınmasından önceki bir dönemde, ret işleminin iptaline ve harcanan ilaç bedelinin yasal faiziyle iadesine karar verilmiştir.

Kararlar ilk derece kararlarıdır ve kanun yolu açıktır. Her dosya kendi tıbbi ve hukuki koşulları içinde değerlendirilir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | İlacın gerekliliğini, tedavi basamağını ve muadil bulunmadığını belirtmelidir |
| Patoloji ve PD-L1 sonucu | Tanıyı ve PD-L1 / CPS değerini gösterir |
| Epikriz ve tedavi geçmişi | Önceki tedavileri ve hastalığın seyrini gösterir |
| Reçete | Tıbbi onkoloji uzmanınca düzenlenir |
| TİTCK onayı | Endikasyon dışı kullanımlarda gereklidir |
| SGK başvurusu ve ret yazısı | Dava şartı olan ön başvurunun ispatıdır |
| Fatura ve ödeme belgeleri | İlaç cepten alındıysa iade talebinin dayanağıdır |

Bu içerik genel bilgilendirme amaçlıdır ve hukuki görüş niteliği taşımaz. SUT koşulları ve fiyat bilgileri yayın tarihi itibarıyla geçerlidir ve değişebilir. Keytruda'nın SGK tarafından karşılanmasına ilişkin somut durumunuzun değerlendirilmesi için VGS Hukuk & Danışmanlık ile iletişime geçebilirsiniz.
      `.trim(),
      seoTitle: 'Keytruda Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Keytruda 100 mg flakon fiyatı 88.783,52 TL (2026). SGK yalnızca 6 endikasyonda karşılıyor; kapsam dışı kullanımda ilaç bedeli için dava yolu.",
      faq: [
        {
          question: "Keytruda SGK ödeme listesinde var mı?",
          answer:
            "Evet, Temmuz 2025'ten itibaren belirli akciğer kanseri, üçlü negatif meme kanseri ve baş-boyun kanseri kullanımlarında SUT koşullarıyla ödenmektedir. Bu kullanımlar dışında SGK ödeme yapmamaktadır.",
        },
        {
          question: "Mide kanserinde Keytruda'yı SGK karşılıyor mu?",
          answer:
            "Hayır. Mide kanseri Keytruda için SUT'ta ödeme koşulu tanımlanmış kullanımlar arasında yer almamaktadır. Bu durumda SGK'nın ret işlemine karşı dava açılabilir.",
        },
        {
          question: "PD-L1 değerim SUT'taki sınırın altında kaldı, ne yapabilirim?",
          answer:
            "SUT'taki PD-L1 veya CPS koşulunun sağlanmaması SGK'nın ret gerekçesi olabilir. Hekim ilacı yine de tıbben gerekli görüyorsa, ret işlemine karşı dava yoluna başvurulabilir.",
        },
        {
          question: "Keytruda için ödediğim parayı geri alabilir miyim?",
          answer:
            "Dava öncesinde ödenen ilaç bedellerinin iadesi davada talep edilebilir. Takip ettiğimiz dosyalarda mahkemeler ödenen bedellerin yasal faiziyle iadesine karar vermiştir.",
        },
        {
          question: "Dava sürerken Keytruda'ya nasıl ulaşırım?",
          answer:
            "Dava dilekçesiyle birlikte ihtiyati tedbir veya yürütmenin durdurulması talep edilebilir. Talebin kabulü halinde ilaç bedeli kararda belirtilen süre boyunca SGK tarafından karşılanır.",
        },
      ],
      merakEdilenler: [
        {
          question: "Keytruda SGK başvurusu dilekçesi nasıl hazırlanır?",
          answer:
            "Başvuruda tanı, ilacın adı, dozu ve tedavi basamağı açıkça yazılır. Dilekçeye sağlık kurulu raporu, patoloji ve PD-L1 sonucu, reçete, varsa TİTCK onayı ve daha önce ödenen bedellere ait faturalar eklenir. Başvurunun yazılı yapılması ve evrak kayıt numarasının saklanması önemlidir.",
        },
        {
          question: "SGK Keytruda talebini neden reddeder?",
          answer:
            "En sık ret gerekçeleri; kanser türünün SUT'ta tanımlı kullanımlar arasında olmaması, PD-L1 veya CPS değerinin SUT'taki sınırı karşılamaması, tedavi basamağı veya kombinasyonun uyuşmaması ve kür ya da süre sınırının aşılmasıdır.",
        },
        {
          question: "Keytruda yurt dışında daha ucuz mu?",
          answer:
            "Keytruda Türkiye'de ruhsatlı ve eczanelerde bulunan bir ilaçtır. Yurt dışı fiyatları ülkeye göre değişmekle birlikte genellikle Türkiye'deki fiyatın üzerindedir. Bedelin SGK'dan talep edilmesinde ilacın nereden temin edildiği değil, tıbbi gereklilik ve SGK'nın ret gerekçesi belirleyicidir.",
        },
        {
          question: "Keytruda davası ne kadar sürer?",
          answer:
            "Geçici koruma talepleri genellikle dava açıldıktan kısa süre sonra değerlendirilir. Davanın esasına ilişkin karar ise mahkemenin iş yüküne ve sağlık kurulu incelemesine göre aylar sürebilir.",
        },
        {
          question: "Keytruda davası hangi mahkemede görülür?",
          answer:
            "4/a ve 4/b kapsamındaki sigortalılar için iş mahkemesinde, kamu görevlileri ve Emekli Sandığı kapsamındaki kişiler için idare mahkemesinde görülür.",
        },
      ],
    },
    en: {
      shortAnswer:
        "Partially. Since July 2025 SGK has covered Keytruda for only six uses (certain lung, triple-negative breast and head and neck cancer settings). Other licensed uses such as gastric, bladder and kidney cancer and melanoma are not covered; in that case a lawsuit can be filed.",
      title: 'Does SGK Cover Keytruda (Pembrolizumab)? 2026 Price and Litigation',
      summary:
        "In which cancer types SGK covers Keytruda, uses outside reimbursement, its 2026 price, and claiming the drug cost through litigation.",
      content: `
**Keytruda (pembrolizumab)** is one of the most frequently prescribed immunotherapy drugs in Turkey. In July 2025, SGK brought Keytruda under reimbursement in certain indications. This coverage is limited, however: the drug is covered by SGK **only in the cancer types and under the conditions listed in the Health Implementation Communiqué (SUT)**, and no payment is made in many of its other authorised uses. In this article we explain in which situations Keytruda is covered and in which it is not, its current price, and the legal route available when payment is refused.

## What Is Keytruda (Pembrolizumab)?

Keytruda is an immunotherapy drug that blocks the **PD-1** receptor, which prevents the immune system from recognising cancer cells. The marketing authorisation holder is Merck Sharp & Dohme, and it has been authorised in Turkey since 2016. Its main areas of use under the Turkish authorisation are:

- Malignant melanoma
- Non-small cell lung cancer (NSCLC)
- Triple-negative breast cancer
- Squamous cell carcinoma of the head and neck
- Urothelial (bladder) cancer
- Kidney cancer
- Oesophageal cancer
- Colorectal cancer and MSI-H/dMMR tumours
- Classical Hodgkin lymphoma

Every use on this list is authorised, but **being authorised does not mean SGK will pay.** Reimbursement is made only in the situations separately defined in the SUT.

## In Which Situations Does SGK Cover Keytruda?

Since July 2025, SGK has covered Keytruda in the following uses, subject to the conditions set out in the SUT:

| Use | Main conditions |
|---|---|
| Metastatic non-squamous NSCLC, first line | With platinum and pemetrexed; PD-L1 below 50%; no EGFR, ALK or ROS1 alteration |
| Metastatic squamous NSCLC, first line | With carboplatin and paclitaxel; PD-L1 below 50% |
| Metastatic NSCLC, first line, monotherapy | PD-L1 50% or higher |
| Early-stage high-risk triple-negative breast cancer | With chemotherapy before surgery and after surgery |
| Metastatic or inoperable recurrent triple-negative breast cancer, first line | PD-L1 CPS ≥10; with chemotherapy |
| Head and neck squamous cell cancer other than nasopharynx, first line | PD-L1 CPS ≥1; with a duration limit |

General conditions also apply to these uses: the patient's general condition must be suitable for treatment (ECOG 0-1), the treatment must be prescribed by a medical oncologist on the basis of a health board report, and the cycle or duration limits set out in the SUT must be observed.

## In Which Situations Does SGK Not Cover Keytruda?

**All uses** not listed in the table above fall outside SGK coverage. The situations most often encountered in practice are:

- Indications that are authorised but have no reimbursement condition defined in the SUT, such as **gastric cancer**, oesophageal cancer, bladder cancer, kidney cancer, melanoma and colorectal cancer,
- Cases involving a cancer type listed in the SUT but where the **PD-L1 value, line of treatment or combination** condition is not met,
- Cases where the **cycle or duration limit** set in the SUT needs to be exceeded,
- Off-label uses.

In these situations SGK rejects the application and the patient has to obtain the drug at their own expense.

## Keytruda 100 mg Price 2026 (Pembrolizumab)

According to the current drug price list, the retail price of a **Keytruda 100 mg/4 ml** vial is **88,783.52 TL** (as of the first half of 2026). Since 2 vials are used per cycle for the standard 200 mg dose, **the cost of a single cycle is approximately 177,500 TL**. As the drug is usually administered every three weeks, a few months of treatment can cost millions of lira. We recommend confirming the current price with the pharmacy from which you will obtain the drug.

## Legal Route When SGK Refuses

1. **Health board report and prescription:** The treating oncology specialists issue a report stating that the drug is necessary for the patient and that no equivalent exists. The PD-L1 result and treatment history should be clearly stated in the report.
2. **Off-label approval (if required):** If the use is off-label, patient-specific approval is obtained from the Turkish Medicines and Medical Devices Agency (TİTCK).
3. **Written application to SGK:** An application is made to SGK for coverage of the drug cost, together with the report, the prescription and any payment records.
4. **Filing the lawsuit:** Upon refusal or failure to respond in time, a case is filed before the **labour court** or the **administrative court**, depending on the patient's insurance status.
5. **Request for interim protection:** Together with the statement of claim, an interim injunction (labour court) or a stay of execution (administrative court) is requested.
6. **Health board / expert examination and decision:** The court has oncology specialists assess whether the drug is medically necessary for the patient and decides accordingly.

For a drug that is partially reimbursed, **the ground on which SGK's refusal is based** (an indication not defined in the SUT at all, a PD-L1 or treatment-line condition, or a cycle limit) is decisive in how the case is framed. The refusal letter must therefore be examined carefully.

## Decisions From the Keytruda Cases We Handle

At VGS Hukuk & Danışmanlık, we publish the anonymised full texts of decisions concerning Keytruda issued in the cases we handle (the decision texts are in Turkish):

- [Gastric cancer — administrative court decision](/tr/kararlarimiz/mide-kanseri-keytruda-idare-mahkemesi-karari): Gastric cancer is a use for which no reimbursement condition has been defined for Keytruda in the SUT. The court annulled SGK's refusal and ordered the drug cost paid by the claimant to be refunded with statutory interest.
- [Breast cancer — Ankara 18th Administrative Court decision](/tr/kararlarimiz/meme-kanseri-keytruda-idare-mahkemesi-karari): In a period before Keytruda was brought under reimbursement, the court annulled the refusal and ordered the drug costs incurred to be refunded with statutory interest.

These are first-instance decisions and are open to appeal. Each file is assessed within its own medical and legal circumstances.

## Required Documents

| Document | Description |
|---|---|
| Health board report | Should state the necessity of the drug, the line of treatment and the absence of an equivalent |
| Pathology and PD-L1 result | Shows the diagnosis and the PD-L1 / CPS value |
| Discharge summary and treatment history | Shows previous treatments and the course of the disease |
| Prescription | Issued by a medical oncologist |
| TİTCK approval | Required for off-label use |
| SGK application and refusal letter | Proof of the prior application, which is a precondition for the lawsuit |
| Invoices and payment records | Basis for the refund claim if the drug was paid for out of pocket |

This content is for general informational purposes only and does not constitute legal advice. SUT conditions and price information are valid as of the publication date and may change. You can contact VGS Hukuk & Danışmanlık to have your specific situation regarding SGK coverage of Keytruda assessed.
      `.trim(),
      seoTitle: 'Does SGK Cover Keytruda? 2026 Price and Litigation | VGS Law',
      seoDescription:
        "In which cancer types SGK covers Keytruda, uses outside reimbursement, its 2026 price, and claiming the drug cost through litigation.",
      faq: [
        {
          question: "Is Keytruda on the SGK reimbursement list?",
          answer:
            "Yes. Since July 2025 it has been reimbursed, subject to SUT conditions, in certain uses in lung cancer, triple-negative breast cancer and head and neck cancer. SGK does not pay outside these uses.",
        },
        {
          question: "Does SGK cover Keytruda in gastric cancer?",
          answer:
            "No. Gastric cancer is not among the uses for which a reimbursement condition has been defined for Keytruda in the SUT. In this case, a lawsuit can be filed against SGK's refusal.",
        },
        {
          question: "My PD-L1 value is below the SUT threshold. What can I do?",
          answer:
            "Failure to meet the PD-L1 or CPS condition in the SUT may be a ground for refusal by SGK. If the physician still considers the drug medically necessary, legal action can be taken against the refusal.",
        },
        {
          question: "Can I recover the money I paid for Keytruda?",
          answer:
            "The refund of drug costs paid before the lawsuit can be claimed in the case. In the cases we handle, the courts have ordered the amounts paid to be refunded with statutory interest.",
        },
        {
          question: "How can I access Keytruda while the case is ongoing?",
          answer:
            "An interim injunction or a stay of execution can be requested together with the statement of claim. If the request is granted, the drug cost is covered by SGK for the period specified in the decision.",
        },
      ],
      merakEdilenler: [
        {
          question: "How Should a Keytruda SGK Application Petition Be Prepared?",
          answer:
            "The application should clearly state the diagnosis, the name and dose of the drug and the line of treatment. The health board report, the pathology and PD-L1 result, the prescription, any TİTCK approval and invoices for amounts already paid are attached. It is important to make the application in writing and keep the registry number.",
        },
        {
          question: "Why Does SGK Refuse Keytruda Requests?",
          answer:
            "The most common grounds for refusal are that the cancer type is not among the uses defined in the SUT, that the PD-L1 or CPS value does not meet the SUT threshold, that the line of treatment or combination does not match, and that the cycle or duration limit has been exceeded.",
        },
        {
          question: "Is Keytruda Cheaper Abroad?",
          answer:
            "Keytruda is authorised in Turkey and available in pharmacies. Prices abroad vary by country but are generally higher than the price in Turkey. When claiming the cost from SGK, what matters is not where the drug was obtained but medical necessity and the ground for SGK's refusal.",
        },
        {
          question: "How Long Does a Keytruda Case Take?",
          answer:
            "Requests for interim protection are generally assessed shortly after the case is filed. A decision on the merits, however, may take months depending on the court's workload and the health board examination.",
        },
        {
          question: "Which Court Hears a Keytruda Case?",
          answer:
            "It is heard by the labour court for insured persons under 4/a and 4/b, and by the administrative court for civil servants and persons covered by the Emekli Sandığı.",
        },
      ],
    },
  },
  {
    slug: 'imfinzi-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Imfinzi (Durvalumab)', en: 'Imfinzi (Durvalumab)' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-12-02',
    related: {
      articles: ['keytruda-sgk-karsiliyor-mu', 'enhertu-sgk-karsiliyor-mu'],
      kararlar: [
        'akciger-kanseri-imfinzi-is-mahkemesi-karari',
        'mesane-kanseri-imfinzi-idare-mahkemesi-karari',
        'safra-kesesi-kanseri-imfinzi-idare-mahkemesi-karari',
        'mide-adenokarsinomu-imfinzi-is-mahkemesi-karari',
      ],
    },
    tr: {
      shortAnswer:
        "Kısmen. 10 Temmuz 2025 tarihli SUT değişikliğiyle Imfinzi yalnızca evre 3 küçük hücreli dışı akciğer kanseri ve safra yolu kanserinde, PD-L1 %1 ve üzeri hastalarda karşılanır. Küçük hücreli akciğer, mesane ve mide kanseri gibi kullanımlarda ödeme yapılmaz.",
      title: "Imfinzi (Durvalumab) SGK Karşılıyor mu? 2026 Fiyatı ve Dava Süreci",
      summary:
        "Imfinzi'nin SGK tarafından hangi kanser türlerinde karşılandığı, kapsam dışı kullanımlar, 2026 fiyatı ve ilaç bedelinin dava yoluyla talep edilmesi.",
      content: `
**Imfinzi (durvalumab)**, akciğer kanseri ve safra yolu kanseri başta olmak üzere çeşitli kanser türlerinde kullanılan bir immünoterapi ilacıdır. SGK, 10 Temmuz 2025 tarihli ve 32952 sayılı Resmî Gazete'de yayımlanan Sağlık Uygulama Tebliği (SUT) değişikliğiyle Imfinzi'yi **yalnızca iki kullanımda** ödeme kapsamına almıştır: evre 3 küçük hücreli dışı akciğer kanseri ve safra yolu kanseri. Bunların dışındaki kullanımlarda, ilaç ruhsatlı olsa bile SGK ödeme yapmamaktadır. Bu yazıda Imfinzi'nin hangi durumlarda karşılandığını, hangi durumlarda karşılanmadığını, güncel fiyatını ve ödeme yapılmadığında izlenebilecek hukuki yolu ele alıyoruz.

## Imfinzi (Durvalumab) Nedir?

Imfinzi, kanser hücrelerinin bağışıklık sisteminden kaçmasını sağlayan **PD-L1** proteinini bloke eden bir immünoterapi ilacıdır. Ruhsat sahibi AstraZeneca'dır. Türkiye'deki başlıca ruhsatlı kullanım alanları şunlardır:

- Platin bazlı kemoradyoterapi sonrası hastalığı ilerlememiş, ameliyat edilemeyen **lokal ileri evre küçük hücreli dışı akciğer kanseri (KHDAK)**
- **Yaygın evre küçük hücreli akciğer kanseri (KHAK)**, kemoterapi ile birlikte birinci basamak
- Ameliyat edilemeyen veya metastatik **safra yolu kanseri**, kemoterapi ile birlikte birinci basamak

Uluslararası kılavuzlarda Imfinzi'nin mesane, mide, karaciğer ve endometriyum kanseri gibi başka alanlarda da kullanıldığı görülmektedir. Bu kullanımlar Türkiye'de ruhsat dışı (endikasyon dışı) kullanım sayılabilir ve Sağlık Bakanlığı'nın hasta bazında onayına tabidir.

## SGK Imfinzi'yi Hangi Durumlarda Karşılıyor?

Temmuz 2025'te yürürlüğe giren SUT düzenlemesine göre Imfinzi aşağıdaki iki kullanımda karşılanmaktadır:

| Kullanım | Başlıca koşullar |
|---|---|
| Evre 3 küçük hücreli dışı akciğer kanseri | Ameliyat edilemeyen; PD-L1 %1 ve üzeri; platin bazlı kemoradyoterapi sonrası progresyon yok; tek başına en fazla 12 ay. Yassı hücreli olmayan tipte EGFR, ALK ve ROS1 mutasyonu bulunmadığı raporda belirtilmeli. |
| Safra yolu kanseri, birinci basamak | Ameliyat edilemeyen veya metastatik; PD-L1 %1 ve üzeri; gemsitabin ve sisplatin ile en fazla 8 kür, ardından progresyona kadar idame. |

Her iki kullanımda da ilacın yatarak tedavide hastane tarafından temin edilmesi, tıbbi onkoloji uzmanınca reçete edilmesi ve tıbbi onkoloji uzmanının yer aldığı en fazla 3 ay süreli sağlık kurulu raporu aranır. Durvalumab tedavisi sırasında veya sonrasında hastalık ilerlerse, sonraki basamaklarda yeniden immünoterapi ödenmez.

## SGK Imfinzi'yi Hangi Durumlarda Karşılamıyor?

Yukarıdaki iki kullanım dışında kalan **tüm durumlar** SGK ödeme kapsamı dışındadır. Uygulamada en sık karşılaşılan durumlar şunlardır:

- **Küçük hücreli akciğer kanseri:** Yaygın evre KHAK ruhsatlı olmasına rağmen SUT'ta ödeme koşulu yoktur. Sınırlı (toraks sınırlı) evre KHAK'ta kemoradyoterapi sonrası konsolidasyon kullanımı da ödenmemektedir.
- **Mesane, mide ve diğer kanser türleri:** SUT'ta ödeme koşulu tanımlanmamıştır.
- **PD-L1 %1'in altında** olan hastalar veya SUT'taki tedavi basamağı ve kombinasyon koşullarının sağlanmadığı durumlar.
- **Süre veya kür sınırının aşılması:** Örneğin akciğer kanserinde 12 ayı aşan kullanım.

Bu durumlarda SGK başvuruyu reddetmekte ve hasta ilacı kendi imkanlarıyla temin etmek zorunda kalmaktadır.

## Imfinzi 500 mg ve 120 mg Fiyatı 2026 (Durvalumab)

Güncel ilaç fiyat listesine göre (2026 yılı ilk yarısı itibarıyla):

| Ambalaj | Perakende satış fiyatı |
|---|---|
| Imfinzi 500 mg/10 ml | 99.990,11 TL |
| Imfinzi 120 mg/2,4 ml | 23.989,97 TL |

Doz kullanım alanına göre değişir. Sabit 1.500 mg doz uygulanan tedavilerde tek uygulamanın maliyeti **yaklaşık 300.000 TL**'dir. İlaç iki ila dört haftada bir uygulandığından aylık maliyet çoğu hasta için karşılanamaz düzeydedir. Güncel fiyat için ilacı temin edeceğiniz eczaneden teyit almanızı öneririz.

## SGK Ret Verdiğinde İzlenecek Hukuki Yol

1. **Sağlık kurulu raporu ve reçete:** Tedaviyi yürüten onkoloji uzmanlarınca ilacın hasta için gerekli olduğunu, standart tedavilerle yeterli sonuç alınamadığını ve muadilinin bulunmadığını belirten rapor düzenlenir.
2. **Endikasyon dışı onay (gerekiyorsa):** Kullanım ruhsat dışıysa Türkiye İlaç ve Tıbbi Cihaz Kurumu'ndan (TİTCK) hasta bazında onay alınır.
3. **SGK'ya yazılı başvuru:** İlaç bedelinin karşılanması için rapor, reçete, varsa TİTCK onayı ve ödeme belgeleriyle SGK'ya başvurulur.
4. **Dava açılması:** Ret veya süresinde cevap verilmemesi üzerine, sigortalılık statüsüne göre **iş mahkemesinde** veya **idare mahkemesinde** dava açılır.
5. **Geçici koruma talebi:** Dava dilekçesiyle birlikte ihtiyati tedbir (iş mahkemesi) veya yürütmenin durdurulması (idare mahkemesi) talep edilir.
6. **Sağlık kurulu / bilirkişi incelemesi ve karar:** Mahkeme, ilacın hasta için tıbben gerekli olup olmadığını onkoloji uzmanlarına değerlendirtir ve buna göre karar verir.

Kısmen ödeme kapsamında olan bir ilaçta SGK'nın ret gerekçesi (SUT'ta hiç tanımlanmamış kullanım mı, PD-L1 veya basamak koşulu mu, süre sınırı mı) davanın kurgulanması bakımından belirleyicidir.

## Takip Ettiğimiz Imfinzi Davalarından Kararlar

VGS Hukuk & Danışmanlık olarak takip ettiğimiz dosyalarda Imfinzi'ye ilişkin verilen kararların anonimleştirilmiş tam metinlerini yayımlıyoruz:

- [Akciğer kanseri (toraks sınırlı küçük hücreli) — Ankara 87. İş Mahkemesi gerekçeli kararı](/tr/kararlarimiz/akciger-kanseri-imfinzi-is-mahkemesi-karari): SGK başvuruyu SUT'taki kullanım ilkesine uygun olmadığı gerekçesiyle reddetmiştir. Mahkeme, aldırdığı sağlık kurulu raporunda ilacın tıbben gerekli ve uygun olduğunun belirtilmesi üzerine ilaç bedelinin tedavi süresince kesintisiz karşılanması gerektiğinin tespitine karar vermiştir.
- [Mesane kanseri — Ankara 7. İdare Mahkemesi kararı](/tr/kararlarimiz/mesane-kanseri-imfinzi-idare-mahkemesi-karari): Ret işlemi iptal edilmiş, ilaç bedellerinin tedavi süresince ödenmesine ve davacının ödediği bedelin yasal faiziyle iadesine karar verilmiştir.
- [Safra kesesi kanseri — Ankara 24. İdare Mahkemesi kararı](/tr/kararlarimiz/safra-kesesi-kanseri-imfinzi-idare-mahkemesi-karari): Imfinzi'nin safra yolu kanserinde ödeme kapsamına alınmasından önceki bir başvuruya ilişkindir. Hastanın vefatı sonrasında dava mirasçılar tarafından sürdürülmüş, ödenen ilaç bedelinin yasal faiziyle mirasçılara iadesine karar verilmiştir.
- [Mide adenokarsinomu — Ankara 27. İş Mahkemesi ihtiyati tedbir kararı](/tr/kararlarimiz/mide-adenokarsinomu-imfinzi-is-mahkemesi-karari): İlaç bedelinin talep tarihinden itibaren 6 ay süreyle SGK tarafından karşılanmasına tedbiren karar verilmiştir.

Esas kararlar ilk derece kararlarıdır ve kanun yolu açıktır. Tedbir kararları geçici nitelikte ara kararlardır. Her dosya kendi tıbbi ve hukuki koşulları içinde değerlendirilir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | İlacın gerekliliğini, tedavi basamağını ve muadil bulunmadığını belirtmelidir |
| Patoloji ve PD-L1 sonucu | Tanıyı ve PD-L1 değerini gösterir |
| Epikriz ve tedavi geçmişi | Kemoterapi / kemoradyoterapi geçmişini ve hastalığın seyrini gösterir |
| Reçete | Tıbbi onkoloji uzmanınca düzenlenir |
| TİTCK onayı | Endikasyon dışı kullanımlarda gereklidir |
| SGK başvurusu ve ret yazısı | Dava şartı olan ön başvurunun ispatıdır |
| Fatura ve ödeme belgeleri | İlaç cepten alındıysa iade talebinin dayanağıdır |

Bu içerik genel bilgilendirme amaçlıdır ve hukuki görüş niteliği taşımaz. SUT koşulları ve fiyat bilgileri yayın tarihi itibarıyla geçerlidir ve değişebilir. Imfinzi'nin SGK tarafından karşılanmasına ilişkin somut durumunuzun değerlendirilmesi için VGS Hukuk & Danışmanlık ile iletişime geçebilirsiniz.
      `.trim(),
      seoTitle: 'Imfinzi Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Imfinzi (durvalumab) 500 mg flakon fiyatı 99.990,11 TL (2026). SGK yalnızca 2 endikasyonda ödüyor; diğer kullanımlarda dava yolu ve emsal kararlar.",
      faq: [
        {
          question: "Imfinzi SGK ödeme listesinde var mı?",
          answer:
            "Evet, Temmuz 2025'ten itibaren yalnızca evre 3 küçük hücreli dışı akciğer kanseri ve safra yolu kanserinde, SUT'taki koşullarla ödenmektedir. Diğer kullanımlarda SGK ödeme yapmamaktadır.",
        },
        {
          question: "Küçük hücreli akciğer kanserinde Imfinzi'yi SGK karşılıyor mu?",
          answer:
            "Hayır. Yaygın evre küçük hücreli akciğer kanseri Türkiye'de ruhsatlı bir kullanım olmasına rağmen SUT'ta ödeme koşulu tanımlanmamıştır. Bu durumda SGK'nın ret işlemine karşı dava açılabilir.",
        },
        {
          question: "Mesane veya mide kanserinde Imfinzi için dava açılabilir mi?",
          answer:
            "Evet. Bu kullanımlar SUT'ta tanımlı değildir; hekim ilacı tıbben gerekli görüyorsa SGK'nın reddine karşı dava yoluna başvurulabilir. Takip ettiğimiz dosyalarda bu türde kararlar bulunmaktadır.",
        },
        {
          question: "Imfinzi için ödediğim parayı geri alabilir miyim?",
          answer:
            "Dava öncesinde ödenen ilaç bedellerinin iadesi davada talep edilebilir. Hastanın vefatı halinde bu hak mirasçılar tarafından da takip edilebilir.",
        },
        {
          question: "Dava sürerken Imfinzi'ye nasıl ulaşırım?",
          answer:
            "Dava dilekçesiyle birlikte ihtiyati tedbir veya yürütmenin durdurulması talep edilebilir. Talebin kabulü halinde ilaç bedeli kararda belirtilen süre boyunca SGK tarafından karşılanır.",
        },
      ],
      merakEdilenler: [
        {
          question: "Imfinzi SGK başvurusu dilekçesi nasıl hazırlanır?",
          answer:
            "Başvuruda tanı, evre, ilacın adı, dozu ve tedavi basamağı açıkça yazılır. Dilekçeye sağlık kurulu raporu, patoloji ve PD-L1 sonucu, kemoterapi veya kemoradyoterapi geçmişini gösteren epikriz, reçete, varsa TİTCK onayı ve daha önce ödenen bedellere ait faturalar eklenir.",
        },
        {
          question: "SGK Imfinzi talebini neden reddeder?",
          answer:
            "En sık ret gerekçeleri; kanser türünün SUT'ta tanımlı iki kullanım arasında olmaması, PD-L1 değerinin %1'in altında olması, tedavi basamağı veya kombinasyonun uyuşmaması ve 12 aylık süre sınırının aşılmasıdır.",
        },
        {
          question: "Imfinzi ayakta tedavide eczaneden alınabilir mi?",
          answer:
            "SUT'a göre ödeme kapsamındaki kullanımlarda ilaç yatarak tedavide hastane tarafından temin edilir. Ödeme kapsamı dışındaki kullanımlarda hasta ilacı kendi imkanlarıyla temin etmekte, tedbir kararı alınması halinde ise ödeme kararda belirtilen şekilde yapılmaktadır.",
        },
        {
          question: "Imfinzi davası ne kadar sürer?",
          answer:
            "Geçici koruma talepleri genellikle dava açıldıktan kısa süre sonra değerlendirilir. Davanın esasına ilişkin karar ise mahkemenin iş yüküne ve sağlık kurulu incelemesine göre aylar sürebilir.",
        },
        {
          question: "Imfinzi davası hangi mahkemede görülür?",
          answer:
            "4/a ve 4/b kapsamındaki sigortalılar için iş mahkemesinde, kamu görevlileri ve Emekli Sandığı kapsamındaki kişiler için idare mahkemesinde görülür.",
        },
      ],
    },
    en: {
      shortAnswer:
        "Partially. With the SUT amendment of 10 July 2025, Imfinzi is covered only in stage 3 non-small cell lung cancer and biliary tract cancer, for patients with PD-L1 of 1% or higher. Uses such as small cell lung, bladder and gastric cancer are not covered.",
      title: 'Does SGK Cover Imfinzi (Durvalumab)? 2026 Price and Litigation',
      summary:
        "In which cancer types SGK covers Imfinzi, uses outside reimbursement, its 2026 price, and claiming the drug cost through litigation.",
      content: `
**Imfinzi (durvalumab)** is an immunotherapy drug used in several cancer types, above all lung cancer and biliary tract cancer. With the amendment to the Health Implementation Communiqué (SUT) published in Official Gazette No. 32952 of 10 July 2025, SGK brought Imfinzi under reimbursement for **only two uses**: stage 3 non-small cell lung cancer and biliary tract cancer. In all other uses SGK does not pay, even where the drug is licensed. In this article we explain in which situations Imfinzi is covered and in which it is not, its current price, and the legal route available when payment is refused.

## What Is Imfinzi (Durvalumab)?

Imfinzi is an immunotherapy drug that blocks the **PD-L1** protein, which allows cancer cells to evade the immune system. The marketing authorisation holder is AstraZeneca. Its main licensed uses in Turkey are:

- **Locally advanced, inoperable non-small cell lung cancer (NSCLC)** that has not progressed after platinum-based chemoradiotherapy
- **Extensive-stage small cell lung cancer (SCLC)**, first line together with chemotherapy
- Inoperable or metastatic **biliary tract cancer**, first line together with chemotherapy

International guidelines also show Imfinzi being used in other areas such as bladder, gastric, liver and endometrial cancer. In Turkey these uses may count as off-label use and are subject to patient-specific approval by the Ministry of Health.

## In Which Situations Does SGK Cover Imfinzi?

Under the SUT rules that entered into force in July 2025, Imfinzi is covered in the following two uses:

| Use | Main conditions |
|---|---|
| Stage 3 non-small cell lung cancer | Inoperable; PD-L1 1% or higher; no progression after platinum-based chemoradiotherapy; monotherapy for at most 12 months. For the non-squamous type, the report must state that there is no EGFR, ALK or ROS1 mutation. |
| Biliary tract cancer, first line | Inoperable or metastatic; PD-L1 1% or higher; at most 8 cycles with gemcitabine and cisplatin, followed by maintenance until progression. |

In both uses the drug must be supplied by the hospital in inpatient treatment, prescribed by a medical oncologist, and supported by a health board report valid for at most 3 months that includes a medical oncologist. If the disease progresses during or after durvalumab treatment, immunotherapy is not reimbursed again in later lines.

## In Which Situations Does SGK Not Cover Imfinzi?

**All situations** outside the two uses above fall outside SGK reimbursement. The situations most often encountered in practice are:

- **Small cell lung cancer:** Although extensive-stage SCLC is a licensed use, the SUT sets no reimbursement condition for it. Consolidation use after chemoradiotherapy in limited-stage (thorax-limited) SCLC is not reimbursed either.
- **Bladder, gastric and other cancer types:** No reimbursement condition is defined in the SUT.
- Patients with **PD-L1 below 1%**, or cases where the line-of-treatment and combination conditions in the SUT are not met.
- **Exceeding the duration or cycle limit:** for example, use beyond 12 months in lung cancer.

In these situations SGK refuses the application and the patient has to obtain the drug at their own expense.

## Imfinzi 500 mg and 120 mg Price 2026 (Durvalumab)

According to the current drug price list (as of the first half of 2026):

| Pack | Retail price |
|---|---|
| Imfinzi 500 mg/10 ml | TRY 99,990.11 |
| Imfinzi 120 mg/2.4 ml | TRY 23,989.97 |

The dose depends on the use. In treatments with a fixed 1,500 mg dose, a single administration costs **approximately TRY 300,000**. Since the drug is given every two to four weeks, the monthly cost is unaffordable for most patients. We recommend confirming the current price with the pharmacy from which you will obtain the drug.

## Legal Route When SGK Refuses

1. **Health board report and prescription:** The treating oncologists issue a report stating that the drug is necessary for the patient, that adequate results could not be obtained with standard treatments, and that there is no equivalent.
2. **Off-label approval (if required):** If the use is off-label, patient-specific approval is obtained from the Turkish Medicines and Medical Devices Agency (TİTCK).
3. **Written application to SGK:** An application is made to SGK for the cost of the drug, with the report, the prescription, the TİTCK approval if any, and payment records.
4. **Filing the lawsuit:** Upon refusal, or if no reply is given in time, a lawsuit is filed before the **labour court** or the **administrative court**, depending on the insurance status.
5. **Request for interim protection:** Together with the statement of claim, an interim injunction (labour court) or a stay of execution (administrative court) is requested.
6. **Health board / expert review and decision:** The court has oncology specialists assess whether the drug is medically necessary for the patient and decides accordingly.

For a drug that is partially reimbursed, SGK's ground for refusal (a use not defined in the SUT at all, a PD-L1 or line-of-treatment condition, or a duration limit) is decisive in how the lawsuit is built.

## Decisions From the Imfinzi Cases We Handle

At VGS Hukuk & Danışmanlık, we publish the anonymised full texts of decisions concerning Imfinzi issued in the cases we handle (the decision texts are in Turkish):

- [Lung cancer (thorax-limited small cell) — Ankara 87th Labour Court reasoned decision](/tr/kararlarimiz/akciger-kanseri-imfinzi-is-mahkemesi-karari): SGK refused the application on the ground that it did not comply with the SUT usage principle. After the health board report it obtained stated that the drug was medically necessary and appropriate, the court ruled that the drug cost must be covered without interruption throughout the treatment.
- [Bladder cancer — Ankara 7th Administrative Court decision](/tr/kararlarimiz/mesane-kanseri-imfinzi-idare-mahkemesi-karari): The refusal was annulled, and the court ordered the drug costs to be paid throughout the treatment and the amount paid by the claimant to be refunded with statutory interest.
- [Gallbladder cancer — Ankara 24th Administrative Court decision](/tr/kararlarimiz/safra-kesesi-kanseri-imfinzi-idare-mahkemesi-karari): This concerns an application made before Imfinzi was brought under reimbursement for biliary tract cancer. After the patient's death the case was continued by the heirs, and the court ordered the drug cost paid to be refunded to the heirs with statutory interest.
- [Gastric adenocarcinoma — Ankara 27th Labour Court interim injunction](/tr/kararlarimiz/mide-adenokarsinomu-imfinzi-is-mahkemesi-karari): As an interim measure, the court ordered SGK to cover the drug cost for 6 months from the date of the request.

The decisions on the merits are first-instance decisions and are open to appeal. Interim injunctions are temporary interlocutory decisions. Each file is assessed within its own medical and legal circumstances.

## Required Documents

| Document | Description |
|---|---|
| Health board report | Should state the necessity of the drug, the line of treatment and the absence of an equivalent |
| Pathology and PD-L1 result | Shows the diagnosis and the PD-L1 value |
| Discharge summary and treatment history | Shows the chemotherapy / chemoradiotherapy history and the course of the disease |
| Prescription | Issued by a medical oncologist |
| TİTCK approval | Required for off-label use |
| SGK application and refusal letter | Proof of the prior application, which is a precondition for the lawsuit |
| Invoices and payment records | Basis for the refund claim if the drug was paid for out of pocket |

This content is for general informational purposes only and does not constitute legal advice. The SUT conditions and price information are valid as of the publication date and may change. To have your specific situation regarding SGK coverage of Imfinzi assessed, you can contact VGS Hukuk & Danışmanlık.
      `.trim(),
      seoTitle: 'Imfinzi Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Imfinzi (durvalumab) 500 mg vial price: TRY 99,990.11 (2026). SGK covers only 2 indications; the lawsuit route and precedent decisions for other uses.",
      faq: [
        {
          question: "Is Imfinzi on SGK's reimbursement list?",
          answer:
            "Yes. Since July 2025 it has been reimbursed, under the SUT conditions, only in stage 3 non-small cell lung cancer and biliary tract cancer. SGK does not pay in other uses.",
        },
        {
          question: "Does SGK cover Imfinzi in small cell lung cancer?",
          answer:
            "No. Although extensive-stage small cell lung cancer is a licensed use in Turkey, no reimbursement condition is defined for it in the SUT. In that case a lawsuit can be filed against SGK's refusal.",
        },
        {
          question: "Can a lawsuit be filed for Imfinzi in bladder or gastric cancer?",
          answer:
            "Yes. These uses are not defined in the SUT; if the physician considers the drug medically necessary, legal action can be taken against SGK's refusal. There are decisions of this kind in the cases we handle.",
        },
        {
          question: "Can I get back the money I paid for Imfinzi?",
          answer:
            "The refund of drug costs paid before the lawsuit can be claimed in the lawsuit. If the patient dies, this right can also be pursued by the heirs.",
        },
        {
          question: "How do I get access to Imfinzi while the case is pending?",
          answer:
            "An interim injunction or a stay of execution can be requested together with the statement of claim. If the request is granted, the drug cost is covered by SGK for the period specified in the decision.",
        },
      ],
      merakEdilenler: [
        {
          question: "How is an SGK application for Imfinzi prepared?",
          answer:
            "The application clearly states the diagnosis, stage, drug name, dose and line of treatment. The health board report, the pathology and PD-L1 result, a discharge summary showing the chemotherapy or chemoradiotherapy history, the prescription, any TİTCK approval and invoices for costs already paid are attached.",
        },
        {
          question: "Why does SGK refuse an Imfinzi request?",
          answer:
            "The most common grounds for refusal are that the cancer type is not one of the two uses defined in the SUT, that the PD-L1 value is below 1%, that the line of treatment or combination does not match, and that the 12-month duration limit has been exceeded.",
        },
        {
          question: "Can Imfinzi be obtained from a pharmacy in outpatient treatment?",
          answer:
            "Under the SUT, in reimbursed uses the drug is supplied by the hospital in inpatient treatment. In uses outside reimbursement the patient obtains the drug at their own expense; if an interim injunction is granted, payment is made as specified in the decision.",
        },
        {
          question: "How long does an Imfinzi lawsuit take?",
          answer:
            "Requests for interim protection are usually assessed shortly after the lawsuit is filed. A decision on the merits may take months, depending on the court's workload and the health board review.",
        },
        {
          question: "Which court hears an Imfinzi lawsuit?",
          answer:
            "For insured persons under Article 4/a and 4/b, the labour court; for public servants and persons covered by the Retirement Fund (Emekli Sandığı), the administrative court.",
        },
      ],
    },
  },
  {
    slug: 'lumakras-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: "Lumakras (Sotorasib)", en: "Lumakras (Sotorasib)" },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-12-02',
    related: {
      articles: [
        'keytruda-sgk-karsiliyor-mu',
        'imfinzi-sgk-karsiliyor-mu',
      ],
      kararlar: [
        'kanser-lumakras-idare-mahkemesi-karari',
      ],
    },
    tr: {
      shortAnswer:
        "Hayır. Lumakras 2022'den beri Türkiye'de ruhsatlıdır ancak SUT'ta ödeme koşulu bulunmadığından SGK tarafından karşılanmaz. KRAS G12C mutasyonu olan hastalar ilaç bedeli için SGK'ya başvurup ret üzerine dava açabilir ve dava sürerken ihtiyati tedbir veya yürütmenin durdurulması isteyebilir.",
      title: "Lumakras (Sotorasib) SGK Karşılıyor mu? 2026 Fiyatı ve Dava Süreci",
      summary:
        "Lumakras'ın SGK tarafından karşılanıp karşılanmadığı, KRAS G12C mutasyonlu akciğer kanserinde ruhsat koşulları, 2026 fiyatı ve ilaç bedelinin dava yoluyla talep edilmesi.",
      content: `
**Lumakras (sotorasib)**, KRAS G12C mutasyonu taşıyan küçük hücreli dışı akciğer kanserinde kullanılan, ağızdan alınan hedefe yönelik bir ilaçtır. Türkiye'de 28 Ekim 2022'den beri ruhsatlıdır. Ancak Lumakras SGK'nın Bedeli Ödenecek İlaçlar Listesi'nde ve Sağlık Uygulama Tebliği'nde (SUT) yer almadığı için **SGK tarafından karşılanmamaktadır.** Aylık maliyeti yüz binlerce lirayı bulan ilacın bedeli için hastalar çoğunlukla dava yoluna başvurmak zorunda kalmaktadır.

## Lumakras (Sotorasib) Nedir?

Lumakras, kanser hücrelerinin büyümesinde rol oynayan **KRAS proteinindeki G12C mutasyonunu** hedef alan bir ilaçtır. Bu mutasyon, küçük hücreli dışı akciğer kanseri hastalarının yaklaşık %13'ünde görülür ve uzun yıllar boyunca hedefe yönelik bir tedavisi bulunmayan bir mutasyon olarak bilinmiştir. İlacın üreticisi Amgen'dir.

Türkiye ruhsatına göre Lumakras şu hastalarda kullanılır:

- Ameliyat edilemeyen, lokal ileri veya metastatik **küçük hücreli dışı akciğer kanseri** olan,
- Tümöründe **KRAS G12C mutasyonu** bulunan,
- Daha önce **en az bir basamak kemoterapi** (tek başına veya immünoterapi ile birlikte) almış,
- Genel durumu tedaviye elverişli (ECOG 0-1) ve aktif beyin metastazı bulunmayan yetişkin hastalar.

Standart dozu günde bir kez 960 mg'dır (8 adet 120 mg tablet). Tedavi, hastalık ilerleyene veya kabul edilemez yan etki gelişene kadar sürdürülür.

## SGK Lumakras'ı Karşılıyor mu?

Hayır. Lumakras Türkiye'de ruhsatlı olmasına rağmen SUT'ta sotorasib için tanımlanmış bir ödeme koşulu yoktur. Bu nedenle:

- SGK, Lumakras için yapılan başvuruları **ilacın ödeme listesinde yer almadığı** gerekçesiyle reddetmektedir.
- Ret, hastanın ruhsattaki tüm koşulları taşıyıp taşımadığından bağımsızdır; KRAS G12C mutasyonu kanıtlanmış ve önceki tedavileri tamamlamış bir hastanın başvurusu da reddedilebilmektedir.
- Ruhsat ile geri ödeme ayrı süreçlerdir; ilacın ruhsatlı olması SGK'nın ödeme yapacağı anlamına gelmez.

## Lumakras 120 mg Fiyatı 2026 (Sotorasib)

Lumakras 120 mg tablet formunda satılır. Bir aylık tedaviye karşılık gelen kutunun fiyatı **yaklaşık 258.000 TL**'dir (2026 yılı itibarıyla). İlaç her gün kullanıldığından tedavinin yıllık maliyeti **3 milyon TL'yi aşabilmektedir.** Fiyat döviz kuruna bağlı olarak güncellendiğinden, güncel fiyat için ilacı temin edeceğiniz eczaneden teyit almanızı öneririz.

## SGK Ret Verdiğinde İzlenecek Hukuki Yol

1. **Sağlık kurulu raporu ve reçete:** Tedaviyi yürüten onkoloji uzmanlarınca KRAS G12C mutasyonunun varlığını, önceki tedavi basamaklarını, ilacın gerekliliğini ve muadilinin bulunmadığını belirten rapor düzenlenir.
2. **SGK'ya yazılı başvuru:** Rapor, mutasyon testi sonucu, reçete ve varsa ödeme belgeleriyle ilaç bedelinin karşılanması için SGK'ya başvurulur.
3. **Dava açılması:** Ret veya süresinde cevap verilmemesi üzerine, sigortalılık statüsüne göre **iş mahkemesinde** veya **idare mahkemesinde** dava açılır.
4. **Geçici koruma talebi:** İlaç her gün kullanıldığından tedavinin kesintiye uğramaması kritik önemdedir. Dava dilekçesiyle birlikte ihtiyati tedbir (iş mahkemesi) veya yürütmenin durdurulması (idare mahkemesi) talep edilir.
5. **Sağlık kurulu / bilirkişi incelemesi ve karar:** Mahkeme, ilacın hasta için tıbben gerekli olup olmadığını onkoloji uzmanlarına değerlendirtir ve buna göre karar verir.

## Takip Ettiğimiz Lumakras Davasından Karar

VGS Hukuk & Danışmanlık olarak takip ettiğimiz dosyada verilen kararın anonimleştirilmiş tam metnini yayımlıyoruz:

- [Ankara 2. İdare Mahkemesi yürütmenin durdurulması kararı](/tr/kararlarimiz/kanser-lumakras-idare-mahkemesi-karari): SGK'nın Lumakras bedelini kesintisiz karşılama talebini reddetmesi üzerine açılan davada mahkeme, işlemin kanser tedavisine ilişkin olduğunu ve uygulanması halinde etkisinin tükeneceğini değerlendirerek ret işleminin yürütmesini teminatsız olarak durdurmuştur.

Yürütmenin durdurulması kararı geçici nitelikte bir ara karardır; davanın esasına ilişkin kesin bir sonuç anlamına gelmez. Her dosya kendi tıbbi ve hukuki koşulları içinde değerlendirilir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | İlacın gerekliliğini, tedavi basamağını ve muadil bulunmadığını belirtmelidir |
| KRAS G12C mutasyon testi | Mutasyonun varlığını gösteren moleküler patoloji sonucu |
| Patoloji ve epikriz | Tanıyı, evreyi ve önceki tedavileri gösterir |
| Reçete | Tıbbi onkoloji uzmanınca düzenlenir |
| SGK başvurusu ve ret yazısı | Dava şartı olan ön başvurunun ispatıdır |
| Fatura ve ödeme belgeleri | İlaç cepten alındıysa iade talebinin dayanağıdır |

Bu içerik genel bilgilendirme amaçlıdır ve hukuki görüş niteliği taşımaz. Fiyat bilgileri yayın tarihi itibarıyla geçerlidir ve değişebilir. Lumakras'ın SGK tarafından karşılanmasına ilişkin somut durumunuzun değerlendirilmesi için VGS Hukuk & Danışmanlık ile iletişime geçebilirsiniz.
      `.trim(),
      seoTitle: 'Lumakras Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Lumakras (sotorasib) 120 mg aylık kutu fiyatı yaklaşık 258.000 TL (2026). SGK ödemiyor; ilaç bedeli için dava yolu, ihtiyati tedbir ve emsal karar.",
      faq: [
        {
          question: "Lumakras SGK ödeme listesinde var mı?",
          answer:
            "Hayır. Lumakras 2022'den beri Türkiye'de ruhsatlıdır ancak SUT'ta ödeme koşulu bulunmadığından SGK tarafından karşılanmamaktadır.",
        },
        {
          question: "KRAS G12C mutasyonum var, SGK yine de öder mi?",
          answer:
            "Mutasyonun varlığı ilacın ruhsata uygun kullanıldığını gösterir, ancak SGK ödeme listesinde olmayan bir ilacı mutasyon olsa da ödememektedir. Bu durumda ret işlemine karşı dava açılabilir.",
        },
        {
          question: "Lumakras için ödediğim parayı geri alabilir miyim?",
          answer:
            "Dava öncesinde ödenen ilaç bedellerinin iadesi davada talep edilebilir. Bunun için fatura ve ödeme belgelerinin saklanması gerekir.",
        },
        {
          question: "Dava sürerken Lumakras'a nasıl ulaşırım?",
          answer:
            "Dava dilekçesiyle birlikte ihtiyati tedbir veya yürütmenin durdurulması talep edilebilir. Talebin kabulü halinde ilaç bedeli kararda belirtilen süre boyunca SGK tarafından karşılanır.",
        },
        {
          question: "Lumakras davası hangi mahkemede görülür?",
          answer:
            "4/a ve 4/b kapsamındaki sigortalılar için iş mahkemesinde, kamu görevlileri ve Emekli Sandığı kapsamındaki kişiler için idare mahkemesinde görülür.",
        },
      ],
      merakEdilenler: [
        {
          question: "Lumakras SGK başvurusu dilekçesi nasıl hazırlanır?",
          answer:
            "Başvuruda tanı, KRAS G12C mutasyon sonucu, önceki tedavi basamakları, ilacın adı ve dozu açıkça yazılır. Dilekçeye sağlık kurulu raporu, moleküler patoloji sonucu, epikriz, reçete ve daha önce ödenen bedellere ait faturalar eklenir. Başvurunun yazılı yapılması ve evrak kayıt numarasının saklanması önemlidir.",
        },
        {
          question: "SGK Lumakras talebini neden reddeder?",
          answer:
            "Ret gerekçesi neredeyse her dosyada aynıdır: ilacın Bedeli Ödenecek İlaçlar Listesi'nde ve SUT'ta yer almaması. Ret, hastanın tıbbi durumundan bağımsız olarak verilmektedir.",
        },
        {
          question: "Lumakras neden bu kadar pahalı?",
          answer:
            "Lumakras her gün 8 tablet kullanılan ve tedavisi aylarca süren bir ilaçtır. Döviz kuruna bağlı fiyatlandırma ve yüksek günlük doz nedeniyle aylık maliyeti çok yüksektir.",
        },
        {
          question: "Lumakras davası ne kadar sürer?",
          answer:
            "Geçici koruma talepleri genellikle dava açıldıktan kısa süre sonra değerlendirilir. Davanın esasına ilişkin karar ise mahkemenin iş yüküne ve sağlık kurulu incelemesine göre aylar sürebilir.",
        },
        {
          question: "Lumakras kolorektal kanserde kullanılabilir mi?",
          answer:
            "Bazı ülkelerde Lumakras, KRAS G12C mutasyonlu kolorektal kanserde panitumumab ile birlikte kullanılmaktadır. Türkiye'de ruhsatı akciğer kanseri içindir; farklı bir kullanım endikasyon dışı sayılır ve Sağlık Bakanlığı'nın hasta bazında onayını gerektirir.",
        },
      ],
    },
    en: {
      shortAnswer:
        "No. Lumakras has been licensed in Turkey since 2022, but because the SUT sets no reimbursement conditions for it, SGK does not cover it. Patients with the KRAS G12C mutation can apply to SGK for the cost of the drug and, if refused, file a lawsuit and request an interim injunction or a stay of execution while the case is pending.",
      title: "Does SGK Cover Lumakras (Sotorasib)? 2026 Price and Litigation",
      summary:
        "Whether SGK covers Lumakras, its licensing conditions in KRAS G12C-mutated lung cancer, its 2026 price, and claiming the drug cost through litigation.",
      content: `
**Lumakras (sotorasib)** is an orally taken targeted drug used in non-small cell lung cancer carrying the KRAS G12C mutation. It has been licensed in Turkey since 28 October 2022. However, because Lumakras is not included in SGK's List of Reimbursable Drugs or in the Health Implementation Communiqué (SUT), **it is not covered by SGK.** For a drug whose monthly cost runs into hundreds of thousands of lira, patients are mostly forced to go to court for its cost.

## What Is Lumakras (Sotorasib)?

Lumakras is a drug that targets the **G12C mutation in the KRAS protein**, which plays a role in the growth of cancer cells. This mutation is seen in about 13% of non-small cell lung cancer patients and for many years was known as a mutation with no targeted treatment. The drug is manufactured by Amgen.

Under its Turkish licence, Lumakras is used in adult patients who:

- have inoperable, locally advanced or metastatic **non-small cell lung cancer**,
- have the **KRAS G12C mutation** in their tumour,
- have previously received **at least one line of chemotherapy** (alone or together with immunotherapy),
- are in a general condition suitable for treatment (ECOG 0-1) and have no active brain metastases.

The standard dose is 960 mg once a day (8 tablets of 120 mg). Treatment continues until the disease progresses or unacceptable side effects develop.

## Does SGK Cover Lumakras?

No. Although Lumakras is licensed in Turkey, the SUT defines no reimbursement condition for sotorasib. Therefore:

- SGK refuses applications for Lumakras on the ground that **the drug is not on the reimbursement list**.
- The refusal is independent of whether the patient meets all the conditions in the licence; the application of a patient with a proven KRAS G12C mutation who has completed previous treatments can also be refused.
- Licensing and reimbursement are separate processes; a drug being licensed does not mean SGK will pay for it.

## Lumakras 120 mg Price 2026 (Sotorasib)

Lumakras is sold as 120 mg tablets. The price of a box corresponding to one month of treatment is **approximately TRY 258,000** (as of 2026). Since the drug is used every day, the annual cost of treatment **can exceed TRY 3 million.** As the price is updated in line with the exchange rate, we recommend confirming the current price with the pharmacy from which you will obtain the drug.

## Legal Route When SGK Refuses

1. **Health board report and prescription:** The treating oncologists issue a report stating the presence of the KRAS G12C mutation, the previous lines of treatment, the necessity of the drug and the absence of an equivalent.
2. **Written application to SGK:** An application is made to SGK for the cost of the drug, with the report, the mutation test result, the prescription and any payment records.
3. **Filing the lawsuit:** Upon refusal, or if no reply is given in time, a lawsuit is filed before the **labour court** or the **administrative court**, depending on the insurance status.
4. **Request for interim protection:** Since the drug is used every day, it is critical that treatment is not interrupted. Together with the statement of claim, an interim injunction (labour court) or a stay of execution (administrative court) is requested.
5. **Health board / expert review and decision:** The court has oncology specialists assess whether the drug is medically necessary for the patient and decides accordingly.

## Decision From the Lumakras Case We Handle

At VGS Hukuk & Danışmanlık, we publish the anonymised full text of the decision issued in the case we handle (the decision text is in Turkish):

- [Ankara 2nd Administrative Court stay of execution](/tr/kararlarimiz/kanser-lumakras-idare-mahkemesi-karari): In the lawsuit filed after SGK refused the request for Lumakras to be covered without interruption, the court held that the act concerned cancer treatment and that its effect would be exhausted if it were implemented, and stayed the execution of the refusal without security.

A stay of execution is a temporary interlocutory decision; it does not mean a final outcome on the merits of the case. Each file is assessed within its own medical and legal circumstances.

## Required Documents

| Document | Description |
|---|---|
| Health board report | Should state the necessity of the drug, the line of treatment and the absence of an equivalent |
| KRAS G12C mutation test | Molecular pathology result showing the presence of the mutation |
| Pathology and discharge summary | Shows the diagnosis, the stage and previous treatments |
| Prescription | Issued by a medical oncologist |
| SGK application and refusal letter | Proof of the prior application, which is a precondition for the lawsuit |
| Invoices and payment records | Basis for the refund claim if the drug was paid for out of pocket |

This content is for general informational purposes only and does not constitute legal advice. Price information is valid as of the publication date and may change. To have your specific situation regarding SGK coverage of Lumakras assessed, you can contact VGS Hukuk & Danışmanlık.
      `.trim(),
      seoTitle: 'Lumakras Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Lumakras (sotorasib) 120 mg monthly box price: about TRY 258,000 (2026). SGK does not cover it; the lawsuit route, interim injunction and a precedent.",
      faq: [
        {
          question: "Is Lumakras on SGK's reimbursement list?",
          answer:
            "No. Lumakras has been licensed in Turkey since 2022, but because the SUT sets no reimbursement condition for it, it is not covered by SGK.",
        },
        {
          question: "I have the KRAS G12C mutation; will SGK pay anyway?",
          answer:
            "The presence of the mutation shows that the drug is used in line with its licence, but SGK does not pay for a drug that is not on the reimbursement list, even if the mutation is present. In that case a lawsuit can be filed against the refusal.",
        },
        {
          question: "Can I get back the money I paid for Lumakras?",
          answer:
            "The refund of drug costs paid before the lawsuit can be claimed in the lawsuit. For this, invoices and payment records must be kept.",
        },
        {
          question: "How do I get access to Lumakras while the case is pending?",
          answer:
            "An interim injunction or a stay of execution can be requested together with the statement of claim. If the request is granted, the drug cost is covered by SGK for the period specified in the decision.",
        },
        {
          question: "Which court hears a Lumakras lawsuit?",
          answer:
            "For insured persons under Article 4/a and 4/b, the labour court; for public servants and persons covered by the Retirement Fund (Emekli Sandığı), the administrative court.",
        },
      ],
      merakEdilenler: [
        {
          question: "How is an SGK application for Lumakras prepared?",
          answer:
            "The application clearly states the diagnosis, the KRAS G12C mutation result, the previous lines of treatment, and the drug name and dose. The health board report, the molecular pathology result, the discharge summary, the prescription and invoices for costs already paid are attached. It is important to make the application in writing and keep the document registration number.",
        },
        {
          question: "Why does SGK refuse a Lumakras request?",
          answer:
            "The ground for refusal is the same in almost every file: the drug is not included in the List of Reimbursable Drugs or in the SUT. The refusal is given regardless of the patient's medical condition.",
        },
        {
          question: "Why is Lumakras so expensive?",
          answer:
            "Lumakras is taken as 8 tablets every day and treatment lasts for months. Because of exchange-rate-based pricing and the high daily dose, the monthly cost is very high.",
        },
        {
          question: "How long does a Lumakras lawsuit take?",
          answer:
            "Requests for interim protection are usually assessed shortly after the lawsuit is filed. A decision on the merits may take months, depending on the court's workload and the health board review.",
        },
        {
          question: "Can Lumakras be used in colorectal cancer?",
          answer:
            "In some countries Lumakras is used together with panitumumab in KRAS G12C-mutated colorectal cancer. In Turkey its licence is for lung cancer; any other use counts as off-label and requires patient-specific approval from the Ministry of Health.",
        },
      ],
    },
  },
  {
    slug: 'yulareb-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: "Yulareb (Abemasiklib)", en: "Yulareb (Abemaciclib)" },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-12-02',
    related: {
      articles: [
        'enhertu-sgk-karsiliyor-mu',
        'perjeta-sgk-karsiliyor-mu',
      ],
      kararlar: [
        'kanser-yulareb-is-mahkemesi-karari',
      ],
    },
    tr: {
      shortAnswer:
        "Hayır. Yulareb 2019'dan beri Türkiye'de ruhsatlıdır ancak SUT'ta ödeme koşulu bulunmadığından ne erken evre ne de metastatik meme kanserinde SGK tarafından karşılanır. İlaç bedeli için SGK'ya başvurulup ret üzerine dava açılabilir ve ihtiyati tedbir istenebilir.",
      title: "Yulareb (Abemasiklib) SGK Karşılıyor mu? 2026 Fiyatı ve Dava Süreci",
      summary:
        "Yulareb'in SGK tarafından karşılanıp karşılanmadığı, erken evre ve metastatik meme kanserinde ruhsat koşulları, 2026 fiyatı ve ilaç bedelinin dava yoluyla talep edilmesi.",
      content: `
**Yulareb (abemasiklib)**, hormon reseptörü pozitif, HER2 negatif meme kanserinde kullanılan ve ağızdan alınan bir akıllı ilaçtır. Türkiye'de 2019'dan beri ruhsatlıdır. Ancak Yulareb, SGK'nın Bedeli Ödenecek İlaçlar Listesi'nde ve Sağlık Uygulama Tebliği'nde (SUT) yer almadığı için **SGK tarafından karşılanmamaktadır.** Aynı ilaç sınıfındaki palbosiklib ve ribosiklibin metastatik hastalıkta karşılanması, Yulareb kullanan hastalar açısından farkı daha da belirgin hale getirmektedir.

## Yulareb (Abemasiklib) Nedir?

Yulareb, kanser hücrelerinin bölünmesinde rol oynayan **CDK4/6** enzimlerini engelleyen bir ilaçtır ve hormon (endokrin) tedavisiyle birlikte kullanılır. Ruhsat sahibi Lilly'dir; ilaç Türkiye'de önce Verzenios adıyla satılmış, aynı ruhsatla Yulareb adını almıştır. Türkiye'deki ruhsatlı kullanım alanları şunlardır:

- **Erken evre meme kanseri:** Nüks riski yüksek, HR pozitif, HER2 negatif meme kanserinde ameliyat sonrası (adjuvan) tedavide, hormon tedavisiyle birlikte **2 yıl** süreyle.
- **Metastatik meme kanseri:** Menopoz sonrası, hormon reseptörü pozitif, HER2 negatif hastalarda belirli koşullarla aromataz inhibitörü veya fulvestrant ile birlikte.

Erken evre kullanımı, uluslararası monarchE çalışmasına dayanır. Abemasiklib, yüksek riskli erken evre meme kanserinde nüks riskini azalttığı ve genel sağkalıma katkısı gösterilen ilk CDK4/6 inhibitörüdür.

## SGK Yulareb'i Karşılıyor mu?

Hayır. Yulareb Türkiye'de ruhsatlı olmasına rağmen SUT'ta abemasiklib için tanımlanmış bir ödeme koşulu yoktur. Bu nedenle:

- SGK, Yulareb için yapılan başvuruları **ilacın ödeme listesinde yer almadığı** gerekçesiyle reddetmektedir.
- Ret hem erken evre (adjuvan) hem de metastatik kullanımda verilmektedir.
- Aynı sınıftaki palbosiklib ve ribosiklib metastatik meme kanserinde SUT koşullarıyla karşılanmakta, ancak abemasiklib bu kapsama alınmamıştır. Erken evre (adjuvan) kullanımda ise bu sınıfın hiçbir ilacı ödeme kapsamında değildir.

## Yulareb 150 mg Fiyatı 2026 (Abemasiklib)

Güncel ilaç fiyat listesine göre **Yulareb 150 mg 42 tablet** kutunun perakende satış fiyatı **62.529,69 TL**'dir (2026 yılı ilk yarısı itibarıyla). Erken evrede ilaç günde iki kez 150 mg kullanıldığından bir kutu yaklaşık 3 hafta yeter. Bu fiyatla **2 yıllık tedavinin maliyeti 2 milyon TL'nin üzerine** çıkmaktadır. Güncel fiyat için ilacı temin edeceğiniz eczaneden teyit almanızı öneririz.

## SGK Ret Verdiğinde İzlenecek Hukuki Yol

1. **Sağlık kurulu raporu ve reçete:** Tedaviyi yürüten onkoloji uzmanlarınca hastalığın evresini, hormon reseptörü ve HER2 durumunu, nüks riskini, ilacın gerekliliğini ve muadilinin bulunmadığını belirten rapor düzenlenir.
2. **SGK'ya yazılı başvuru:** Rapor, patoloji sonucu, reçete ve varsa ödeme belgeleriyle ilaç bedelinin karşılanması için SGK'ya başvurulur.
3. **Dava açılması:** Ret veya süresinde cevap verilmemesi üzerine, sigortalılık statüsüne göre **iş mahkemesinde** veya **idare mahkemesinde** dava açılır.
4. **Geçici koruma talebi:** Dava dilekçesiyle birlikte ihtiyati tedbir (iş mahkemesi) veya yürütmenin durdurulması (idare mahkemesi) talep edilir.
5. **Sağlık kurulu / bilirkişi incelemesi ve karar:** Mahkeme, ilacın hasta için tıbben gerekli olup olmadığını onkoloji uzmanlarına değerlendirtir ve buna göre karar verir.

## Takip Ettiğimiz Yulareb Davasından Karar

VGS Hukuk & Danışmanlık olarak takip ettiğimiz dosyada verilen kararın anonimleştirilmiş tam metnini yayımlıyoruz:

- [Ankara 17. İş Mahkemesi ihtiyati tedbir kararı](/tr/kararlarimiz/kanser-yulareb-is-mahkemesi-karari): Dava sırasında alınan sağlık kurulu raporu üzerine mahkeme, yaklaşık ispat koşulunun sağlandığını ve tedavinin aksaması halinde telafisi güç zararlar doğabileceğini değerlendirerek YULAREB 150 mg bedelinin SGK tarafından karşılanmasına teminatsız ihtiyati tedbir kararı vermiştir.

İhtiyati tedbir kararı geçici nitelikte bir ara karardır; davanın esasına ilişkin kesin bir sonuç anlamına gelmez. Her dosya kendi tıbbi ve hukuki koşulları içinde değerlendirilir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | Evreyi, nüks riskini, ilacın gerekliliğini ve muadil bulunmadığını belirtmelidir |
| Patoloji raporu | Hormon reseptörü (ER/PR) ve HER2 durumunu gösterir |
| Ameliyat ve epikriz raporları | Tümör boyutu, lenf nodu tutulumu ve önceki tedavileri gösterir |
| Reçete | Tıbbi onkoloji uzmanınca düzenlenir |
| SGK başvurusu ve ret yazısı | Dava şartı olan ön başvurunun ispatıdır |
| Fatura ve ödeme belgeleri | İlaç cepten alındıysa iade talebinin dayanağıdır |

Bu içerik genel bilgilendirme amaçlıdır ve hukuki görüş niteliği taşımaz. Fiyat bilgileri yayın tarihi itibarıyla geçerlidir ve değişebilir. Yulareb'in SGK tarafından karşılanmasına ilişkin somut durumunuzun değerlendirilmesi için VGS Hukuk & Danışmanlık ile iletişime geçebilirsiniz.
      `.trim(),
      seoTitle: 'Yulareb Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Yulareb (abemasiklib) 150 mg 42 tablet kutu fiyatı 62.529,69 TL (2026). SGK ödemiyor; ilaç bedeli için izlenecek dava yolu ve emsal karar.",
      faq: [
        {
          question: "Yulareb SGK ödeme listesinde var mı?",
          answer:
            "Hayır. Yulareb 2019'dan beri Türkiye'de ruhsatlıdır ancak SUT'ta ödeme koşulu bulunmadığından SGK tarafından karşılanmamaktadır.",
        },
        {
          question: "Erken evre meme kanserinde Yulareb için dava açılabilir mi?",
          answer:
            "Evet. Nüks riski yüksek erken evre meme kanserinde adjuvan kullanım Türkiye'de ruhsatlıdır. SGK ödeme yapmadığı için ret işlemine karşı dava yoluna başvurulabilir.",
        },
        {
          question: "Palbosiklib ve ribosiklib ödeniyor da Yulareb neden ödenmiyor?",
          answer:
            "Palbosiklib ve ribosiklib metastatik meme kanserinde SUT'ta tanımlı koşullarla ödeme kapsamına alınmıştır; abemasiklib için böyle bir düzenleme yapılmamıştır. Ödeme kapsamı ilaç bazında belirlenir.",
        },
        {
          question: "Yulareb için ödediğim parayı geri alabilir miyim?",
          answer:
            "Dava öncesinde ödenen ilaç bedellerinin iadesi davada talep edilebilir. Bunun için fatura ve ödeme belgelerinin saklanması gerekir.",
        },
        {
          question: "Dava sürerken Yulareb'e nasıl ulaşırım?",
          answer:
            "Dava dilekçesiyle birlikte ihtiyati tedbir veya yürütmenin durdurulması talep edilebilir. Talebin kabulü halinde ilaç bedeli kararda belirtilen süre boyunca SGK tarafından karşılanır.",
        },
      ],
      merakEdilenler: [
        {
          question: "Yulareb SGK başvurusu dilekçesi nasıl hazırlanır?",
          answer:
            "Başvuruda tanı, evre, hormon reseptörü ve HER2 durumu, ilacın adı ve dozu açıkça yazılır. Dilekçeye sağlık kurulu raporu, patoloji ve ameliyat raporları, reçete ve daha önce ödenen bedellere ait faturalar eklenir.",
        },
        {
          question: "SGK Yulareb talebini neden reddeder?",
          answer:
            "Ret gerekçesi, ilacın Bedeli Ödenecek İlaçlar Listesi'nde ve SUT'ta yer almamasıdır. Ret, erken evre ve metastatik kullanımda aynı gerekçeyle verilmektedir.",
        },
        {
          question: "Yulareb 150 mg günde kaç tablet kullanılır?",
          answer:
            "Erken evrede genellikle günde iki kez 150 mg kullanılır. Doz, yan etkilere göre hekim tarafından azaltılabilir. Kullanım şekli ve süresi her zaman tedaviyi yürüten hekim tarafından belirlenir.",
        },
        {
          question: "Yulareb davası ne kadar sürer?",
          answer:
            "Geçici koruma talepleri genellikle dava açıldıktan kısa süre sonra değerlendirilir. Davanın esasına ilişkin karar ise mahkemenin iş yüküne ve sağlık kurulu incelemesine göre aylar sürebilir.",
        },
        {
          question: "Yulareb davası hangi mahkemede görülür?",
          answer:
            "4/a ve 4/b kapsamındaki sigortalılar için iş mahkemesinde, kamu görevlileri ve Emekli Sandığı kapsamındaki kişiler için idare mahkemesinde görülür.",
        },
      ],
    },
    en: {
      shortAnswer:
        "No. Yulareb has been licensed in Turkey since 2019, but because the SUT sets no reimbursement conditions for it, SGK covers it neither in early-stage nor in metastatic breast cancer. A claim for the cost of the drug can be made to SGK and, if it is refused, a lawsuit can be filed and an interim injunction requested.",
      title: "Does SGK Cover Yulareb (Abemaciclib)? 2026 Price and Litigation",
      summary:
        "Whether SGK covers Yulareb, its licensing conditions in early-stage and metastatic breast cancer, its 2026 price, and claiming the drug cost through litigation.",
      content: `
**Yulareb (abemaciclib)** is an orally taken targeted drug used in hormone receptor-positive, HER2-negative breast cancer. It has been licensed in Turkey since 2019. However, because Yulareb is not included in SGK's List of Reimbursable Drugs or in the Health Implementation Communiqué (SUT), **it is not covered by SGK.** The fact that palbociclib and ribociclib, drugs in the same class, are covered in metastatic disease makes the difference even more striking for patients using Yulareb.

## What Is Yulareb (Abemaciclib)?

Yulareb is a drug that inhibits the **CDK4/6** enzymes, which play a role in the division of cancer cells, and it is used together with hormone (endocrine) therapy. The marketing authorisation holder is Lilly; the drug was first sold in Turkey under the name Verzenios and took the name Yulareb under the same licence. Its licensed uses in Turkey are:

- **Early-stage breast cancer:** In post-surgery (adjuvant) treatment of HR-positive, HER2-negative breast cancer at high risk of recurrence, together with hormone therapy, for **2 years**.
- **Metastatic breast cancer:** In postmenopausal, hormone receptor-positive, HER2-negative patients, under certain conditions, together with an aromatase inhibitor or fulvestrant.

The early-stage use is based on the international monarchE study. Abemaciclib is the first CDK4/6 inhibitor shown to reduce the risk of recurrence and to contribute to overall survival in high-risk early-stage breast cancer.

## Does SGK Cover Yulareb?

No. Although Yulareb is licensed in Turkey, the SUT defines no reimbursement condition for abemaciclib. Therefore:

- SGK refuses applications for Yulareb on the ground that **the drug is not on the reimbursement list**.
- The refusal is given both in early-stage (adjuvant) and in metastatic use.
- Palbociclib and ribociclib, in the same class, are covered under SUT conditions in metastatic breast cancer, but abemaciclib has not been brought within this scope. In early-stage (adjuvant) use, none of the drugs in this class is reimbursed.

## Yulareb 150 mg Price 2026 (Abemaciclib)

According to the current drug price list, the retail price of a box of **Yulareb 150 mg, 42 tablets** is **TRY 62,529.69** (as of the first half of 2026). In early-stage disease the drug is taken at 150 mg twice a day, so one box lasts about 3 weeks. At this price, **the cost of 2 years of treatment exceeds TRY 2 million**. We recommend confirming the current price with the pharmacy from which you will obtain the drug.

## Legal Route When SGK Refuses

1. **Health board report and prescription:** The treating oncologists issue a report stating the stage of the disease, the hormone receptor and HER2 status, the risk of recurrence, the necessity of the drug and the absence of an equivalent.
2. **Written application to SGK:** An application is made to SGK for the cost of the drug, with the report, the pathology result, the prescription and any payment records.
3. **Filing the lawsuit:** Upon refusal, or if no reply is given in time, a lawsuit is filed before the **labour court** or the **administrative court**, depending on the insurance status.
4. **Request for interim protection:** Together with the statement of claim, an interim injunction (labour court) or a stay of execution (administrative court) is requested.
5. **Health board / expert review and decision:** The court has oncology specialists assess whether the drug is medically necessary for the patient and decides accordingly.

## Decision From the Yulareb Case We Handle

At VGS Hukuk & Danışmanlık, we publish the anonymised full text of the decision issued in the case we handle (the decision text is in Turkish):

- [Ankara 17th Labour Court interim injunction](/tr/kararlarimiz/kanser-yulareb-is-mahkemesi-karari): On the basis of the health board report obtained during the proceedings, the court held that the condition of prima facie proof was met and that irreparable harm could arise if treatment were disrupted, and granted an interim injunction without security for the cost of YULAREB 150 mg to be covered by SGK.

An interim injunction is a temporary interlocutory decision; it does not mean a final outcome on the merits of the case. Each file is assessed within its own medical and legal circumstances.

## Required Documents

| Document | Description |
|---|---|
| Health board report | Should state the stage, the risk of recurrence, the necessity of the drug and the absence of an equivalent |
| Pathology report | Shows the hormone receptor (ER/PR) and HER2 status |
| Surgery and discharge reports | Show the tumour size, lymph node involvement and previous treatments |
| Prescription | Issued by a medical oncologist |
| SGK application and refusal letter | Proof of the prior application, which is a precondition for the lawsuit |
| Invoices and payment records | Basis for the refund claim if the drug was paid for out of pocket |

This content is for general informational purposes only and does not constitute legal advice. Price information is valid as of the publication date and may change. To have your specific situation regarding SGK coverage of Yulareb assessed, you can contact VGS Hukuk & Danışmanlık.
      `.trim(),
      seoTitle: 'Yulareb Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Yulareb (abemaciclib) 150 mg 42-tablet box price: TRY 62,529.69 (2026). SGK does not cover it; the lawsuit route for the drug cost and a precedent.",
      faq: [
        {
          question: "Is Yulareb on SGK's reimbursement list?",
          answer:
            "No. Yulareb has been licensed in Turkey since 2019, but because the SUT sets no reimbursement condition for it, it is not covered by SGK.",
        },
        {
          question: "Can a lawsuit be filed for Yulareb in early-stage breast cancer?",
          answer:
            "Yes. Adjuvant use in early-stage breast cancer at high risk of recurrence is licensed in Turkey. Since SGK does not pay, legal action can be taken against the refusal.",
        },
        {
          question: "Palbociclib and ribociclib are reimbursed, so why is Yulareb not?",
          answer:
            "Palbociclib and ribociclib have been brought under reimbursement in metastatic breast cancer under conditions defined in the SUT; no such arrangement has been made for abemaciclib. Reimbursement scope is determined drug by drug.",
        },
        {
          question: "Can I get back the money I paid for Yulareb?",
          answer:
            "The refund of drug costs paid before the lawsuit can be claimed in the lawsuit. For this, invoices and payment records must be kept.",
        },
        {
          question: "How do I get access to Yulareb while the case is pending?",
          answer:
            "An interim injunction or a stay of execution can be requested together with the statement of claim. If the request is granted, the drug cost is covered by SGK for the period specified in the decision.",
        },
      ],
      merakEdilenler: [
        {
          question: "How is an SGK application for Yulareb prepared?",
          answer:
            "The application clearly states the diagnosis, stage, hormone receptor and HER2 status, and the drug name and dose. The health board report, the pathology and surgery reports, the prescription and invoices for costs already paid are attached.",
        },
        {
          question: "Why does SGK refuse a Yulareb request?",
          answer:
            "The ground for refusal is that the drug is not included in the List of Reimbursable Drugs or in the SUT. The refusal is given on the same ground in both early-stage and metastatic use.",
        },
        {
          question: "How many Yulareb 150 mg tablets are taken per day?",
          answer:
            "In early-stage disease, 150 mg is usually taken twice a day. The physician may reduce the dose depending on side effects. The method and duration of use are always determined by the treating physician.",
        },
        {
          question: "How long does a Yulareb lawsuit take?",
          answer:
            "Requests for interim protection are usually assessed shortly after the lawsuit is filed. A decision on the merits may take months, depending on the court's workload and the health board review.",
        },
        {
          question: "Which court hears a Yulareb lawsuit?",
          answer:
            "For insured persons under Article 4/a and 4/b, the labour court; for public servants and persons covered by the Retirement Fund (Emekli Sandığı), the administrative court.",
        },
      ],
    },
  },
  {
    slug: 'perjeta-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Perjeta', en: 'Perjeta' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-08-20',
    updatedAt: '2026-12-02',
    related: {
      articles: ['erbitux-sgk-karsiliyor-mu', 'bevax-sgk-karsiliyor-mu', 'enhertu-sgk-karsiliyor-mu'],
      ictihat: ['kanser-ilaci-yetkili-mahkeme', 'odeme-listesi-disi-ilacta-ihtiyati-tedbir'],
    },
    tr: {
      shortAnswer:
        "Evet. Perjeta 2016'dan beri SGK ödeme listesindedir ve HER2 pozitif meme kanserinde SUT'taki metastatik, neoadjuvan veya adjuvan protokole uygun kullanıldığında karşılanır. Protokol dışı bir kullanım için SGK ödemeyi reddederse ret işlemine karşı dava açılabilir.",
      title: "Perjeta (Pertuzumab) SGK Karşılıyor mu? Onaylı Endikasyon Dışı Kullanımda Dava Süreci",
      summary:
        "Perjeta'nın (pertuzumab) hangi HER2 pozitif meme kanseri vakalarında SGK tarafından karşılandığı, onay dışı kullanımlarda izlenecek hukuki yol ve 2026 fiyatı.",
      content: `
**Perjeta (pertuzumab)**, HER2 pozitif meme kanseri tedavisinde trastuzumab (Herceptin) ile birlikte kullanılan hedefe yönelik bir ilaçtır. Diğer birçok akıllı ilaçtan farklı olarak Perjeta, **SGK'nın Bedeli Ödenecek İlaçlar Listesi'ne (EK-4/A) 2016 yılında dahil edilmiştir** ve onaylı endikasyonunda kullanıldığında SGK tarafından karşılanmaktadır. Ancak uygulamada asıl uyuşmazlık, ilacın SUT'ta tanımlanan protokolün ve endikasyonun dışında -örneğin farklı bir tedavi hattında veya farklı bir kombinasyonla- kullanılmak istenmesi halinde ortaya çıkmaktadır.

## Perjeta (Pertuzumab) Nedir?

Pertuzumab, kanser hücrelerinin yüzeyindeki **HER2 reseptörüne** trastuzumabdan farklı bir bölgeden bağlanan monoklonal bir antikordur. İki ilacın kombine kullanımı, HER2 sinyal yolağının daha kapsamlı biçimde bloke edilmesini sağlar. Perjeta başlıca şu durumlarda kullanılır:

- **Metastatik HER2 pozitif meme kanserinde**, daha önce anti-HER2 tedavisi veya metastatik hastalık için kemoterapi almamış hastalarda, trastuzumab ve dosetaksel ile kombine birinci basamak tedavi
- **Neoadjuvan tedavi** (ameliyat öncesi): Lokal ileri, inflamatuar veya erken evre (2 cm üzeri veya lenf nodu pozitif) tümörlerde
- **Adjuvan tedavi** (ameliyat sonrası): Nüks riski yüksek hastalarda

## SGK Perjeta'yı Ne Zaman Karşılıyor?

Perjeta, SUT'un EK-4/A listesinde yer aldığından, **yukarıda sayılan onaylı endikasyon ve protokole uygun kullanıldığında** SGK tarafından karşılanmaktadır. Bunun için genellikle aranan koşullar:

- HER2 pozitifliğinin patoloji raporuyla doğrulanmış olması,
- Trastuzumab ile kombine kullanılması,
- Metastatik, neoadjuvan veya adjuvan tedavi başlıklarından birine uygun klinik tabloda reçete edilmesi,
- Onkoloji uzmanı tarafından düzenlenmiş sağlık kurulu raporu.

Sorun, hastanın klinik tablosunun SUT'ta tarif edilen protokolün tam olarak dışında kalması durumunda ortaya çıkmaktadır. Örneğin ilacın SUT'ta öngörülmeyen bir kombinasyonla, farklı bir tedavi basamağında ya da onaylı olmayan bir endikasyonda kullanılması gerektiği hekim tarafından değerlendirildiğinde, SGK bu talebi "endikasyon dışı kullanım" olarak nitelendirip reddedebilmektedir. Bu noktada hastanın hukuki yola başvurması gündeme gelir.

## Perjeta 420 mg Fiyatı 2026 (Pertuzumab)

Güncel verilere göre Perjeta 420 mg flakonun fiyatı yaklaşık **76.500 TL** seviyesindedir. Tedaviye başlarken uygulanan yükleme dozu, idame dozunun iki katı olduğundan ilk kürün maliyeti yaklaşık **153.000 TL**'ye ulaşmakta, sonraki kürler ise flakon başına belirtilen fiyat üzerinden devam etmektedir. Perjeta genellikle üç haftada bir uygulandığından, tedavinin toplam süresine göre maliyet önemli ölçüde artabilir. Onaylı endikasyonda ve SUT şartlarına uygun kullanıldığında bu maliyetin SGK tarafından karşılanması beklenir; ret halinde ise idari işlemin iptali için dava yolu açıktır.

## SGK Ret Verdiğinde İzlenecek Hukuki Süreç

**A) Onaylı endikasyonda haksız ret:** Hastanın klinik tablosu SUT'ta tanımlanan şartlara uyduğu halde SGK ödemeyi reddetmişse, bu işlemin iptali istemiyle doğrudan dava açılabilir; ayrıca [ihtiyati tedbir](/tr/ictihat/kanser-ilaci-yetkili-mahkeme) talep edilerek tedavinin aksamaması sağlanabilir.

**B) Onaylı endikasyon dışı kullanım:** Hekim, hastanın tedavisi için Perjeta'nın SUT'ta tanımlı olmayan bir şekilde kullanılmasının zorunlu olduğunu değerlendiriyorsa süreç şu şekilde ilerler:

1. **TİTCK'ya endikasyon dışı kullanım onayı başvurusu** yapılır; bu başvuruda ilacın bilimsel yayınlarla desteklenen bir yararının bulunduğu ve alternatifinin olmadığı ortaya konur.
2. **SGK'ya yazılı başvuru** yapılır; başvuruya doktor raporu, patoloji sonucu ve varsa TİTCK onayı eklenir.
3. **SGK'nın reddi veya zımni reddi halinde**, sigortalılık statüsüne göre iş mahkemesi veya idare mahkemesinde dava açılır.
4. **İhtiyati tedbir talebi** ile dava süresince ilacın SGK tarafından karşılanması istenir.
5. **Bilirkişi incelemesi** sonucunda, ilacın hastalık için zorunlu olduğu tespit edilirse mahkeme SGK'yı ödemeye mahkûm edebilir.

## Gerekli Belgeler

- HER2 pozitifliğini gösteren patoloji raporu
- Onkoloji uzmanı sağlık kurulu raporu (tedavi basamağı ve kombinasyonu belirtir)
- Epikriz ve önceki tedavi kayıtları
- SUT dışı kullanım söz konusuysa TİTCK başvuru/onay belgesi
- SGK ret yazısı veya başvuru kaydı
- Faturalar (bedel cepten ödendiyse)

## Dava Süresi

Onaylı endikasyondaki haksız retlere ilişkin davalar SUT hükümlerinin açık olması nedeniyle görece daha öngörülebilir sürede ilerleyebilirken, endikasyon dışı kullanım iddiasına dayanan davalarda bilirkişi süreci nedeniyle **6-18 ay** arası bir süre beklenebilir.
      `.trim(),
      seoTitle: 'Perjeta Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Perjeta (pertuzumab) 420 mg flakon fiyatı yaklaşık 76.500 TL (2026). SGK SUT protokolünde ödüyor; protokol dışı kullanımda ret için dava yolu.",
      faq: [
        {
          question: "Perjeta SGK'nın listesinde mi?",
          answer:
            "Evet, Perjeta 2016 yılından bu yana SUT'un EK-4/A listesinde yer almaktadır; onaylı endikasyonda kullanıldığında SGK tarafından karşılanır.",
        },
        {
          question: 'Perjeta hangi ilaçla birlikte kullanılıyor?',
          answer: 'Trastuzumab (Herceptin) ve genellikle dosetaksel ile kombine olarak kullanılır.',
        },
        {
          question: 'SGK, listede olan bir ilaç için neden ödeme reddedebilir?',
          answer:
            "İlacın listede yer alması, her kullanım biçiminin otomatik olarak karşılanacağı anlamına gelmez; kullanım SUT'ta tanımlanan protokole (endikasyon, kombinasyon, basamak) uymuyorsa ret söz konusu olabilir.",
        },
        {
          question: 'Erken evre meme kanserinde Perjeta karşılanıyor mu?',
          answer:
            'Nüks riski yüksek, uygun klinik kriterleri taşıyan hastalarda neoadjuvan/adjuvan tedavi kapsamında karşılanabilir; kriterlerin sağlanmadığı değerlendirilirse ret ve dava süreci gündeme gelebilir.',
        },
        {
          question: "Dava sürerken Perjeta'yı nasıl temin ederim?",
          answer:
            'Mahkemeden alınacak ihtiyati tedbir kararıyla, dava sonuçlanıncaya kadar ilaç bedelinin SGK tarafından karşılanması sağlanabilir.',
        },
      ],
      merakEdilenler: [
        {
          question: 'Perjeta SGK Başvurusu Dilekçesi Nasıl Hazırlanır?',
          answer:
            "Dilekçeye HER2 pozitifliğini gösteren patoloji raporu, Perjeta'nın trastuzumab ile kombine kullanıldığını belirten onkoloji sağlık kurulu raporu, hastanın tedavi basamağını (metastatik, neoadjuvan veya adjuvan) gösteren epikriz ve varsa SGK ret yazısı eklenmelidir.",
        },
        {
          question: 'Perjeta Bedeli Nereden Temin Edilir?',
          answer:
            "Perjeta SUT'un EK-4/A listesinde yer aldığından, onaylı endikasyonda kullanıldığında hastane eczaneleri üzerinden SGK protokolüyle doğrudan temin edilir. SGK'nın ödemeyi reddettiği durumlarda ilaç, dava süreci boyunca özel eczanelerden cepten satın alınmak zorunda kalınabilir.",
        },
        {
          question: 'Perjeta İçin Ödenen Bedel Geri Alınabilir mi?',
          answer:
            "Evet. Onaylı endikasyonda haksız ret nedeniyle cepten ödenen Perjeta bedeli, faturalar ve SGK ret yazısıyla birlikte açılacak dava yoluyla geri istenebilir; talep 5510 sayılı Kanun'un 97. maddesindeki 5 yıllık zamanaşımına tabidir.",
        },
        {
          question: 'SGK Perjeta Talebini Neden Reddeder?',
          answer:
            "En sık ret gerekçesi, ilacın trastuzumab olmaksızın veya SUT'ta tanımlı metastatik/neoadjuvan/adjuvan basamaklarının dışında bir klinik tabloda reçete edilmesidir. Sağlık kurulu raporunun HER2 pozitifliğini veya tedavi basamağını yeterince belgelememesi de sık karşılaşılan bir ret nedenidir.",
        },
        {
          question: 'Perjeta Davası Hangi Mahkemede Görülür?',
          answer:
            "SSK veya Bağ-Kur kapsamındaki sigortalılar iş mahkemesinde, 5510 sayılı Kanun'un 4/c maddesi kapsamındaki memur ve memur emeklileri ise idare mahkemesinde dava açar.",
        },
      ],
    },
    en: {
      shortAnswer:
        "Yes. Perjeta has been on SGK's reimbursement list since 2016 and is covered in HER2-positive breast cancer when used in line with the metastatic, neoadjuvant or adjuvant protocol set out in the SUT. If SGK refuses payment for a use outside the protocol, the refusal can be challenged in court.",
      title: 'Does SGK Cover Perjeta (Pertuzumab)? Litigation for Off-Label Use',
      summary:
        'Which HER2-positive breast cancer cases SGK covers for Perjeta (pertuzumab), the legal route for off-label use, and the 2026 price.',
      content: `
**Perjeta (pertuzumab)** is a targeted therapy used together with trastuzumab (Herceptin) in the treatment of HER2-positive breast cancer. Unlike many other targeted cancer drugs, Perjeta **was added to SGK's Reimbursable Drugs List (Annex 4/A) in 2016** and is covered by SGK when used within its approved indication. In practice, disputes arise mainly when the drug is intended for use outside the protocol or indication defined in the Health Implementation Communiqué (SUT) — for example, in a different treatment line or a different combination.

## What Is Perjeta (Pertuzumab)?

Pertuzumab is a monoclonal antibody that binds to the **HER2 receptor** on cancer cells at a different site than trastuzumab. Combined use of the two drugs allows for more comprehensive blockade of the HER2 signalling pathway. Perjeta is mainly used in:

- **Metastatic HER2-positive breast cancer**, as first-line combination therapy with trastuzumab and docetaxel in patients who have not previously received anti-HER2 therapy or chemotherapy for metastatic disease
- **Neoadjuvant therapy** (pre-surgery): for locally advanced, inflammatory, or early-stage tumours (larger than 2 cm or node-positive)
- **Adjuvant therapy** (post-surgery): for patients at high risk of recurrence

## When Does SGK Cover Perjeta?

Because Perjeta is listed in SUT's Annex 4/A, it is covered by SGK **when used in line with the approved indication and protocol listed above**. The conditions generally required are:

- HER2 positivity confirmed by a pathology report,
- Combined use with trastuzumab,
- Prescription matching one of the metastatic, neoadjuvant, or adjuvant treatment settings,
- A health board report issued by a medical oncologist.

The problem arises when the patient's clinical picture falls entirely outside the protocol described in SUT — for example, when the treating physician determines that the drug is needed in a combination, treatment line, or indication not foreseen by SUT. In that case SGK may classify the request as "off-label use" and reject it, at which point the patient's legal remedy becomes relevant.

## Perjeta 420 mg Price 2026 (Pertuzumab)

Based on current data, a 420 mg vial of Perjeta costs approximately **76,500 TL**. Because the loading dose administered at the start of treatment is double the maintenance dose, the cost of the first cycle reaches approximately **153,000 TL**, with subsequent cycles billed at the per-vial price. Since Perjeta is typically administered every three weeks, the total cost can rise considerably depending on the length of treatment. When used within the approved indication and SUT conditions, this cost is expected to be covered by SGK; if refused, an action to annul the administrative decision is available.

## Legal Process When SGK Refuses Payment

**A) Unjustified refusal within the approved indication:** If the patient's clinical picture meets the conditions defined in SUT yet SGK refuses payment, an action can be filed directly for annulment of the decision; an [interim injunction](/en/ictihat/kanser-ilaci-yetkili-mahkeme) may also be requested so that treatment is not interrupted.

**B) Use outside the approved indication:** If the treating physician determines that Perjeta must be used in a manner not defined in SUT, the process proceeds as follows:

1. **Application to TİTCK for off-label use approval**, demonstrating that the drug's benefit is supported by scientific literature and that no alternative exists.
2. **Written application to SGK**, accompanied by the physician's report, pathology results, and any TİTCK approval.
3. **If SGK refuses or fails to respond**, a case is filed before the labour court or the administrative court depending on the patient's insurance status.
4. **A request for an interim injunction** so that SGK covers the drug while the case is pending.
5. **Expert examination**: if the court-appointed experts confirm the drug is medically necessary, the court may order SGK to pay.

## Required Documents

- Pathology report confirming HER2 positivity
- Health board report from an oncology specialist (stating treatment line and combination)
- Discharge summary and prior treatment records
- TİTCK application/approval documents, if off-label use is involved
- SGK refusal letter or application record
- Invoices, if the cost was paid out of pocket

## Duration of Proceedings

Cases based on an unjustified refusal within the approved indication tend to proceed relatively predictably because the SUT provisions are clear, whereas cases based on off-label use generally take **6 to 18 months** due to the expert examination process.
      `.trim(),
      seoTitle: 'Perjeta Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Perjeta (pertuzumab) 420 mg vial price: about TRY 76,500 (2026). SGK pays within the SUT protocol; the lawsuit route if off-protocol use is refused.",
      faq: [
        {
          question: 'Is Perjeta on the SGK reimbursement list?',
          answer:
            "Yes, Perjeta has been listed in SUT's Annex 4/A since 2016 and is covered by SGK when used within its approved indication.",
        },
        {
          question: 'Which drug is Perjeta used together with?',
          answer: 'It is used in combination with trastuzumab (Herceptin) and, typically, docetaxel.',
        },
        {
          question: 'Why would SGK refuse payment for a listed drug?',
          answer:
            "Being on the list does not mean every mode of use is automatically covered; if the use does not match the protocol defined in SUT (indication, combination, treatment line), SGK may refuse.",
        },
        {
          question: 'Is Perjeta covered in early-stage breast cancer?',
          answer:
            'It may be covered under neoadjuvant/adjuvant treatment for patients at high risk of recurrence who meet the clinical criteria; if the criteria are deemed unmet, refusal and litigation may follow.',
        },
        {
          question: 'How can I obtain Perjeta while the case is ongoing?',
          answer:
            'A court-ordered interim injunction can ensure SGK covers the drug cost until the case is concluded.',
        },
      ],
      merakEdilenler: [
        {
          question: 'How Should a Petition for a Perjeta SGK Application Be Prepared?',
          answer:
            "The petition should include a pathology report confirming HER2 positivity, an oncology health board report stating that Perjeta is used in combination with trastuzumab, a discharge summary showing the treatment line (metastatic, neoadjuvant, or adjuvant), and, if applicable, SGK's refusal letter.",
        },
        {
          question: 'Where Is the Cost of Perjeta Obtained From?',
          answer:
            "Since Perjeta is listed in SUT's Annex 4/A, it is supplied directly through hospital pharmacies under SGK's protocol when used within its approved indication. Where SGK refuses payment, the drug may need to be purchased out of pocket from a private pharmacy while the case is pending.",
        },
        {
          question: 'Can the Amount Paid for Perjeta Be Reclaimed?',
          answer:
            "Yes. Perjeta costs paid out of pocket due to an unjustified refusal within the approved indication can be reclaimed through litigation, supported by invoices and SGK's refusal letter; the claim is subject to the 5-year limitation period under Article 97 of Law No. 5510.",
        },
        {
          question: 'Why Does SGK Refuse Perjeta Requests?',
          answer:
            "The most common ground is prescribing the drug without trastuzumab or outside the metastatic, neoadjuvant, or adjuvant treatment lines defined in SUT. A health board report that does not adequately document HER2 positivity or the treatment line is another frequent ground for refusal.",
        },
        {
          question: 'Which Court Hears a Perjeta Case?',
          answer:
            'Insured persons under SSK or Bağ-Kur file their case before the labour court, while civil servants and retired civil servants within the scope of Article 4/c of Law No. 5510 file before the administrative court.',
        },
      ],
    },
  },
  {
    slug: 'erbitux-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Erbitux', en: 'Erbitux' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-08-22',
    updatedAt: '2026-12-02',
    related: {
      articles: ['perjeta-sgk-karsiliyor-mu', 'bevax-sgk-karsiliyor-mu', 'enhertu-sgk-karsiliyor-mu'],
      ictihat: ['endikasyon-disi-ilac-belgeler', 'kanser-ilaci-yetkili-mahkeme'],
    },
    tr: {
      shortAnswer:
        "Kısmen. Erbitux, SUT'taki şartları (RAS doğal tip, ECOG 0-1, daha önce anti-EGFR tedavi almamış olmak) taşıyan metastatik kolorektal kanser ve baş-boyun kanseri hastalarında karşılanır. Hastalık ilerledikten sonraki kullanım ve şart dışı kullanımlar karşılanmaz; bu durumda dava yoluna başvurulabilir.",
      title: 'Erbitux (Setuksimab) SGK Karşılıyor mu? Şartları, Fiyatı ve Dava Süreci',
      summary:
        "Erbitux'un (setuksimab/cetuximab) SGK tarafından karşılandığı şartlar, karşılanmadığı durumlarda izlenecek hukuki yol, 2026 fiyatı ve gerekli belgeler.",
      content: `
**Erbitux (setuksimab / cetuximab)**, kolorektal kanser ile baş-boyun kanserlerinin tedavisinde kullanılan, EGFR reseptörünü hedef alan bir monoklonal antikordur. SGK bu ilacı **tamamen dışlamamakta, ancak yalnızca Sağlık Uygulama Tebliği'nde (SUT) tanımlanan sıkı şartları taşıyan hastalarda** geri ödeme kapsamına almaktadır. Bu şartların dışına çıkıldığında -örneğin hastalık ilerlediği halde ilaca devam edilmesi ya da farklı bir tedavi basamağında kullanılması durumunda- SGK ödemeyi reddetmekte ve hastalar hukuki yola başvurmak zorunda kalmaktadır.

## Erbitux (Setuksimab) Nedir?

Setuksimab, kanser hücrelerinin yüzeyinde bulunan **EGFR (epidermal büyüme faktörü reseptörü)**'ne bağlanarak hücrelerin çoğalma sinyalini bloke eden hedefe yönelik bir tedavidir. Türkiye'de ruhsatlı olduğu başlıca endikasyonlar şunlardır:

- **RAS doğal tip (wild-type) metastatik kolorektal kanser**, FOLFOX veya FOLFIRI kemoterapi rejimleriyle kombine
- **Skuamöz hücreli baş-boyun kanseri**, platin bazlı kemoterapi veya radyoterapi ile kombine

## SGK Erbitux'u Hangi Şartlarda Karşılıyor?

SUT'a göre Erbitux'un geri ödeme kapsamına girebilmesi için aranan başlıca şartlar şunlardır:

- Hastanın **daha önce setuksimab veya başka bir anti-EGFR tedavisi kullanmamış** olması,
- **ECOG performans skorunun 0-1** olması (hastanın genel durumunun tedaviye elverişli olması),
- Metastatik kolorektal kanserde **RAS geninin doğal tip (mutasyonsuz)** olduğunun gösterilmiş olması,
- Bu şartların **en az bir tıbbi onkoloji uzmanının yer aldığı sağlık kurulu raporu** ile belgelenmesi.

Bu koşullar sağlandığında Erbitux'un bedeli SGK tarafından karşılanır. Ancak SUT açıkça şu sınırı da koymaktadır: **tedavi sırasında hastalıkta ilerleme (progresyon) görülmesi veya birlikte uygulanan kemoterapi rejiminin değiştirilmesi halinde**, Erbitux'un (veya başka bir anti-EGFR tedavinin) bedeli artık geri ödeme kapsamında değildir. Baş-boyun kanserinde de radyoterapi veya kemoterapi ile kombinasyon şartına uyulmadığında aynı sonuç doğar. Uygulamada uyuşmazlıkların büyük kısmı bu sınır noktalarında -yani ilacın SUT'ta tarif edilen "penceresinin" dışına çıkıldığı iddia edilen durumlarda- ortaya çıkmaktadır.

## Erbitux 100 mg Fiyatı 2026 (Setuksimab)

Güncel verilere göre Erbitux 100 mg flakonun satış fiyatı yaklaşık **9.200-9.300 TL** seviyesindedir; 500 mg'lık büyük flakon ise vücut yüzey alanına göre hesaplanan doza bağlı olarak orantılı biçimde daha yüksek bir fiyata sahiptir. Tedavinin haftalık uygulanması nedeniyle, aylık toplam maliyet kullanılan doza göre yüz bin TL'yi aşabilmektedir. Güncel fiyat için eczane veya hastane ile teyit edilmesi önerilir.

## SGK Ret Verdiğinde İzlenecek Hukuki Süreç

Erbitux'a ilişkin uyuşmazlıklarda iki farklı senaryo söz konusu olabilir:

**A) SUT şartları sağlandığı halde SGK'nın ödemeyi reddetmesi:** Bu durumda SGK'nın ret işlemi hukuka aykırıdır ve doğrudan iptali istemiyle dava açılabilir.

**B) SUT'ta tanımlanan şartların dışında (endikasyon dışı) kullanım:** Örneğin ilaca progresyon sonrasında devam edilmesi gerektiği tıbben değerlendirilmişse, bu kullanım "endikasyon dışı" sayılır ve aşağıdaki süreç izlenir:

1. **[TİTCK'ya endikasyon dışı kullanım onayı başvurusu](/tr/ictihat/endikasyon-disi-ilac-belgeler):** Tedaviyi yürüten hekim, ilacın hastanın tedavisi için zorunlu olduğunu ve muadilinin bulunmadığını belgeleyerek başvuru yapar.
2. **SGK'ya yazılı başvuru:** Onay ve doktor raporlarıyla birlikte SGK İl Müdürlüğü'ne başvurulur.
3. **Dava açılması:** SGK'nın reddi veya zımni reddi halinde, sigortalılık statüsüne göre iş mahkemesi veya idare mahkemesinde dava açılır.
4. **İhtiyati tedbir talebi:** Dava süresince ilacın kesintisiz temini için mahkemeden tedbir kararı talep edilir.
5. **Bilirkişi incelemesi:** Mahkeme, ilacın hastalık için tıbben zorunlu olup olmadığını onkoloji alanında uzman bilirkişilere değerlendirtir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | RAS mutasyon durumu, ECOG skoru ve tedavi geçmişini gösterir |
| Genetik test sonucu | RAS doğal tip / mutasyon durumunun ispatı için |
| Patoloji ve epikriz raporları | Hastalığın türü ve evresi |
| TİTCK başvuru/onay belgesi | Endikasyon dışı kullanım söz konusuysa gereklidir |
| SGK ret yazısı veya başvuru kaydı | Dava şartının ispatı |
| Faturalar | İlaç bedeli cepten ödendiyse |

## Dava Süresi

SUT kapsamındaki bir hakkın haksız reddine dayanan davalar görece daha hızlı ilerleyebilirken, endikasyon dışı kullanım iddiasına dayanan davalarda bilirkişi süreci nedeniyle ortalama **6-18 ay** arasında bir süre söz konusu olabilir. İhtiyati tedbir talebinin kabulü halinde, tedaviye dava süresince ara verilmeden devam edilebilir.
      `.trim(),
      seoTitle: 'Erbitux Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Erbitux (setuksimab) 100 mg flakon fiyatı yaklaşık 9.200-9.300 TL (2026). SGK SUT şartlarıyla ödüyor; şart dışı kullanımda ret için dava yolu.",
      faq: [
        {
          question: "Erbitux'u SGK her zaman karşılıyor mu?",
          answer:
            'Hayır, yalnızca SUT\'ta tanımlanan RAS doğal tip, performans skoru ve tedavi basamağı şartlarını taşıyan hastalarda karşılanır.',
        },
        {
          question: 'Hastalıkta ilerleme (progresyon) olduğunda Erbitux\'a devam edilirse SGK öder mi?',
          answer:
            "SUT'a göre progresyon sonrası kullanım geri ödeme kapsamı dışındadır; bu durumda bedel dava yoluyla talep edilebilir.",
        },
        {
          question: 'RAS mutasyonu olan hastalarda Erbitux kullanılabilir mi?',
          answer: "Tıbbi olarak değerlendirme hekime aittir; SGK'nın geri ödemesi ise RAS doğal tip şartına bağlıdır.",
        },
        {
          question: 'Baş-boyun kanserinde Erbitux hangi şartlarla karşılanıyor?',
          answer:
            'Radyoterapi veya belirli kemoterapi rejimleriyle kombinasyon ve sağlık kurulu raporu şartlarının birlikte sağlanması gerekir.',
        },
        {
          question: 'Dava açmadan önce SGK\'ya başvuru zorunlu mu?',
          answer: "Evet, SGK'ya yazılı başvuru yapılmadan ve ret cevabı alınmadan dava açılamaz.",
        },
      ],
      merakEdilenler: [
        {
          question: 'Erbitux SGK Başvurusu Dilekçesi Nasıl Hazırlanır?',
          answer:
            "Dilekçeye RAS geninin doğal tip olduğunu gösteren genetik test sonucu, ECOG performans skorunu belirten sağlık kurulu raporu, hastanın daha önce anti-EGFR tedavisi almadığını gösteren tedavi geçmişi ve SGK ret yazısı eklenmelidir.",
        },
        {
          question: 'Erbitux Bedeli Nereden Temin Edilir?',
          answer:
            "SUT şartlarını (RAS doğal tip, ECOG 0-1, ilk kullanım) taşıyan hastalarda Erbitux hastane eczaneleri üzerinden SGK protokolüyle doğrudan karşılanır. Progresyon sonrası devam gibi şartların dışına çıkılan durumlarda ilaç, dava süresince özel eczanelerden cepten temin edilmek zorunda kalınabilir.",
        },
        {
          question: 'Erbitux İçin Ödenen Bedel Geri Alınabilir mi?',
          answer:
            "Evet. SUT şartları sağlandığı halde haksız ret nedeniyle cepten ödenen Erbitux bedeli, faturalarla açılacak dava yoluyla geri istenebilir; talep 5510 sayılı Kanun'un 97. maddesindeki 5 yıllık zamanaşımına tabidir.",
        },
        {
          question: 'SGK Erbitux Talebini Neden Reddeder?',
          answer:
            "En sık ret gerekçeleri; hastada RAS mutasyonu bulunması, hastalıkta ilerleme (progresyon) görülmesine rağmen ilaca devam edilmek istenmesi, ECOG performans skorunun 0-1 aralığında olmaması ve hastanın daha önce başka bir anti-EGFR tedavisi kullanmış olmasıdır.",
        },
        {
          question: 'Erbitux Davası Hangi Mahkemede Görülür?',
          answer:
            "SSK veya Bağ-Kur kapsamındaki sigortalılar iş mahkemesinde, 5510 sayılı Kanun'un 4/c maddesi kapsamındaki memur ve memur emeklileri ise idare mahkemesinde dava açar.",
        },
      ],
    },
    en: {
      shortAnswer:
        "Partially. Erbitux is covered for metastatic colorectal cancer and head and neck cancer patients who meet the SUT conditions (RAS wild-type, ECOG 0-1, no prior anti-EGFR therapy). Use after disease progression and other uses outside these conditions are not covered; in that case a lawsuit can be filed.",
      title: 'Does SGK Cover Erbitux (Cetuximab)? Conditions, Price & Litigation',
      summary:
        'The conditions under which SGK covers Erbitux (cetuximab), the legal route when payment is refused, the 2026 price, and required documents.',
      content: `
**Erbitux (cetuximab)** is a monoclonal antibody targeting the EGFR receptor, used in the treatment of colorectal cancer and head and neck cancers. SGK does **not exclude this drug entirely, but reimburses it only for patients meeting the strict conditions defined in the Health Implementation Communiqué (SUT)**. Once those conditions are exceeded — for example, continuing the drug despite disease progression, or using it at a different treatment line — SGK refuses payment and patients are forced to pursue a legal remedy.

## What Is Erbitux (Cetuximab)?

Cetuximab is a targeted therapy that binds to **EGFR (epidermal growth factor receptor)** on the surface of cancer cells, blocking the cell-proliferation signal. Its main licensed indications in Turkey are:

- **RAS wild-type metastatic colorectal cancer**, combined with FOLFOX or FOLFIRI chemotherapy regimens
- **Squamous cell head and neck cancer**, combined with platinum-based chemotherapy or radiotherapy

## Under What Conditions Does SGK Cover Erbitux?

According to SUT, the main conditions for Erbitux to be reimbursed are:

- The patient has **not previously received cetuximab or another anti-EGFR therapy**,
- An **ECOG performance status of 0-1** (the patient's general condition is suitable for treatment),
- In metastatic colorectal cancer, the **RAS gene is shown to be wild-type (non-mutated)**,
- These conditions are documented by a **health board report including at least one medical oncology specialist**.

When these conditions are met, Erbitux is covered by SGK. However, SUT also clearly sets a limit: **if disease progression is observed during treatment, or the accompanying chemotherapy regimen is changed**, Erbitux (or another anti-EGFR therapy) is no longer within the reimbursement scope. The same result follows in head and neck cancer if the required combination with radiotherapy or chemotherapy is not met. In practice, most disputes arise at these boundary points — situations where the drug is alleged to fall outside the "window" defined in SUT.

## Erbitux 100 mg Price 2026 (Cetuximab)

Based on current data, a 100 mg vial of Erbitux costs approximately **9,200-9,300 TL**; the larger 500 mg vial is priced proportionally higher based on the body-surface-area dose calculation. Because treatment is administered weekly, the total monthly cost can exceed one hundred thousand TL depending on the dose used. It is advisable to confirm the current price with a pharmacy or hospital.

## Legal Process When SGK Refuses Payment

Two different scenarios may arise in disputes concerning Erbitux:

**A) SGK refuses payment despite the SUT conditions being met:** In this case SGK's refusal is unlawful and an action may be filed directly for its annulment.

**B) Use outside the conditions defined in SUT (off-label):** For example, if it is medically determined that the drug must be continued after progression, this use is treated as "off-label" and the following process applies:

1. **[Application to TİTCK for off-label use approval](/en/ictihat/endikasyon-disi-ilac-belgeler):** The treating physician applies, documenting that the drug is necessary for the patient's treatment and that no alternative exists.
2. **Written application to SGK:** Submitted to the Provincial Directorate of SGK together with the approval and physician's reports.
3. **Filing a case:** If SGK refuses or fails to respond, a case is filed before the labour court or administrative court depending on the patient's insurance status.
4. **Request for an interim injunction:** Requested from the court so that the drug is supplied without interruption while the case is pending.
5. **Expert examination:** The court has oncology specialists assess whether the drug is medically necessary for the disease.

## Required Documents

| Document | Description |
|---|---|
| Health board report | States RAS mutation status, ECOG score, and treatment history |
| Genetic test result | Proof of RAS wild-type / mutation status |
| Pathology and discharge reports | Type and stage of the disease |
| TİTCK application/approval document | Required if off-label use is involved |
| SGK refusal letter or application record | Proof of the pre-litigation application |
| Invoices | If the drug cost was paid out of pocket |

## Duration of Proceedings

Cases based on an unjustified refusal within SUT conditions can proceed relatively quickly, while cases alleging off-label use typically take an average of **6 to 18 months** due to the expert examination process. If the request for an interim injunction is granted, treatment can continue without interruption while the case is pending.
      `.trim(),
      seoTitle: 'Erbitux Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Erbitux (cetuximab) 100 mg vial price: about TRY 9,200-9,300 (2026). SGK pays under SUT conditions; the lawsuit route if other use is refused.",
      faq: [
        {
          question: 'Does SGK always cover Erbitux?',
          answer:
            'No, it is covered only for patients meeting the RAS wild-type, performance score, and treatment-line conditions defined in SUT.',
        },
        {
          question: 'Will SGK pay if Erbitux is continued after disease progression?',
          answer:
            'Under SUT, use after progression falls outside the reimbursement scope; in that case the cost can be claimed through litigation.',
        },
        {
          question: 'Can Erbitux be used in patients with a RAS mutation?',
          answer:
            "That is a medical decision for the physician; SGK's reimbursement, however, is conditional on the RAS wild-type requirement.",
        },
        {
          question: 'Under what conditions is Erbitux covered in head and neck cancer?',
          answer:
            'Both a combination with radiotherapy or a specific chemotherapy regimen and a health board report must be satisfied together.',
        },
        {
          question: 'Is an application to SGK mandatory before filing a case?',
          answer: 'Yes, a case cannot be filed without a prior written application to SGK and a refusal response.',
        },
      ],
      merakEdilenler: [
        {
          question: 'How Should a Petition for an Erbitux SGK Application Be Prepared?',
          answer:
            "The petition should include the genetic test result confirming RAS wild-type status, a health board report stating the ECOG performance score, treatment history showing the patient has not previously received anti-EGFR therapy, and SGK's refusal letter.",
        },
        {
          question: 'Where Is the Cost of Erbitux Obtained From?',
          answer:
            'For patients meeting the SUT conditions (RAS wild-type, ECOG 0-1, first use), Erbitux is supplied directly through hospital pharmacies under SGK\'s protocol. Where use falls outside those conditions — such as continuing after disease progression — the drug may need to be purchased out of pocket from a private pharmacy while the case is pending.',
        },
        {
          question: 'Can the Amount Paid for Erbitux Be Reclaimed?',
          answer:
            "Yes. Erbitux costs paid out of pocket due to an unjustified refusal despite meeting SUT conditions can be reclaimed through litigation supported by invoices; the claim is subject to the 5-year limitation period under Article 97 of Law No. 5510.",
        },
        {
          question: 'Why Does SGK Refuse Erbitux Requests?',
          answer:
            'The most common grounds are the presence of a RAS mutation, requesting to continue the drug despite disease progression, an ECOG performance score outside the 0-1 range, and the patient having previously received another anti-EGFR therapy.',
        },
        {
          question: 'Which Court Hears an Erbitux Case?',
          answer:
            'Insured persons under SSK or Bağ-Kur file their case before the labour court, while civil servants and retired civil servants within the scope of Article 4/c of Law No. 5510 file before the administrative court.',
        },
      ],
    },
  },
  {
    slug: 'bevax-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Bevax', en: 'Bevax' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-08-25',
    updatedAt: '2026-12-02',
    related: {
      articles: ['trodelvy-sgk-karsiliyor-mu', 'erbitux-sgk-karsiliyor-mu', 'perjeta-sgk-karsiliyor-mu'],
      ictihat: ['kanser-ilaci-davasinda-derdestlik', 'kanser-ilaci-yetkili-mahkeme'],
    },
    tr: {
      shortAnswer:
        "Kısmen. Bevasizumab, SUT'ta sayılan endikasyonlarda (metastatik kolorektal kanserin belirli tedavi basamakları ve bazı glioblastoma vakaları) karşılanır. Diğer kanser türlerinde ve tedavi basamaklarında SGK ödeme yapmaz; ret halinde dava açılabilir.",
      title: 'Bevax (Bevasizumab) SGK Karşılıyor mu? Endikasyona Göre Ödeme Farkları ve Dava Yolu',
      summary:
        "Bevax'ın (bevasizumab) hangi endikasyonlarda SGK tarafından karşılandığı, karşılanmadığı durumlarda izlenecek hukuki süreç ve güncel fiyat bilgisi.",
      content: `
Kanser tedavisinde damar oluşumunu (anjiyogenezi) baskılayarak etki eden **Bevax (bevasizumab)**, SGK'nın ilaç geri ödemesinde en çok karışıklık yaratan ilaçlardan biridir. Çünkü bevasizumab etken maddesi, **bazı kanser türlerinde ve belirli tedavi basamaklarında SGK tarafından karşılanırken, aynı ilacın farklı bir endikasyonda veya farklı bir tedavi hattında kullanılması halinde ödeme yapılmamaktadır.** Bu yazıda Bevax'ın hangi durumlarda karşılandığını, hangi durumlarda dava açmanın gerekli olduğunu ve bu sürecin nasıl işlediğini inceliyoruz. Benzer bir tablo, SGK'nın geri ödeme listesine hiç alınmamış olan [Trodelvy (sacituzumab govitecan)](/tr/yayinlar/trodelvy-sgk-karsiliyor-mu) için de geçerlidir; iki ilaç da endikasyona göre değişen ödeme kapsamı bakımından karşılaştırılabilir.

## Bevax (Bevasizumab) Nedir, Nasıl Etki Eder?

Bevasizumab, tümörün beslenmesi için ihtiyaç duyduğu yeni damarların oluşumunu (VEGF yolağını) engelleyerek kanser hücrelerinin büyümesini ve yayılmasını yavaşlatan bir **anti-anjiyojenik akıllı ilaç**tır. Bevax, bu etken maddenin Türkiye'de 2021 yılında ruhsat almış bir biyobenzeridir; aynı etken maddeyi taşıyan referans ürün ise piyasada Altuzan markasıyla bilinmektedir. Bevasizumab başlıca şu tedavilerde kullanılmaktadır:

- Metastatik kolon ve rektum kanseri
- Küçük hücreli dışı akciğer kanseri (belirli kombinasyonlarda)
- Glioblastoma multiforme (yüksek dereceli beyin tümörü)
- Bazı yumurtalık, serviks ve böbrek kanseri vakaları

## SGK Bevax'ı Hangi Durumlarda Karşılıyor?

SGK, bevasizumab etken maddesini **tüm kullanım biçimlerinde değil, yalnızca Sağlık Uygulama Tebliği'nde (SUT) sayılan özel şartları taşıyan endikasyonlarda** geri ödeme kapsamına almaktadır. Örneğin:

- 5-florourasil/folinik asit veya irinotekan kombinasyonlarıyla birlikte **metastatik kolon veya rektum kanserinin birinci basamak tedavisinde** kullanılması,
- Daha önce bevasizumab kullanılmamış hastalarda **ikinci ve sonraki basamak** tedavide belirli kombinasyonlarla kullanılması,
- Belirli kriterleri taşıyan **glioblastoma** vakalarında kullanılması

hallerinde SGK tarafından karşılanmaktadır. Ancak SUT'ta tanımlanan bu şartların dışına çıkıldığında -örneğin farklı bir kanser türünde, farklı bir tedavi basamağında veya SUT'ta aranan performans/rapor koşulları sağlanmadan reçete edildiğinde- SGK ödemeyi reddedebilmektedir. Uygulamada özellikle **akciğer kanseri gibi bazı endikasyonlarda** SGK'nın ödemeyi reddettiği ve hastaların ilaç bedelinin kesintisiz karşılanması için mahkemeden ihtiyati tedbir talep ettiği görülmektedir.

Bu nedenle "Bevax'ı SGK karşılıyor mu?" sorusunun tek bir cevabı yoktur; cevap, **hangi kanser türü, hangi tedavi basamağı ve hangi kombinasyonla kullanıldığına** göre değişir.

## Bevax 100 mg ve 400 mg Fiyatı 2026 (Bevasizumab)

Bevax, bevasizumab etken maddesini taşıyan biyobenzer bir üründür ve fiyatı, aynı etken maddeye sahip referans ürünle benzer bir bantta seyretmektedir. Güncel referans fiyatlara göre 100 mg flakon yaklaşık **6.000-6.500 TL**, 400 mg flakon ise yaklaşık **23.000 TL** civarındadır. Tedavi protokolüne göre hastanın kilosuna dayalı doz hesaplaması yapıldığından, bir kürün toplam maliyeti kullanılan flakon sayısına göre değişir. Güncel ve kesine yakın fiyat için eczane veya hastane ile teyit edilmesi önerilir.

## SGK Ret Verdiğinde İzlenecek Hukuki Süreç

Bevax'ın SUT kapsamındaki bir endikasyonda usulüne uygun reçete edildiği hallerde SGK'nın ödemeyi reddetmesi hukuka aykırı bir işlemdir ve bu ret kararına karşı dava açılabilir. SUT kapsamı dışında kalan bir kullanım söz konusuysa, süreç "endikasyon dışı ilaç davası" niteliği taşır. Her iki durumda da izlenecek adımlar şunlardır:

1. **Sağlık kurulu raporunun düzenlenmesi:** Hastalığın türü, evresi ve tedavi basamağının SUT'ta aranan kriterlere uyduğunu (veya uymadığı hallerde ilacın tıbben zorunlu olduğunu) gösteren rapor onkoloji uzmanınca hazırlanır.
2. **[TİTCK'ya başvuru](/tr/ictihat/kanser-ilaci-yetkili-mahkeme) (SUT dışı kullanımlarda):** İlaç SUT'ta tanımlı endikasyon dışında kullanılacaksa, Türkiye İlaç ve Tıbbi Cihaz Kurumu'ndan endikasyon dışı kullanım onayı alınması sürece güç katar.
3. **SGK'ya yazılı başvuru:** Rapor ve varsa TİTCK onayı ile birlikte SGK İl Müdürlüğü'ne başvuru yapılır.
4. **Dava açılması:** SGK'nın reddi veya sessiz kalması halinde, sigortalılık statüsüne göre iş mahkemesi veya idare mahkemesinde dava açılır.
5. **İhtiyati tedbir talebi:** Tedavinin aksamaması için, dava süresince ilaç bedelinin SGK tarafından karşılanması talep edilir.

## Gerekli Belgeler

- Onkoloji uzmanı raporu ve sağlık kurulu raporu
- Patoloji sonucu ve epikriz
- Kullanılan tedavi basamağını (önceki kemoterapi rejimlerini) gösteren belgeler
- SGK'ya yapılan başvuru ve varsa ret yazısı
- İlaç faturaları (bedel cepten ödendiyse)

## Dava Süresi

Bevax'a ilişkin SGK davaları, dosyanın SUT kapsamındaki bir endikasyona mı yoksa endikasyon dışı bir kullanıma mı dayandığına göre farklı sürede sonuçlanabilir. SUT kapsamındaki bir endikasyonda haksız ret söz konusuysa süreç görece hızlı ilerleyebilirken, endikasyon dışı kullanımlarda bilirkişi incelemesi nedeniyle süreç **6-18 ay** arasında sürebilir. İhtiyati tedbir talebi kabul edildiğinde, tedavi dava süresince kesintiye uğramadan devam edebilir.
      `.trim(),
      seoTitle: 'Bevax Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Bevax (bevasizumab) 400 mg flakon yaklaşık 23.000 TL, 100 mg flakon 6.000-6.500 TL (2026). SGK yalnızca SUT endikasyonlarında ödüyor; ret halinde dava.",
      faq: [
        {
          question: 'Bevax ile Altuzan arasında SGK ödemesi açısından fark var mı?',
          answer:
            'İkisi de aynı etken maddeyi (bevasizumab) içerdiğinden SGK ödeme kuralları etken maddeye ve endikasyona göre belirlenir; marka farkı tek başına ödeme durumunu değiştirmez.',
        },
        {
          question: "Bevax'ı hangi kanser türlerinde SGK karşılıyor?",
          answer:
            "Başta metastatik kolorektal kanserin belirli basamakları ve bazı glioblastoma vakaları olmak üzere, SUT'ta sayılan sınırlı sayıda endikasyonda karşılanmaktadır.",
        },
        {
          question: 'SGK, SUT kapsamındaki bir kullanım için de ödemeyi reddedebilir mi?',
          answer:
            "Usulüne uygun rapor ve reçete olmasına rağmen SGK'nın ret verdiği durumlar uygulamada görülmektedir; bu haller idari işlemin iptali istemiyle dava konusu yapılabilir.",
        },
        {
          question: 'İhtiyati tedbir talebi ne işe yarar?',
          answer:
            'Dava sonuçlanana kadar ilacın SGK tarafından geçici olarak karşılanmasını sağlayarak tedavinin kesintiye uğramasını önler.',
        },
        {
          question: 'Dava açmadan önce mutlaka avukat tutmam gerekir mi?',
          answer:
            'Zorunlu değildir, ancak SUT hükümlerinin teknik niteliği ve sürelerin kaçırılma riski nedeniyle bu alanda deneyimli bir avukattan destek alınması sürecin sağlıklı yürütülmesine katkı sağlar.',
        },
      ],
      merakEdilenler: [
        {
          question: 'Bevax SGK Başvurusu Dilekçesi Nasıl Hazırlanır?',
          answer:
            "Dilekçeye hastalığın türünü ve evresini gösteren patoloji ve epikriz raporları, tedavi basamağını (birinci veya sonraki basamak) belirten onkoloji sağlık kurulu raporu, hastanın daha önce bevasizumab kullanmadığını gösteren tedavi kayıtları ve SGK ret yazısı eklenmelidir.",
        },
        {
          question: 'Bevax Bedeli Nereden Temin Edilir?',
          answer:
            "SUT'ta sayılan endikasyonlarda (belirli basamaklarda metastatik kolorektal kanser, uygun glioblastoma vakaları) Bevax hastane eczaneleri üzerinden SGK protokolüyle karşılanır. Akciğer kanseri gibi SUT kapsamı dışında kalan endikasyonlarda ilaç, dava sürecinde alınacak ihtiyati tedbir kararına kadar özel eczanelerden cepten temin edilmek zorunda kalınabilir.",
        },
        {
          question: 'Bevax İçin Ödenen Bedel Geri Alınabilir mi?',
          answer:
            "Evet. SUT kapsamındaki bir endikasyonda haksız ret nedeniyle cepten ödenen Bevax bedeli, faturalarla açılacak dava yoluyla geri istenebilir; talep 5510 sayılı Kanun'un 97. maddesindeki 5 yıllık zamanaşımına tabidir.",
        },
        {
          question: 'SGK Bevax Talebini Neden Reddeder?',
          answer:
            "En sık ret gerekçesi, ilacın SUT'ta sayılan sınırlı endikasyon listesinin (kolorektal kanser, glioblastoma) dışında -örneğin akciğer, yumurtalık veya serviks kanserinde- reçete edilmesidir. Tedavi basamağının SUT'ta tanımlanan sıraya uymaması da sık görülen bir ret nedenidir.",
        },
        {
          question: 'Bevax Davası Hangi Mahkemede Görülür?',
          answer:
            "SSK veya Bağ-Kur kapsamındaki sigortalılar iş mahkemesinde, 5510 sayılı Kanun'un 4/c maddesi kapsamındaki memur ve memur emeklileri ise idare mahkemesinde dava açar.",
        },
      ],
    },
    en: {
      shortAnswer:
        "Partially. Bevacizumab is covered for the indications listed in the SUT (certain treatment lines of metastatic colorectal cancer and some glioblastoma cases). SGK does not pay for other cancer types or treatment lines; if payment is refused, a lawsuit can be filed.",
      title: 'Does SGK Cover Bevax (Bevacizumab)? Coverage by Indication & Litigation',
      summary:
        'Which indications SGK covers for Bevax (bevacizumab), the legal process when coverage is refused, and current pricing.',
      content: `
**Bevax (bevacizumab)**, which works by suppressing the formation of new blood vessels (angiogenesis) in cancer treatment, is one of the drugs that creates the most confusion in SGK's drug reimbursement practice. This is because the active substance bevacizumab **is covered by SGK for certain cancer types and specific treatment lines, while the same drug is not reimbursed when used for a different indication or treatment line.** This article examines when Bevax is covered, when litigation becomes necessary, and how that process works. A comparable picture applies to [Trodelvy (sacituzumab govitecan)](/en/yayinlar/trodelvy-sgk-karsiliyor-mu), which has not been added to SGK's reimbursement list at all; the two drugs are comparable in terms of coverage that varies by indication.

## What Is Bevax (Bevacizumab) and How Does It Work?

Bevacizumab is an **anti-angiogenic targeted therapy** that slows the growth and spread of cancer cells by blocking the formation of new blood vessels (the VEGF pathway) that a tumour needs for nourishment. Bevax is a biosimilar of this active substance licensed in Turkey in 2021; the reference product containing the same active substance is known on the market under the brand Altuzan. Bevacizumab is mainly used in:

- Metastatic colon and rectal cancer
- Non-small cell lung cancer (in certain combinations)
- Glioblastoma multiforme (a high-grade brain tumour)
- Certain ovarian, cervical, and kidney cancer cases

## Under What Circumstances Does SGK Cover Bevax?

SGK reimburses the active substance bevacizumab **not in every mode of use, but only in indications meeting the specific conditions listed in the Health Implementation Communiqué (SUT)**. For example, it is covered when used:

- In combination with 5-fluorouracil/folinic acid or irinotecan regimens, as **first-line treatment for metastatic colon or rectal cancer**,
- In patients not previously treated with bevacizumab, as **second-line and later** treatment with specific combinations,
- In **glioblastoma** cases meeting specific criteria.

However, when these SUT-defined conditions are exceeded — for example, in a different cancer type, a different treatment line, or prescribed without meeting the required performance/report conditions — SGK may refuse payment. In practice, SGK has been seen to refuse payment particularly in **certain indications such as lung cancer**, prompting patients to seek an interim injunction from the court so that the drug cost is covered without interruption.

For this reason, the question "does SGK cover Bevax?" has no single answer; it depends on **which cancer type, which treatment line, and which combination** it is used with.

## Bevax 100 mg and 400 mg Price 2026 (Bevacizumab)

Bevax is a biosimilar product containing bevacizumab, and its price tracks a similar band to the reference product containing the same active substance. Based on current reference prices, a 100 mg vial costs approximately **6,000-6,500 TL**, and a 400 mg vial approximately **23,000 TL**. Because dosing is calculated based on the patient's weight according to the treatment protocol, the total cost of a cycle varies with the number of vials used. It is advisable to confirm the current, near-exact price with a pharmacy or hospital.

## Legal Process When SGK Refuses Payment

If Bevax is properly prescribed within an indication covered by SUT, SGK's refusal to pay is an unlawful act and can be challenged in court. If the use falls outside SUT's scope, the process takes the form of an "off-label drug case." In both situations, the steps are:

1. **Preparation of a health board report:** An oncology specialist prepares a report showing that the disease type, stage, and treatment line meet the criteria required by SUT (or, where they do not, that the drug is medically necessary).
2. **[Application to TİTCK](/en/ictihat/kanser-ilaci-yetkili-mahkeme) (for off-label use):** If the drug will be used outside the indication defined in SUT, obtaining off-label use approval from the Turkish Medicines and Medical Devices Agency strengthens the process.
3. **Written application to SGK:** Submitted to the Provincial Directorate of SGK together with the report and any TİTCK approval.
4. **Filing a case:** If SGK refuses or remains silent, a case is filed before the labour court or administrative court depending on the patient's insurance status.
5. **Request for an interim injunction:** Requested so that treatment is not interrupted and SGK covers the drug cost while the case is pending.

## Required Documents

- Oncology specialist's report and health board report
- Pathology results and discharge summary
- Documents showing the treatment line used (prior chemotherapy regimens)
- The application made to SGK and any refusal letter
- Drug invoices, if the cost was paid out of pocket

## Duration of Proceedings

SGK cases concerning Bevax can conclude in different timeframes depending on whether the case is based on an indication covered by SUT or an off-label use. Cases based on an unjustified refusal within SUT's scope can proceed relatively quickly, while off-label cases can take **6 to 18 months** due to the expert examination process. If the request for an interim injunction is granted, treatment can continue without interruption while the case is pending.
      `.trim(),
      seoTitle: 'Bevax Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Bevax (bevacizumab) 400 mg vial about TRY 23,000, 100 mg vial TRY 6,000-6,500 (2026). SGK pays only SUT indications; the lawsuit route if refused.",
      faq: [
        {
          question: 'Is there a difference between Bevax and Altuzan in terms of SGK payment?',
          answer:
            "Since both contain the same active substance (bevacizumab), SGK's reimbursement rules are determined by the active substance and indication; the brand alone does not change the coverage outcome.",
        },
        {
          question: 'In which cancer types does SGK cover Bevax?',
          answer:
            'Mainly certain lines of metastatic colorectal cancer treatment and some glioblastoma cases — a limited number of indications listed in SUT.',
        },
        {
          question: 'Can SGK refuse payment even for a use covered by SUT?',
          answer:
            "Cases where SGK refuses payment despite a properly issued report and prescription do occur in practice; these can be challenged in court as an action for annulment of the administrative decision.",
        },
        {
          question: 'What is the purpose of an interim injunction request?',
          answer:
            'It ensures SGK temporarily covers the drug until the case is concluded, preventing an interruption in treatment.',
        },
        {
          question: 'Do I necessarily need a lawyer before filing a case?',
          answer:
            "It is not mandatory, but given the technical nature of SUT's provisions and the risk of missing deadlines, support from an experienced lawyer in this field contributes to a properly conducted process.",
        },
      ],
      merakEdilenler: [
        {
          question: 'How Should a Petition for a Bevax SGK Application Be Prepared?',
          answer:
            'The petition should include pathology and discharge reports showing the type and stage of the disease, an oncology health board report stating the treatment line (first-line or later), treatment records showing the patient has not previously received bevacizumab, and SGK\'s refusal letter.',
        },
        {
          question: 'Where Is the Cost of Bevax Obtained From?',
          answer:
            'For indications listed in SUT (certain lines of metastatic colorectal cancer, eligible glioblastoma cases), Bevax is supplied through hospital pharmacies under SGK\'s protocol. For indications outside SUT\'s scope, such as lung cancer, the drug may need to be purchased out of pocket from a private pharmacy until an interim injunction is obtained through litigation.',
        },
        {
          question: 'Can the Amount Paid for Bevax Be Reclaimed?',
          answer:
            "Yes. Bevax costs paid out of pocket due to an unjustified refusal within a SUT-covered indication can be reclaimed through litigation supported by invoices; the claim is subject to the 5-year limitation period under Article 97 of Law No. 5510.",
        },
        {
          question: 'Why Does SGK Refuse Bevax Requests?',
          answer:
            'The most common ground is prescribing the drug outside the limited list of indications defined in SUT (colorectal cancer, glioblastoma) — for example, in lung, ovarian, or cervical cancer. A treatment line that does not match the sequence defined in SUT is another frequent ground for refusal.',
        },
        {
          question: 'Which Court Hears a Bevax Case?',
          answer:
            'Insured persons under SSK or Bağ-Kur file their case before the labour court, while civil servants and retired civil servants within the scope of Article 4/c of Law No. 5510 file before the administrative court.',
        },
      ],
    },
  },
  {
    slug: 'trodelvy-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'Endikasyon Dışı İlaç', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Trodelvy', en: 'Trodelvy' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-08-27',
    updatedAt: '2026-12-02',
    related: {
      articles: ['bevax-sgk-karsiliyor-mu', 'enhertu-sgk-karsiliyor-mu'],
      ictihat: ['odeme-listesi-disi-ilacta-ihtiyati-tedbir', 'endikasyon-disi-ilac-belgeler'],
    },
    tr: {
      shortAnswer:
        "Hayır. Trodelvy SGK'nın ödeme listesinde yer almadığı için hiçbir endikasyonda karşılanmaz. İlaç bedeli için SGK'ya başvurulup ret üzerine dava açılabilir ve dava sürerken ihtiyati tedbir istenebilir.",
      title: "Trodelvy (Sacituzumab Govitecan) SGK Karşılıyor mu? 2026 Fiyatı ve Dava Süreci",
      summary:
        "Trodelvy'nin SGK tarafından karşılanıp karşılanmadığı, 2026 güncel fiyatı, TİTCK onay süreci ve ilaç bedelinin dava yoluyla geri alınması hakkında kapsamlı rehber.",
      content: `
Meme kanseri ve mesane kanseri tedavisinde son yıllarda öne çıkan **Trodelvy (sacituzumab govitecan)**, Türkiye'de ruhsatlı olmasına rağmen Sosyal Güvenlik Kurumu'nun (SGK) geri ödeme listesinde yer almamaktadır. Bu durum, ilacı kullanmak zorunda kalan hastaların tedavi maliyetinin tamamını kendi imkanlarıyla karşılamasına neden olmakta ve çoğu zaman hukuki sürece başvurulmasını gerektirmektedir. Bu yazıda Trodelvy'nin ne için kullanıldığını, SGK karşılama durumunu, güncel fiyat aralığını ve ilaç bedelinin dava yoluyla geri alınabilmesi için izlenmesi gereken adımları ele alıyoruz. Geri ödeme listesine kısmen dahil olan ancak belirli endikasyonlar dışında yine ret ile karşılaşılabilen [Bevax (bevasizumab)](/tr/yayinlar/bevax-sgk-karsiliyor-mu) ile karşılaştırıldığında, Trodelvy'nin sürecinin baştan itibaren "SUT dışı ilaç" niteliğinde ilerlediği görülür.

## Trodelvy (Sacituzumab Govitecan) Nedir?

Trodelvy, etken maddesi sacituzumab govitecan olan bir **antikor-ilaç konjugatı (ADC)** grubu ilacıdır. Kanser hücrelerinin yüzeyinde sıkça bulunan TROP-2 proteinini hedef alan bir antikor ile kemoterapötik bir ajanı birleştirerek çalışır; bu sayede ilaç doğrudan kanser hücresine yönlenir ve sağlıklı dokulara verilen zarar sınırlandırılmaya çalışılır. Uluslararası kılavuzlarda başlıca şu durumlarda kullanılmaktadır:

- Önceki tedavilere yanıt vermeyen **üçlü negatif meme kanseri (metastatik TNBC)**
- İleri evre veya metastatik **ürotelyal (mesane ve idrar yolları) kanser**

Standart kemoterapi seçenekleri tükenmiş, hormon reseptörü ve HER2 açısından negatif olan agresif meme kanseri vakalarında Trodelvy, sınırlı tedavi seçenekleri arasında yer almaktadır.

## Trodelvy'nin SGK Karşılama Durumu

Trodelvy, Türkiye İlaç ve Tıbbi Cihaz Kurumu (TİTCK) nezdinde ruhsatlı bir ilaç olsa da, SGK'nın **"Bedeli Ödenecek İlaçlar Listesi" (EK-4/A)** kapsamına henüz alınmamıştır. Sağlık Uygulama Tebliği'nde (SUT) yer almayan ilaçların bedeli, hastanın kullandığı endikasyondan bağımsız olarak SGK tarafından ödenmemektedir. Bu nedenle:

- Trodelvy, bugün itibarıyla **hiçbir endikasyonda** SGK tarafından doğrudan karşılanmamaktadır.
- İlaç, çoğunlukla **yurt dışından temin edilen bir ilaç** statüsündedir ve reçete edilen hastalar bedeli önce kendi imkanlarıyla ödemek durumunda kalmaktadır.
- Reçete eden onkoloji uzmanının, ilacın hastanın tedavisi için tıbben zorunlu olduğunu belgeleyen bir sağlık kurulu raporu düzenlemesi, sonraki hukuki süreç açısından önem taşımaktadır.

## Trodelvy 180 mg Fiyatı 2026 (Sacituzumab Govitecan)

Trodelvy, ithal bir ilaç olduğu için fiyatı döviz kuruna bağlı olarak değişkenlik göstermektedir ve piyasada tek bir sabit liste fiyatı bulunmamaktadır. Uluslararası kaynaklara göre 180 mg'lık bir flakonun maliyeti yaklaşık **1.100-1.200 ABD Doları** bandındadır; tedavi protokolüne göre bir kürde birden fazla flakon kullanılabildiğinden, aylık tedavi maliyeti yüz binlerce TL'yi bulabilmektedir. Güncel ve kesin fiyat bilgisi için ilacı temin eden eczane veya hastane ile doğrudan teyit yapılması önerilir; bu tür ithal ürünlerde fiyatlar kur hareketlerine bağlı olarak sık aralıklarla değişebilmektedir.

## SGK Karşılamadığında İzlenecek Hukuki Yol

Trodelvy bedelini SGK'dan talep edebilmek veya daha önce cepten ödenen tutarları geri alabilmek için genel olarak şu aşamalar izlenir:

### 1. TİTCK'ya Endikasyon Dışı / Yurt Dışı İlaç Kullanım Başvurusu

Tedaviyi yürüten onkolog tarafından, ilacın hastanın tedavisi için zorunlu olduğunu, alternatifinin bulunmadığını ve bilimsel yayınlarla desteklendiğini gösteren bir başvuru Türkiye İlaç ve Tıbbi Cihaz Kurumu'na yapılır. Bu onay, sonradan açılacak davada en önemli dayanaklardan biridir; onay verilmemesi tek başına davanın reddi anlamına gelmez, ancak dosyayı zayıflatabilir.

### 2. SGK'ya Yazılı Başvuru

TİTCK onayı ile birlikte doktor raporu, reçete ve varsa ödeme belgeleri eklenerek SGK İl Müdürlüğü'ne yazılı başvuru yapılır. SGK, EK-4/A listesinde yer almayan ilaçlar için başvuruları büyük çoğunlukla reddetmekte veya süresi içinde yanıt vermemektedir (zımni ret).

### 3. Dava Açılması

SGK'nın ret cevabı ya da zımni reddin ardından, hastanın sosyal güvencesine göre **iş mahkemesi** veya **idare mahkemesi**nde dava açılır:

- SSK/Bağ-Kur kapsamındaki sigortalılar: İş mahkemesi
- Memur ve memur emeklileri (5510 sayılı Kanun'un 4/c maddesi kapsamı dışında kalanlar): İdare mahkemesi

### 4. İhtiyati Tedbir Talebi

Dava dilekçesinde, yargılama sürerken ilacın SGK tarafından geçici olarak karşılanması için **[ihtiyati tedbir](/tr/ictihat/odeme-listesi-disi-ilacta-ihtiyati-tedbir)** talep edilir. Mahkeme, ilacın hayati önem taşıdığı ve muadilinin bulunmadığı yönünde belge sunulması halinde bu talebi değerlendirir. Tedbir kararı verilmesi durumunda, dava sonuçlanana kadar ilaç bedelsiz olarak temin edilebilir.

### 5. Bilirkişi İncelemesi ve Karar

Mahkeme, dosyayı genellikle üniversitelerin tıbbi onkoloji birimlerinden bilirkişilere göndererek ilacın hastalık için zorunlu olup olmadığını değerlendirir. Bilirkişi raporunun olumlu olması halinde, SGK ilacın bedelini ödemekle yükümlü kılınabilir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Onkoloji uzmanı raporu | İlacın hayati önem taşıdığını ve alternatifinin bulunmadığını belgeler |
| Patoloji ve epikriz raporları | Hastalığın türünü ve evresini gösterir |
| TİTCK başvuru/onay belgesi | Endikasyon dışı veya yurt dışı ilaç kullanım sürecine dair belge |
| SGK ret yazısı veya başvuru kaydı | Dava şartı olan ön başvurunun ispatı |
| Fatura ve ödeme dekontları | İlaç cepten alındıysa geri ödeme talebinin dayanağı |

## Dava Süresi ve Zamanaşımı

SGK'ya karşı açılan ilaç davaları uygulamada ortalama **6 ay ile 18 ay** arasında sonuçlanmaktadır; bu süre mahkemenin iş yoğunluğuna ve bilirkişi sürecine göre değişebilir. İlaç bedelinin geri alınmasına ilişkin taleplerde, 5510 sayılı Kanun'un 97. maddesi uyarınca **5 yıllık zamanaşımı** söz konusudur ve süre, ödemenin yapıldığı veya SGK'nın ödemeyi reddettiği tarihten itibaren işlemeye başlar.
      `.trim(),
      seoTitle: 'Trodelvy Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Trodelvy (sasituzumab govitekan) 180 mg flakon fiyatı yaklaşık 1.100-1.200 ABD Doları (2026). SGK ödemiyor; ilaç bedeli için dava yolu ve tedbir.",
      faq: [
        {
          question: "Trodelvy'yi SGK hiç karşılamıyor mu?",
          answer:
            "Güncel Sağlık Uygulama Tebliği'ne göre Trodelvy hiçbir endikasyonda SGK'nın geri ödeme listesinde yer almamaktadır; bu nedenle bedeli hasta tarafından ödenmekte veya dava yoluyla talep edilmektedir.",
        },
        {
          question: "Trodelvy davası açmadan önce SGK'ya başvuru şart mı?",
          answer:
            'Evet. Dava açılabilmesi için önce SGK\'ya yazılı başvuru yapılmış ve bu başvurunun reddedilmiş veya süresi içinde cevaplanmamış olması gerekir.',
        },
        {
          question: 'Dava sürerken ilacı nasıl temin edebilirim?',
          answer:
            'Mahkemeden ihtiyati tedbir kararı alınması halinde, dava sonuçlanıncaya kadar ilaç bedeli SGK tarafından karşılanabilir.',
        },
        {
          question: 'TİTCK onayı alınmadan dava açılabilir mi?',
          answer:
            'Onay alınması süreci güçlendirse de mutlak bir şart değildir; onay verilmemiş olsa dahi ilacın bilimsel etkinliği ve hastaya özgü zorunluluğu ispatlanarak dava açılabilir.',
        },
        {
          question: 'İlacı kendi imkanlarımla aldıysam parasını geri alabilir miyim?',
          answer:
            "Fatura ve tıbbi belgelerle birlikte SGK'ya başvuru yapıp ret cevabı aldıktan sonra, ödenen bedelin iadesi için dava açılabilir.",
        },
      ],
      merakEdilenler: [
        {
          question: 'Trodelvy SGK Başvurusu Dilekçesi Nasıl Hazırlanır?',
          answer:
            "Dilekçeye TİTCK'ya yapılan endikasyon dışı/yurt dışı ilaç kullanım başvurusu ve varsa onayı, onkoloji uzmanının ilacın hastanın tedavisi için zorunlu ve alternatifsiz olduğunu belirten raporu, reçete, SGK'ya yapılan ön başvuru ile alınan ret veya zımni ret yazısı ve ihtiyati tedbir talebi eklenmelidir.",
        },
        {
          question: 'Trodelvy Bedeli Nereden Temin Edilir?',
          answer:
            "Trodelvy SUT'un EK-4/A listesinde yer almadığından hastane eczaneleri üzerinden standart reçeteyle temin edilemez; ilaç genellikle yurt dışından ithal edilerek özel eczaneler veya TİTCK'nın yurt dışı ilaç temin mekanizması aracılığıyla hastaya ulaştırılır.",
        },
        {
          question: 'Trodelvy İçin Ödenen Bedel Geri Alınabilir mi?',
          answer:
            "Evet. İlaç bedeli önce hasta tarafından karşılanmışsa, faturalar ve tıbbi belgelerle SGK'ya başvurup ret cevabı alındıktan sonra bedelin iadesi için dava açılabilir; 5510 sayılı Kanun'un 97. maddesi uyarınca bu talep 5 yıllık zamanaşımına tabidir.",
        },
        {
          question: 'SGK Trodelvy Talebini Neden Reddeder?',
          answer:
            "Trodelvy'nin SUT'un Bedeli Ödenecek İlaçlar Listesi'nde (EK-4/A) hiç yer almaması, tek başına ve neredeyse her başvuruda karşılaşılan ret gerekçesidir. TİTCK onayının bulunmaması ise ret kararını değiştirmese de sonraki davada dosyayı zayıflatabilir.",
        },
        {
          question: 'Trodelvy Davası Hangi Mahkemede Görülür?',
          answer:
            "SSK veya Bağ-Kur kapsamındaki sigortalılar iş mahkemesinde, 5510 sayılı Kanun'un 4/c maddesi kapsamındaki memur ve memur emeklileri ise idare mahkemesinde dava açar.",
        },
      ],
    },
    en: {
      shortAnswer:
        "No. Trodelvy is not on SGK's reimbursement list, so it is not covered for any indication. A claim for the cost of the drug can be made to SGK and, if it is refused, a lawsuit can be filed and an interim injunction requested while the case is pending.",
      title: 'Does SGK Cover Trodelvy (Sacituzumab Govitecan)? 2026 Price & Litigation',
      summary:
        'Whether SGK covers Trodelvy, its current 2026 price, the TİTCK approval process, and reclaiming the drug cost through litigation.',
      content: `
**Trodelvy (sacituzumab govitecan)**, which has come to the fore in recent years in the treatment of breast and bladder cancer, is licensed in Turkey but is not on the Social Security Institution's (SGK) reimbursement list. As a result, patients who must use the drug end up paying the full cost of treatment themselves and are often forced to pursue legal action. This article covers what Trodelvy is used for, its SGK coverage status, the current price range, and the steps required to reclaim the drug cost through litigation. Compared with [Bevax (bevacizumab)](/en/yayinlar/bevax-sgk-karsiliyor-mu), which is partially included in the reimbursement list but can still be refused outside certain indications, Trodelvy's process proceeds from the outset as a case involving a drug entirely outside SUT.

## What Is Trodelvy (Sacituzumab Govitecan)?

Trodelvy is a drug in the **antibody-drug conjugate (ADC)** class whose active substance is sacituzumab govitecan. It works by combining an antibody that targets the TROP-2 protein, frequently found on the surface of cancer cells, with a chemotherapeutic agent; this directs the drug straight to the cancer cell and aims to limit damage to healthy tissue. International guidelines list its main uses as:

- **Triple-negative breast cancer (metastatic TNBC)** that has not responded to prior treatments
- Advanced or metastatic **urothelial (bladder and urinary tract) cancer**

In aggressive breast cancer cases that are negative for hormone receptors and HER2, where standard chemotherapy options have been exhausted, Trodelvy is among the limited treatment options available.

## Trodelvy's SGK Coverage Status

Although Trodelvy is licensed by the Turkish Medicines and Medical Devices Agency (TİTCK), it has not yet been added to SGK's **"Reimbursable Drugs List" (Annex 4/A)**. The cost of drugs not listed in the Health Implementation Communiqué (SUT) is not paid by SGK regardless of the patient's indication. As a result:

- As of today, Trodelvy is **not directly covered by SGK for any indication**.
- The drug is largely treated as one **procured from abroad**, and prescribed patients must initially cover the cost themselves.
- It is important for subsequent legal proceedings that the prescribing oncologist issues a health board report documenting that the drug is medically necessary for the patient's treatment.

## Trodelvy 180 mg Price 2026 (Sacituzumab Govitecan)

As an imported drug, Trodelvy's price fluctuates with the exchange rate and there is no single fixed list price on the market. According to international sources, a 180 mg vial costs approximately **1,100-1,200 USD**; since more than one vial may be used per cycle depending on the treatment protocol, the monthly treatment cost can reach hundreds of thousands of TL. It is advisable to confirm the current, exact price directly with the pharmacy or hospital supplying the drug, as prices for such imported products can change frequently with currency movements.

## Legal Route When SGK Does Not Cover the Drug

To claim the cost of Trodelvy from SGK, or to reclaim amounts previously paid out of pocket, the following stages are generally followed:

### 1. Application to TİTCK for Off-Label / Foreign Drug Use

The treating oncologist submits an application to the Turkish Medicines and Medical Devices Agency showing that the drug is necessary for the patient's treatment, that no alternative exists, and that it is supported by scientific literature. This approval is one of the most important grounds in the case to be filed later; its absence does not by itself mean the case will be dismissed, but it can weaken the file.

### 2. Written Application to SGK

A written application is made to the Provincial Directorate of SGK, together with the TİTCK approval, physician's report, prescription, and any payment documents. SGK largely refuses applications for drugs not on the Annex 4/A list, or fails to respond within the statutory period (implied refusal).

### 3. Filing a Case

Following SGK's refusal or implied refusal, a case is filed before the **labour court** or **administrative court** depending on the patient's social security status:

- Insured persons under SSK/Bağ-Kur: labour court
- Civil servants and retired civil servants (those outside the scope of Article 4/c of Law No. 5510): administrative court

### 4. Request for an Interim Injunction

The statement of claim requests an **[interim injunction](/en/ictihat/odeme-listesi-disi-ilacta-ihtiyati-tedbir)** so that SGK temporarily covers the drug while the litigation is pending. The court considers this request if documents are submitted showing that the drug is of vital importance and that no alternative exists. If the injunction is granted, the drug can be obtained free of charge until the case concludes.

### 5. Expert Examination and Decision

The court typically refers the file to experts from university medical oncology departments to assess whether the drug is necessary for the disease. If the expert report is favourable, SGK may be ordered to pay for the drug.

## Required Documents

| Document | Description |
|---|---|
| Oncology specialist's report | Documents that the drug is vitally important and that no alternative exists |
| Pathology and discharge reports | Show the type and stage of the disease |
| TİTCK application/approval document | Relates to the off-label or foreign drug use process |
| SGK refusal letter or application record | Proof of the pre-litigation application required for the case |
| Invoices and payment receipts | Basis for a reimbursement claim if the drug was purchased out of pocket |

## Duration of Proceedings and Limitation Period

Drug cases filed against SGK generally conclude within an average of **6 to 18 months** in practice; this period can vary depending on the court's workload and the expert examination process. For claims to reclaim the drug cost, a **5-year limitation period** applies under Article 97 of Law No. 5510, running from the date payment was made or SGK refused payment.
      `.trim(),
      seoTitle: 'Trodelvy Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Trodelvy (sacituzumab govitecan) 180 mg vial price: about USD 1,100-1,200 (2026). SGK does not cover it; the lawsuit route and interim injunction.",
      faq: [
        {
          question: "Does SGK not cover Trodelvy at all?",
          answer:
            'Under the current Health Implementation Communiqué, Trodelvy is not on SGK\'s reimbursement list for any indication; as a result its cost is paid by the patient or claimed through litigation.',
        },
        {
          question: 'Is an application to SGK required before filing a Trodelvy case?',
          answer:
            'Yes. A case can only be filed after a written application has been made to SGK and that application has been refused or has gone unanswered within the statutory period.',
        },
        {
          question: 'How can I obtain the drug while the case is ongoing?',
          answer:
            'If the court grants an interim injunction, the drug cost can be covered by SGK until the case is concluded.',
        },
        {
          question: 'Can a case be filed without TİTCK approval?',
          answer:
            "While obtaining approval strengthens the process, it is not an absolute requirement; a case can be filed even without approval by proving the drug's scientific efficacy and the patient's specific need.",
        },
        {
          question: 'Can I get a refund if I purchased the drug myself?',
          answer:
            'Yes — after applying to SGK with invoices and medical documents and receiving a refusal, a case can be filed to reclaim the amount paid.',
        },
      ],
      merakEdilenler: [
        {
          question: 'How Should a Petition for a Trodelvy SGK Application Be Prepared?',
          answer:
            "The petition should include the application to TİTCK for off-label/foreign drug use and any approval obtained, the oncology specialist's report stating that the drug is necessary for the patient's treatment and that no alternative exists, the prescription, SGK's written pre-litigation application and its refusal or implied refusal, and a request for an interim injunction.",
        },
        {
          question: 'Where Is the Cost of Trodelvy Obtained From?',
          answer:
            "Since Trodelvy is not on SUT's Annex 4/A list, it cannot be obtained through a standard hospital-pharmacy prescription; the drug is generally imported and supplied to the patient through specialised pharmacies or TİTCK's foreign drug procurement mechanism.",
        },
        {
          question: 'Can the Amount Paid for Trodelvy Be Reclaimed?',
          answer:
            'Yes. If the drug cost was initially paid by the patient, a case can be filed to reclaim it after applying to SGK with invoices and medical documents and receiving a refusal; under Article 97 of Law No. 5510, this claim is subject to a 5-year limitation period.',
        },
        {
          question: 'Why Does SGK Refuse Trodelvy Requests?',
          answer:
            "Trodelvy's absence from SUT's Reimbursable Drugs List (Annex 4/A) is, by itself, the ground cited in nearly every refusal. The lack of TİTCK approval does not change the refusal but can weaken the subsequent case file.",
        },
        {
          question: 'Which Court Hears a Trodelvy Case?',
          answer:
            'Insured persons under SSK or Bağ-Kur file their case before the labour court, while civil servants and retired civil servants within the scope of Article 4/c of Law No. 5510 file before the administrative court.',
        },
      ],
    },
  },
  {
    slug: 'prexet-sgk-karsiliyor-mu',
    categories: ['SGK İlaç Davası', 'Akıllı Kanser İlaçları', 'İhtiyati Tedbir'],
    featured: false,
    drugName: { tr: 'Prexet', en: 'Prexet' },
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2026-08-29',
    updatedAt: '2026-12-02',
    related: {
      articles: ['perjeta-sgk-karsiliyor-mu', 'enhertu-sgk-karsiliyor-mu'],
      ictihat: ['kanser-ilaci-odeme-olcutleri', 'kanser-ilaci-yetkili-mahkeme'],
    },
    tr: {
      shortAnswer:
        "Evet, genel olarak. Pemetreksed etken maddeli Prexet, mezotelyoma ve yassı hücreli olmayan küçük hücreli dışı akciğer kanserinde SUT koşullarıyla karşılanır. Uyuşmazlıklar çoğunlukla eksik sağlık kurulu raporundan veya SUT dışı kombinasyon ve basamak kullanımından çıkar.",
      title: 'Prexet (Pemetreksed Disodyum) SGK Karşılıyor mu? Ret ve Gecikme Durumunda Yapılacaklar',
      summary:
        "Prexet'in (pemetreksed disodyum) SGK tarafından genel karşılanma durumu, ret veya gecikme yaşandığında izlenecek hukuki yol, gerekli belgeler ve 2026 fiyatı.",
      content: `
Bu listedeki diğer birçok akıllı ilaçtan farklı olarak **Prexet (pemetreksed disodyum)**, SGK'nın Bedeli Ödenecek İlaçlar Listesi'nde (EK-4/A) yer alan ve onaylı endikasyonlarında **genel kural olarak SGK tarafından karşılanan** bir kemoterapi ilacıdır. Bu nedenle Prexet'e ilişkin hukuki uyuşmazlıklar, ilacın "hiç karşılanmaması"ndan değil; sağlık kurulu raporunun usulüne uygun düzenlenmemesi, SUT'ta aranan kombinasyon/basamak şartlarının dışında reçete edilmesi veya SGK'nın belirli bir talebi (ek siklus, doz artışı, farklı hat kullanımı gibi) reddetmesinden kaynaklanmaktadır.

## Prexet (Pemetreksed Disodyum) Nedir?

Pemetreksed, hücre bölünmesi için gerekli folat metabolizmasını bloke ederek etki eden bir **antimetabolit kemoterapi ilacı**dır. Prexet, bu etken maddenin jenerik bir formülasyonudur. Başlıca kullanım alanları:

- **Malign plevral mezotelyoma** (akciğer zarı kanseri), sisplatin ile kombine
- **Nonskuamöz küçük hücreli dışı akciğer kanseri (NSCLC)**, birinci basamak tedavide platin bazlı kemoterapi ile kombine veya idame tedavisinde tek başına

## SGK Prexet'i Genel Olarak Karşılıyor mu?

Evet. Pemetreksed etken maddeli ürünler (Prexet dahil), SUT'un ilgili maddelerinde tanımlanan endikasyon ve kombinasyon şartları sağlandığında **SGK tarafından ödenmektedir**. Uygulamada bu genel kuralın istisnası, aşağıdaki durumlarda ortaya çıkan ret veya gecikmelerdir:

- **Sağlık kurulu raporunun eksik veya SUT'ta aranan ifadeleri (histolojik tip, evre, performans skoru gibi) içermeyecek şekilde düzenlenmesi**,
- İlacın **SUT'ta tanımlanan kombinasyon veya basamak dışında** (örneğin öngörülmeyen bir ilaçla birlikte veya farklı bir tedavi hattında) reçete edilmesi,
- **İdame tedavisinde** öngörülenden farklı bir uygulama sıklığı veya süresi talep edilmesi,
- Reçete edilen doz ile SUT'ta esas alınan doz hesaplama kriterleri arasında farklılık bulunması.

Bu gibi durumlarda SGK, ödemeyi kısmen veya tamamen reddedebilmekte ya da inceleme sürecini uzatarak fiilen gecikmeye yol açabilmektedir.

## Prexet 100 mg ve 500 mg Fiyatı 2026 (Pemetreksed Disodyum)

Güncel verilere göre Prexet 100 mg flakonun fiyatı yaklaşık **6.750 TL**, 500 mg flakonun fiyatı ise yaklaşık **33.250 TL** seviyesindedir. Doz, hastanın vücut yüzey alanına göre hesaplandığından toplam kür maliyeti kullanılan flakon kombinasyonuna göre değişmektedir. SUT şartlarına uygun kullanımda bu bedelin SGK tarafından karşılanması esastır.

## SGK Ret Verdiğinde veya Geciktirdiğinde İzlenecek Yol

Prexet onaylı endikasyonda ve SUT şartlarına uygun reçete edildiği halde SGK ödemeyi reddediyorsa, bu işlem hukuka aykırıdır ve doğrudan **idari işlemin iptali** istemiyle dava konusu yapılabilir. Süreç genel hatlarıyla şöyle işler:

1. **[Raporun gözden geçirilmesi](/tr/ictihat/kanser-ilaci-odeme-olcutleri) ve gerekirse yenilenmesi:** Ret genellikle raporun SUT'ta aranan ayrıntıları (histoloji, performans skoru, tedavi basamağı) içermemesinden kaynaklanıyorsa, öncelikle eksiksiz bir sağlık kurulu raporu ile yeniden başvuru yapılması önerilir.
2. **SGK'ya yazılı itiraz/başvuru:** Ret kararına karşı SGK İl Müdürlüğü'ne yazılı olarak itiraz edilir; rapor, patoloji sonucu ve tedavi geçmişi eklenir.
3. **İdari başvurunun reddi halinde dava açılması:** Sigortalılık statüsüne göre iş mahkemesi veya idare mahkemesinde, ret işleminin iptali ve ilaç bedelinin karşılanması talebiyle dava açılır.
4. **İhtiyati tedbir talebi:** Tedavinin süreklilik gerektirmesi nedeniyle, dava süresince ilacın kesintisiz temini için ihtiyati tedbir istenebilir.
5. **Bilirkişi incelemesi:** Mahkeme, reçetelenen tedavinin SUT kriterlerine ve tıbbi zorunluluğa uygunluğunu bilirkişiye değerlendirtir.

Eğer uyuşmazlık SUT'ta hiç tanımlanmayan bir kullanım biçimine (gerçek anlamda endikasyon dışı kullanıma) dayanıyorsa, sürece ayrıca TİTCK'dan endikasyon dışı kullanım onayı başvurusu eklenir.

## Gerekli Belgeler

| Belge | Açıklama |
|---|---|
| Sağlık kurulu raporu | Histolojik tip, evre, performans skoru ve tedavi basamağını içermelidir |
| Patoloji ve epikriz raporları | Tanının ve tedavi geçmişinin ispatı |
| SGK ret/itiraz yazışmaları | Dava şartı olan ön başvurunun ispatı |
| TİTCK başvurusu (varsa) | Gerçek endikasyon dışı kullanım söz konusuysa gereklidir |
| Faturalar | İlaç bedeli cepten ödendiyse geri ödeme talebinin dayanağı |

## Dava Süresi

SUT kapsamındaki bir hakkın haksız reddine dayanan davalar, konunun teknik olarak daha sınırlı olması nedeniyle görece daha kısa sürede sonuçlanabilirken, gerçek anlamda endikasyon dışı kullanım iddiası içeren dosyalarda bilirkişi süreci nedeniyle **6-18 ay** arası bir süre söz konusu olabilir.
      `.trim(),
      seoTitle: 'Prexet Fiyatı 2026 ve SGK Karşılıyor mu? | VGS Hukuk',
      seoDescription:
        "Prexet (pemetreksed disodyum) 500 mg flakon yaklaşık 33.250 TL, 100 mg 6.750 TL (2026). SGK SUT koşullarıyla ödüyor; ret veya gecikmede dava yolu.",
      faq: [
        {
          question: "Prexet'i SGK genel olarak karşılıyor mu?",
          answer:
            "Evet, pemetreksed etken maddeli ürünler SUT'ta tanımlı endikasyonlarda (mezotelyoma, nonskuamöz NSCLC) genel kural olarak SGK tarafından karşılanmaktadır.",
        },
        {
          question: 'SGK, karşıladığı bir ilaç için neden ödeme reddedebilir?',
          answer:
            "Genellikle sağlık kurulu raporunun SUT'ta aranan ayrıntıları içermemesi veya reçetenin tanımlı kombinasyon/basamak dışında olması ret nedenidir.",
        },
        {
          question: 'Rapor eksikse ne yapmalıyım?',
          answer:
            "Öncelikle SUT'ta aranan kriterleri (histoloji, evre, performans skoru) eksiksiz içeren yeni bir sağlık kurulu raporuyla başvurulması, dava açmadan sorunu çözebilir.",
        },
        {
          question: 'SGK ret kararına karşı hangi mahkemede dava açılır?',
          answer: 'Sigortalılık statüsüne göre iş mahkemesi veya idare mahkemesinde dava açılır.',
        },
        {
          question: 'Dava sürerken tedaviye ara vermek zorunda mıyım?',
          answer:
            'Hayır; mahkemeden alınacak ihtiyati tedbir kararıyla dava süresince ilacın kesintisiz teminine devam edilebilir.',
        },
      ],
      merakEdilenler: [
        {
          question: 'Prexet SGK Başvurusu Dilekçesi Nasıl Hazırlanır?',
          answer:
            "Dilekçeye histolojik tip, evre ve performans skorunu içeren sağlık kurulu raporu, patoloji ve epikriz raporları, SGK ile yapılan ret/itiraz yazışmaları ve gerçek anlamda endikasyon dışı kullanım söz konusuysa TİTCK başvurusu eklenmelidir.",
        },
        {
          question: 'Prexet Bedeli Nereden Temin Edilir?',
          answer:
            "Prexet SUT'un EK-4/A listesinde yer aldığından, onaylı endikasyonda ve eksiksiz raporla reçete edildiğinde hastane eczaneleri üzerinden SGK protokolüyle doğrudan karşılanır. Ret veya gecikme yaşanan durumlarda ilaç, itiraz/dava süreci boyunca özel eczanelerden cepten temin edilmek zorunda kalınabilir.",
        },
        {
          question: 'Prexet İçin Ödenen Bedel Geri Alınabilir mi?',
          answer:
            "Evet. Rapor eksikliği veya usule aykırı ret nedeniyle cepten ödenen Prexet bedeli, faturalarla açılacak dava yoluyla geri istenebilir; talep 5510 sayılı Kanun'un 97. maddesindeki 5 yıllık zamanaşımına tabidir.",
        },
        {
          question: 'SGK Prexet Talebini Neden Reddeder?',
          answer:
            "En sık ret gerekçeleri; sağlık kurulu raporunun histolojik tip, evre veya performans skoru gibi SUT'ta aranan ayrıntıları içermemesi, ilacın tanımlı kombinasyon veya tedavi basamağı dışında reçete edilmesi ve idame tedavide öngörülenden farklı bir sıklık veya doz talep edilmesidir.",
        },
        {
          question: 'Prexet Davası Hangi Mahkemede Görülür?',
          answer:
            "SSK veya Bağ-Kur kapsamındaki sigortalılar iş mahkemesinde, 5510 sayılı Kanun'un 4/c maddesi kapsamındaki memur ve memur emeklileri ise idare mahkemesinde dava açar.",
        },
      ],
    },
    en: {
      shortAnswer:
        "Yes, in general. Prexet, whose active ingredient is pemetrexed, is covered under the SUT conditions for mesothelioma and non-squamous non-small cell lung cancer. Disputes mostly arise from an incomplete medical board report or from combinations and treatment lines outside the SUT.",
      title: 'Does SGK Cover Prexet (Pemetrexed Disodium)? Refusal & Delay Remedies',
      summary:
        "Prexet's (pemetrexed disodium) general SGK coverage status, the legal route in case of refusal or delay, required documents, and the 2026 price.",
      content: `
Unlike many other targeted drugs on this list, **Prexet (pemetrexed disodium)** is a chemotherapy drug listed on SGK's Reimbursable Drugs List (Annex 4/A) and, within its approved indications, is **covered by SGK as a general rule**. For this reason, legal disputes concerning Prexet do not arise from the drug being "never covered," but from a health board report not being properly prepared, the drug being prescribed outside the combination/treatment-line conditions required by SUT, or SGK refusing a specific request (such as an additional cycle, dose increase, or a different treatment line).

## What Is Prexet (Pemetrexed Disodium)?

Pemetrexed is an **antimetabolite chemotherapy drug** that works by blocking the folate metabolism required for cell division. Prexet is a generic formulation of this active substance. Its main uses are:

- **Malignant pleural mesothelioma** (cancer of the lung lining), combined with cisplatin
- **Non-squamous non-small cell lung cancer (NSCLC)**, combined with platinum-based chemotherapy as first-line treatment, or alone as maintenance therapy

## Does SGK Generally Cover Prexet?

Yes. Products containing pemetrexed (including Prexet) are **paid for by SGK** when the indication and combination conditions defined in the relevant provisions of SUT are met. In practice, the exception to this general rule arises from refusals or delays in the following situations:

- **The health board report is incomplete or does not contain the details required by SUT** (such as histological type, stage, or performance score),
- The drug is prescribed **outside the combination or treatment line defined in SUT** (for example, together with a drug not foreseen, or at a different treatment line),
- A different frequency or duration of administration than foreseen is requested **for maintenance treatment**,
- There is a discrepancy between the prescribed dose and the dose-calculation criteria used as a basis in SUT.

In such cases, SGK may partially or fully refuse payment, or effectively cause a delay by prolonging the review process.

## Prexet 100 mg and 500 mg Price 2026 (Pemetrexed Disodium)

Based on current data, a 100 mg vial of Prexet costs approximately **6,750 TL**, and a 500 mg vial approximately **33,250 TL**. Since dosing is calculated based on the patient's body surface area, the total cost of a cycle varies with the vial combination used. When used in accordance with SUT conditions, this cost is, in principle, covered by SGK.

## Route to Follow When SGK Refuses or Delays Payment

If Prexet is prescribed within an approved indication and in accordance with SUT conditions yet SGK refuses payment, this act is unlawful and can be directly challenged in court by seeking **annulment of the administrative decision**. The process generally works as follows:

1. **[Reviewing the report](/en/ictihat/kanser-ilaci-odeme-olcutleri) and renewing it if necessary:** If the refusal generally stems from the report lacking the details required by SUT (histology, performance score, treatment line), it is advisable to first reapply with a complete health board report.
2. **Written objection/application to SGK:** A written objection to the refusal is filed with the Provincial Directorate of SGK, accompanied by the report, pathology results, and treatment history.
3. **Filing a case if the administrative application is refused:** Depending on the patient's insurance status, a case is filed before the labour court or administrative court, seeking annulment of the refusal and coverage of the drug cost.
4. **Request for an interim injunction:** Because the treatment requires continuity, an interim injunction may be sought so that the drug is supplied without interruption while the case is pending.
5. **Expert examination:** The court has experts assess whether the prescribed treatment complies with SUT's criteria and medical necessity.

If the dispute is based on a mode of use not defined in SUT at all (genuine off-label use), an application to TİTCK for off-label use approval is additionally added to the process.

## Required Documents

| Document | Description |
|---|---|
| Health board report | Must include histological type, stage, performance score, and treatment line |
| Pathology and discharge reports | Proof of diagnosis and treatment history |
| SGK refusal/objection correspondence | Proof of the pre-litigation application required for the case |
| TİTCK application (if any) | Required if genuine off-label use is involved |
| Invoices | Basis for a reimbursement claim if the drug cost was paid out of pocket |

## Duration of Proceedings

Cases based on an unjustified refusal of a right covered by SUT can conclude relatively quickly, as the matter is technically more limited, while files genuinely alleging off-label use can take **6 to 18 months** due to the expert examination process.
      `.trim(),
      seoTitle: 'Prexet Price 2026 and SGK Coverage | VGS Law',
      seoDescription:
        "Prexet (pemetrexed disodium) 500 mg vial about TRY 33,250, 100 mg TRY 6,750 (2026). SGK pays under SUT conditions; the lawsuit route if refused or delayed.",
      faq: [
        {
          question: 'Does SGK generally cover Prexet?',
          answer:
            'Yes, products containing pemetrexed are, as a general rule, covered by SGK within the indications defined in SUT (mesothelioma, non-squamous NSCLC).',
        },
        {
          question: 'Why would SGK refuse payment for a drug it otherwise covers?',
          answer:
            "The refusal is usually because the health board report lacks the details required by SUT, or because the prescription falls outside the defined combination/treatment line.",
        },
        {
          question: 'What should I do if the report is incomplete?',
          answer:
            'Reapplying with a new health board report that fully includes the criteria required by SUT (histology, stage, performance score) can resolve the issue without litigation.',
        },
        {
          question: "Which court hears a case against SGK's refusal?",
          answer: 'A case is filed before the labour court or the administrative court, depending on the patient\'s insurance status.',
        },
        {
          question: 'Do I have to interrupt treatment while the case is ongoing?',
          answer:
            'No; a court-ordered interim injunction allows uninterrupted supply of the drug to continue while the case is pending.',
        },
      ],
      merakEdilenler: [
        {
          question: 'How Should a Petition for a Prexet SGK Application Be Prepared?',
          answer:
            'The petition should include a health board report stating the histological type, stage, and performance score, pathology and discharge reports, the refusal/objection correspondence with SGK, and, if genuine off-label use is involved, the TİTCK application.',
        },
        {
          question: 'Where Is the Cost of Prexet Obtained From?',
          answer:
            "Since Prexet is listed in SUT's Annex 4/A, it is supplied directly through hospital pharmacies under SGK's protocol when prescribed within the approved indication and supported by a complete report. In cases of refusal or delay, the drug may need to be purchased out of pocket from a private pharmacy during the objection/litigation process.",
        },
        {
          question: 'Can the Amount Paid for Prexet Be Reclaimed?',
          answer:
            "Yes. Prexet costs paid out of pocket due to an incomplete report or an unlawful refusal can be reclaimed through litigation supported by invoices; the claim is subject to the 5-year limitation period under Article 97 of Law No. 5510.",
        },
        {
          question: 'Why Does SGK Refuse Prexet Requests?',
          answer:
            'The most common grounds are a health board report that omits details required by SUT such as histological type, stage, or performance score; a prescription outside the defined combination or treatment line; and a request for a different frequency or dose during maintenance treatment than what is foreseen.',
        },
        {
          question: 'Which Court Hears a Prexet Case?',
          answer:
            'Insured persons under SSK or Bağ-Kur file their case before the labour court, while civil servants and retired civil servants within the scope of Article 4/c of Law No. 5510 file before the administrative court.',
        },
      ],
    },
  },
  {
    slug: 'kvkk-uyum-programi',
    noindex: true,
    categories: ['KVKK Uyumu'],
    featured: false,
    author: 'Av. Barış Ürün',
    authorSlug: 'baris-urun',
    authorTitle: 'Avukat',
    authorBar: 'Ankara Barosu',
    publishedAt: '2021-03-31',
    tr: {
      title: 'KVKK Uyum Programı',
      summary:
        '6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlularının yükümlülükleri ve uyum programının ana bileşenleri.',
      content: `
Bu makale, orijinal platformdan buraya taşınmayı beklemektedir.

7 Nisan 2016 tarihli ve 29677 sayılı Resmî Gazete'de yayımlanan 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK"), Türkiye'de kişisel verilerin işlenmesine ilişkin usul ve esasları düzenlemekte; bireylerin temel hak ve özgürlüklerini güvence altına almayı amaçlamaktadır.

**Orijinal makale içeriği buraya taşınmalıdır.** Bu alan, Av. Barış Ürün tarafından 31.03.2021 tarihinde yayımlanan "KVKK Uyum Programı" başlıklı makalenin tam metnine ayrılmıştır.
      `.trim(),
      seoTitle: 'KVKK Uyum Programı | VGS Hukuk & Danışmanlık',
      seoDescription:
        'Av. Barış Ürün, 6698 sayılı KVKK kapsamında veri sorumlularının uyum yükümlülüklerini değerlendiriyor.',
    },
    en: {
      title: 'KVKK Compliance Programme',
      summary:
        "An overview of data controllers' obligations and the key components of a compliance programme under Law No. 6698 (KVKK).",
      content: `
This content awaits migration from the original platform.

Law No. 6698 on the Protection of Personal Data ("KVKK"), published in the Official Gazette no. 29677 dated 7 April 2016, sets out the rules governing the processing of personal data in Turkey and aims to protect individuals' fundamental rights and freedoms.

**Original article content should be migrated here.** This section is reserved for the full text of the article "KVKK Uyum Programı" published by Av. Barış Ürün on 31.03.2021.
      `.trim(),
      seoTitle: 'KVKK Compliance Programme | VGS Law & Consultancy',
      seoDescription:
        "Av. Barış Ürün reviews the compliance obligations for data controllers under Law No. 6698 (KVKK).",
    },
  },
]

export function articleUpdatedAt(article: Article): string {
  return article.updatedAt ?? article.publishedAt
}

export function getArticlesByAuthor(authorSlug: string): Article[] {
  return getPublishedArticles()
    .filter((a) => a.authorSlug === authorSlug)
    .sort((a, b) => articleUpdatedAt(b).localeCompare(articleUpdatedAt(a)))
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

// Articles that are indexable and may be listed / linked across the site.
export function getPublishedArticles(): Article[] {
  return articles.filter((a) => !a.noindex)
}

export function getAllCategories(): string[] {
  const cats = new Set<string>()
  getPublishedArticles().forEach((a) => a.categories.forEach((c) => cats.add(c)))
  return Array.from(cats)
}

// Articles that cover a specific named drug — merged with kararlar drugs in
// content/drugs.ts for the homepage title and the /ilaclar hub page. A new drug article picks
// this up automatically the moment `drugName` is set above.
type DrugArticle = Article & { drugName: NonNullable<Article['drugName']> }

export function getDrugArticles(): DrugArticle[] {
  return getPublishedArticles().filter((a): a is DrugArticle => Boolean(a.drugName))
}

// Finds the drug article matching a karar's ilaçAdı/etkenMadde (e.g. karar
// "ENHERTU" / "Trastuzumab Deruxtecan" -> article drugName.tr "Trastuzumab
// Derukstekan"), used to cross-link kararlar detail pages back to their
// drug's article when one exists.
export function getArticleForDrug(ilacAdi: string, etkenMadde?: string): DrugArticle | undefined {
  const norms = [ilacAdi, etkenMadde].filter(Boolean).map((s) => s!.toLowerCase())
  if (norms.length === 0) return undefined
  return getDrugArticles().find((a) => {
    // Match against the generic name and also the article's own title text,
    // since a karar's etken madde spelling (e.g. "Deruxtecan") doesn't always
    // match the article's Turkish transliteration (e.g. "Derukstekan") — the
    // brand name (e.g. "Enhertu"), mentioned in the title, bridges the two.
    const drugTr = a.drugName.tr.toLowerCase()
    const haystack = `${drugTr} ${a.tr.title.toLowerCase()} ${a.tr.seoTitle.toLowerCase()}`
    return norms.some((n) => haystack.includes(n) || n.includes(drugTr))
  })
}
