// Batch 7 - Daha fazla soru, tüm modüller + yıl/zorluk dengesi
const EXTRA_QUESTIONS_B7 = [

    // ─── NÖRORADYOLOJİ ───
    {
        id: 701, category: 'noro', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Hydrocephalus',
        question: 'Obstrüktif (non-kommunikan) hidrosefalide en sık tıkanma seviyesi neresidir?',
        options: ['Foramen Monro', 'Serebral aquedukt (Sylvius)', '4. ventrikül çıkışları (Luschka/Magendie)', 'Araknoid villuslar'], correctAnswer: 1,
        explanations: [
            'Foramen Monro tıkanıklığı unilateral ventrikulomegaliye neden olur.',
            'Doğru. Sylvius akuaduktu beyinin en dar BOS yoludur ve obstrüktif hidrosefali en sık burada oluşur. Nedenleri: akuaduktal stenoz (konjenital), tümör (tektal gliom, pineal kitle). Lateral ve 3. ventrikül genişlerken 4. ventrikül normaldir → tanısal ipucu. (Ref: Defined ABR Core Neuro)',
            '4. ventrikül çıkışları obstrüksiyonu tüm ventriküler sistemi genişletir.',
            'Araknoid villus emilim bozukluğu kommunikan (non-obstrüktif) hidrosefali yapar.'
        ]
    },
    {
        id: 702, category: 'noro', difficulty: 'orta', year: 2, source: 'FRCR 2A; Radiopaedia: Chiari Malformations',
        question: 'Chiari I malformasyonunun tanımı ve MRG bulgusu nedir?',
        options: ['Serebellum + beyin sapı herniasyonu', 'Serebellar tonsillerin foramen magnumdan ≥5mm herniasyonu', 'Ensefalosel', 'Dandy-Walker malformasyonu'], correctAnswer: 1,
        explanations: [
            'Serebellum + beyin sapı herniasyonu Chiari II\'dir; myelomeningosel ile birlikte görülür.',
            'Doğru. Chiari I: serebellar tonsiller foramen magnum düzleminin ≥5mm altına iner. Siringomiyeli %25-65 eşlik eder. Baş ağrısı öksürükle artar. Sagittal MRG tanısaldır. Tedavi: posterior fossa dekompresyon. (Ref: Defined FRCR 2A; Defined ABR Core Neuro)',
            'Ensefalosel nöral tüp kapanma defektidir; Chiari sınıflamasında yer almaz.',
            'Dandy-Walker: posterior fossa kist + serebellar vermis hipoplazisi; farklı bir antitedir.'
        ]
    },

    // ─── TORAKS ───
    {
        id: 711, category: 'toraks', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Pneumomediastinum',
        question: 'Pnömomediastinumda akciğer grafisinde en sık görülen bulgu hangisidir?',
        options: ['Pnömotoraks', 'Mediastinal yapıları çevreleyen ince hava hattı', 'Hampton hörgücü', 'Hava bronkogramı'], correctAnswer: 1,
        explanations: [
            'Pnömotoraks eşlik edebilir ancak pnömomediastinumun primer bulgusu değildir.',
            'Doğru. Mediastinal hava: kalp konturu, aorta ve büyük damarlar çevresinde ince hava çizgileri. "Continuous diaphragm sign" (retrokardiyak hava diyafragmayı kesintisiz gösterir) ve "Naclerio V sign" tanısaldır. Nedenleri: Boerhaave (özofagus perforasyonu), astım, travma, Hamman sendromu. (Ref: Defined ABR Core Thoracic)',
            'Hampton hörgücü pulmoner emboli bulgusudur.',
            'Hava bronkogramı konsolidasyon/pnömoni bulgusudur.'
        ]
    },
    {
        id: 712, category: 'toraks', difficulty: 'zor', year: 4, source: 'FRCR 2A; Defined Thoracic: Cardiac MRI',
        question: 'Kardiyak MRG\'de geç gadolinium tutulumu (LGE) paterni subendokardiyal ise en olası tanı nedir?',
        options: ['Miyokardit', 'İskemik kardiyomiyopati (koroner arter hastalığı)', 'Hipertrofik kardiyomiyopati', 'Amiloidoz'], correctAnswer: 1,
        explanations: [
            'Miyokardit: intramyokardiyal veya subepikardyal LGE, genellikle koroner arter dağılımı dışı.',
            'Doğru. İskemik hastalıkta nekroz/fibroz subendokarddan başlayıp transmural olarak ilerler → LGE subendokardiyal veya transmural, belirli koroner arter dağılımına uygun. Non-iskemik KMP\'de LGE midwall veya epikardiyal. Bu ayrım kardiyak MRG\'nin en önemli klinik katkılarından biridir. (Ref: Defined FRCR 2A Cardiac; Kim et al., NEJM 2000)',
            'HCM\'de LGE: RV insersion noktaları ve hipertrofik segmentlerde intramyokardiyal/midwall.',
            'Amiloidoz: diffüz subendokardiyal veya transmural LGE, T1 mapping\'de nativ T1 yüksek, myokard-kan havuz nulling bozukluğu.'
        ]
    },

    // ─── ABDOMEN ───
    {
        id: 721, category: 'abdomen', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Mechanical Bowel Obstruction',
        question: 'İnce barsak obstrüksiyonunda (SBO) BT\'de dilate ince barsak çapı kaç cm üzerinde patolojiktir?',
        options: ['1cm', '3cm', '5cm', '7cm'], correctAnswer: 1,
        explanations: [
            '1cm normal ince barsak çapıdır.',
            'Doğru. İnce barsak çapı >3cm dilatasyonu gösterir (normal <3cm). "3-6-9 kuralı": ince barsak >3cm, kolon >6cm, çekum >9cm patolojik dilatasyonu gösterir. Transition point (geçiş noktası): proksimal dilate + distal decompressed barsak arasındaki nokta obstrüksiyon yerini gösterir. (Ref: Defined ABR Core GI; ACR Appropriateness)',
            '5cm ileri derecede dilatasyonu gösterir ancak eşik değer 3cm\'dir.',
            '7cm çekum çapına yakın olup ince barsak için aşırı dilatasyon.'
        ]
    },
    {
        id: 722, category: 'abdomen', difficulty: 'zor', year: 4, source: 'FRCR 2A; AASLD/EASL HCC Guidelines',
        question: 'LI-RADS TIV (Tumor in Vein) tanımı ve klinik önemi nedir?',
        options: ['Venöz tromboz artmış', 'Tümör trombüsü hepatik veya portal vende – kesin HCC + ileri evre', 'Bland tromboz', 'Budd-Chiari'], correctAnswer: 1,
        explanations: [
            'Venöz tromboz genel bir terimdir; TIV arteriyalize tümör trombüsünü spesifik olarak tanımlar.',
            'Doğru. LI-RADS TIV: arter fazında kontrast tutan (arteriyalize) vende yumuşak doku = tümör trombüsü. Portal ven veya hepatik vende görülebilir. Bland trombüsten ayrımı: TIV arteriyel enhancement gösterir, bland trombüs göstermez. TIV varlığı HCC\'yi BCLC evre C\'ye yükseltir ve cerrahi dışı bırakır. (Ref: ACR LI-RADS v2018; Defined FRCR 2A GI)',
            'Bland tromboz arteriyel enhancement göstermez; TIV\'den farklıdır.',
            'Budd-Chiari hepatik ven akım obstrüksiyonudur; tümör ile ilişkili olmak zorunda değildir.'
        ]
    },

    // ─── KAS-İSKELET ───
    {
        id: 731, category: 'msk', difficulty: 'kolay', year: 1, source: 'ABR Core; Defined MSK: Trauma',
        question: 'Femur boyun kırığı sınıflamasında Garden Tip I ne anlama gelir?',
        options: ['Tam deplase kırık', 'İnkomplet (impakte/valgus) kırık', 'Tam kırık, yer değiştirmemiş', 'Tam deplase, rotasyonlu'], correctAnswer: 1,
        explanations: [
            'Tam deplase kırık Garden Tip IV\'tür; AVN riski en yüksek.',
            'Doğru. Garden Tip I: inkomplet/impakte kırık, trabeküller valgus pozisyonunda. Prognoz en iyi, AVN riski en düşük. Sınıflama: I (inkomplet), II (tam, deplase değil), III (tam, kısmi deplase), IV (tam, tam deplase). Tip III-IV\'te AVN riski %30-40 ve cerrahi hemiartroplasti tercih edilir. (Ref: Defined ABR Core MSK; Greenspan)',
            'Tam kırık yer değiştirmemiş Garden Tip II\'dir.',
            'Tam deplase rotasyonlu Garden Tip IV\'tür.'
        ]
    },
    {
        id: 732, category: 'msk', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined MSK: Arthropathy',
        question: 'Gut artritinde radyolojik bulguların gelişme süreci ve en karakteristik radyolojik bulgu nedir?',
        options: ['Erken erosyon + periartikülär osteopeni', 'Geç (yıllara yayılan akut ataklar sonrası): "punched-out" erozyonlar + overhanging edge + tofüs', 'Uniform eklem aralığı daralması', 'Periost reaksiyonu'], correctAnswer: 1,
        explanations: [
            'Erken erosyon + periartikülär osteopeni RA\'nın erken bulgusudur.',
            'Doğru. Gut: eklem dışı yumuşak doku şişliğinden (tofüs) kemik erozyonuna geçiş yıllar alır. "Punched-out" litik erozyon + sklerotik kenar + overhanging edge (martel sign) patognomoniktir. Eklem aralığı geç evreye kadar korunur. MTP-1 (podagra) en sık lokalizasyon. Dual-energy CT tofüs saptamada altın standart. (Ref: Defined FRCR 2A MSK; Defined ABR Core)',
            'Uniform daralma OA\'nın bulgusudur; gutte eklem aralığı geç korunur.',
            'Periost reaksiyonu reaktif artrit veya psöriatik artritte daha sıktır.'
        ]
    },

    // ─── PEDİATRİK ───
    {
        id: 741, category: 'pediatri', difficulty: 'orta', year: 2, source: 'ABR Core; Radiopaedia: Hirschsprung Disease',
        question: 'Hirschsprung hastalığında kontrast enema\'nın tanısal bulgusu nedir?',
        options: ['Diffüz kolon dilatasyonu', 'Aganglionik dar segment + proksimal dilate normal gangliyon segmenti (transizyonel zon)', 'Normal kolon', 'Tüm kolonda mikrokolon'], correctAnswer: 1,
        explanations: [
            'Diffüz dilatasyonu Hirschsprung ayırıcı tanıda yer alır ancak tanısal bulgu değildir.',
            'Doğru. Hirschsprung: distal kolonda (genellikle rektosigmoid) ganglion hücresi yokluğu → tonus artışı → dar segment. Proksimal normal barsak kompansatuar dilate olur. Kontrast enemada: rektum/sigmoid dar, proksimal kolon dilate → "transizyonel zon" tanısal. 24 saat gecikmiş grafi: kontrast retansiyonu pozitif bulgu. Suction biyopsi kesin tanı. (Ref: Defined ABR Core Peds; Defined FRCR 2A)',
            'Normal kolon Hirschsprung\'u dışlar.',
            'Total kolonu kapsayan mikrokolon mekonium ileusu veya total aganglionozis düşündürür.'
        ]
    },
    {
        id: 742, category: 'pediatri', difficulty: 'zor', year: 3, source: 'FRCR 2A; Defined Peds: Bone',
        question: 'Çocuklarda löseminin radyolojik kemik bulguları hangileridir?',
        options: ['İzole litik kitle', 'Metafizer lucent bantlar (leukemic lines) + diffüz osteopeni + periost reaksiyonu', 'Sklerotik metastaz', 'Normal kemik grafisi'], correctAnswer: 1,
        explanations: [
            'İzole litik kitle lenfoma veya langerhans hücreli histiositoz düşündürür.',
            'Doğru. ALL (en sık çocukluk çağı malignitesi): metafizer radyolusent bantlar (lökemik çizgiler) en erken bulgu, diffüz osteopeni, patolojik kırıklar, periost reaksiyonu. Kemik iliği infiltrasyonu → MRG\'de diffüz T1 sinyal düşüklüğü. Ağrı başvuru nedeni olabilir (JIA ile karışır). (Ref: Defined FRCR 2A Peds; Defined ABR Core)',
            'Sklerotik metastaz çocuklarda nadir; erişkin prostat/meme CA\'da görülür.',
            'Kemik grafisi %70 olguda anormal bulgu gösterir.'
        ]
    },

    // ─── MEME ───
    {
        id: 751, category: 'meme', difficulty: 'orta', year: 2, source: 'ABR Core; ACR BI-RADS Atlas',
        question: 'Mamografide en sık görülen benign kitle nedir ve tipik görünümü nasıldır?',
        options: ['Kist – kalsifiye', 'Fibroadenom – oval/yuvarlak, düzgün sınırlı, homojen dens', 'Lipom – radyolusen', 'Papillom – retroareolar kitle'], correctAnswer: 1,
        explanations: [
            'Kist mamografide solid kitleden güvenle ayırt edilemez; US gerekir.',
            'Doğru. Fibroadenom: 15-35 yaş, en sık benign solid meme kitlesi. Mamografide: oval/yuvarlak, düzgün sınırlı (circumscribed margin), eşit dansite. US\'de: paralel oryantasyon, düzgün kontur, homojen hipoekoik, posterior akustik güçlenme. Yaşla dejenere olup popcorn kalsifikasyon gösterir. (Ref: ACR BI-RADS; Defined ABR Core Breast)',
            'Lipom radyolusen olabilir ancak mamografide en sık benign kitle değildir.',
            'Papillom genellikle santral/retroareolar yerleşimli, meme başı akıntısı ile prezente olur.'
        ]
    },

    // ─── VASKÜLER ───
    {
        id: 761, category: 'vaskuler', difficulty: 'orta', year: 2, source: 'ABR Core; Defined IR Blueprint',
        question: 'Arteriyel stenozu değerlendirmede DSA\'nın (dijital subtraksiyon anjiyografi) BT-A\'ya göre en önemli avantajı nedir?',
        options: ['Radyasyonsuz', 'Hem tanısal hem tedavi (girişim) imkanı sağlaması', 'Daha hızlı olması', 'Kontrastsız yapılabilmesi'], correctAnswer: 1,
        explanations: [
            'DSA iyonize radyasyon kullanır; radyasyonsuz değildir.',
            'Doğru. DSA altın standart anjiyografik yöntemdir: tanı + aynı seansta tedavi (balon anjiyoplasti, stentleme, embolizasyon, trombektomi). BT-A ve MR-A sadece tanısaldır. DSA spatial rezolüsyonu en yüksektir. Dezavantajları: invaziv, daha yüksek komplikasyon riski, uzman gerektirir. (Ref: Defined ABR Core IR; SIR Core Curriculum)',
            'DSA genellikle BT-A\'dan daha uzun sürer.',
            'DSA mutlaka kontrast madde gerektirir (iyotlu veya CO2).'
        ]
    },

    // ─── BAŞ-BOYUN ───
    {
        id: 771, category: 'basboyun', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Sialadenitis',
        question: 'Akut süpüratif parotitte en sık patojen ve US bulgusu nedir?',
        options: ['Viral (kabakulak) – bilateral şişlik', 'Staphylococcus aureus – büyümüş heterojen bez + intraglandüler LAP', 'Tüberküloz – kalsifiye LAP', 'Fungal – kistik lezyon'], correctAnswer: 1,
        explanations: [
            'Viral parotit (kabakulak) bilateral şişlik yapar; süpüratif değildir.',
            'Doğru. Akut süpüratif parotit: S. aureus en sık. Dehidrasyon ve kötü oral hijyen risk faktörleri. US: bez homojenliğinin bozulması, heterojen ekojenite, intraglandüler reaktif LAP, apse oluşumu (hipoekoik koleksiyon). Wharton kanalında tükürük taşı araştırılmalı. Tedavi: antibiyotik + hidrasyon. (Ref: Defined ABR Core H&N)',
            'Tüberküloz kalsifiye LAP yapar; süpüratif parotit nedeni olarak nadir.',
            'Fungal parotit immünsüprese hastalarda çok nadir görülür.'
        ]
    },

    // ─── ÜROGENİTAL ───
    {
        id: 781, category: 'urogenital', difficulty: 'orta', year: 2, source: 'ABR Core; ACR Appropriateness',
        question: 'Anjiyomyolipom (AML) BT\'de nasıl tanınır ve malign dönüşüm riski nedir?',
        options: ['Hiperdens solid kitle – yüksek malignite riski', 'İntralezyonel makroskopik yağ (-20 HU altı) – benign, malign dönüşüm yok', 'Kistik lezyon – düşük risk', 'Kalsifiye kitle – orta risk'], correctAnswer: 1,
        explanations: [
            'AML genellikle hipodans yağ komponenti gösterir; hiperdens solid kitle RCC düşündürür.',
            'Doğru. AML: kontrastsız BT\'de kitle içinde -20 HU altı yağ dansitesi tanısaldır (makroskopik yağ). Malign dönüşüm göstermez; benign mezenkimal tümördür. >4cm veya anevrizma >5mm kanama riski nedeni ile embolizasyon/cerrahi endikasyonu. TSC (tüberöz skleroz) ile %80 ilişkili (bilateral, multipl). Fat-poor AML yağ göstermez → RCC\'den ayırt etmek zor. (Ref: ACR Appropriateness: Renal Mass; Defined ABR Core GU)',
            'Kistik lezyon Bosniak sınıflaması ile değerlendirilir; AML solid karakterdedir.',
            'Kalsifiye renal kitle RCC düşündürür; AML tipik olarak kalsifiye değildir.'
        ]
    },

    // ─── FİZİK ───
    {
        id: 791, category: 'fizik', difficulty: 'kolay', year: 1, source: 'ABR Core Physics; Bushberg',
        question: 'Radyografi/floroskopide "mAs" (miliamper-saniye) neyi kontrol eder?',
        options: ['Foton enerjisini', 'Foton sayısını (radyasyon miktarı/doz)', 'Görüntü kontrastını', 'Spatial rezolüsyonu'], correctAnswer: 1,
        explanations: [
            'Foton enerjisi kVp tarafından kontrol edilir.',
            'Doğru. mAs = tüp akımı × süre → üretilen X-ışını foton sayısını belirler. mAs artışı → doz artışı (lineer ilişki), gürültü azalması (SNR ∝ √mAs). Otomatik pozlama kontrolü (AEC) mAs\'ı otomatik ayarlar. Pediatrik protokollerde düşük mAs kullanımı ALARA açısından kritik. (Ref: Bushberg Ch.6; Defined ABR Core Physics)',
            'Görüntü kontarstı kVp ve kontrast madde ile ilişkilidir.',
            'Spatial rezolüsyon odak noktası boyutu ve detektör parametreleri ile belirlenir.'
        ]
    },
    {
        id: 792, category: 'fizik', difficulty: 'orta', year: 2, source: 'FRCR Part 1; Defined Physics: Nuclear Medicine',
        question: 'PET\'te kullanılan F-18 FDG\'nin yarılanma ömrü nedir?',
        options: ['6 saat', '110 dakika', '12 saat', '24 saat'], correctAnswer: 1,
        explanations: [
            '6 saat Tc-99m\'nin yarılanma ömrüdür.',
            'Doğru. F-18 (Flor-18) fiziksel yarılanma ömrü ~110 dakika (1.83 saat). Pozitron yayıcı → annihilasyon → 511 keV foton çifti → PET dedektörleri ile koinsidans saptanması. FDG (fluorodeoksiglikoz) glukoz analoğu → metabolik aktif hücrelerde tutulur (tümör, enfeksiyon, inflamasyon). FDG bakım yarılanma ömrü siklotron erişimi gerektirir. (Ref: Defined FRCR Part 1 Physics; Bushberg Ch.22)',
            '12 saat hiçbir standard nükleer tıp izotopuna karşılık gelmez.',
            '24 saat I-131\'in yarılanmasına uzaktır (8.02 gün).'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B7);
