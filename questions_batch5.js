// Batch 5 - Meme, Vasküler, Baş-Boyun, Ürogenital, Fizik ek soruları
const EXTRA_QUESTIONS_B5 = [

    // ─── MEME RADYOLOJİSİ ───
    {
        id: 501, category: 'meme', source: 'ABR Core; ACR Practice Parameter: Breast US',
        question: 'Meme US\'de maligniteyi en güçlü düşündüren morfolojik özellik hangisidir?',
        options: ['Paralel oryantasyon (genişlik>yükseklik)', 'Non-paralel oryantasyon (yükseklik>genişlik) + düzensiz sınır + posterior shadowing', 'Oval şekil + düzgün sınırlı', 'Kompresibilite'], correctAnswer: 1,
        explanations: [
            'Paralel oryantasyon benign lezyonlarda (fibroadenom gibi) görülür; malignite lehine değildir.',
            'Doğru. BI-RADS US\'te non-paralel oryantasyon ("taller-than-wide"), düzensiz/spiküleli kenar ve posterior akustik gölge en yüksek PPV\'ye sahip malignite göstergeleridir. İnvaziv duktal karsinom dezmoplazi ile gölgeleme yapar. Doppler: santral penetran vaskülarite maligniteyi destekler. (Ref: ACR BI-RADS US Lexicon; Stavros et al., Radiology)',
            'Oval+düzgün sınırlı fibroadenom gibi benign lezyonların tipik görünümüdür.',
            'Kompresibilite kistlerde ve yumuşak benign lezyonlarda görülür; malignite bulgusu değildir.'
        ]
    },
    {
        id: 502, category: 'meme', source: 'FRCR 2A; Defined Breast Blueprint: Screening',
        question: 'Yoğun meme dokusunun (ACR D) klinik önemi nedir?',
        options: ['Kanser riski artmaz', 'Hem mammografik sensitivite düşer hem kanser riski 4-6 kat artar', 'Sadece kozmetik önemi vardır', 'Ek tarama gereksizdir'], correctAnswer: 1,
        explanations: [
            'Yoğun doku bağımsız kanser risk faktörüdür; risk açıkça artar.',
            'Doğru. ACR D (extremely dense): mamografik sensitivite %30-48\'e düşer (lezyonlar yoğun dokuda gizlenir). Kanser riski yağlı memeye göre 4-6 kat artar. Ek tarama (US, MRG veya kontrastlı mamografi) önerilir. Dense breast legislation (yasalar) birçok ülkede bilgilendirim ve ek tarama hakkı sağlar. (Ref: ACR Dense Breast Guideline; Defined FRCR 2A Breast)',
            'Yoğun doku kozmetik olmayıp onkolojik ve tanısal öneme sahiptir.',
            'ACR D\'de mamografi yetersiz kalabilir; ek tarama (US/MRG) endikasyonu vardır.'
        ]
    },
    {
        id: 503, category: 'meme', source: 'ABR Core; Defined Breast: Interventional',
        question: 'Meme biyopsisinde stereotaktik vakum destekli biyopsi (VAB) en çok hangi durumda endikedir?',
        options: ['Palpabl kitle', 'Mamografide saptanan mikrokalsifikasyonlar', 'US görülebilir kitle', 'Klinik meme başı akıntısı'], correctAnswer: 1,
        explanations: [
            'Palpabl kitle genellikle US eşliğinde core biyopsi ile örneklenir.',
            'Doğru. Stereotaktik VAB: mamografide saptanan ancak US\'de görülmeyen mikrokalsifikasyonların (BI-RADS 4-5) örneklenmesinde altın standart. 9-11G vakum prob ile yeterli kalsifikasyon örneklemesi sağlanır. İşlem sonrası klip yerleştirilir. Spesimen grafisi kalsifikasyonun başarıyla örneklendiğini doğrular. (Ref: ACR Practice Parameter: Breast Biopsy; Defined ABR Core Breast)',
            'US görülebilir kitleler US eşliğinde biyopsi ile örneklenir; stereotaksi gerekmez.',
            'Meme başı akıntısında duktografi veya duktoskopi kullanılabilir; stereotaksi endikasyonu değildir.'
        ]
    },

    // ─── VASKÜLER/GİRİŞİMSEL ───
    {
        id: 511, category: 'vaskuler', source: 'ABR Core; SIR Guidelines: IVC Filter',
        question: 'İnferior vena kava (IVC) filtresi yerleştirmenin en sık endikasyonu hangisidir?',
        options: ['Profilaktik antikoagülasyon', 'Antikoagülasyon kontrendike veya başarısız DVT/PE hastasında', 'Süperfiyal tromboflebit', 'Kronik venöz yetmezlik'], correctAnswer: 1,
        explanations: [
            'Profilaktik IVC filtre yerleştirme kanıtla desteklenmemektedir.',
            'Doğru. IVC filtre: aktif DVT/PE + antikoagülasyon kontrendikasyonu (aktif kanama, yakın cerrahi) veya yeterli antikoagülasyona rağmen tekrarlayan PE. Retrieval (çıkarılabilir) filtreler tercih edilir ve endikasyon kalktığında çıkarılmalıdır. Filtre komplikasyonları: tilting, migrasyon, tromboz, kaval penetrasyon. (Ref: SIR Guidelines; ACCP Guidelines; Defined ABR Core IR)',
            'Süperfiyal tromboflebit IVC filtre endikasyonu değildir.',
            'Kronik venöz yetmezlik filtre endikasyonu değildir; stentleme düşünülebilir.'
        ]
    },
    {
        id: 512, category: 'vaskuler', source: 'FRCR 2A; Defined IR: Drainage',
        question: 'Perkütan apse drenajında BT eşliğinde kateter yerleştirmenin teknik başarı kriteri nedir?',
        options: ['Kateteri sokmak', 'Koleksiyonun %90+ drenajı + klinik düzelme', 'İğne aspirasyonu ile perkütane sample almak', 'Antibiyotik başlamak'], correctAnswer: 1,
        explanations: [
            'Kateter yerleştirmek tek başına başarı anlamına gelmez; drenaj etkinliği ve klinik yanıt değerlendirilmelidir.',
            'Doğru. Teknik başarı: koleksiyonun %90+ küçülmesi veya tamamen drene olması. Klinik başarı: ateş düşmesi, lökositoz gerilemesi, semptom iyileşmesi 48-72 saatte. Trocar veya Seldinger tekniği kullanılır. Kateter çapı koleksiyon viskozitesine göre seçilir (8-14Fr). Çıkarma kriteri: <10-20mL/gün drenaj + klinik iyileşme. (Ref: SIR Guidelines Abscess Drainage; Defined FRCR 2A IR)',
            'Needle aspirasyonu tanısal olabilir ancak terapötik drenaj kateter gerektirir.',
            'Antibiyotik drenajla birlikte verilir ancak başarı kriteri değildir.'
        ]
    },
    {
        id: 513, category: 'vaskuler', source: 'ABR Core; Defined IR: Vascular Access',
        question: 'Santral venöz kateter yerleştirmede kateter ucunun ideal pozisyonu neresidir?',
        options: ['Superior vena kava (SVC) üst bölümü', 'Kavoatriyal bileşke (SVC-sağ atriyum bileşkesi)', 'Sağ atriyum ortası', 'İnferior vena kava'], correctAnswer: 1,
        explanations: [
            'SVC üst bölümü damar duvarına temas riski ve tromboz riski nedeniyle ideal değildir.',
            'Doğru. Kavoatriyal bileşke: tromboz riski en düşük, damar duvarına erozyon/perforasyon riski minimal, infüzyon etkinliği en yüksek pozisyondur. Port-a-cath, PICC ve tünelli kateterler için bu pozisyon hedeflenir. Grafi kontrolünde karina seviyesinin 2cm altı kabaca bu bileşkeye karşılık gelir. (Ref: Defined ABR Core IR; SIR Guidelines CVADs)',
            'Sağ atriyum ortasında kateter ucu aritmiye ve perforasyona neden olabilir.',
            'IVC abdominal kateterler için kullanılır; üst ekstremite erişimli kateterlerin hedefi değildir.'
        ]
    },

    // ─── BAŞ-BOYUN ───
    {
        id: 521, category: 'basboyun', source: 'ABR Core; Defined H&N: Orbit',
        question: 'Erişkinde en sık orbital malign tümör hangisidir?',
        options: ['Retinoblastom', 'Lenfoma', 'Meningiom', 'Optik gliom'], correctAnswer: 1,
        explanations: [
            'Retinoblastom çocukluk çağının en sık orbital malign tümörüdür (genellikle <5 yaş).',
            'Doğru. Lenfoma (özellikle MALT lenfoma): erişkinde en sık primer orbital malign tümör. Genellikle ekstrakonal, lakrimal gland veya preseptal yerleşimli. MRG\'de homojen, T2 hipointens (hücresel yoğunluk), diffüzyon kısıtlanması (+). "Mold" şeklinde yapılara adapte olur. Bilateral %20. Sistemik lenfoma taraması gerekir. (Ref: Defined ABR Core H&N; Defined FRCR 2A)',
            'Meningiom orbital apeks tutabilir ancak primer orbital tümör olarak lenfomadan daha az sıktır.',
            'Optik gliom çocuklarda ve NF1 ile ilişkili olgularda görülür; erişkinde nadir.'
        ]
    },
    {
        id: 522, category: 'basboyun', source: 'FRCR 2A; Radiopaedia: Ranula',
        question: 'Basit ve plunging ranulayı US ve BT/MRG\'de birbirinden ayıran en önemli özellik nedir?',
        options: ['Boyut farkı', 'Plunging ranula mylohyoid kasın altından (submandibüler boşluğa) uzanır', 'İçerik farklılığı', 'Kontrast tutulumu'], correctAnswer: 1,
        explanations: [
            'Boyut ayırıcı tanıda güvenilir değildir.',
            'Doğru. Basit ranula: sublingual bölgede kistik lezyon (sublingual gland tıkanması). Plunging (dalıcı) ranula: mylohyoid defektinden submandibüler ve hatta parafaringeal boşluğa uzanır. BT/MRG\'de "tail sign" (sublingual boşluktan geçen kuyruk) tanısaldır. Her ikisi de müsinöz içerik (protein) nedeniyle basit kist dansitesinden yüksek olabilir. (Ref: Defined FRCR 2A H&N; Harnsberger)',
            'Her iki tip de müsinöz sıvı içerir; içerik farklılığı yoktur.',
            'Her iki tip de genellikle kontrast tutmaz; ince rim enhancement olabilir.'
        ]
    },
    {
        id: 523, category: 'basboyun', source: 'ABR Core; Defined H&N Blueprint',
        question: 'Larinks kanserinde BT/MRG\'de değerlendirilmesi en kritik anatomik yapı hangisidir?',
        options: ['Epiglot', 'Anterior komissür ve kıkırdak invazyonu', 'Ariepiglottik kıvrım', 'Piriform sinüs'], correctAnswer: 1,
        explanations: [
            'Epiglot supraglottik tümörlerin değerlendirmesinde önemlidir ancak en kritik yapı değildir.',
            'Doğru. Anterior komissür tutulumu kıkırdak invazyonu ve ekstralaringeal yayılım riskini artırır (kıkırdak burada en incedir). Tiroid kıkırdak invazyonu T4a evresidir ve total larejektomi gerektirir. MRG kıkırdak invazyonunu BT\'den daha duyarlı saptarken, BT kıkırdak erozyon/sklerozunu daha iyi gösterir. (Ref: Defined ABR Core H&N; AJCC 8th Ed. Larynx)',
            'Ariepiglottik kıvrım supraglottik tutulumda önemlidir ancak cerrahi planlamada anterior komissür daha kritiktir.',
            'Piriform sinüs hipofarinks değerlendirmesinde önemlidir; laringeal yapı değildir.'
        ]
    },

    // ─── ÜROGENİTAL ───
    {
        id: 531, category: 'urogenital', source: 'ABR Core; Radiopaedia: Testicular Torsion',
        question: 'Testis torsiyonunda US Doppler\'de en güvenilir bulgu hangisidir?',
        options: ['Testiküler büyüme', 'Etkilenen testiste azalmış veya absent intratestiküler vasküler akım', 'Hidrosel', 'Epididimal kalınlaşma'], correctAnswer: 1,
        explanations: [
            'Testiküler büyüme eşlik edebilir ancak enfeksiyon ve travmada da görülür.',
            'Doğru. Renkli/Power Doppler\'de intratestiküler akımın karşı side ile karşılaştırıldığında azalmış veya tamamen kaybolmuş olması torsiyonun en güvenilir bulgusudur. "Whirlpool sign" (kord yapılarının sarmal görünümü) tanısaldır. 6 saat içinde detorsiyon yapılmazsa testis kaybı riski %90+. Grey-scale bulguları: heterojen eko (geç), normal (erken). (Ref: Defined ABR Core GU; ACR Appropriateness: Acute Scrotum)',
            'Hidrosel nonspesifiktir ve birçok skrotal patolojide görülür.',
            'Epididimal kalınlaşma epididimiti düşündürür; torsiyonda epididim genellikle normaldir.'
        ]
    },
    {
        id: 532, category: 'urogenital', source: 'FRCR 2A; Defined GU Blueprint',
        question: 'Ürotelyal karsinomun en sık görüldüğü lokalizasyon ve BT bulgusu nedir?',
        options: ['Renal pelvis – solid kitle', 'Mesane – fokal duvar kalınlaşması veya intraluminal kontrast tutan kitle', 'Üreter – hidronefrozu', 'Üretra – distal obstrüksiyon'], correctAnswer: 1,
        explanations: [
            'Renal pelvis ürotelyal karsinomların sadece %5-10\'unu oluşturur.',
            'Doğru. Ürotelyal karsinom %90+ mesanede görülür. BT ürografide: fokal duvar kalınlaşması, intraluminal polipoid/sesil kontrast tutan kitle. Ekskretuvar fazda dolma defekti. Kas invazyonunu perivesikal yağ infiltrasyonundan ayırmak evreleme için kritiktir. Sistoskopi + biyopsi altın standart tanı. (Ref: Defined FRCR 2A GU; Defined ABR Core)',
            'Üreter ürotelyal karsinomların %3-5\'inde görülür; ana lokalizasyon mesanedir.',
            'Üretral karsinom çok nadirdir (<1%).'
        ]
    },
    {
        id: 533, category: 'urogenital', source: 'ABR Core; ACR Appropriateness: Renovascular Hypertension',
        question: 'Renovasküler hipertansiyon şüphesinde en uygun non-invaziv tarama yöntemi hangisidir?',
        options: ['Direkt grafi', 'BT anjiyografi veya MR anjiyografi', 'Kaptopril renogram', 'İntravenöz ürografi'], correctAnswer: 1,
        explanations: [
            'Direkt grafi böbrek boyut asimetrisi gösterebilir ancak renal arter değerlendirmesi yapamaz.',
            'Doğru. BT-A veya MR-A renal arter stenozunu yüksek sensitivite (%92-97) ve spesifisite (%83-98) ile gösterir. BT-A: kalsifikasyonu daha iyi değerlendirir. MR-A: radyasyon ve iyot kontrast kullanmaz (ancak renal yetmezlikte gadolinium sınırlı). Doppler US ilk tarama olarak da kullanılabilir (RI >0.7, PSV >200 cm/s). (Ref: ACR Appropriateness: Renovascular HT; Defined ABR Core GU)',
            'Kaptopril renogram fonksiyonel bir test olup artık BT-A/MR-A lehine daha az kullanılmaktadır.',
            'İVÜ renal arter stenozunu güvenle gösteremez; yerini cross-sectional yöntemler almıştır.'
        ]
    },

    // ─── RADYOFİZİK ───
    {
        id: 541, category: 'fizik', source: 'ABR Core Physics; Bushberg: Nuclear Medicine',
        question: 'Nükleer tıpta Tc-99m\'nin tercih edilme nedenleri nelerdir?',
        options: ['Uzun yarı ömür (günlerce)', '6 saat yarılanma ömrü + 140 keV gama enerjisi + kolay jeneratör üretimi', 'Yüksek beta emisyonu', 'Alfa radyasyonu'], correctAnswer: 1,
        explanations: [
            'Uzun yarılanma gereksiz radyasyon dozuna neden olur; ideal değildir.',
            'Doğru. Tc-99m: (1) 6.01 saatlik yarılanma – tanısal görüntüleme için ideal süre, (2) 140 keV gama – gamma kameranın optimal algılama aralığı, kolimasyon etkin, (3) Mo-99/Tc-99m jeneratörden süt sağma ile kolay elde edilir, (4) çeşitli farmasötiklerle kombine edilebilir (MDP, MAA, sestamibi, DTPA). Tanısal nükleer tıp işlemlerinin %80+\'unda kullanılır. (Ref: Bushberg Ch.21; Defined ABR Core Physics)',
            'Tc-99m beta emisyonu ihmal edilebilir düzeydedir; esas olarak gama yayıcıdır.',
            'Tc-99m alfa emisyonu yapmaz; alfa tedavide (Ra-223 gibi) kullanılır.'
        ]
    },
    {
        id: 542, category: 'fizik', source: 'FRCR Part 1; Bushberg: Digital Radiography',
        question: 'Dijital radyografide "exposure index" (EI) değeri neyi gösterir ve klinik önemi nedir?',
        options: ['Hasta dozu', 'Dedektöre ulaşan radyasyon miktarını yansıtan dozun tahmini', 'Kontrast rezolüsyon', 'Spatial rezolüsyon'], correctAnswer: 1,
        explanations: [
            'EI doğrudan hasta dozunu ölçmez ancak dolaylı bilgi verir.',
            'Doğru. EI: dedektöre düşen foton sayısının göstergesi. IEC standardı (2008): hedef EI\'e göre sapma indeksi (DI) hesaplanır. DI>3 → aşırı doz, DI<-3 → düşük doz (gürültülü görüntü). Dijitalde aşırı pozlama görüntüyü bozmaz (geniş dinamik aralık) → "dose creep" riski: teknisyen fark etmeden doz artar. EI takibi bu riski önler. (Ref: Bushberg Ch.7; AAPM TG-116; Defined ABR Core Physics)',
            'Kontrast rezolüsyon kVp ve detektör dinamik aralığına bağlıdır.',
            'Spatial rezolüsyon piksel boyutu ve Nyquist frekansına bağlıdır.'
        ]
    },
    {
        id: 543, category: 'fizik', source: 'ABR Core; Defined Physics Blueprint: MRI Safety',
        question: 'MRG güvenliğinde SAR (Specific Absorption Rate) neyi ölçer?',
        options: ['Manyetik alan gücünü', 'Vücut tarafından absorbe edilen RF enerjisi oranını (W/kg)', 'Gradient gürültüsünü', 'Kontrast eliminasyonunu'], correctAnswer: 1,
        explanations: [
            'Manyetik alan gücü Tesla (T) birimi ile ölçülür; SAR ile farklıdır.',
            'Doğru. SAR: RF pulslarının vücutta ısıya dönüşme oranı (W/kg). FDA limiti: tüm vücut 4 W/kg (15 dk), baş 3.2 W/kg. Yüksek SAR: 3T>1.5T, hızlı sekanslar, TSE, yüksek flip angle, obez hastalar. SAR aşımı doku ısınması (termal hasar) riskini artırır. Metal implantlar lokal SAR yoğunlaşmasına neden olabilir. (Ref: ACR MRI Safety White Paper; Bushberg Ch.14; FDA Guidelines)',
            'Gradient gürültüsü dB olarak ölçülür; SAR ile ilişkili değildir.',
            'Kontrast eliminasyonu farmakokinetik parametredir; SAR ile ilişkili değildir.'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B5);
