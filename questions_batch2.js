// Batch 2 - Ek Sorular (Nöro, Toraks, Abdomen, MSK)
const EXTRA_QUESTIONS_B2 = [

    // ─── NÖRORADYOLOJİ (BATCH 2) ───
    {
        id: 201, category: 'noro', source: 'ABR Core; Radiopaedia: Cerebral Venous Thrombosis',
        question: 'Serebral venöz trombozda (SVT) BT\'de "dens triangle sign" ve "empty delta sign" hangi yapının trombozunu gösterir?',
        options: ['Kavernöz sinüs', 'Süperior sagittal sinüs', 'Transvers sinüs', 'Sigmoid sinüs'], correctAnswer: 1,
        explanations: [
            'Kavernöz sinüs trombozu kavernöz sinüs genişlemesi ve lateral duvar konveksitesi ile kendini gösterir; delta sign vermez.',
            'Doğru. Dense triangle: kontrastsız BT\'de SSS\'de hiperdansite. Empty delta sign: kontrastlı BT\'de SSS\'de santral trombüs + periferik duvar boyanması. Genç kadınlarda OKS kullanımı önemli risk faktörü. MR venografi altın standart tanı yöntemi. (Ref: Defined ABR Core Neuro; Saposnik et al., Stroke)',
            'Transvers sinüs trombozu daha sık izole görülür; delta sign SSS\'ye özgüdür.',
            'Sigmoid sinüs trombozu mastoidit komplikasyonu olarak gelişebilir; delta sign bu lokalizasyonda tanımlanmaz.'
        ]
    },
    {
        id: 202, category: 'noro', source: 'FRCR 2A; STATdx: Vertebral Artery Dissection',
        question: 'Genç erişkinde posterior sirkülasyon inmesinde en çok düşünülmesi gereken vasküler patoloji hangisidir?',
        options: ['Aterosklerotik stenoz', 'Vertebral arter diseksiyonu', 'AVM rüptürü', 'Venöz tromboz'], correctAnswer: 1,
        explanations: [
            'Ateroskleroz genellikle 50+ yaş grubunda beklenir; genç erişkinde diseksiyon daha sıktır.',
            'Doğru. Vertebral arter diseksiyonu genç erişkinlerde posterior sirkülasyon inmesinin en sık nedenidir. MRG\'de intimalmural hematom (T1 FAT-SAT hiperintens kresent), BT-A/MR-A\'da düzensiz lümen daralması veya oklüzyon. Boyun travması/manipülasyonu önemli risk faktörü. (Ref: Debette & Leys, Lancet Neurology; Defined FRCR 2A CNS)',
            'AVM rüptürü hemorajik inme nedenidir; iskemik inme yapmaz (ancak steal fenomeni olabilir).',
            'Venöz tromboz genellikle venöz infarkt yapar; klasik arteriyel dağılımda inme beklenmez.'
        ]
    },
    {
        id: 203, category: 'noro', source: 'EDiR; WHO CNS 5th Edition 2021',
        question: 'WHO 2021 sınıflamasında IDH-mutant diffüz astrositomlar hangi gradelerde sınıflandırılır?',
        options: ['Sadece Grade 1', 'Grade 2, 3 veya 4', 'Sadece Grade 4', 'Grade 1 ve 2'], correctAnswer: 1,
        explanations: [
            'Grade 1 sınırlı (circumscribed) astrositomlar içindir (pilositik astrositom); IDH-mutant diffüz astrositom Grade 1 olmaz.',
            'Doğru. WHO 2021: IDH-mutant astrositomlar Grade 2 (düşük), 3 (anaplastik) veya 4 (CDKN2A/B homozigot delesyonu varsa) olabilir. Moleküler belirteçler (IDH, ATRX, 1p/19q) artık histolojiden önce gelir. IDH-mutant GBM terimi kaldırıldı. (Ref: WHO CNS 5th Ed., Louis et al., Neuro-Oncology 2021)',
            'IDH-mutant tümörler IDH-wildtype GBM\'den farklıdır; sadece Grade 4 değildir.',
            'Grade 1 diffüz astrositomlar için kullanılmaz; Grade 2 alt sınırdır.'
        ]
    },
    {
        id: 204, category: 'noro', source: 'ABR Core; Defined Neuro Blueprint: Spine',
        question: 'Spinal kord içi (intrameduller) tümörlerin en sık görülen iki tipi hangileridir?',
        options: ['Meningiom ve schwannom', 'Ependimom ve astrositom', 'Hemanjioblastom ve lipom', 'Metastaz ve lenfoma'], correctAnswer: 1,
        explanations: [
            'Meningiom ve schwannom intradural-ekstramedüller tümörlerdir; intrameduller değildir.',
            'Doğru. İntrameduller tümörlerin %60\'ı ependimom (erişkin) ve %30\'u astrositom (çocuk). Ependimom: santral yerleşim, simetrik genişleme, hemosiderin "cap sign". Astrositom: eksantrik, uzun segment, kontrastlanma değişken. (Ref: Defined ABR Core Spine; Koeller et al., Radiographics)',
            'Hemanjioblastom intrameduller olabilir ancak nadir (%3-8); en sık görülen tip değildir.',
            'Spinal metastaz genellikle ekstramedüller veya kemik tutulumu yapar; intrameduller metastaz nadirdir.'
        ]
    },

    // ─── TORAKS RADYOLOJİSİ (BATCH 2) ───
    {
        id: 211, category: 'toraks', source: 'ABR Core; Defined Thoracic Blueprint',
        question: 'Akciğer grafisinde "deep sulcus sign" hangi patolojiyi gösterir?',
        options: ['Plevral efüzyon', 'Supin hastada pnömotoraks', 'Diyafram evantrasyonu', 'Subpulmonik efüzyon'], correctAnswer: 1,
        explanations: [
            'Plevral efüzyon supin grafide diffüz opasifikasyon artışı olarak görülür; deep sulcus yapmaz.',
            'Doğru. Supin pozisyonda hava anterior/bazale toplanır → lateral kostofrenik açının derinleşmesi (deep sulcus sign). Yoğun bakım hastalarında pnömotoraksın sıklıkla gözden kaçan bulgusu. İpsilateral diyafram keskinleşmesi ve "double diaphragm sign" eşlik edebilir. (Ref: Ball et al., Critical Care; Defined ABR Core Thoracic)',
            'Diyafram evantrasyonu diyafram paralizisi ile ilişkili fokal elevasyon gösterir.',
            'Subpulmonik efüzyon diyafram konturunun lateralizasyonu ile kendini gösterir.'
        ]
    },
    {
        id: 212, category: 'toraks', source: 'FRCR 2A; British Thoracic Society Guidelines',
        question: 'Akciğer grafisinde primer spontan pnömotoraksın en sık nedeni hangisidir?',
        options: ['Travma', 'Apikal subplevral blebler', 'KOAH', 'İnterstisyel akciğer hastalığı'], correctAnswer: 1,
        explanations: [
            'Travmatik pnömotoraks "sekonder" sınıflandırılır; primer spontan pnömotoraks tanım gereği travma olmaksızın gelişir.',
            'Doğru. Uzun boylu, ince yapılı genç erkeklerde apikal subplevral blep/büllalerin rüptürü en sık neden. BTS kılavuzu: semptomatik ve >2cm ise aspirasyon veya dren takılır. Küçük asemptomatik pnömotoraksta gözlem yeterli. (Ref: BTS Guidelines; MacDuff et al., Thorax)',
            'KOAH sekonder spontan pnömotoraksın en sık nedenidir; primer değil.',
            'İAH (LAM, LCH gibi) sekonder spontan pnömotoraks nedenidir.'
        ]
    },
    {
        id: 213, category: 'toraks', source: 'ABR Core; Defined Thoracic Blueprint: Pulmonary Nodules',
        question: 'Solid akciğer nodülünde PET-BT\'de yanlış pozitif FDG tutulumu yapan en sık neden hangisidir?',
        options: ['Hamartom', 'Granülomatöz hastalıklar (tüberküloz, sarkoidoz, mantar)', 'Arteriyovenöz malformasyon', 'Basit kist'], correctAnswer: 1,
        explanations: [
            'Hamartom genellikle düşük FDG tutulumu gösterir; popcorn kalsifikasyon ve yağ içeriği ile tanınır.',
            'Doğru. Aktif granülomatöz inflamasyon (TB, sarkoidoz, histoplazmoz, koksidioidomikoz) FDG-avid olup maligniteyi taklit eder. Endemik bölgelerde yanlış pozitiflik %20-40\'a ulaşabilir. PET-BT\'nin solid nodüllerde sensitivitesi %95+ ancak spesifitesi %80 civarıdır. (Ref: Defined ABR Core PET; Gould et al., CHEST)',
            'AVM düşük metabolik aktivite gösterir; FDG tutulumu genellikle düşüktür.',
            'Basit kist FDG tutulumu göstermez.'
        ]
    },
    {
        id: 214, category: 'toraks', source: 'FRCR 2A; Defined Thoracic Blueprint: Pleural Disease',
        question: 'Malign plevral mezotelyomun BT\'de en karakteristik bulgusu hangisidir?',
        options: ['Bilateral plevral efüzyon', 'Unilateral nodüler plevral kalınlaşma + mediastinal plevra tutulumu', 'Kalsifiye plevral plaklar', 'Pnömotoraks'], correctAnswer: 1,
        explanations: [
            'Bilateral efüzyon nonspesifiktir; mezotelyom genellikle unilateraldir (%95).',
            'Doğru. Mezotelyom: unilateral nodüler/düzensiz plevral kalınlaşma (>1cm), mediastinal plevra tutulumu, interlobar fissür kalınlaşması. Asbest maruziyeti %80+ olguda mevcut. Volüm kaybı (hemitoraks küçülmesi) sıktır. (Ref: Defined FRCR 2A Thoracic; Truong et al., Radiographics)',
            'Kalsifiye plaklar benign asbest maruziyetinin (plevral plak) bulgusudur; mezotelyomun değil.',
            'Pnömotoraks mezotelyomda beklenen bir bulgu değildir.'
        ]
    },

    // ─── ABDOMEN RADYOLOJİSİ (BATCH 2) ───
    {
        id: 221, category: 'abdomen', source: 'ABR Core; ACR Appropriateness: Acute Pancreatitis',
        question: 'Akut pankreatitte kontrastlı BT\'nin en uygun zamanlaması ne zamandır?',
        options: ['İlk 24 saat içinde acil', 'Semptom başlangıcından 72-96 saat sonra', '1 hafta sonra', 'Sadece cerrahiden önce'], correctAnswer: 1,
        explanations: [
            'İlk 24-48 saatte nekroz henüz gelişmemiş olabilir; erken BT nekroz derecesini olduğundan az gösterir.',
            'Doğru. Nekroz genellikle 48-72 saat sonra belirginleşir. 72-96 saatte çekilen kontrastlı BT nekroz oranını en doğru değerlendirir (CT Severity Index/Modified CTSI). Kontrastsız alanlar = nekroz. Erken BT sadece tanı belirsizliğinde önerilir. (Ref: ACR Appropriateness; Revised Atlanta Classification 2012)',
            '1 hafta geç kalınmış olabilir; komplikasyonlar 72-96 saatte değerlendirilmelidir.',
            'BT sadece cerrahi için değil, hastalık şiddetini ve komplikasyonları değerlendirmek için yapılır.'
        ]
    },
    {
        id: 222, category: 'abdomen', source: 'FRCR 2A; Defined GI Blueprint: Liver Lesions',
        question: 'Hepatik adenomun en önemli komplikasyonu ve yönetimi nedir?',
        options: ['Malign transformasyon → takip', 'Kanama riski (>5cm\'de) → cerrahi rezeksiyon', 'Enfeksiyon → antibiyotik', 'Biliyer obstrüksiyon → stent'], correctAnswer: 1,
        explanations: [
            'Malign transformasyon β-katenin mutant alt tipte mümkündür ancak en sık komplikasyon kanama/rüptürdür.',
            'Doğru. Hepatik adenom >5cm olduğunda spontan hemoraj riski artar (%20-40 semptomatik kanama). OKS ve anabolik steroid kullanımı ile ilişkili. >5cm lezyonlarda rezeksiyon önerilir. Gebelikte rüptür riski artar. β-katenin mutasyonu olan alttip malign transformasyon riski taşır. (Ref: European HCA Guidelines; Defined FRCR 2A GI)',
            'Hepatik adenom enfeksiyon komplikasyonu ile bilinmez; bu daha çok apse ile ilişkilidir.',
            'Biliyer obstrüksiyon adenomun tipik komplikasyonu değildir.'
        ]
    },
    {
        id: 223, category: 'abdomen', source: 'ABR Core; ACR Appropriateness: Jaundice',
        question: 'Ağrısız sarılıkta ilk yapılması gereken görüntüleme yöntemi hangisidir?',
        options: ['ERCP', 'MRCP', 'Transabdominal ultrasonografi', 'BT abdomen'], correctAnswer: 2,
        explanations: [
            'ERCP invaziv bir işlem olup ilk basamak değildir; tanısal + terapötik endikasyonda yapılır.',
            'MRCP US sonrasında safra yollarının detaylı değerlendirmesi için ikinci basamaktır.',
            'Doğru. US ilk basamak: intra/ekstrahepatik safra yolları dilatasyonu, safra taşı, kitle tespiti. Ucuz, noninvaziv, radyasyonsuz. Obstrüktif vs non-obstrüktif sarılık ayrımı yapılır. Dilatasyon saptanırsa MRCP veya kontrastlı BT ikinci basamak. (Ref: ACR Appropriateness Criteria: Jaundice)',
            'BT ikinci basamak olarak kitle lezyonlarını ve evrelemeyi değerlendirir.'
        ]
    },
    {
        id: 224, category: 'abdomen', source: 'EDiR; Radiopaedia: Focal Nodular Hyperplasia vs Hepatic Adenoma',
        question: 'FNH ile hepatik adenomun ayırımında en yararlı MRG kontrastı hangisidir?',
        options: ['Gadolinium dinamik BT', 'Hepatosit-spesifik kontrast (gadobenate/gadoxetate)', 'SPIO (süperparamanyetik demir oksit)', 'Kontrast gerekmez'], correctAnswer: 1,
        explanations: [
            'Gadolinium dinamik her iki lezyonda da arteriyel fase hipervaskülariete gösterir; ayırıcı tanıda sınırlı.',
            'Doğru. Hepatosit-spesifik kontrastlar (Eovist/Primovist): FNH hepatositler ve safra kanalları içerdiği için hepatobilier fazda (20dk) izointens/hiperintens kalır. Adenom hepatosit içerir ama safra kanalı yoktur → hipointens kalır. Bu ayırım %95+ spesifisite sağlar. (Ref: Defined EDiR Curriculum; Grazioli et al., Radiology)',
            'SPIO artık yaygın kullanılmamaktadır; hepatosit-spesifik kontrastlar yerini almıştır.',
            'Kontrastsız MRG bu iki lezyonu güvenilir şekilde ayırt edemez.'
        ]
    },

    // ─── KAS-İSKELET (BATCH 2) ───
    {
        id: 231, category: 'msk', source: 'ABR Core; Defined MSK Blueprint: Arthritis',
        question: 'Romatoid artritte el grafisinde en erken radyolojik bulgu hangisidir?',
        options: ['Eklem aralığında daralma', 'Juksta-artiküler osteopeni + periartiküleryumuşak doku şişliği', 'Subluksasyon', 'Ankiloz'], correctAnswer: 1,
        explanations: [
            'Eklem aralığı daralması kıkırdak kaybını yansıtır; erken bulgu değil, orta evre bulgusudur.',
            'Doğru. RA\'da en erken radyolojik bulgular: MCP/PIP eklemlerinde simetrik yumuşak doku şişliği ve juksta-artiküler (periartikülerer) osteopeni. Sonrasında marjinal erozyon (MCP 2-3, çıplak alan erozyonu) gelişir. MRG erken sinovit ve kemik iliği ödemini grafiden önce gösterir. (Ref: Defined ABR Core MSK; Defined FRCR 2A)',
            'Subluksasyon (ulnar deviasyon, boutonniere, kuğu boynu) ileri evre deformitelerdir.',
            'Ankiloz RA\'nın son evre bulgusudur; karpal kemiklerde görülebilir.'
        ]
    },
    {
        id: 232, category: 'msk', source: 'FRCR 2A; Radiopaedia: Bone Metastasis',
        question: 'Erişkinde kemik metastazlarının en sık yerleşim yeri neresidir?',
        options: ['Uzun kemik diafizi', 'Aksiyel iskelet (vertebra, pelvis, kostalar)', 'El ve ayak kemikleri', 'Kafatası'], correctAnswer: 1,
        explanations: [
            'Diafiz metastazları nadirdir; metastazlar genellikle kırmızı ilik içeren bölgelere yerleşir.',
            'Doğru. Kemik metastazları hematopoetik kırmızı iliğin bulunduğu aksiyel iskelette yoğunlaşır: vertebral cisimler (%70), pelvis, kostalar, proksimal femur, humerus. Batson venöz pleksusu vertebral metastazların sıklığını açıklar. Lezyon tipi: blastik (prostat, meme), litik (akciğer, böbrek, tiroid), karışık. (Ref: Defined ABR Core MSK; Defined FRCR 2A)',
            'Akral (el/ayak) metastaz çok nadirdir; en sık akciğer kaynakdır. ',
            'Kalvaryum metastazları görülebilir ancak en sık lokalizasyon vertebra/pelvisdir.'
        ]
    },
    {
        id: 233, category: 'msk', source: 'ABR Core; Defined MSK Blueprint: Soft Tissue Tumors',
        question: 'MRG\'de "tail sign" ve "split fat sign" hangi yumuşak doku tümörünü düşündürür?',
        options: ['Liposarkom', 'Periferal sinir kılıfı tümörü (schwannom/nörofibrom)', 'Sinoviyal sarkom', 'Hemanjiom'], correctAnswer: 1,
        explanations: [
            'Liposarkomda yağ sinyali ve heterojen solid komponent beklenir; tail ve split fat sign tipik değildir.',
            'Doğru. Tail sign: tümörün proksimal ve distalden sinirle devam etmesi. Split fat sign: tümör çevresinde ince yağ halkası (perinöral yağ). Bu bulgular periferal sinir kaynaklı tümörleri (schwannom, nörofibrom) kuvvetle düşündürür. Target sign (T2\'de santral hipointens fibrözis) nörofibroma daha spesifiktir. (Ref: Defined ABR Core MSK; Murphey et al., Radiographics)',
            'Sinoviyal sarkom genellikle triple sign (solid, kistik, hemorajik) ve eklem komşuluğu gösterir.',
            'Hemanjiom flebolitleri (kalsifiye damar taşları) ile karakterizedir.'
        ]
    },
    {
        id: 234, category: 'msk', source: 'FRCR 2A; ACR Appropriateness: Shoulder Pain',
        question: 'Omuz MRG\'de full-thickness supraspinatus yırtığının en güvenilir bulgusu hangisidir?',
        options: ['Tendon kalınlaşması', 'Tendonda tam kat T2 hiperintens sinyal defekti + retraksiyon', 'Subakromiyal bursit', 'Akromion tipi'], correctAnswer: 1,
        explanations: [
            'Tendon kalınlaşması tendinopati veya parsiyel yırtığı gösterebilir; tam kat yırtık kriteri değildir.',
            'Doğru. Full-thickness yırtık: tendonda bursal yüzeyden artiküler yüzeye uzanan tam kat sıvı sinyal intensitesinde defekt. Tendon retraksiyon mesafesi ve kas yağlı atrofisi (Goutallier sınıflaması) cerrahi kararı etkiler. MRG sensitivitesi %92-100. (Ref: ACR Appropriateness: Shoulder Pain; Defined FRCR 2A MSK)',
            'Subakromiyal bursit eşlik edebilir ancak yırtığın kendisini tanımlamaz.',
            'Akromion tipi (Bigliani) impingement risk faktörüdür; yırtık göstergesi değildir.'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B2);
