// Radyoloji Yeterlilik Sınavı - Soru Bankası
// ═══════════════════════════════════════════
// Kaynaklar:
//   • ABR (American Board of Radiology) CORE Exam Content
//   • FRCR (Royal College of Radiologists) Part 2A SBA Format
//   • EDiR (European Diploma in Radiology) Curriculum
//   • TRD (Türk Radyoloji Derneği) Yeterlilik Sınavı Müfredatı
//   • Radiopaedia.org referans içerikleri
//   • STATdx diagnostic criteria
// Referans Kitaplar:
//   • Grainger & Allison's Diagnostic Radiology
//   • Fundamentals of Diagnostic Radiology (Brant & Helms)
//   • Primer of Diagnostic Imaging (Weissleder)
//   • ACR Appropriateness Criteria

const MODULES = [
    { id: 'noro', name: 'Nöroradyoloji', emoji: '🧠', color: '#6366f1' },
    { id: 'toraks', name: 'Toraks Radyolojisi', emoji: '🫁', color: '#3b82f6' },
    { id: 'abdomen', name: 'Abdomen Radyolojisi', emoji: '🏥', color: '#10b981' },
    { id: 'msk', name: 'Kas-İskelet', emoji: '🦴', color: '#f59e0b' },
    { id: 'pediatri', name: 'Pediatrik Radyoloji', emoji: '👶', color: '#ec4899' },
    { id: 'meme', name: 'Meme Radyolojisi', emoji: '🩺', color: '#f43f5e' },
    { id: 'vaskuler', name: 'Vasküler/Girişimsel', emoji: '💉', color: '#ef4444' },
    { id: 'basboyun', name: 'Baş-Boyun', emoji: '👤', color: '#8b5cf6' },
    { id: 'urogenital', name: 'Ürogenital', emoji: '🫘', color: '#14b8a6' },
    { id: 'fizik', name: 'Radyofizik', emoji: '⚛️', color: '#f97316' }
];

