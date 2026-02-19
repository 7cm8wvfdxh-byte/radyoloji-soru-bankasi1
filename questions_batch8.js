// Batch 8 - Daha fazla soru, tüm modüller, dengeli zorluk/yıl
const EXTRA_QUESTIONS_B8 = [

    // ─── NÖRORADYOLOJİ ───
    {
        id: 801, category: 'noro', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: CT Anatomy',
        question: 'BT\'de internal kapsül hangi yapılar arasında yer alır?',
        options: ['Putamen ve talamus arasında', 'Lentiform nükleus (lateralde) ve kaudat nükleus + talamus (medialde)', 'İki serebral hemisfer arasında', 'Serebellum ve beyin sapı arasında'], correctAnswer: 1,
        explanations: [
            'Putamen ve talamus ayrı yapılardır ancak internal kapsülün tam sınırlarını tanımlamaz.',
            'Doğru. Internal kapsül önemli bir beyaz cevher yolarıdır. Lateral: lentiform nükleus (putamen + globus pallidus). Medial: kaudat nükleus (anterior bacak) ve talamus (posterior bacak). Anterior bacak (ALIC), genu, posterior bacak (PLIC). Laküner infarkt en sık lokalizasyon. Kortikospinal traktus PLIC\'den geçer. (Ref: Defined ABR Core Neuro)',
            'Falks serebri iki hemisfer arasındadır; internal kapsül değil.',
            'Serebellopontin köşe serebellum ile beyin sapı arasındadır.'
        ]
    },
    {
        id: 802, category: 'noro', difficulty: 'zor', year: 4, source: 'FRCR 2A; Defined Neuro: Advanced',
        question: 'MR perfüzyonda iskemik penumbra tanımı nedir?',
        options: ['İnfarkt çekirdeği', 'DWI-PWI mismatch: perfüzyon defekti > difüzyon kısıtlanması alanı', 'T2 hiperintensite', 'Kontrast tutulumu'], correctAnswer: 1,
        explanations: [
            'İnfarkt çekirdeği DWI kısıtlanma gösteren alandır; penumbra değildir.',
            'Doğru. Penumbra: perfüzyon bozuk (Tmax >6s, CBF düşük) ancak difüzyon normal → doku henüz infarkta girmemiş, kurtarılabilir. DWI-PWI mismatch oranı >1.8 ise mekanik trombektomi endikasyonu (DAWN/DEFUSE-3 kriterleri). Extended window (6-24 saat) tedavi kararında perfüzyon kritik. (Ref: DAWN Trial; Defined FRCR 2A)',
            'T2 hiperintensite vazojenik ödem/subakut dönemi gösterir; penumbra değil.',
            'Kontrast tutulumu subakut dönemde kan-beyin bariyeri bozulmasında görülür.'
        ]
    },
    {
        id: 803, category: 'noro', difficulty: 'orta', year: 2, source: 'ABR Core; Radiopaedia: Myelopathy',
        question: 'Servikal miyelopati tanısında MRG\'de spinal kordda hangi sinyal değişikliği beklenir?',
        options: ['T1 hiperintens', 'T2 hiperintens sinyal (ödem/gliozis)', 'T2 hipointens', 'Normal sinyal'], correctAnswer: 1,
        explanations: [
            'T1 hiperintensite subakut kanama veya yağ gösterir; miyelopati değil.',
            'Doğru. Servikal miyelopati: spinal kord kompresyonu (disk hernisi, spondiloz, OPLL) → kord içi T2 hiperintens sinyal = ödem ve/veya gliozis. T1 hipointens sinyal daha ileri evre (kavitasyon) gösterir ve kötü prognoz. Cerrahi (laminoplasti/diskektomi) endikasyonu: progresif nörolojik defisit + MRG bulgusu. (Ref: Defined ABR Core Neuro)',
            'T2 hipointens hemosiderin birikimi veya kalsifikasyonu gösterir.',
            'Normal sinyal miyelopatiyi dışlamaz ancak tipik bulgu T2 hiperintensitedir.'
        ]
    },

    // ─── TORAKS ───
    {
        id: 811, category: 'toraks', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Mediastinal Lines',
        question: 'PA akciğer grafisinde azygoözofageal resesin genişlemesi hangi patolojiyi düşündürür?',
        options: ['Pnömotoraks', 'Posterior mediastinal kitle veya subkarinal LAP', 'Plevral efüzyon', 'Atelektazi'], correctAnswer: 1,
        explanations: [
            'Pnömotoraks plevral alanda hava gösterir; mediastinal çizgileri etkilemez.',
            'Doğru. Azygoözofageal reses: sağ alt paratrakeal-subkarinal bölgede normal konkav çizgi. Konveksleşme veya genişleme: subkarinal LAP, özofagus kitlesi, hiyatal herni, sol atrium genişlemesi. Sarkoidoz ve lenfomada bilateral hiler + subkarinal LAP değerlendirmesinde kritik. (Ref: Defined ABR Core Thoracic; Felson)',
            'Plevral efüzyon lateral bazalde kostofrenik sinüs küntleşmesi gösterir.',
            'Atelektazi volüm kaybı ve fissür deplasmanı gösterir.'
        ]
    },
    {
        id: 812, category: 'toraks', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined Thoracic: Airway',
        question: 'BT\'de bronşektazi tanısı için gerekli bulgu nedir?',
        options: ['Bronş duvar kalınlaşması', 'Bronş luminal çapı > eşlik eden pulmoner arter çapı (signet ring sign)', 'Mukus tıkaçları', 'Hava hapsi'], correctAnswer: 1,
        explanations: [
            'Bronş duvar kalınlaşması bronşektaziye eşlik edebilir ancak tek başına tanısal değildir.',
            'Doğru. Signet ring sign: dilate bronş (yüzük) + eşlik eden küçük pulmoner arter (taş) → bronş/arter oranı >1.0 (normal ~0.7). Tipleri: silindirik, varikoz, kistik (en ağır). Traksiyon bronşektazisi fibrotik ILD\'de görülür. Kistik fibrozis üst lob dominant. (Ref: Defined FRCR 2A Thoracic; Naidich)',
            'Mukus tıkaçları bronşektazinin komplikasyonudur; tanısal kriter değildir.',
            'Hava hapsi küçük havayolu hastalığının dolaylı bulgusudur.'
        ]
    },
    {
        id: 813, category: 'toraks', difficulty: 'zor', year: 3, source: 'ABR Core; BTS Guidelines',
        question: 'Plevral sıvının eksüda-transüda ayrımında Light kriterleri nelerdir?',
        options: ['Sadece protein düzeyi', 'Protein oranı >0.5 veya LDH oranı >0.6 veya LDH >2/3 üst sınır = eksüda', 'Sadece glukoz düzeyi', 'Sadece renge göre ayrım'], correctAnswer: 1,
        explanations: [
            'Tek başına protein düzeyi yetersizdir; çoklu kriter değerlendirilir.',
            'Doğru. Light kriterleri (herhangi biri pozitifse eksüda): plevral/serum protein >0.5, plevral/serum LDH >0.6, plevral LDH > serum üst sınırının 2/3\'ü. Eksüda nedenleri: enfeksiyon, malignite, PE, otoimmün. Transüda: KKY, siroz, nefrotik sendrom. BT\'de plevral kalınlaşma ve nodülarite malignite düşündürür. (Ref: Light Criteria; Defined ABR Core)',
            'Glukoz düzeyi parapnömonik efüzyon ve romatoid plörezide düşer; ayrım kriteri değildir.',
            'Renge göre ayrım güvenilir değildir; hemorajik efüzyon hem eksüda hem transüda olabilir.'
        ]
    },

    // ─── ABDOMEN ───
    {
        id: 821, category: 'abdomen', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: US Biliary',
        question: 'US\'de koledok (common bile duct) çapı kaç mm üzerinde patolojik genişleme kabul edilir?',
        options: ['3mm', '6-7mm (kolesistektomi sonrası 10mm)', '12mm', '15mm'], correctAnswer: 1,
        explanations: [
            '3mm normal intahepatik safra yolları çapına yakındır.',
            'Doğru. Koledok normal çapı: <6-7mm. Kolesistektomi sonrası <10mm kabul edilebilir. >7mm obstrüktif sarılık araştırılmalı: taş, tümör (kolanjiokarsinom, pankreas ba­şı adenokarsinomu), striktür. "Double duct sign": hem koledok hem Wirsung dilate → pankreas başı patolojisi. (Ref: Defined ABR Core GI; ACR Appropriateness)',
            '12mm belirgin dilatasyon olup kesinlikle patolojik; eşik değer 6-7mm\'dir.',
            '15mm ciddi obstrüksiyon seviyesidir.'
        ]
    },
    {
        id: 822, category: 'abdomen', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined GI: Pancreas',
        question: 'Akut pankreatitte BT severity index (CTSI/Balthazar) skoru ne değerlendirir?',
        options: ['Sadece pankreas boyutunu', 'Pankreas inflamasyonu derecesi + nekroz yüzdesi', 'Amilaz düzeyini', 'Etyolojiyi'], correctAnswer: 1,
        explanations: [
            'Pankreas boyutu CTSI\'ın bir parçası değildir.',
            'Doğru. CTSI (Modified Balthazar): pankreas inflamasyonu (Grade A-E, 0-4 puan) + nekroz yüzdesi (<30%: 2, 30-50%: 4, >50%: 6 puan). Toplam 0-10. CTSI ≥7: ciddi pankreatit, yüksek morbidite ve mortalite. BT 72 saat sonra çekilmelidir (erken BT nekrozu gösteremez). (Ref: Balthazar Classification; Defined FRCR 2A)',
            'Amilaz düzeyi biyokimyasal tanı kriteridir; radyolojik skorda yer almaz.',
            'Etyoloji (safra taşı, alkol) CTSI\'da değerlendirilmez.'
        ]
    },
    {
        id: 823, category: 'abdomen', difficulty: 'zor', year: 4, source: 'ABR Core; ESGAR Guidelines',
        question: 'Rektal kanser MRG evrelemesinde CRM (circumferential resection margin) neden önemlidir?',
        options: ['Tümör boyutunu gösterir', 'CRM ≤1mm → yüksek lokal nüks riski → neoadjuvan tedavi endikasyonu', 'Lenf nodu sayısını belirler', 'Uzak metastazı gösterir'], correctAnswer: 1,
        explanations: [
            'Tümör boyutu evrelemede T kategorisinde değerlendirilir; CRM değil.',
            'Doğru. CRM: tümörün mezorektum fasya (MRF)\'ya en yakın mesafesi. ≤1mm (threatened CRM): cerrahi sonrası pozitif sınır ve lokal nüks riski çok yüksek → neoadjuvan kemoradyoterapi endikasyonu. MRG yüksek çözünürlüklü aksiyel T2W ile MRF\'yi direkt görüntüler. TME cerrahisinin kalitesini belirler. (Ref: ESGAR Rectal Cancer; Defined ABR Core)',
            'Lenf nodu değerlendirmesi N evrelemesinde ele alınır.',
            'Uzak metastaz M evrelemesidir; CRM\'den bağımsız.'
        ]
    },

    // ─── KAS-İSKELET ───
    {
        id: 831, category: 'msk', difficulty: 'kolay', year: 1, source: 'ABR Core; Defined MSK Blueprint',
        question: 'Kemik yaşı değerlendirmesinde en sık kullanılan yöntem hangisidir?',
        options: ['Pelvis grafisi', 'Sol el-bilek grafisi (Greulich-Pyle atlası)', 'Dizin AP grafisi', 'Servikal vertebra grafisi'], correctAnswer: 1,
        explanations: [
            'Pelvis grafisi kalça displazisi değerlendirmesinde kullanılır.',
            'Doğru. Sol el-bilek PA grafisi: Greulich-Pyle (atlas karşılaştırma) veya TW3 (Tanner-Whitehouse, sayısal) yöntemiyle kemik yaşı. Aplık karpal kemikler ve falanks epifiz merkezleri ile yaş tayini. Endokrinolojik bozukluklar, büyüme geriliği, puberte evaluasyonunda kullanılır. Sol el yapay dominant el kullanımından kaçınmak için tercih edilir. (Ref: Defined ABR Core MSK; Greulich-Pyle Atlas)',
            'Diz grafisi nadiren kemik yaşı amacıyla kullanılır; Risser skoru skolyozda kullanılır.',
            'Servikal vertebra grafisi ortodontide kullanılabilir ancak standart yöntem değildir.'
        ]
    },
    {
        id: 832, category: 'msk', difficulty: 'orta', year: 2, source: 'FRCR 2A; Radiopaedia: Meniscus Tears',
        question: 'Diz MRG\'de menisküs yırtığının kesin bulgusu nedir?',
        options: ['Menisküs içi sinyal artışı', 'Artiküler yüzeye uzanan lineer hiperintens sinyal (Grade 3)', 'Perimeniskal ödem', 'Baker kisti'], correctAnswer: 1,
        explanations: [
            'Menisküs içi sinyal artışı (Grade 1-2) dejeneratif değişiklik olabilir; yırtık değil.',
            'Doğru. Menisküs yırtığı (Grade 3): lineer hiperintens sinyal en az bir artiküler yüzeye (tibial veya femoral) uzanır. Sagittal ve koronal PD-FS sekanslarda değerlendirilir. Bucket-handle yırtık: deplase fragman interkondiler çentiğe → "double PCL sign". Horizontal, vertikal, radyal, kompleks yırtık tipleri. (Ref: Defined FRCR 2A MSK; Stoller)',
            'Perimeniskal ödem yırtığa eşlik edebilir ancak tanısal değildir.',
            'Baker kisti (popliteal kist) menisküs yırtığına sekonder olabilir; direkt yırtık bulgus değildir.'
        ]
    },
    {
        id: 833, category: 'msk', difficulty: 'zor', year: 3, source: 'ABR Core; Defined MSK: Tumor-like',
        question: 'Langerhans hücreli histiositoz (LCH) kemik lezyonu en çok hangi yaş grubunda ve nerede görülür?',
        options: ['Yaşlılarda uzun kemik metafizi', 'Çocuk/genç erişkin: kafatası, mandibula, uzun kemik diyafizi', 'Yenidoğanda vertebra', 'Orta yaşta pelvis'], correctAnswer: 1,
        explanations: [
            'Yaşlılarda uzun kemik metafiz lezyonları genellikle metastaz veya myelomdur.',
            'Doğru. LCH (eozinofilik granülom): 5-15 yaş, en sık kafatası (coğrafi litik, beveled edge/"button sequestrum"), mandibula ("floating teeth"), femur/humerus diyafizi. Vertebra plana (vertebra kompresyonu). Soliter veya multifokal. Radyografi: iyi sınırlı litik lezyon, periost reaksiyonu olabilir → agresif tümörü taklit edebilir. (Ref: Defined ABR Core MSK; Greenspan)',
            'Yenidoğanda vertebra plana LCH\'de çok nadir; daha büyük çocuklarda görülür.',
            'Orta yaşta pelvis lezyonu metastaz veya myelom düşündürür.'
        ]
    },

    // ─── PEDİATRİK ───
    {
        id: 841, category: 'pediatri', difficulty: 'kolay', year: 1, source: 'ABR Core; Defined Peds: Neonatal',
        question: 'Yenidoğanda "beyaz akciğer" (bilateral yaygın opasifikasyon) en sık nedeni nedir?',
        options: ['Pnömotoraks', 'Respiratuar distres sendromu (RDS/HMD)', 'Konjenital kalp hastalığı', 'Aspirasyon pnömonisi'], correctAnswer: 1,
        explanations: [
            'Pnömotoraks tek taraflı hiperlüsensi gösterir.',
            'Doğru. RDS (Hyalin Membran Hastalığı): prematüre (sürfaktan eksikliği), bilateral simetrik retikülgranüler opasiteler → ileri evrede "beyaz akciğer" (white-out), hava bronkogramı, düşük volüm. Tedavi: sürfaktan + mekanik ventilasyon. Term bebekte TTN (transient tachypnea) düşünülür. (Ref: Defined ABR Core Peds)',
            'KKH\'de kardiyomegali ve pulmoner vasküler kongestion paterni farklıdır.',
            'Aspirasyon pnömonisi genellikle asimetrik ve fokal opasiteler gösterir.'
        ]
    },
    {
        id: 842, category: 'pediatri', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined Peds: Abdomen',
        question: 'Çocukta böbrek kitlesi saptandığında Wilms tümörü ile nöroblastom ayrımında en önemli radyolojik özellik nedir?',
        options: ['Kitle boyutu', 'Wilms: intrarenal kitle, böbreği deforme eder; Nöroblastom: ekstrarenal (adrenal), damarları sarar', 'Kalsifikasyon varlığı', 'Yaş dağılımı'], correctAnswer: 1,
        explanations: [
            'Kitle boyutu her ikisinde de büyük olabilir; ayırıcı değildir.',
            'Doğru. Wilms (nefroblastom): böbrekten köken alır, böbreği deforme eder ("claw sign"), genellikle iyi sınırlı, renal vene uzanım gösterebilir. Nöroblastom: adrenal/paravertebral kökenli, böbreği aşağı iter (ekstrarenal), damarları çevreleyip sarar (vessel encasement), kalsifikasyon %90, midline geçer. (Ref: Defined FRCR 2A Peds; Defined ABR Core)',
            'Kalsifikasyon nöroblastomda %90 varken Wilms\'de sadece %10 görülür.',
            'Her ikisi de 1-5 yaş grubunda görülür; yaş farkı güçlü ayırıcı değildir.'
        ]
    },
    {
        id: 843, category: 'pediatri', difficulty: 'zor', year: 3, source: 'ABR Core; Defined Peds: Skeletal Dysplasia',
        question: 'Çocukta metafizer düzensizlik + kemik kısalığı + kısa boy: en olası tanı nedir?',
        options: ['Osteogenezis imperfekta', 'Akondroplazi (rizomelik kısalık + trident el + lumbar stenoz)', 'Osteopetroz', 'Raşitizm'], correctAnswer: 1,
        explanations: [
            'OI\'de kemikler kırılgan ancak metafizer düzensizlik yoktur; gravilik skalası Sillence sınıflamasıyla.',
            'Doğru. Akondroplazi: en sık non-letal iskelet displazisi (FGFR3 mutasyonu). Rizomelik (proksimal) kısalık, makrosefali frontal bossing, trident el, dar foramen magnum, kısa pediküller → lumbar spinal stenoz. Grafi: kısa geniş uzun kemikler, metafizer flaring, dar ve kısa iliac kanatlar ("tombstone pelvis"). (Ref: Defined ABR Core MSK/Peds; Greenspan)',
            'Osteopetroz tüm kemiklerde diffüz skleroz gösterir; metafiz düzensizliği yoktur.',
            'Raşitizm metafizer cupping/fraying gösterir ancak kemik kısalığı farklı paterdedir.'
        ]
    },

    // ─── MEME ───
    {
        id: 851, category: 'meme', difficulty: 'kolay', year: 1, source: 'ABR Core; ACR BI-RADS',
        question: 'Mamografide parankimal dansite ACR kategorileri nelerdir?',
        options: ['2 kategori', '4 kategori: a (almost entirely fatty) → d (extremely dense)', '3 kategori', '5 kategori'], correctAnswer: 1,
        explanations: [
            '2 kategori BI-RADS\'ın eski versiyonlarında vardı.',
            'Doğru. ACR meme dansitesi: a) almost entirely fatty (neredeyse tamamen yağ), b) scattered fibroglandular densities (dağınık), c) heterogeneously dense (heterojen dens), d) extremely dense (çok dens). Kategori c-d: mamografi duyarlılığı düşer, ek tarama (US/MRG) önerilebilir. Birçok eyalet/ülkede dens meme bildirim zorunluluğu var. (Ref: ACR BI-RADS 5th Ed.)',
            'Eski BI-RADS\'ta 4 kategori (1-4) vardı ancak güncel 4 harf (a-d) kullanılır.',
            'BI-RADS değerlendirme kategorileri 0-6 arası 7 tanedir; dansite kategorisi 4\'tür.'
        ]
    },
    {
        id: 852, category: 'meme', difficulty: 'zor', year: 4, source: 'FRCR 2A; Defined Breast: Advanced',
        question: 'Aksiller lenf nodu metastazını değerlendirmede US\'de en güvenilir kriter hangisidir?',
        options: ['Boyut >1cm', 'Kortikal kalınlaşma >3mm + hilum kaybı + yuvarlak morfoloji', 'Vaskülarite artışı', 'Kalsifikasyon'], correctAnswer: 1,
        explanations: [
            'Boyut tek başına güvenilir değildir; reaktif LAP de büyük olabilir.',
            'Doğru. Aksiller LAP metastaz kriterleri: fokal veya diffüz kortikal kalınlaşma >3mm, yağlı hilum kaybı/ekilimi, yuvarlak morfoloji (long/short axis ratio <2). US eşliğinde İİAB veya kor biyopsi ile doğrulama. Neoadjuvan öncesi US+biyopsi sentinel lenf nodu biyopsisini gereksiz kılabilir. (Ref: Defined FRCR 2A Breast)',
            'Vaskülarite artışı nonspesifiktir; reaktif LAP\'ta da görülür.',
            'Kalsifikasyon aksiller düğümlerde nadir; metastatik musinöz veya papiller karsinom.'
        ]
    },

    // ─── VASKÜLER ───
    {
        id: 861, category: 'vaskuler', difficulty: 'kolay', year: 1, source: 'ABR Core; SIR Core',
        question: 'Ultrason eşliğinde girişimlerde "out-of-plane" ve "in-plane" teknik arasındaki fark nedir?',
        options: ['Hasta pozisyonu farkı', 'In-plane: iğne prob uzun aksında (tam görünür); out-of-plane: prob kısa aksında (sadece uç)', 'Frekans farkı', 'Kontrast kullanımı'], correctAnswer: 1,
        explanations: [
            'Hasta pozisyonu teknikle ilişkili değildir.',
            'Doğru. In-plane: iğne prob uzun ekseni boyunca ilerler → iğnenin tüm şaftı ve ucu görülür, derin yapılarda tercih. Out-of-plane: iğne prob kısa ekseni boyunca girer → sadece iğne kesiti/ucunu gösterir, yüzeyel yapılarda hızlı erişim. Her iki tekniğin avantaj/dezavantajı bilinmeli. (Ref: SIR Core Curriculum; Defined ABR Core IR)',
            'Frekans seçimi doku derinliğine göre yapılır; teknik farkı değildir.',
            'Kontrast kullanımı biyopsi tekniğinden bağımsızdır.'
        ]
    },
    {
        id: 862, category: 'vaskuler', difficulty: 'zor', year: 4, source: 'FRCR 2A; Defined IR: Embolization',
        question: 'Travmatik splenik yaralanmada anjiyografik embolizasyonun endikasyonu nedir?',
        options: ['Tüm splenik yaralanmalar', 'AAST Grade III-V + aktif kanama/psödoanevrizma + hemodinamik stabil olan hasta', 'Sadece Grade V', 'Yalnızca çocuklarda'], correctAnswer: 1,
        explanations: [
            'Grade I-II yaralanmalarda genellikle konservatif takip yeterlidir.',
            'Doğru. Splenik embolizasyon endikasyonu: AAST Grade ≥III + kontrastlı BT\'de aktif ekstravazasyon veya psödoanevrizma + hemodinamik stabil (instabil → acil splenektomi). Proksimal (ana splenik arter) veya selektif (süperselektif) embolizasyon. Amaç: dalağı koruyarak (nonoperatif management) kanamayı durdurmak. Başarı oranı %85-95. (Ref: AAST Grading; Defined FRCR 2A IR)',
            'Grade V genellikle parçalanmış dalaktır ve splenektomi gerektirebilir.',
            'Embolizasyon hem çocuklarda hem erişkinlerde uygulanır.'
        ]
    },

    // ─── BAŞ-BOYUN ───
    {
        id: 871, category: 'basboyun', difficulty: 'orta', year: 2, source: 'ABR Core; Radiopaedia: Salivary Glands',
        question: 'Parotis bezinde en sık görülen malign tümör hangisidir?',
        options: ['Pleomorfik adenom', 'Mukoepidermoid karsinom', 'Warthin tümörü', 'Adenoid kistik karsinom'], correctAnswer: 1,
        explanations: [
            'Pleomorfik adenom en sık tükürük bezi tümörüdür ancak benigndir.',
            'Doğru. Mukoepidermoid karsinom: parotiste en sık malign tümör (tüm tükürük bezi malignitelerinin %30). Düşük-orta-yüksek grade. BT/MRG: infiltratif veya iyi sınırlı kitle, düşük grade benign benzeri görünebilir. Fasiyal sinir (CN VII) invazyonu malignite göstergesi (facial palsy). Submandibüler bezde adenoid kistik karsinom görece daha sık. (Ref: Defined ABR Core H&N)',
            'Warthin tümörü benign, genellikle bilateral/multifokal, erkeklerde sık.',
            'Adenoid kistik karsinom perinöral yayılım gösterir ancak parotiste en sık malign tümör değildir.'
        ]
    },
    {
        id: 872, category: 'basboyun', difficulty: 'zor', year: 3, source: 'FRCR 2A; Defined H&N: Temporal Bone',
        question: 'Temporal kemik BT\'de tegmen timpani defekti neden önemlidir?',
        options: ['İşitme kaybına neden olur', 'BOS fistülü ve/veya ensefalosel riski (meningoense falosel)', 'Fasial sinir felci yapar', 'Mastoidit komplikasyonu'], correctAnswer: 1,
        explanations: [
            'İşitme kaybı ossikül patolojisi veya koklear hastalıkla ilişkili.',
            'Doğru. Tegmen timpani: orta kulak tavanını oluşturan ince kemik plak. Defekt → BOS sızıntısı orta kulağa (BOS otoresi), meningoensefalsel hernisi. Kronik otit, kolesteatom erozyonu veya spontan defekt nedeniyle oluşabilir. Yüksek çözünürlüklü temporal kemik BT → 0.6mm kesit ile değerlendirme. Cerrahi onarım gerekir. (Ref: Defined FRCR 2A H&N)',
            'Fasiyal sinir felci fasiyal kanal patolojisi ile ilişkilidir.',
            'Mastoidit komplikasyonu olabilir ancak primer önem BOS fistülüdür.'
        ]
    },

    // ─── ÜROGENİTAL ───
    {
        id: 881, category: 'urogenital', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Renal US',
        question: 'US\'de hidronefroz derecelendirmesinde Grade 2 ne anlama gelir?',
        options: ['Normal', 'Renal pelvis + kalikslerin dilatasyonu (parankimal koruma)', 'Sadece renal pelvis genişlemesi', 'Parankimal incelme ile birlikte ciddi dilatasyon'], correctAnswer: 1,
        explanations: [
            'Normal böbrek SFU Grade 0\'dır.',
            'Doğru. SFU (Society of Fetal Urology) hidronefrozhrefoz dereceleme: 0=normal, 1=sadece pelvis genişleme, 2=pelvis+kaliksler dilate ancak parankimal kalınlık korunmuş, 3=pelvis+kaliksler dilate+parankimal incelme, 4=ciddi incelme (kortikal atrofi). Grade 2 orta dereceli obstrüksiyonda görülür. (Ref: SFU Grading; Defined ABR Core GU)',
            'Sadece renal pelvis genişlemesi SFU Grade 1\'dir.',
            'Parankimal incelme ile ciddi dilatasyon SFU Grade 3-4\'tür.'
        ]
    },
    {
        id: 882, category: 'urogenital', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined GU: Prostate',
        question: 'Prostat MRG\'de transizyonel zonda PI-RADS değerlendirmesinde dominant sekans hangisidir?',
        options: ['DWI', 'T2 ağırlıklı görüntüler', 'Dinamik kontrastlı (DCE)', 'T1 ağırlıklı'], correctAnswer: 1,
        explanations: [
            'DWI periferal zonda dominant; transizyonel zonda sekonder rolde.',
            'Doğru. PI-RADS v2.1: TZ\'de T2W dominant sekans. BPH nodülleri T2\'de değişken sinyal gösterir → "erased charcoal sign" ve lentiküler homojen lezyonlar benign. Klinik anlamlı kanser: T2\'de non-circumscribed, homojen hipointens, ≥1.5cm. PZ\'de ise DWI/ADC dominant. TZ malignitesi prostat kanserlerinin %25-30\'unu oluşturur. (Ref: PI-RADS v2.1; Defined FRCR 2A GU)',
            'DCE her iki zonda sekonder/yardımcı roldedir.',
            'T1W morfolojik değerlendirmede kullanılmaz; kanama tespiti için önemlidir.'
        ]
    },

    // ─── FİZİK ───
    {
        id: 891, category: 'fizik', difficulty: 'kolay', year: 1, source: 'ABR Core Physics; Bushberg',
        question: 'US\'de frekans artışının görüntü üzerindeki temel etkisi nedir?',
        options: ['Penetrasyon artar', 'Spatial rezolüsyon artar ancak penetrasyon (derinlik) azalır', 'Temporal rezolüsyon artar', 'Kontrast rezolüsyon artar'], correctAnswer: 1,
        explanations: [
            'Frekans artışı penetrasyonu AZALTIR (doku attenuasyonu artar).',
            'Doğru. Yüksek frekans (7-18MHz): dalga boyu kısalır → aksiyel rezolüsyon artar (daha ince detay) ancak doku attenuasyonu artar → penetrasyon azalır. Yüzeyel yapılar (tiroid, meme, kas) 7-15MHz; derin yapılar (abdomen, pelvis) 2-5MHz. Trade-off: rezolüsyon ↑ = penetrasyon ↓. (Ref: Bushberg Ch.14; Defined ABR Core Physics)',
            'Temporal rezolüsyon frame rate ve line density ile ilişkilidir.',
            'Kontrast rezolüsyon frekansla direkt ilişkili değildir.'
        ]
    },
    {
        id: 892, category: 'fizik', difficulty: 'orta', year: 2, source: 'FRCR Part 1; Defined Physics: CT',
        question: 'Dual-energy BT\'nin temel prensibi ve klinik kullanımı nedir?',
        options: ['Çift kontrast enjeksiyonu', 'İki farklı enerji seviyesinde eşzamanlı tarama → materyal ayrıştırma', 'Çift dedektör sırası', 'İki farklı hasta pozisyonu'], correctAnswer: 1,
        explanations: [
            'Dual-energy kontrast tekniği ile ilgili değildir.',
            'Doğru. DECT: 80kVp + 140kVp (veya rapid kVp switching/dual-layer) → K-edge farkları ile materyal ayrıştırma. Klinik kullanımlar: gut tanısında ürik asit kristal tespiti (monosodyum ürat), sanal non-kontrast görüntü (renal taşlarda iod subtraksiyon), PE\'de iyot haritası (perfüzyon defekti), metal artefakt azaltma. (Ref: Defined FRCR Part 1; Defined ABR Core Physics)',
            'Çift dedektör sırası dual-source BT\'nin sadece bir yöntemidir; genel prensip değil.',
            'Hasta pozisyonu dual-energy ile ilgisizdir.'
        ]
    },
    {
        id: 893, category: 'fizik', difficulty: 'zor', year: 3, source: 'ABR Core Physics; ICRP Publication',
        question: 'Deterministik ve stokastik radyasyon etkileri arasındaki temel fark nedir?',
        options: ['Doz farkı yok', 'Deterministik: eşik dozu var, ciddiyet dozla artar; stokastik: eşik yok, olasılık dozla artar', 'Sadece süre ile ilgili', 'Sadece çocuklarda geçerli'], correctAnswer: 1,
        explanations: [
            'Doz eşiği en temel farktır.',
            'Doğru. Deterministik (tissue reaction): eşik doz geçilince ortaya çıkar (katarakt >0.5Gy, saç dökülmesi >3Gy, eritema >2Gy). Ciddiyet dozla artar. Stokastik (kanser indüksiyonu + herediter): eşik yok (LNT modeli), olasılık dozla artar ama ciddiyet dozdan bağımsız. ALARA prensibi her iki etkiyi minimize eder. (Ref: ICRP 103; Defined ABR Core Physics)',
            'Süre her iki etki tipinde de değişkendir.',
            'Her yaş grubunda geçerlidir; çocuklarda stokastik risk daha yüksektir.'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B8);
