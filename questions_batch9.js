// Batch 9 - Son batch, yıl/zorluk boşluklarını doldurma
const EXTRA_QUESTIONS_B9 = [

    // ─── NÖRORADYOLOJİ ───
    {
        id: 901, category: 'noro', difficulty: 'orta', year: 3, source: 'ABR Core; Defined Neuro: Spine',
        question: 'Lomber disk hernisi en sık hangi seviyede görülür?',
        options: ['L2-L3', 'L4-L5 ve L5-S1', 'T12-L1', 'L1-L2'], correctAnswer: 1,
        explanations: [
            'L2-L3 disk hernisi nadir görülür (%2).',
            'Doğru. L4-L5 (%40-45) ve L5-S1 (%40-45) birlikte tüm lomber disk hernilerinin ~%90\'ını oluşturur. L4-L5 posterolateral herniasyon L5 kökünü, L5-S1 S1 kökünü sıkıştırır. Far-lateral herniasyon çıkan kökü etkiler. MRG sagittal T2 + aksiyel T2 tanısaldır. (Ref: Defined ABR Core Neuro; Defined FRCR 2A)',
            'T12-L1 torakal-lomber bileşke hernisi nadirdir.',
            'L1-L2 hernisi nadir ve konus medullaris/kauda equina sendromu yapabilir.'
        ]
    },
    {
        id: 902, category: 'noro', difficulty: 'zor', year: 4, source: 'FRCR 2A; Defined Neuro: Vascular',
        question: 'Kavernöz sinüs trombozu BT/MRG bulguları nelerdir?',
        options: ['Normal görünüm', 'Kavernöz sinüs genişlemesi + konveks lateral duvar + filling defekt + orbital venöz dilatasyon', 'Hipofiz büyümesi', 'Optik kiazma kompresyonu'], correctAnswer: 1,
        explanations: [
            'Normal görünüm trombozun erken saatlerinde olabilir.',
            'Doğru. KST: kontrastlı BT/MRG\'de kavernöz sinüste filling defekt, genişleme, konveks lateral duvar. Superior oftalmik ven dilatasyonu (retrograde akım), proptozis, orbital preseptal/postseptal ödem. En sık neden: paranazal sinüs veya yüz enfeksiyonu yayılımı. Antikoagülasyon + antibiyotik tedavisi. (Ref: Defined FRCR 2A; Defined ABR Core)',
            'Hipofiz büyümesi sellardadır; kavernöz sinüs lateral yerleşimlidir.',
            'Optik kiazma kompresyonu suprasellar patolojilerde olur.'
        ]
    },

    // ─── TORAKS ───
    {
        id: 911, category: 'toraks', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Chest Lines',
        question: 'Santral venöz kateter (SVK) ucunun ideal pozisyonu neresidir?',
        options: ['Sağ atriumda', 'Kavoatriyal bileşke (SVC alt ucu)', 'Subklavyen vende', 'Aortada'], correctAnswer: 1,
        explanations: [
            'Sağ atrium içinde olması aritmi riski taşır.',
            'Doğru. SVK ucu: kavoatriyal bileşke (SVC-RA junction), yaklaşık karina seviyesi. PA grafide sağ paratrakeal çizgi boyunca izlenir. Çok yüksek= SVC üst kısım (malfonksiyon), çok düşük= RA/RV (aritmi, perforasyon). Subklavyen yaklaşımda pnömotoraks riski. Port kateterlerinde de aynı ideal konum. (Ref: Defined ABR Core Thoracic)',
            'Subklavyen ven proksimaldir; kateter ucu burada kalmamalı.',
            'Kateter ucunun aortada olması arteriyel girişimdir; venöz erişimde olmaz.'
        ]
    },
    {
        id: 912, category: 'toraks', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined Thoracic: ILD',
        question: 'Kriptojenik organize pnömoni (COP) HRCT\'de tipik bulgusu nedir?',
        options: ['Honeycombing', 'Bilateral periferik/peribronşiyal konsolidasyonlar ± migratuar', 'Buzlu cam (GGO) izole', 'Kavitasyonlu nodüller'], correctAnswer: 1,
        explanations: [
            'Honeycombing UIP (IPF) için tipiktir; COP\'ta yoktur.',
            'Doğru. COP: bilateral periferik ve peribronşiyal konsolidasyonlar, migratuar (tedavi ile kaybolur, başka yerde çıkar). "Reversed halo sign" (atoll sign) COP için oldukça spesifik: santral GGO + periferik konsolidasyon halkası. Steroid tedavisine dramatik yanıt. HRCT: alt lob dominant. (Ref: Defined FRCR 2A; ATS/ERS Classification)',
            'İzole GGO NSIP veya hipersensitivite pnömonisinde daha sıktır.',
            'Kavitasyonlu nodüller granülomatöz polianjit (Wegener) düşündürür.'
        ]
    },

    // ─── ABDOMEN ───
    {
        id: 921, category: 'abdomen', difficulty: 'orta', year: 2, source: 'ABR Core; Defined GI: Liver',
        question: 'Karaciğer kist hidatiğinin (Echinococcus) BT/US bulgusu nedir?',
        options: ['Solid hiperekoik kitle', 'Kalın duvarlı kist + iç membran ayrışması (water lily sign) + kız veziküller', 'Hiperekoik solid nodül', 'Arteriyel fazda boyanma'], correctAnswer: 1,
        explanations: [
            'Solid hiperekoik kitle hemanjiom düşündürür.',
            'Doğru. Kist hidatik (Gharbi/WHO sınıflaması): Univezül kist (CE1) → kız veziküller (CE2, "rosette pattern") → membran ayrışması (CE3, "water lily sign") → solidifiye (CE4) → kalsifiye (CE5). Perikist + endokist + kız vezikül yapısı patognomonik. Kist rüptürü → anafilaksi riski. Tedavi: cerrahi veya PAIR (perkutan aspirasyon). (Ref: WHO-IWGE Classification; Defined ABR Core)',
            'Hiperekoik nodül FNH veya hemanjiomu düşündürür.',
            'Arteriyel boyanma HCC veya hipervaskü metastaz gösterir.'
        ]
    },
    {
        id: 922, category: 'abdomen', difficulty: 'zor', year: 4, source: 'FRCR 2A; ESGAR Guidelines: Peritoneal',
        question: 'Peritoneal karsinomatoz BT bulgularından "omental cake" ne anlama gelir?',
        options: ['Normal omentum', 'Omentum majusun diffüz nodüler kalınlaşması ve kontrastlanması', 'Omental herniasyon', 'Omental nekroz'], correctAnswer: 1,
        explanations: [
            'Normal omentum yağ dansitesinde ince bir yapıdır.',
            'Doğru. "Omental cake": omentum majusun diffüz nodüler/kek benzeri kalınlaşması, solid doku yerleşimi. Peritoneal karsinomatozun en klasik BT bulgusudur. En sık nedenler: over kanseri (%60), kolorektal, mide, pankreas. Eşlik eden bulgular: asit, peritoneal nodülarite, mezenterik kalınlaşma. PCI (peritoneal cancer index) cerrahi kararında kullanılır. (Ref: ESGAR; Defined FRCR 2A)',
            'Omental herniasyon dış fitık bileşeni olabilir; karsinomatoz değil.',
            'Omental nekroz (infarkt) akut karın, fokal yağ yoğunluğu artışı gösterir.'
        ]
    },

    // ─── KAS-İSKELET ───
    {
        id: 931, category: 'msk', difficulty: 'orta', year: 2, source: 'ABR Core; Defined MSK: Fractures',
        question: 'Lisfranc eklem yaralanmasında güvenilir radyolojik bulgu nedir?',
        options: ['Kalkaneus kırığı', '2. metatars bazı ile medial küneiform arası >2mm diastaz', 'Talus kırığı', 'Jones kırığı'], correctAnswer: 1,
        explanations: [
            'Kalkaneus kırığı ayak aksiyel yükleme travmasının farklı bir patolojisi.',
            'Doğru. Lisfranc yaralanma: tarsometatarsal eklemi etkiler. AP grafide 2. metatars bazı ile medial küneiform arası >2mm diastaz tanısal. "Fleck sign": Lisfranc ligamentinden kopan küçük avülsiyon fragmanı (1. küneiform-2. metatars arası). Ağırlık bindirme grafileri subtil lezyonu gösterir. BT gizli kırıkları saptar. Cerrahi fiksasyon gereklidir. (Ref: Defined ABR Core MSK; Greenspan)',
            'Talus kırığı farklı mekanizma ve lokalizasyona sahiptir.',
            'Jones kırığı 5. metatarsın proksimal diyafiz-metafiz bileşkesidir.'
        ]
    },
    {
        id: 932, category: 'msk', difficulty: 'zor', year: 4, source: 'FRCR 2A; Defined MSK: Advanced',
        question: 'Desmoid tümör (agresif fibromatoz) MRG bulguları ve tedavi yaklaşımı nedir?',
        options: ['Metastaz yapan malign tümör', 'Lokal agresif, metastaz yapmaz; T2 heterojen, belirgin kontrastlanma; aktif takip veya geniş eksizyon', 'Kemik tümörü', 'Sinir kılıfı tümörü'], correctAnswer: 1,
        explanations: [
            'Desmoid tümör malign değildir ancak lokal agresif davranır; metastaz yapmaz.',
            'Doğru. Desmoid (agresif fibromatoz): myofibroblastik tümör, lokal infiltratif, yüksek lokal nüks. MRG: T1 kas ile izointens, T2 heterojen (selüler alanlar hiperintens, fibröz hipointens), belirgin kontrastlanma. Gardner sendromu (FAP) ile ilişkili (%10-20). Tedavi: aktif sürveyans, NSAİD, geniş cerrahi, veya radyoterapi. (Ref: Defined FRCR 2A MSK; WHO Soft Tissue)',
            'Desmoid kemik değil yumuşak doku tümörüdür.',
            'Sinir kılıfı tümörleri (schwannom, nörofibrom) farklı histolojidedir.'
        ]
    },

    // ─── PEDİATRİK ───
    {
        id: 941, category: 'pediatri', difficulty: 'kolay', year: 1, source: 'ABR Core; Defined Peds: MSK',
        question: 'Çocuklarda dirsek kırığında yağ yastığı işareti (fat pad sign) neyi gösterir?',
        options: ['Normal bulgu', 'Gizli (okkült) kırık – eklem içi efüzyon/hemartrozu', 'Tendon yırtığı', 'Osteomiyelit'], correctAnswer: 1,
        explanations: [
            'Posterior yağ yastığının görünür olması her zaman patolojiktir.',
            'Doğru. Dirsek lateral grafisi: posterior fat pad sign = normalde görünmeyen posterior yağ yastığının efüzyon ile itilip görünür hale gelmesi. Anterior "sail sign" = anterior yağ yastığının normalden fazla eleve olması. Çocuklarda radyografide görülemeyen suprakondiler kırık düşündürür. Grafi negatifse bile atelleme + 2 hafta kontrol önerilir. (Ref: Defined ABR Core Peds/MSK)',
            'Tendon yırtığı yağ yastığı işareti ile ilişkili değildir.',
            'Osteomiyelit periost reaksiyonu ve kemik destrüksiyonu gösterir.'
        ]
    },
    {
        id: 942, category: 'pediatri', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined Peds: CNS',
        question: 'Çocukta kraniofarinjiom tipik BT/MRG bulgusu nedir?',
        options: ['Posterior fossa kisti', 'Suprasellar kistik+solid kitle + kalsifikasyon (adamantinamatöz tip)', 'İntraventriküler solid kitle', 'Pontin kitle'], correctAnswer: 1,
        explanations: [
            'Posterior fossa kisti Dandy-Walker veya arakhnoid kist düşündürür.',
            'Doğru. Kraniofarinjiom: suprasellar bölge, çocuklarda adamantinamatöz tip (%90): kistik+solid, kalsifikasyon (%90), "motor oil" kist içeriği (kolesterol/protein). MRG: T1 hiperintens kist (protein), T2 heterojen. Erişkinde papiller tip (3. ventrikül, kalsifikasyon nadir). Cerrahi + radyoterapi. Panhipopitüitarizm ve görme kaybı riski. (Ref: Defined FRCR 2A; Defined ABR Core)',
            'İntraventriküler solid kitle koroid pleksus papillomu veya subependimom.',
            'Pontin kitle diffüz midline gliom (DMG) düşündürür.'
        ]
    },

    // ─── MEME ───
    {
        id: 951, category: 'meme', difficulty: 'orta', year: 2, source: 'ABR Core; ACR BI-RADS',
        question: 'Mamografide mikrokalsifikasyonlarda BI-RADS 5 şüphesi artıran morfoloji hangisidir?',
        options: ['Yuvarlak homojen', 'İnce lineer/dallanma (pleomorfik/fine linear branching)', 'Kaba (coarse/popcorn)', 'Rim/eggshell'], correctAnswer: 1,
        explanations: [
            'Yuvarlak homojen kalsifikasyonlar genellikle benigndir (BI-RADS 2-3).',
            'Doğru. Fine linear branching / fine pleomorphic kalsifikasyonlar: düzensiz boyut, şekil ve dağılım → DCIS\'in intraduktal büyüme paternini yansıtır. Segmental veya lineer dağılım malignite şüphesini artırır. PPV >%50 → BI-RADS 5 (highly suggestive of malignancy). Stereotaktik vakum biyopsi endikasyonu. (Ref: ACR BI-RADS 5th Ed; Defined ABR Core)',
            'Kaba popcorn kalsifikasyon dejenere fibroadenomda görülür; benign.',
            'Rim kalsifikasyon yağ nekrozu veya kistlerde; benign.'
        ]
    },

    // ─── VASKÜLER ───
    {
        id: 961, category: 'vaskuler', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined IR: Oncology',
        question: 'Hepatosellüler karsinomda transarteriyel kemoembolizasyon (TACE) işlemi sırasında ne yapılır?',
        options: ['İV kemoterapi', 'Selektif hepatik arter kateterizasyonu + kemoterapi + embolizan enjeksiyonu', 'Portal ven embolizasyonu', 'Radyofrekans ablasyon'], correctAnswer: 1,
        explanations: [
            'İV kemoterapi sistemik tedavidir; TACE lokal/rejyonel tedavidir.',
            'Doğru. TACE: femoral arter → çölyak trunk → hepatik arter → tümör besleyenselektif kateterizasyon → kemoterapi (doxorubisin/cisplatin) + embolizan (lipiodol ± microsphere/gelfoam). Tümör beslenme kaynağı kesilir + lokal ilaç konsantrasyonu artar. DEB-TACE (drug-eluting beads): kontrollü ilaç salınımı. BCLC evre B (intermediate) ilk seçenek tedavi. (Ref: BCLC; Defined FRCR 2A IR)',
            'Portal ven embolizasyonu cerrahiye hazırlıkta rezidüel KC hipertrofisi için yapılır.',
            'RFA termal ablasyon yöntemidir; TACE\'den farklı modalite.'
        ]
    },

    // ─── BAŞ-BOYUN ───
    {
        id: 971, category: 'basboyun', difficulty: 'kolay', year: 2, source: 'ABR Core; Radiopaedia: Sinusitis',
        question: 'Akut sinüzitte BT\'de en sık tutulan sinüs hangisidir ve tipik bulgu nedir?',
        options: ['Frontal sinüs', 'Maksiller sinüs – hava-sıvı seviyesi veya total opasifikasyon', 'Etmoid sinüs', 'Sfenoid sinüs'], correctAnswer: 1,
        explanations: [
            'Frontal sinüs izole tutulumda komplike sinüzit düşünülür.',
            'Doğru. Akut sinüzit en sık maksiller sinüsü etkiler (ostiomeatal kompleks tıkanıklığı). BT: hava-sıvı seviyesi, mukozal kalınlaşma >3mm, total opasifikasyon. Komplikasyonlar: orbital selülit (etmoid komşuluk, lamina papyracea defekti), subdural ampiyem, kavernöz sinüs trombozu. (Ref: Defined ABR Core H&N)',
            'Etmoid sinüzit çocuklarda sık ve orbital komplikasyon riski yüksek.',
            'Sfenoid sinüzit komplikasyonları (kavernöz sinüs trombozu) ciddidir ancak en sık değildir.'
        ]
    },

    // ─── ÜROGENİTAL ───
    {
        id: 981, category: 'urogenital', difficulty: 'orta', year: 2, source: 'ABR Core; Defined GU',
        question: 'Adrenal feokromositomanın BT/MRG bulguları ve "10 kuralı" nedir?',
        options: ['Küçük homojen nodül', 'Büyük heterojen kitle + T2 hiperintens ("light bulb sign") + 10% kuralı', 'Kalsifiye kitle', 'Yağ dansiteli lezyon'], correctAnswer: 1,
        explanations: [
            'Küçük homojen nodül adrenal adenomu düşündürür.',
            'Doğru. Feokromositoma: adrenal medulladan köken alan katekolamin salgılayan tümör. BT: genellikle >3cm, heterojen, nekroz ± kalsifikasyon. MRG: T2 çok hiperintens ("light-bulb sign"). "10 kuralı": %10 bilateral, %10 ekstraadrenal (paragangliom), %10 malign, %10 familyal (MEN2, VHL, SDH). 24h idrarda metanefrin/VMA artışı tanısal. (Ref: Defined ABR Core GU)',
            'Kalsifiye kitle adrenal karsinomu düşündürür.',
            'Yağ dansiteli lezyon (≤10 HU) adenomu gösterir; feokromositoma değil.'
        ]
    },

    // ─── FİZİK ───
    {
        id: 991, category: 'fizik', difficulty: 'kolay', year: 1, source: 'ABR Core Physics; Bushberg',
        question: 'Floroskopide hasta radyasyon dozunu azaltmak için en etkili yöntem hangisidir?',
        options: ['kVp artırmak', 'Pulse rate/frame rate azaltmak + kolimasyon + son görüntü tutma (last image hold)', 'mAs artırmak', 'SID azaltmak'], correctAnswer: 1,
        explanations: [
            'kVp artışı penetrasyon artırır ancak dozu azaltmanın birincil yöntemi değil.',
            'Doğru. Floroskopi doz azaltma: pulse rate düşürme (30fps→15fps %50 doz ↓), kolimasyon (sadece ilgi alanı), last image hold (gereksiz ışınlamayı önler), virtual collimation, remove grid (pediatri). "ALARA" pratik uygulaması. Hasta-tüp mesafesini artırma (30cm kural) operatör dozunu azaltır. (Ref: Bushberg Ch.9; Defined ABR Core Physics)',
            'mAs artışı dozu artırır, azaltmaz.',
            'SID azaltmak görüntü büyütmesini değiştirir ancak dozu artırabilir.'
        ]
    },
    {
        id: 992, category: 'fizik', difficulty: 'zor', year: 4, source: 'FRCR Part 1; Defined Physics: MRI Safety',
        question: 'MRG güvenliğinde "quench" ne demektir ve riskleri nelerdir?',
        options: ['Gradient gürültüsü', 'Süperiletken mıknatısın ısınarak helyum gazının hızla buharlaşması → oksijen yer değiştirmesi riski', 'Kontrast reaksiyonu', 'RF yanığı'], correctAnswer: 1,
        explanations: [
            'Gradient gürültüsü akustik gürültü problemidir; quench değil.',
            'Doğru. Quench: süperiletken bobin kontrolsüz ısınma → sıvı helyum hızla gaz haline geçer (1L sıvı → 760L gaz). Riskler: odada O2 konsantrasyonu düşer → asfiksi, yüksek basınç → kapı açılmayabilir, ekipman hasarı. Quench borusu (vent pipe) gazı dışarı yönlendirir. Acil quench butonu hayati tehdit durumlarında (ferromanyetik cisim sıkışması) kullanılır. (Ref: ACR MRI Safety; Defined FRCR Part 1)',
            'Kontrast reaksiyonu nefrojenik sistemik fibroz veya anafilaksi olabilir.',
            'RF yanığı iletken materyallerin (kablolar, loop) RF enerji absorbe etmesiyle oluşur.'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B9);