const QUESTIONS = [
    // ─── NÖRORADYOLOJİ (ABR Core / FRCR 2A / EDiR) ───
    {
        id: 1, category: 'noro', source: 'ABR Core – Neuroradiology; Radiopaedia: Acute Ischemic Stroke',
        question: 'Difüzyon ağırlıklı MRG\'de akut iskemik inmede hangi bulgu beklenir?',
        options: ['T2 sinyal artışı', 'Difüzyon kısıtlanması (parlak sinyal)', 'Kontrast tutulumu', 'T1 sinyal artışı'], correctAnswer: 1,
        explanations: [
            'T2 sinyal artışı akut dönemde (ilk 6-12 saat) belirgin değildir; vazojenik ödem ile subakut dönemde ortaya çıkar.',
            'Doğru. Sitotoksik ödem → su moleküllerinin hareketi kısıtlanır → DWI parlak, ADC düşük sinyal. İlk 30 dk\'da bile saptanabilir. (Ref: Brant & Helms, Ch.4)',
            'Kontrast tutulumu akut dönemde beklenmez; kan-beyin bariyeri bozulmasıyla subakut dönemde (1-2 hafta) ortaya çıkar.',
            'T1 sinyal artışı akut inmede yoktur; subakut hemorajik transformasyonda methemoglobin birikimi ile T1 kısalması olabilir.'
        ]
    },
    {
        id: 2, category: 'noro', source: 'FRCR 2A – CNS; Grainger & Allison Ch.56: Demyelinating Disease',
        question: 'Multipl sklerozda periventrikülär plakların en karakteristik görünümü hangisidir?',
        options: ['Dawson parmakları', 'Tumefaktif demiyelinizasyon', 'Lhermitte belirtisi', 'Uhthoff fenomeni'], correctAnswer: 0,
        explanations: [
            'Doğru. Lateral ventriküllere dik uzanan perivenüler plaklar. Sagittal FLAIR\'de en iyi görülür. MS tanı kriterlerinde (McDonald 2017) periventrikülär tutulum anahtar lokalizasyondur.',
            'Tumefaktif demiyelinizasyon >2cm çaplı, yer kaplayan lezyon olup MS\'in nadir formu/ayırıcı tanısıdır; MS\'in tipik görünümü değildir.',
            'Lhermitte belirtisi boyun fleksiyonunda elektrik çarpması hissidir – klinik semptom olup radyolojik bulgu değildir.',
            'Uhthoff fenomeni ısı artışında geçici görme bulanıklığıdır – klinik semptom, radyolojik bulgu değil.'
        ]
    },
    {
        id: 3, category: 'noro', source: 'ABR Core – Neuroradiology; STATdx: Posterior Fossa Tumors in Children',
        question: 'Çocukluk çağında posterior fossada kistik+mural nodül gösteren tümör hangisidir?',
        options: ['Medulloblastom', 'Ependimom', 'Hemanjioblastom', 'Pilositik astrositom'], correctAnswer: 3,
        explanations: [
            'Medulloblastom solid, homojen, vermis kaynaklı midline kitledir. WHO Grade IV. Drop metastaz yapar. Kistik+nodül paterni tipik değildir.',
            'Ependimom 4. ventrikülden köken alır, foraminalardan "plastic" uzanır. Kalsifikasyon (%50) ve heterojen boyanma gösterir.',
            'Hemanjioblastom da kist+nodül gösterir ancak erişkinlerde sıktır. Von Hippel-Lindau sendromu ile ilişkili (VHL geni, kromozom 3).',
            'Doğru. WHO Grade I. Çocuklarda en sık posterior fossa tümörü. Kistik kitle + parlak kontrast tutan mural nodül patognomoniktir. (Ref: Brant & Helms, Ch.7)'
        ]
    },
    {
        id: 4, category: 'noro', source: 'EDiR Curriculum – Neuroradiology; Radiopaedia: Epidural Hematoma',
        question: 'BT\'de bikonveks (lens şeklinde) hiperdens ekstra-aksiyel koleksiyon hangi patolojiyi gösterir?',
        options: ['Kronik subdural hematom', 'Akut epidural hematom', 'Araknoid kist', 'Subaraknoid kanama'], correctAnswer: 1,
        explanations: [
            'Kronik subdural hematom hilal (konkav/kresent) şeklinde hipo/izodans koleksiyondur. Sutür hatlarını geçer, falks/tentorium altında yayılır.',
            'Doğru. Akut epidural hematom: bikonveks, hiperdens, genellikle temporal kemik kırığı + orta meningeal arter yırtılması. Sutür hatlarını geçmez. (Ref: Grainger & Allison Ch.55)',
            'Araknoid kist BOS dansitesinde (0-15 HU) ekstra-aksiyel koleksiyondur; hiperdens değildir.',
            'SAK bazal sisternlerde, silvian fissürlerde ve sulkuslarda yayılır; lokalize bikonveks koleksiyon oluşturmaz.'
        ]
    },
    {
        id: 5, category: 'noro', source: 'ABR Core – Neuroradiology; ACR Appropriateness Criteria: Pituitary Adenoma',
        question: 'Hipofiz makroadenomunda en sık beklenen görme alanı defekti hangisidir?',
        options: ['Homonim hemianopsi', 'Bitemporal hemianopsi', 'Santral skotom', 'Altitudinal defekt'], correctAnswer: 1,
        explanations: [
            'Homonim hemianopsi optik traktus (retrokiazmal) veya oksipital lob lezyonlarında görülür.',
            'Doğru. Suprasellar uzanımlı makroadenom kiazma optikumda çaprazlanan nasal liflere bası → bilateral temporal görme alanı kaybı.',
            'Santral skotom optik nörit (MS) ve optik sinir lezyonlarında görülür.',
            'Altitudinal defekt anterior iskemik optik nöropati (AION) veya retinal damar oklüzyonlarında görülür.'
        ]
    },
    {
        id: 6, category: 'noro', source: 'ABR Core – Neuroradiology; Fundamentals of Diagnostic Radiology: MR Spectroscopy',
        question: 'MR spektroskopide yükselen kolin (Cho) piki ve azalan NAA piki birlikteliği neyi düşündürür?',
        options: ['Akut infarkt', 'Beyin tümörü', 'Apse', 'Demans'], correctAnswer: 1,
        explanations: [
            'Akut infarktta NAA azalır ancak laktat piki yükselir; kolin genellikle artmaz.',
            'Doğru. Tümörlerde hücre proliferasyonu → Cho ↑ (membran turnover), nöron hasarı → NAA ↓. Cho/NAA oranı tümör derecesiyle korele. (Ref: Brant & Helms Ch.4; ABR Core Blueprint)',
            'Apsede laktat ve amino asit pikleri (valin, lösin, izolösin) beklenir; kolin genellikle azalır.',
            'Demansta (Alzheimer) global NAA azalması ve miyoinozitol artışı beklenir; kolin artışı tipik değildir.'
        ]
    },

    // ─── TORAKS RADYOLOJİSİ (ABR Core / FRCR 2A / TRD) ───
    {
        id: 11, category: 'toraks', source: 'ABR Core – Thoracic; Grainger & Allison Ch.17: The Chest',
        question: 'Akciğer grafisinde "siluet bulgusu" neyi tanımlar?',
        options: ['Plevral efüzyon varlığını', 'Komşu yapılar aynı dansitede olunca sınırın silinmesini', 'Mediastinal genişlemeyi', 'Pnömotoraks varlığını'], correctAnswer: 1,
        explanations: [
            'Plevral efüzyon lateral dekübitte serbest sıvı ve kostofrenik sinüs obliterasyonu ile tanınır.',
            'Doğru. Felson\'un siluet bulgusu: aynı dansitedeki iki yapı temas edince sınır kaybolur. Klinik uygulama: sağ kalp konturu silinmesi → orta lob patolojisi. (Ref: Felson\'s Principles of Chest Roentgenology)',
            'Mediastinal genişleme paratrakeal ve aortik kontürlerin değerlendirilmesi ile saptanır.',
            'Pnömotoraks visseral plevra çizgisinin görülmesi ve periferik vasküler yapıların yokluğu ile tanınır.'
        ]
    },
    {
        id: 12, category: 'toraks', source: 'FRCR 2A – Cardiothoracic; Radiopaedia: Pulmonary Embolism Signs',
        question: 'Hampton hörgücü (Hampton hump) hangi patolojinin klasik radyolojik bulgusudur?',
        options: ['Lobüler pnömoni', 'Pulmoner emboli/infarkt', 'Kompresyon atelektazisi', 'Plevral efüzyon'], correctAnswer: 1,
        explanations: [
            'Pnömoni genellikle air bronchogram içeren konsolidasyon şeklindedir; kama şeklinde plevral tabanlı değildir.',
            'Doğru. Plevra tabanına oturan, apeksi hilusa bakan kama şeklinde konsolidasyon = pulmoner infarkt. Westermark sign ve Fleischner sign ile birlikte PE\'nin klasik üçlüsüdür.',
            'Atelektazi volüm kaybı bulguları (fissür deplasmanı, mediastinal shift) ile karakterizedir.',
            'Plevral efüzyon menisküs şekilli opasite oluşturur, kama şeklinde değildir.'
        ]
    },
    {
        id: 13, category: 'toraks', source: 'ABR Core – Thoracic; STATdx: Usual Interstitial Pneumonia',
        question: 'HRCT\'de bazal predominant retiküler patern + "honeycombing" hangi hastalık için patognomoniktir?',
        options: ['Hipersensitivite pnömonisi', 'UIP/İdiopatik pulmoner fibrozis', 'Sarkoidoz', 'Lenfanjitik karsinomatozis'], correctAnswer: 1,
        explanations: [
            'Hipersensitivite pnömonisi üst-orta lob dominant buzlu cam + mozaik atenüasyon gösterir.',
            'Doğru. Subplevral, bazal dominant honeycombing + traksiyon bronşektazisi = UIP paterni (ATS/ERS 2018 kriterleri). IPF\'nin definite HRCT tanısı biyopsisiz konulabilir.',
            'Sarkoidoz üst lob dominant perilenfatik nodüller + bilateral hiler LAP gösterir.',
            'Lenfanjitik karsinomatozis septal kalınlaşma (düzgün/nodüler) + peribronkovasküler kalınlaşma gösterir.'
        ]
    },
    {
        id: 14, category: 'toraks', source: 'FRCR 2A – Cardiothoracic; Primer of Diagnostic Imaging: Mediastinal Masses',
        question: 'Ön mediastinum kitlelerinde kullanılan "4T" ayırıcı tanı kuralı hangileridir?',
        options: ['Timoma, Teratom, Tiroid, Terrible lenfoma', 'Tüberküloz, Travma, Tümör, Tromboz', 'Timoma, Tüberküloz, Tiroid, Trakea', 'Teratom, Toraks, Timektomi, Timus'], correctAnswer: 0,
        explanations: [
            'Doğru. Ön mediastinum 4T: Timoma (en sık), Teratom/germ hücreli, retrosternal Tiroid, Terrible lenfoma (Hodgkin). Myasthenia gravis timomayla %30-50 ilişkili.',
            'Bu kavramlar genel patolojik süreçlerdir; ön mediastinum kitle ayırıcı tanısını tanımlamaz.',
            'Tüberküloz ve trakea ön mediastinum kitlelerinin ayırıcı tanısında yer almaz.',
            'Timektomi cerrahi bir işlemdir; bu sıralama klinik ayırıcı tanı mnemonik\'i değildir.'
        ]
    },
    {
        id: 15, category: 'toraks', source: 'ABR Core – Thoracic; ACR Appropriateness Criteria: Lung Cancer Staging',
        question: 'Akciğer kanserinde T4 evresini gösteren bulgu hangisidir?',
        options: ['Tümör çapı 3-5cm', 'İpsilateral farklı lobda satellit nodül', 'Mediastinal yapı invazyonu (kalp, büyük damarlar, trakea)', 'Kontralateral hiler LAP'], correctAnswer: 2,
        explanations: [
            '3-5cm çaplı tümör T2a kategorisindedir (TNM 8. edisyon).',
            'İpsilateral farklı lob satellit nodülü T3 olarak sınıflandırılır (TNM 8).',
            'Doğru. T4: mediastinal yapılar (kalp, büyük damarlar, trakea, özofagus, rekürren laringeal sinir, vertebra, karina) invazyonu. (Ref: AJCC TNM 8th Ed.)',
            'Kontralateral hiler LAP nodal evreleme (N3) kapsamındadır, T evresi değildir.'
        ]
    },
    {
        id: 16, category: 'toraks', source: 'EDiR – Thoracic; Radiopaedia: Sarcoidosis Staging',
        question: 'Bilateral hiler LAP + parankimal infiltrasyon sarkoidozun hangi evresini gösterir?',
        options: ['Evre 0', 'Evre I', 'Evre II', 'Evre IV'], correctAnswer: 2,
        explanations: [
            'Evre 0: normal akciğer grafisi; ekstratorasik hastalık olabilir.',
            'Evre I: sadece bilateral hiler LAP (± sağ paratrakeal); parankimal tutulum yok.',
            'Doğru. Evre II: bilateral hiler LAP + parankimal infiltrasyon. Löfgren sendromu (akut sarkoidoz) bu evrede sık. (Ref: Scadding sınıflaması)',
            'Evre IV: pulmoner fibrozis (honeycombing, traksiyon bronşektazisi); LAP genellikle gerilemiştir.'
        ]
    },

    // ─── ABDOMEN RADYOLOJİSİ (ABR Core / FRCR 2A) ───
    {
        id: 20, category: 'abdomen', source: 'ABR Core – GI; STATdx: Hepatic Hemangioma; LI-RADS v2018',
        question: 'Karaciğer hemanjiomunda dinamik kontrastlı BT\'de beklenen boyanma paterni nedir?',
        options: ['Homojen arteriyel boyanma + washout', 'Periferden nodüler boyanma → santripetal dolum', 'Ring enhancement (halka boyanma)', 'Kontrastlanma göstermez'], correctAnswer: 1,
        explanations: [
            'Arteriyel boyanma + washout HCC\'nin (hepatoselüler karsinom) tipik LI-RADS paterni olup hemangiomda beklenmez.',
            'Doğru. Hemanjiom: arteriyel fazda periferik nodüler boyanma, portal/geç fazda dıştan içe progresif dolum (santripetal filling). Atipik hemangiomlar flash-filling gösterebilir. (Ref: ACR Practice Parameter)',
            'Ring enhancement apse veya nekrotik metastaz düşündürür.',
            'Hemangiom vasküler bir lezyon olup kontrastlanma gösterir; boyanma olmaması basit kist düşündürür.'
        ]
    },
    {
        id: 21, category: 'abdomen', source: 'ABR Core – GI; ACR LI-RADS v2018; Grainger & Allison Ch.32',
        question: 'LI-RADS 5 (definitively HCC) tanısı için gereken kontrastlanma paterni nedir?',
        options: ['Progresif geç fazda boyanma', 'Arteriyel hiperehansmanı + portal/geç fazda washout', 'Hipovasküler kitle', 'Difüz infiltratif patern'], correctAnswer: 1,
        explanations: [
            'Progresif geç boyanma İCC (intrahepatik kolanjioselüler karsinom) ve hemangiom için tipiktir.',
            'Doğru. LI-RADS 5: ≥10mm kitlede APHE (arteriyel faz hiperehansmanı) + washout (veya kapsül). Risk altındaki hastada biyopsisiz HCC tanısı konulabilir. (Ref: ACR LI-RADS v2018)',
            'Hipovasküler kitle metastaz veya İCC düşündürür; HCC genellikle hipervaskülerdır.',
            'Difüz infiltratif HCC nadir bir formdur; LI-RADS-M olarak sınıflandırılır, LR-5 değildir.'
        ]
    },
    {
        id: 22, category: 'abdomen', source: 'FRCR 2A – GI; Radiopaedia: Gallstone Ultrasound Triad',
        question: 'Safra kesesi taşının US\'deki klasik tanısal triadı hangisidir?',
        options: ['Duvar ödemi + perikolesistik sıvı + Murphy', 'Hiperekojen odak + akustik gölge + hareketlilik', 'Dilate koledok + sarılık + ateş', 'Polip + sludge + duvar kalınlaşması'], correctAnswer: 1,
        explanations: [
            'Bu triad akut kolesistiti tanımlar (Tokyo Guidelines 2018), taş varlığını değil.',
            'Doğru. Safra taşı US triadı: 1) Hiperekojen eko, 2) Posterior akustik shadowing, 3) Gravitasyonel mobilite. Sensitivite %95+. (Ref: Rumack Diagnostic Ultrasound)',
            'Bu Charcot triadıdır ve akut kolanjiti tanımlar.',
            'Bu bulgular safra kesesi patolojilerini gösterebilir ancak taş tanısının spesifik triadı değildir.'
        ]
    },
    {
        id: 23, category: 'abdomen', source: 'ABR Core – GI; NCCN Guidelines: Pancreatic Adenocarcinoma',
        question: 'Pankreas duktal adenokarsinomun en sık lokalizasyonu ve klasik prezentasyonu nedir?',
        options: ['Kuyruk – splenomegali', 'Baş (%60-70) – ağrısız sarılık + Courvoisier belirtisi', 'Gövde – arka ağrısı', 'Unsinat proses – GIS kanama'], correctAnswer: 1,
        explanations: [
            'Kuyruk yerleşimi (%15) geç semptom verir; splenik ven trombozuna bağlı sol taraf portal HT görülebilir.',
            'Doğru. %60-70 pankreas başında. CBD obstrüksiyonu → ağrısız sarılık + palpabl safra kesesi (Courvoisier). BT\'de "double duct sign" + hipovasküler kitle tipiktir. (Ref: NCCN Guidelines)',
            'Gövde yerleşimi (%15-20) çölyak/SMA tutulumu nedeniyle sırt ağrısı yapabilir; sarılık beklenmez.',
            'Unsinat proses (%5-10) SMA/SMV komşuluğu nedeniyle cerrahi planlamada kritiktir; GIS kanama nadir.'
        ]
    },

    // ─── KAS-İSKELET (ABR Core / FRCR 2A) ───
    {
        id: 29, category: 'msk', source: 'ABR Core – MSK; STATdx: Osteosarcoma; WHO Classification of Bone Tumors',
        question: 'Osteosarkomun klasik radyolojik bulgu kombinasyonu hangisidir?',
        options: ['Soğan zarı periost reaksiyonu + Ewing', 'Sunburst periost + Codman üçgeni + osteoid matriks', 'Coğrafi litik lezyon + sklerotik kenar', 'Nidus + reaktif skleroz'], correctAnswer: 1,
        explanations: [
            'Soğan zarı (onion peel) periost reaksiyonu Ewing sarkomu için karakteristiktir, osteosarkom değil.',
            'Doğru. Sunburst: radyal spikül → tümörün hızlı agresif büyümesi. Codman üçgeni: kaldırılmış periost. Osteoid matriks: "cloud-like" dansite. En sık distal femur metafiz. (Ref: WHO Classification; Greenspan Orthopedic Imaging)',
            'Coğrafi litik + sklerotik kenar düşük dereceli lezyonlar (NOF, fibröz displazi) için tipik. Lodwick IA.',
            'Nidus + reaktif skleroz osteoid osteomun tanısal bulgusudur (<1.5cm nidus).'
        ]
    },
    {
        id: 30, category: 'msk', source: 'FRCR 2A – MSK; Radiopaedia: Giant Cell Tumor',
        question: 'Dev hücreli tümörün (GCT) klasik yerleşimi ve radyolojik görünümü nedir?',
        options: ['Diafiz – permeativ destrüksiyon', 'Epifiz (subartikülär) – ekspansil litik lezyon', 'Metafiz – sklerotik lezyon', 'Apofiz – periost reaksiyonu'], correctAnswer: 1,
        explanations: [
            'Permeativ diafizer destrüksiyon Ewing sarkomu ve lenfoma için daha tipiktir (Lodwick III).',
            'Doğru. GCT: 20-40 yaş, epifizde subartikülär, ekspansil litik, "soap bubble" görünüm. Diz çevresi en sık (%50-65). Genellikle Lodwick IB-IC. (Ref: Greenspan Orthopedic Imaging)',
            'Metafizer sklerotik lezyon osteoblastom veya kemik adası düşündürür.',
            'Apofiz tutulumu traksiyon apofizitleri (Osgood-Schlatter) ile ilişkilidir, tümöral değildir.'
        ]
    },
    {
        id: 31, category: 'msk', source: 'ABR Core – MSK; ACR Appropriateness Criteria: Acute Knee Trauma',
        question: 'ACL yırtığında MRG\'de "pivot shift bone bruise" nerede görülür?',
        options: ['Medial femoral kondil + medial tibial plato', 'Lateral femoral kondil posterolateral + posterior tibial plato', 'Patella + femoral troklea', 'Fibula başı + lateral tibial plato'], correctAnswer: 1,
        explanations: [
            'Medial kompartman kontüzyonu MCL (medial kollateral ligament) yaralanması mekanizmasını yansıtır.',
            'Doğru. ACL yırtığında valgus + iç rotasyon = lateral femoral kondil posterolateral + posterolateral tibial plato "kissing contusion". %80 sensitivite ile ACL yırtığı gösterir. (Ref: Stoller Magnetic Resonance in Orthopaedics)',
            'Patella-troklea kontüzyonu patellar lateral dislokasyon mekanizmasını yansıtır.',
            'Fibula başı kontüzyonu posterolateral köşe (PLC) yaralanması ile ilişkilidir.'
        ]
    },
    {
        id: 32, category: 'msk', source: 'FRCR 2A – MSK; Radiopaedia: Rotator Cuff Tears',
        question: 'Rotator cuff\'ın en sık yırtılan komponenti ve predispozan faktörü nedir?',
        options: ['Subskapularis – anterior instabilite', 'Supraspinatus – subakromiyal impingement + kritik zon avaskülaritesi', 'İnfraspinatus – posterior impingement', 'Teres minör – aksiller sinir hasarı'], correctAnswer: 1,
        explanations: [
            'Subskapularis yırtığı daha az sıktır ve genellikle travmatik anterior dislokasyonla ilişkilidir.',
            'Doğru. Supraspinatus en sık yırtılır. Kritik zon (insersiyonun 1cm proksimali) avasküler alan olması + akromion altı mekanik sıkışma yırtık riskini artırır. (Ref: Neer Classification;Stoller Ch.13)',
            'İnfraspinatus genellikle masif yırtıklarda supraspinatus ile birlikte tutulur.',
            'Teres minör izole yırtığı oldukça nadirdir; aksiller nöropati ile ilişkili yağlı infiltrasyon görülebilir.'
        ]
    },

    // ─── PEDİATRİK RADYOLOJİ (ABR Core / FRCR 2A) ───
    {
        id: 37, category: 'pediatri', source: 'ABR Core – Pediatric; Radiopaedia: Hypertrophic Pyloric Stenosis',
        question: 'Hipertrofik pilor stenozu US tanı kriterleri nelerdir?',
        options: ['Kas kalınlığı >2mm', 'Kas kalınlığı ≥3mm (tek duvar) + kanal uzunluğu ≥15mm', 'Pilor çapı >10mm', 'Mide duvar kalınlığı >5mm'], correctAnswer: 1,
        explanations: [
            '2mm normal sınırlardadır (sınır değer 3mm); tanısal kabul edilmez.',
            'Doğru. HPS tanı kriterleri: tek duvar kas kalınlığı ≥3mm, kanal uzunluğu ≥15-17mm. Aksiyel "target sign". 3-6 haftalık erkek bebeklerde projektil kusma. (Ref: ACR Appropriateness Criteria)',
            'Pilor çapı tek başına tanısal kriter değildir.',
            'Mide duvar kalınlığı HPS\'de değerlendirilen parametre değildir.'
        ]
    },
    {
        id: 38, category: 'pediatri', source: 'FRCR 2A – Pediatric; Grainger & Allison Ch.64: Pediatric GI',
        question: 'İntussusepsiyonda US\'de görülen "target/doughnut sign" neyi temsil eder?',
        options: ['Dilate barsak lümenini', 'İç içe geçmiş barsak duvarlarının aksiyel kesitteki görünümünü', 'Apendiksin inflame halini', 'Pylor kasının hipertrofisini'], correctAnswer: 1,
        explanations: [
            'Dilate barsak lümeni obstrüksiyonun nonspesifik bir bulgusudur.',
            'Doğru. Aksiyelde iç içe geçmiş barsak katmanları konsantrik halkalar (target/doughnut) oluşturur. Longitudinalde "pseudokidney sign". İleokolik tip en sık (%90). 6-36 ay. (Ref: Henningsen Classification)',
            'İnflame apendiks farklı bir "target" görünümü olabilir ancak intussusepsiyon değildir.',
            'Pylor kas hipertrofisi HPS\'de görülür; farklı bir klinik ve yaş grubu.'
        ]
    },
    {
        id: 39, category: 'pediatri', source: 'ABR Core – Pediatric; STATdx: Wilms vs Neuroblastoma',
        question: 'Wilms tümörü ile nöroblastomun en önemli radyolojik ayırıcı bulgusu nedir?',
        options: ['Tümör boyutu', 'Wilms intrarenal (claw sign); nöroblastom adrenal kökenli, damarları sarar, kalsifiye', 'Yaş farkı', 'Kontrast tutulum paterni'], correctAnswer: 1,
        explanations: [
            'Her ikisi de büyük boyutlara ulaşabilir; boyut güvenilir ayırıcı değildir.',
            'Doğru. Wilms: böbrek kökenli, "claw sign" (böbrek parankimi kitleyi sarar). Nöroblastom: adrenal/paravertebral, aorta/IVC\'yi sarar, kalsifikasyon %80-90, orta hat geçişi gösterir. (Ref: Defined in ABR Core Pediatric Blueprint)',
            'Yaş dağılımı örtüşür (her ikisi de 1-5 yaş); tek başına ayırıcı değildir.',
            'Her ikisi de heterojen kontrast tutabilir; köken ve damar ilişkisi daha ayırt edicidir.'
        ]
    },

    // ─── MEME RADYOLOJİSİ (ABR Core / ACR BI-RADS) ───
    {
        id: 42, category: 'meme', source: 'ABR Core – Breast; ACR BI-RADS Atlas 5th Edition (2013)',
        question: 'BI-RADS 4 kategorisi hangi malignite olasılığına karşılık gelir?',
        options: ['<%2 – Muhtemelen benign', '%2-95 – Şüpheli, biyopsi önerilir', '≥%95 – Yüksek olasılıkla malign', '%0 – Normal'], correctAnswer: 1,
        explanations: [
            '<%2 muhtemelen benign = BI-RADS 3. Kısa süreli takip (6 ay) önerilir.',
            'Doğru. BI-RADS 4: %2-95 malignite olasılığı. 4A: düşük şüphe (%2-10), 4B: orta (%10-50), 4C: yüksek (%50-95). Doku tanısı gerekir. (Ref: ACR BI-RADS Atlas 5th Ed.)',
            '≥%95 = BI-RADS 5. Yüksek olasılıkla malign; biyopsi zorunlu.',
            '%0 normal = BI-RADS 1. Negatif mamografi; rutin tarama devam.'
        ]
    },
    {
        id: 43, category: 'meme', source: 'FRCR 2A – Breast; Radiopaedia: Breast Calcifications',
        question: 'Mamografide DCIS ile en güçlü ilişkili mikrokalsifikasyon paterni hangisidir?',
        options: ['Kaba yuvarlak kalsifikasyonlar', 'İnce lineer, dallanma gösteren (casting) mikrokalsifikasyonlar', 'Popcorn kalsifikasyonu', 'Rim (yumurta kabuğu) kalsifikasyonu'], correctAnswer: 1,
        explanations: [
            'Kaba yuvarlak kalsifikasyonlar tipik olarak benigndir (involüsyon, yağ nekrozu).',
            'Doğru. İnce lineer "casting" kalsifikasyonlar duktal lümendeki nekrotik tümörün duktal kalıbını yansıtır → yüksek dereceli DCIS ile güçlü ilişki. BI-RADS 4C/5. (Ref: ACR BI-RADS Mammography)',
            'Popcorn kalsifikasyonu dejenere fibroadenomun tipik benign kalsifikasyonudur.',
            'Rim kalsifikasyonu yağ nekrozu veya kist duvarı olup benigndir (BI-RADS 2).'
        ]
    },
    {
        id: 44, category: 'meme', source: 'ABR Core – Breast; ACR Practice Parameter: Breast MRI',
        question: 'Meme dinamik kontrastlı MRG\'de Type III kinetik eğri ne anlama gelir?',
        options: ['Progresif artış (Type I – benign)', 'Plato (Type II – indeterminate)', 'Washout (Type III – malignite şüphesi)', 'Enhancement yok'], correctAnswer: 2,
        explanations: [
            'Type I: progresif artış eğrisi, benign lezyonlar için tipiktir (fibroadenom gibi).',
            'Type II: plato eğrisi, indeterminate olup hem benign hem malign lezyonlarda görülebilir.',
            'Doğru. Type III: hızlı erken kontrastlanma ardından sinyal düşüşü (washout). Malign lezyonların %57-84\'ünde. Tümör neovaskülarizasyoncunun AV şantlarını yansıtır. (Ref: Kuhl et al., Radiology)',
            'Enhancement olmaması genellikle kist veya normal doku ile uyumludur.'
        ]
    },

    // ─── VASKÜLER/GİRİŞİMSEL (ABR Core / SIR Guidelines) ───
    {
        id: 46, category: 'vaskuler', source: 'ABR Core – IR; SIR (Society of Interventional Radiology) Core Curriculum',
        question: 'Seldinger tekniğinin temel adımları nelerdir?',
        options: ['Direkt cerrahi damar eksplorasyonu', 'İğne ponksiyonu → kılavuz tel → iğne çıkar → kateter yerleştirme', 'Venöz cutdown', 'Doğrudan kateter yerleştirme'], correctAnswer: 1,
        explanations: [
            'Cerrahi damar eksplorasyonu açık cerrahi vasküler erişim tekniğidir; minimal invaziv değildir.',
            'Doğru. 1953\'te Sven-Ivar Seldinger tarafından tanımlanmıştır. Tüm girişimsel radyoloji işlemlerinin temelini oluşturur. Modifiye Seldinger: micropuncture set kullanımı. (Ref: SIR Core Curriculum)',
            'Venöz cutdown cerrahi bir tekniktir ve Seldinger\'den önce kullanılırdı.',
            'Doğrudan kateter yerleştirme pratikte mümkün değildir; rehber tel güvenli erişim sağlar.'
        ]
    },
    {
        id: 47, category: 'vaskuler', source: 'ABR Core – Vascular; NASCET Trial; ECST Trial',
        question: 'Semptomatik karotis stenozunda CEA/stentleme hangi stenoz eşiğinden itibaren kanıtlanmış fayda gösterir?',
        options: ['%30', '%50', '%70 (NASCET kriterlerine göre)', '%90'], correctAnswer: 2,
        explanations: [
            '%30 stenoz hemodinamik olarak anlamlı değildir; medikal tedavi yeterlidir.',
            '%50-69 arasında orta derecede fayda gösterilmiştir ancak yarar-risk dengesi daha az kesindir.',
            'Doğru. NASCET çalışması: semptomatik hastalarda ≥%70 stenozda CEA\'nın %17 mutlak risk azalması sağladığını göstermiştir. CREST çalışması: stentleme CEA\'ya non-inferior. (Ref: NASCET, NEJM 1991)',
            '%90 stenoz zaten endikasyondur; %70 eşiği beklemek gereksiz inme riskine yol açar.'
        ]
    },
    {
        id: 48, category: 'vaskuler', source: 'FRCR 2A – Vascular; Radiopaedia: Deep Vein Thrombosis Ultrasound',
        question: 'DVT tanısında kompresyon US\'de en güvenilir kriter hangisidir?',
        options: ['Doppler akım yokluğu', 'Venin komprese edilememesi', 'Ven çapının artması', 'Perivenöz ekojenite'], correctAnswer: 1,
        explanations: [
            'Doppler akım kaybı destekleyicidir ancak düşük akım durumlarında yanlış pozitif verebilir.',
            'Doğru. Venin prob basısıyla tam komprese edilememesi DVT\'nin en güvenilir kriteridir (sensitivite %94, spesifisite %98). Normal ven kolayca kollabe olur. (Ref: ACR Appropriateness Criteria)',
            'Ven çapı artışı destekleyici ancak tek başına tanısal değildir.',
            'Perivenöz değişiklikler kronik DVT veya selülitte görülebilir; akut DVT için güvenilir değildir.'
        ]
    },

    // ─── BAŞ-BOYUN (ABR Core / FRCR 2A) ───
    {
        id: 51, category: 'basboyun', source: 'ABR Core – H&N; ACR TI-RADS; Radiopaedia: Thyroid Nodules',
        question: 'ACR TI-RADS\'a göre tiroid nodülünde en spesifik malignite bulgusu hangisidir?',
        options: ['Homojen izoekojenisite', 'Mikrokalsifikasyonlar (punktat ekojen odaklar)', 'Makrokalsifikasyonlar', 'Spongiform yapı'], correctAnswer: 1,
        explanations: [
            'İzoekojenisite TI-RADS\'da 0 puan alır ve düşük şüphe kategorisindedir.',
            'Doğru. TI-RADS\'da punktat ekojen odaklar (mikrokalsifikasyon) 3 puan ile en yüksek puanlı kompozisyon/ekojenite dışı bulguştur. Papiller karsinomla %95+ spesifisite. (Ref: ACR TI-RADS 2017, Tessler et al., JACR)',
            'Makrokalsifikasyonlar 1 puan ile mikrokalsifikasyonlardan daha az spesifiktir.',
            'Spongiform yapı (%50+ içerik kistik) benign nodülün güçlü göstergesidir (0 puan, TI-RADS 1-2).'
        ]
    },
    {
        id: 52, category: 'basboyun', source: 'FRCR 2A – H&N; Grainger & Allison Ch.51: Salivary Glands',
        question: 'Parotis bezinin en sık tümörü ve MRG görünümü nedir?',
        options: ['Warthin tümörü – bilateral kistik', 'Pleomorfik adenom – T2 hiperintens iyi sınırlı kitle', 'Mukoepidermoid karsinom – infiltratif kitle', 'Adenoid kistik karsinom – perinöral yayılım'], correctAnswer: 1,
        explanations: [
            'Warthin tümörü 2. en sık benign tümördür; bilateral olabilir, kistik-solid yapıda, erkeklerde sık.',
            'Doğru. Pleomorfik adenom (mikst tümör): tükürük bezi tümörlerinin %60-70\'i. Parotiste %80. T2\'de çok parlak ("light bulb bright"), iyi sınırlı, homojen kontrastlanan kitle. (Ref: Harnsberger H&N Imaging)',
            'Mukoepidermoid karsinom parotis malignitelerinin en sık türüdür; düşük/yüksek dereceli olabilir.',
            'Adenoid kistik karsinom perinöral yayılım yapma eğilimi ile bilinir; minor tükürük bezlerinde daha sık.'
        ]
    },

    // ─── ÜROGENİTAL (ABR Core / ACR Guidelines) ───
    {
        id: 56, category: 'urogenital', source: 'ABR Core – GU; ACR Appropriateness Criteria: Renal Mass',
        question: 'Clear cell renal cell karsinomun (RCC) kontrastlı BT\'de tipik bulgusu nedir?',
        options: ['Hipodans homojen lezyon', 'Arteriyel fazda heterojen hipervasküler kitle', 'Homojen boyanma + santral skar', 'Yağ içeren kitle'], correctAnswer: 1,
        explanations: [
            'Hipodans homojen lezyon papiller tip RCC veya basit kist düşündürür.',
            'Doğru. Clear cell RCC (%70-80 en sık): arteriyel fazda belirgin heterojen hipervasküler boyanma. İnternal nekroz/kanama sık. Renal ven/IVC tümör trombüsü değerlendirilmeli. (Ref: Bosniak Classification; ACR Appropriateness)',
            'Homojen boyanma + santral skar onkositom için tipiktir; ancak güvenle ayırt edilemez.',
            'Yağ içeren renal kitle ilk olarak anjiyomyolipom (AML) düşündürür; RCC\'de yağ çok nadirdir.'
        ]
    },
    {
        id: 57, category: 'urogenital', source: 'FRCR 2A – GU; Bosniak Classification v2019',
        question: 'Bosniak 2019 sınıflandırmasında Kategori III ne anlama gelir?',
        options: ['Basit kist – işlem gerekmez', 'Minimal komplike kist – takip gerekmez', 'İndeterminate – aktif sürveyans veya cerrahi', 'Kistik malignite – cerrahi zorunlu'], correctAnswer: 2,
        explanations: [
            'Basit kist Bosniak I\'dir: ince düzgün duvar, homojen su dansitesi, kontrast tutmaz.',
            'Minimal komplike kist Bosniak II\'dir: ince septalar, ince kalsifikasyon; malignite riski <%5.',
            'Doğru. Bosniak III (2019 revizyonu): 1+ enhancing kalın/düzensiz duvar veya septa. Malignite riski ~31% (2019 meta-analiz). Aktif sürveyans veya cerrahi. (Ref: Bosniak Classification v2019, Silverman et al., Radiology)',
            'Bosniak IV: enhancing solid nodüler komponent içerir. Malignite riski %80-90. Cerrahi endikasyonu.'
        ]
    },

    // ─── RADYOFİZİK (ABR Core Physics / FRCR Part 1 Physics) ───
    {
        id: 61, category: 'fizik', source: 'ABR Core – Physics; Bushberg: Essential Physics of Medical Imaging',
        question: 'Hounsfield skalasında su, yağ ve havanın HU değerleri sırasıyla nelerdir?',
        options: ['Su: -100, Yağ: 0, Hava: -500', 'Su: 0, Yağ: -50 ile -100, Hava: -1000', 'Su: +100, Yağ: 0, Hava: -500', 'Su: 0, Yağ: +50, Hava: -1000'], correctAnswer: 1,
        explanations: [
            'Bu değerler Hounsfield skalası tanımına uymamaktadır.',
            'Doğru. Hounsfield: su=0, hava=-1000, kompakt kemik≈+1000. Yağ: -50 ile -100 HU. Bu temel değerler ABR Core fizik sorularının yapı taşıdır. (Ref: Bushberg Ch.10)',
            '+100 HU kemik spongiozaya yakın değerdir; su bu kadar yüksek olmaz.',
            'Yağ negatif HU değerlerine sahiptir; +50 HU yumuşak doku aralığıdır.'
        ]
    },
    {
        id: 62, category: 'fizik', source: 'ABR Core – Physics; Bushberg: MRI Basic Principles',
        question: 'MRG\'de T1 ağırlıklı görüntülerde hangi doku hiperintens (parlak) görünür?',
        options: ['Su/BOS', 'Yağ dokusu (+ subakut kan/methemoglobin)', 'Kortikal kemik', 'Kalsifikasyon'], correctAnswer: 1,
        explanations: [
            'Su/BOS kısa T1 relaksasyonu yoktur → T1A\'da hipointens (koyu). T2A\'da hiperintenstir.',
            'Doğru. Yağ kısa T1 → parlak. Subakut hemoraji (methemoglobin), melanin, proteinöz sıvı ve gadolinium de T1 kısaltarak parlak görünür. (Ref: Bushberg Ch.14; Hashemi MRI: The Basics)',
            'Kortikal kemik çok az mobil proton içerir → tüm sekanslarda sinyal boşluğu (hipointens).',
            'Kalsifikasyon düşük proton yoğunluğu nedeniyle tüm sekanslarda tipik olarak hipointenstir.'
        ]
    },
    {
        id: 63, category: 'fizik', source: 'ABR Core – Safety; ICRP Publication 103; Bushberg Ch.3',
        question: 'ALARA prensibi ne anlama gelir ve nasıl uygulanır?',
        options: ['As Low As Reasonably Achievable – süre, mesafe, zırhlama', 'All Limits Are Radiology Adjusted', 'As Little As Required Absolutely', 'Always Limit And Reduce Activity'], correctAnswer: 0,
        explanations: [
            'Doğru. ALARA: radyasyon dozunu makul ölçüde mümkün olan en düşük seviyede tutma. Uygulanması: 1) Süreyi azalt, 2) Kaynaktan uzaklaş (ters kare yasası), 3) Zırhlama kullan. (Ref: ICRP 103; NRC 10 CFR 20)',
            'Bu kısaltma tıp fizik terminolojisinde kullanılmaz.',
            'Bu ALARA\'nın doğru açılımı değildir.',
            'Bu ALARA\'nın doğru açılımı değildir.'
        ]
    },
    {
        id: 64, category: 'fizik', source: 'ABR Core – Safety; ACR Manual on Contrast Media; FDA Guidelines',
        question: 'Gadolinium bazlı kontrast ajanların NSF (nefrojenik sistemik fibrozis) riski en çok kimi etkiler?',
        options: ['Karaciğer yetmezliği hastaları', 'GFR <30 mL/dk olan ciddi böbrek yetmezliği hastaları', 'Kalp yetmezliği hastaları', 'Diyabetik hastalar'], correctAnswer: 1,
        explanations: [
            'Karaciğer yetmezliği gadolinium farmakokinetiğini ikincil olarak etkileyebilir ancak NSF\'nin primer riski renal.',
            'Doğru. NSF ciddi böbrek yetmezliğinde (GFR<30) özellikle Group I lineer ajanlarla (gadodiamide, gadopentetate) görülür. Group II makrosiklik ajanlar (gadobutrol, gadoterate) çok daha güvenli. (Ref: ACR Manual on Contrast Media v2024)',
            'Kalp yetmezliği kontrast eliminasyonunu etkileyebilir ancak eGFR korunmuşsa NSF riski düşüktür.',
            'Diyabet böbrek fonksiyonunu bozabilir ancak eGFR >30 ise NSF riski artmaz.'
        ]
    },
];
