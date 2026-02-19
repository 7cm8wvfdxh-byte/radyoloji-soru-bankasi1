// Batch 3 - Ek Sorular (Pediatri, Meme, Vasküler, Baş-Boyun, Ürogenital, Fizik)
const EXTRA_QUESTIONS_B3 = [

    // ─── PEDİATRİK RADYOLOJİ (BATCH 3) ───
    {
        id: 301, category: 'pediatri', source: 'ABR Core; Defined Peds Blueprint: Skeletal Dysplasia',
        question: 'Non-accidental injury (NAI) şüphesinde en spesifik kırık lokalizasyonları hangileridir?',
        options: ['Uzun kemik spiral kırıkları', 'Klasik metafizer lezyonlar (CML) + posterior kosta kırıkları', 'Klavikula kırığı', 'Greenstick kırıklar'], correctAnswer: 1,
        explanations: [
            'Spiral kırıklar yürümeyen bebekte şüpheli olsa da spesifitesi CML\'den düşüktür.',
            'Doğru. CML (corner/bucket-handle kırık): yüksek spesifisite (%90+). Posterior kosta kırıkları: sıkıştırma mekanizması ile oluşur, direkt travma gerekmez. Ayrıca yüksek spesifik: skapula, spinöz proses ve sternum kırıkları. Tüm vücut kemik taraması (skeletal survey) standarttır. (Ref: ACR-SPR Practice Parameter; Defined ABR Core Peds)',
            'Klavikula kırığı doğum travmasında sıktır ve NAI için düşük spesifisiteye sahiptir.',
            'Greenstick kırıklar çocuklarda sık görülen normal travma kırıklarıdır; NAI\'ye spesifik değildir.'
        ]
    },
    {
        id: 302, category: 'pediatri', source: 'FRCR 2A; Defined Peds Blueprint: Neonatal',
        question: 'Yenidoğanda respiratuar distres sendromunda (RDS/HMD) akciğer grafisindeki klasik bulgu hangisidir?',
        options: ['Tek taraflı opasite', 'Bilateral diffüz granüler/buzlu cam patern + air bronchogram', 'Hiperinflasyon', 'Normal grafi'], correctAnswer: 1,
        explanations: [
            'Tek taraflı opasite pnömoni veya konjenital anomaliyi düşündürür; RDS bilateral ve simetriktir.',
            'Doğru. RDS (Hyalen Membran Hastalığı): sürfaktan eksikliği → diffüz bilateral buzlu cam/granüler pattern + air bronchogram + düşük hacimli akciğerler. Grade I-IV derekelendirme. Prematürelerde (<34 hafta) sıktır. Sürfaktan tedavisi ile hızla düzelir. (Ref: Defined FRCR 2A Peds; Defined ABR Core Peds)',
            'Hiperinflasyon mekonium aspirasyonu veya transient takipne (TTN) için tipiktir; RDS\'de volüm kaybı vardır.',
            'RDS\'de grafi her zaman anormaldir; normallik tanıyı dışlar.'
        ]
    },
    {
        id: 303, category: 'pediatri', source: 'ABR Core; Radiopaedia: Developmental Dysplasia of Hip',
        question: 'Gelişimsel kalça displazisi (GKD) taramasında US\'de kullanılan Graf sınıflamasında Tip IIa ne anlama gelir?',
        options: ['Normal kalça', 'Fizyolojik immatürite (<3 ay) – takip', 'Sublukse kalça', 'Tam dislokasyon (çıkık)'], correctAnswer: 1,
        explanations: [
            'Normal kalça Graf Tip I\'dir: alfa açısı >60°, asetabular örtünme yeterli.',
            'Doğru. Graf Tip IIa: 3 aydan küçük bebeklerde fizyolojik immatürite. Alfa açısı 50-59°. Asetabulum yeterince gelişmemiş ancak yaşa göre kabul edilebilir. Takip önerilir; çoğu kendiliğinden düzelir. Tip IIb: 3 aydan büyükte aynı bulgu = patolojik, tedavi gerekir. (Ref: Graf Classification; Defined ABR Core Peds)',
            'Sublukse kalça Graf Tip III\'tür: femur başı kısmen deplase.',
            'Tam dislokasyon Graf Tip IV\'tür: femur başı tamamen asetabulumun dışında.'
        ]
    },
    {
        id: 304, category: 'pediatri', source: 'FRCR 2A; Defined Peds GI Blueprint',
        question: 'Çocuklarda malrotasyon tanısında altın standart görüntüleme nedir?',
        options: ['Ultrasonografi', 'Üst GIS floroskopi (UGI serisi)', 'BT abdomen', 'Düz karın grafisi'], correctAnswer: 1,
        explanations: [
            'US "whirlpool sign" (SMA etrafında SMV rotasyonu) gösterebilir ancak altın standart UGI\'dir.',
            'Doğru. UGI serisinde duodenojejunal bileşkenin (Treitz ligamentı) vertebra gövdesinin sol tarafında ve mide pilorusu seviyesinde olmaması malrotasyonu gösterir. Midgut volvulus riski nedeniyle acil cerrahi değerlendirme gerekir. Corkscrew sign volvulusu düşündürür. (Ref: ACR Appropriateness; Defined FRCR 2A Peds)',
            'BT tanısal olabilir ancak çocuklarda radyasyon endişesi nedeniyle tercih edilmez ve UGI yeterlidir.',
            'Düz karın grafisi malrotasyonu güvenilir şekilde gösteremez; double bubble sign duodenal atrezi ile ilişkilidir.'
        ]
    },

    // ─── MEME RADYOLOJİSİ (BATCH 3) ───
    {
        id: 311, category: 'meme', source: 'ABR Core; ACR Screening Guidelines',
        question: 'ACR kılavuzuna göre ortalama riskli kadınlarda mammografi taraması ne zaman başlamalıdır?',
        options: ['30 yaşında', '40 yaşında, yıllık', '50 yaşında, 2 yılda bir', '55 yaşında'], correctAnswer: 1,
        explanations: [
            '30 yaş sadece yüksek riskli kadınlarda (BRCA taşıyıcı, göğüs ışınlama öyküsü) MRG ile tarama başlangıcıdır.',
            'Doğru. ACR ve SBI önerisi: 40 yaşından itibaren yıllık mammografi. ACS: 45-54 yıllık, 55+ biennal seçeneği sunar. USPSTF 2024: 40 yaşından itibaren biennal taramayı da kabul etti. Risk değerlendirmesi 30 yaşında yapılmalı. (Ref: ACR/SBI Screening Guidelines; Monticciolo et al., JACR)',
            'USPSTF eski kılavuzu 50 yaşı öneriyordu ancak 2024 güncellemesiyle 40\'a düşürüldü.',
            '55 yaş tarama başlangıcı hiçbir büyük kılavuzda önerilmemektedir.'
        ]
    },
    {
        id: 312, category: 'meme', source: 'FRCR 2A; Defined Breast Blueprint',
        question: 'İnvaziv lobüler karsinomun mamografik değerlendirmede en önemli zorluğu nedir?',
        options: ['Çok büyük kitle oluşturması', 'Tek sıra hücre infiltrasyonu nedeniyle mamografi ve US\'de gizli kalabilmesi', 'Bilateral olmaması', 'Kalsifikasyon yapması'], correctAnswer: 1,
        explanations: [
            'ILC genellikle yavaş büyür ve belirgin kitle oluşturmayabilir; bu algılanma zorluğunu artırır.',
            'Doğru. ILC (tüm meme kanserlerinin %10-15\'i): tek sıra hücre infiltrasyonu (Indian file pattern) → desmoplastik reaksiyon az → mamografide okkült olabilir (%16-30 yanlış negatif). MRG en duyarlı yöntem (%93-100). Multifokalite ve bilateralite (%20) sıktır. (Ref: Defined FRCR 2A Breast; Defined ABR Core)',
            'ILC bilateral olabilir (%20); bu bilateral taramayı gerektirir.',
            'ILC kalsifikasyon genellikle yapmaz; bu mamografik okültitenin nedenlerinden biridir.'
        ]
    },
    {
        id: 313, category: 'meme', source: 'ABR Core; ACR BI-RADS MRI Lexicon',
        question: 'Meme MRG\'de "non-mass enhancement" (NME) ne anlama gelir?',
        options: ['Kitle şeklinde boyanma', 'Kitle oluşturmadan bir bölgede kontrast tutulumu', 'Kontrastlanma yok', 'Rim enhancement'], correctAnswer: 1,
        explanations: [
            'Kitle şeklinde boyanma "mass enhancement" olarak tanımlanır; NME\'den farklıdır.',
            'Doğru. NME: belirgin kitle oluşturmadan düzensiz, segmental, lineer veya fokal kontrast tutulumu. DCIS\'in en sık MRG prezentasyonudur. Segmental NME en yüksek malignite riski taşır (%60-80 DCIS). Klomped (kümelenmiş) internal enhancement maligsite şüphesini artırır. (Ref: ACR BI-RADS MRI Lexicon; Defined ABR Core Breast)',
            'Kontrastlanma yokluğu benign doku veya kist ile uyumludur.',
            'Rim enhancement kitle lezyonunun çevresi boyanan tipidir; NME tanımına girmez.'
        ]
    },

    // ─── VASKÜLER/GİRİŞİMSEL (BATCH 3) ───
    {
        id: 321, category: 'vaskuler', source: 'ABR Core; SIR Guidelines: Embolization',
        question: 'Hepatik arter embolizasyonunun (TACE/TAE) primer endikasyonu hangisidir?',
        options: ['Hepatik hemanjiom', 'Cerrahi dışı HCC (hepatoselüler karsinom)', 'Karaciğer kisti', 'FNH'], correctAnswer: 1,
        explanations: [
            'Hemanjiom genellikle benign seyirlidir; embolizasyon çok büyük veya semptomatik olgularda sınırlı endikasyondur.',
            'Doğru. TACE (transarteriyel kemoembolizasyon): unresectable HCC\'de standart tedavi (BCLC evre B). HCC arteriyel beslenmelidir; ilaç yüklü mikrosferler veya lipiodol + kemoterapi kombinasyonu kullanılır. Portal ven trombozu var ise TACE kontrendikedir → TARE (Y90) düşünülür. (Ref: EASL/AASLD HCC Guidelines; SIR Core Curriculum)',
            'Karaciğer kisti embolizasyon endikasyonu değildir.',
            'FNH benign lezyondur; embolizasyon gerekmez.'
        ]
    },
    {
        id: 322, category: 'vaskuler', source: 'FRCR 2A; Defined IR Blueprint',
        question: 'Uterus fibroid embolizasyonunda (UFE) kullanılan embolizan ajan ve başarı kriteri nedir?',
        options: ['Coil embolizasyonu – fibroidin tam rezorpsiyonu', 'PVA partikülleri veya mikrosferler – fibroidde %40-60 hacim küçülmesi', 'Etanol enjeksiyonu – fibroid nekrozu', 'N-butil siyanoakrilat – fibroid obliterasyonu'], correctAnswer: 1,
        explanations: [
            'Coil embolizasyonu UFE\'de kullanılmaz; arteriyel beslenmeyi kalıcı olarak keser ve istenmeyen iskemiye neden olabilir.',
            'Doğru. UFE: bilateral uterin arter kateterizasyonu → PVA partikülleri (355-500μm) veya Embosphere/Embozene mikrosferler. End-point: "near-stasis" akım. Başarı: %40-60 hacim küçülmesi, %85-90 semptom kontrolü. Postembolizasyon sendromu (ağrı, ateş) beklenir. (Ref: SIR Guidelines UFE; Defined FRCR 2A IR)',
            'Etanol UFE\'de standart ajan değildir; daha çok AVM ve tümör embolizasyonunda kullanılır.',
            'Siyanoakrilat AVM embolizasyonunda kullanılır; UFE endikasyonu yoktur.'
        ]
    },
    {
        id: 323, category: 'vaskuler', source: 'ABR Core; ACR Appropriateness: Lower GI Bleeding',
        question: 'Aktif alt GIS kanamasında anjiyografik olarak kanama saptanması için minimum kanama hızı ne olmalıdır?',
        options: ['0.05 mL/dk', '0.5-1.0 mL/dk', '5.0 mL/dk', '10 mL/dk'], correctAnswer: 1,
        explanations: [
            '0.05 mL/dk sintigrafi (etiketli eritrosit) ile saptanabilecek minimum hızdır; anjiyografi için yetersizdir.',
            'Doğru. Konvansiyonel anjiyografi ile aktif ekstravazasyon saptanması için minimum kanama hızı 0.5-1.0 mL/dk gerekir. BT-anjiyografi 0.3-0.5 mL/dk gibi daha düşük hızlarda da saptayabilir ve daha sık ilk basamak olarak tercih edilir. Sintigrafi en düşük eşiğe sahiptir (0.04 mL/dk). (Ref: ACR Appropriateness: Lower GI Bleeding; Defined ABR Core IR)',
            '5.0 mL/dk ciddi kanamadir; anjiyografi bundan çok daha düşük hızlarda saptayabilir.',
            '10 mL/dk hayatı tehdit eden masif kanamadır; tanısal eşik değildir.'
        ]
    },

    // ─── BAŞ-BOYUN (BATCH 3) ───
    {
        id: 331, category: 'basboyun', source: 'ABR Core; Defined H&N Blueprint',
        question: 'Nazofarenks karsinomunda en sık metastaz yaptığı lenf nodu istasyonu hangisidir?',
        options: ['Submandibüler (Level I)', 'Retrofaringeal ve üst juguler (Level II)', 'Supraklaviküler (Level V)', 'Preaurikülerer'], correctAnswer: 1,
        explanations: [
            'Level I tutulumu nazofarenks karsinomunda nadirdir; daha çok oral kavite tümörlerinde görülür.',
            'Doğru. Nazofarenks karsinomu retrofaringeal (Rouviere) nodları ve Level II (üst juguler) nodlara drene olur. Bilateral nodal metastaz sıktır (%85+). EBV ilişkili (Tip III: WHO undifferentiated). Radyoterapi primer tedavi. T2 hiperintens kitle + skull base erozyonu tipik MRG bulgusu. (Ref: Defined ABR Core H&N; AJCC 8th Ed.)',
            'Supraklaviküler tutulum uzak metastaz ile eşdeğerdir; primer drening istasyonu değildir.',
            'Preaurikülerer lenf nodları parotis bölgesi tümörleriyle ilişkilidir.'
        ]
    },
    {
        id: 332, category: 'basboyun', source: 'FRCR 2A; Radiopaedia: Peritonsillar Abscess',
        question: 'BT\'de peritonsillar apsenin en güvenilir bulgusu hangisidir?',
        options: ['Tonsil hipertrofisi', 'Tonsil lateralinde rim boyanma gösteren hipodans koleksiyon', 'Servikal LAP', 'Farengeal duvar ödemi'], correctAnswer: 1,
        explanations: [
            'Tonsil hipertrofisi nonspesifiktir; enfeksiyon, lenfoid hiperplazi veya fizyolojik büyüme olabilir.',
            'Doğru. Peritonsillar apse: palatinal tonsilin lateralinde hipodans sıvı koleksiyonu + periferik rim enhancement + çevre doku inflamasyonu. Uvula karşı tarafa deviye. Kontrastlı BT tanıda altın standart (%100\'e yakın sensitivite). Drenaj/İ&D endikedir. (Ref: Defined FRCR 2A H&N; Johnson et al., AJR)',
            'Servikal LAP reaktif ve nonspesifik bir bulgudur.',
            'Farengeal duvar ödemi eşlik edebilir ancak apsenin kendisini tanımlamaz.'
        ]
    },
    {
        id: 333, category: 'basboyun', source: 'ABR Core; Defined H&N Blueprint: Temporal Bone',
        question: 'Akustik nörinom (vestibüler schwannom) en sık hangi kraniyel sinirden köken alır?',
        options: ['CN VII (fasiyel sinir)', 'CN VIII vestibüler dal (süperior vestibüler sinir)', 'CN V (trigeminal)', 'CN IX (glossofaringeal)'], correctAnswer: 1,
        explanations: [
            'Fasiyel sinir schwannomu olabilir ancak akustik nörinom terimi CN VIII kaynaklı tümörü tanımlar.',
            'Doğru. Vestibüler schwannom: CN VIII süperior vestibüler dalından köken alır. CPA (serebellopontin açı) kitleleri içinde en sık (%80). MRG: T1 izo/hipointens, T2 hiperintens, homojen kontrastlanan kitle. İAC (internal akustik kanal) genişlemesi + "ice cream cone" görünümü. NF2\'de bilateral. (Ref: Defined ABR Core H&N; Defined FRCR 2A)',
            'CN V schwannomu Meckel\'s cave yerleşimlidir; CPA\'nın ikinci en sık schwannomu.',
            'CN IX schwannomu çok nadirdir; jugular foramen kitlesi olarak prezente olur.'
        ]
    },

    // ─── ÜROGENİTAL (BATCH 3) ───
    {
        id: 341, category: 'urogenital', source: 'ABR Core; ACR Appropriateness: Renal Colic',
        question: 'Akut renal kolikte ilk tercih görüntüleme yöntemi hangisidir?',
        options: ['İntravenöz ürografi (İVÜ)', 'Kontrastsız BT (düşük doz)', 'Ultrasonografi', 'Düz karın grafisi (KUB)'], correctAnswer: 1,
        explanations: [
            'İVÜ kontrast gerektiren eski bir yöntemdir; BT tarafından büyük ölçüde yerini bırakmıştır.',
            'Doğru. Kontrastsız düşük doz BT üreter taşı tespitinde altın standart: sensitivite %95-98, spesifisite %96-100. Tüm taş tiplerini gösterir (sadece indinavir taşları BT\'de görülmez). Hidronefrozu, perinefrik bridging ve alternatif tanıları da değerlendirir. (Ref: ACR Appropriateness: Acute Flank Pain; EAU Urolithiasis Guidelines)',
            'US gebelerde ve çocuklarda ilk tercih olarak kullanılır (radyasyonsuz); erişkinde BT\'ye göre sensitivitesi düşüktür (%45-88).',
            'KUB sadece radyoopak taşları gösterir (%80); ürik asit ve sistin taşları gözden kaçar.'
        ]
    },
    {
        id: 342, category: 'urogenital', source: 'FRCR 2A; Defined GU Blueprint',
        question: 'Testiküler germ hücreli tümörlerin en sık tipi hangisidir ve US\'deki görünümü nasıldır?',
        options: ['Teratom – kistik kitle', 'Seminom – homojen hipoekojen solid kitle', 'Koriokarsinom – hipervvasküler kitle', 'Yolk sac tümör – heterojen kitle'], correctAnswer: 1,
        explanations: [
            'Teratom kistik ve solid komponentler içerir; germ hücreli tümörlerin %5-10\'unu oluşturur.',
            'Doğru. Seminom: germ hücreli tümörlerin %40-50\'si. US\'de homojen, hipoekojen, iyi sınırlı solid kitle. Genellikle 30-40 yaş. Radyosensitif → mükemmel prognoz. AFP normal, β-hCG hafif yüksek olabilir. Non-seminomatöz tümörlerde AFP yükselir. (Ref: Defined FRCR 2A GU; Defined ABR Core)',
            'Koriokarsinom agresif, hematojen metastaz yapar; en nadir germ hücreli tümördür.',
            'Yolk sac tümör çocuklarda en sık germ hücreli tümördür; erişkinde genellikle mikst tümör içinde görülür.'
        ]
    },
    {
        id: 343, category: 'urogenital', source: 'ABR Core; ACR Appropriateness: Adrenal Mass',
        question: 'İnsidentalomada (rastlantısal adrenal kitle) BT\'de benign adenom kriteri hangisidir?',
        options: ['Boyut <4cm', 'Kontrastsız BT\'de ≤10 HU (intrasellüler lipid)', 'Homojen yapı', 'Düzgün sınır'], correctAnswer: 1,
        explanations: [
            'Boyut yardımcı olsa da tek başına benign-malign ayrımında yetersizdir; <4cm kitleler de malign olabilir.',
            'Doğru. Kontrastsız BT\'de ≤10 HU adenom tanısı için %98 spesifik (intrasellüler lipid içeriği). >10 HU ise kontrastlı BT washout çalışması yapılır: APW (absolut) ≥60% veya RPW (relatif) ≥40% adenom tanısını destekler. Kimyasal kayma MRG de lipid-zengin adenomları gösterir. (Ref: ACR Appropriateness: Adrenal Mass; Defined ABR Core GU)',
            'Homojen yapı adenom lehine ancak tek başına tanısal değildir; feokromositoma da homojen olabilir.',
            'Düzgün sınır yardımcı ancak metastazlar da düzgün sınırlı olabilir.'
        ]
    },

    // ─── RADYOFİZİK (BATCH 3) ───
    {
        id: 351, category: 'fizik', source: 'ABR Core Physics; Bushberg: Ultrasound Physics',
        question: 'US\'de lateral rezolüsyonu belirleyen en önemli faktör hangisidir?',
        options: ['Frekans', 'Beam genişliği (fokal zon)', 'Dalga boyu', 'Gain ayarı'], correctAnswer: 1,
        explanations: [
            'Frekans aksiyel (derinlik) rezolüsyonu belirler: yüksek frekans → kısa dalga boyu → daha iyi aksiyel rez.',
            'Doğru. Lateral rezolüsyon beam genişliğine bağlıdır: fokal zonda beam en dar → lateral rezolüsyon en iyi. Fokal zondan uzaklaştıkça beam genişler → lateral rez azalır. Çoklu fokal zon kullanımı kare hızını düşürür. (Ref: Bushberg Ch.16; Defined ABR Core Physics)',
            'Dalga boyu aksiyel rezolüsyon ile daha yakından ilişkilidir.',
            'Gain görüntü parlaklığını etkiler; rezolüsyonu değiştirmez.'
        ]
    },
    {
        id: 352, category: 'fizik', source: 'FRCR Part 1 Physics; ICRP Publication 103',
        question: 'Efektif doz (mSv) hesabında doku ağırlık faktörleri (wT) en yüksek olan organlar hangileridir?',
        options: ['Tiroid ve kemik yüzeyi', 'Gonadlar, kemik iliği, kolon, akciğer, mide, meme', 'Karaciğer ve böbrek', 'Beyin ve cilt'], correctAnswer: 1,
        explanations: [
            'Tiroid (wT=0.04) ve kemik yüzeyi (wT=0.01) düşük ağırlık faktörüne sahiptir.',
            'Doğru. ICRP 103: en yüksek wT değerleri: gonadlar (0.08), kemik iliği (0.12), kolon (0.12), akciğer (0.12), mide (0.12), meme (0.12). Bu organların radyasyona duyarlılığı (karsinogenez riski) en yüksektir. Toplam wT=1.0. (Ref: ICRP Publication 103; Bushberg Ch.3)',
            'Karaciğer (wT=0.04) ve böbrek ("remainder" grubunda) düşük ağırlık faktörüne sahiptir.',
            'Beyin ve cilt en düşük wT değerlerine sahiptir (0.01).'
        ]
    },
    {
        id: 353, category: 'fizik', source: 'ABR Core Physics; Defined Physics Blueprint',
        question: 'BT\'de "beam hardening" artefaktı neden oluşur ve en sık nerede görülür?',
        options: ['Hasta hareketi – tüm vücut', 'Polienerjik X-ışınının yoğun yapılardan geçerken düşük enerjili fotonların emilmesi – posterior fossa', 'Metal implant varlığı – herhangi bir bölge', 'Elektriksel gürültü – periferik görüntü'], correctAnswer: 1,
        explanations: [
            'Hasta hareketi farklı bir artefakt tipidir: "motion artifact" veya streaking olarak görülür.',
            'Doğru. Beam hardening: polienerjik X-ışını yoğun yapılardan (kemik) geçerken düşük enerjili fotonlar emilir → ortalama beam enerjisi artar → yapay hipodansite bantları. Posterior fossada bilateral petroz kemik arası (Hounsfield bar) en klasik örneği. Düzeltme algoritmaları ve monoenerjik rekonstrüksiyon (dual-energy CT) azaltır. (Ref: Bushberg Ch.10; Defined ABR Core Physics)',
            'Metal artefaktı beam hardening + foton açlığından kaynaklanır; ancak soru beam hardening\'in genel mekanizmasını soruyor.',
            'Elektriksel gürültü "electronic noise" olarak görüntüde uniform graininess oluşturur.'
        ]
    },
    {
        id: 354, category: 'fizik', source: 'FRCR Part 1; ACR White Paper on Radiation Dose',
        question: 'Mevcut en yüksek radyasyon dozunu veren rutin tanısal görüntüleme yöntemi hangisidir?',
        options: ['PA akciğer grafisi (~0.02 mSv)', 'Abdomen/pelvis BT (~10-20 mSv)', 'Beyin MRG (0 mSv)', 'Bilateral mamografi (~0.4 mSv)'], correctAnswer: 1,
        explanations: [
            'PA akciğer grafisi en düşük dozlu görüntüleme yöntemlerinden biridir (~0.02 mSv).',
            'Doğru. Abdomen-pelvis BT ~10-20 mSv efektif doz verir, rutin tanısal yöntemler arasında en yüksek. Multifaz BT (nonkontrast + arteriyel + portovenöz + gecikmiş) dozları üst sınıra çıkarır. Karşılaştırma: akciğer BT ~7mSv, kraniyel BT ~2mSv, düşük doz BT akciğer tarama ~1-2mSv. (Ref: ACR White Paper; AAPM; Defined ABR Core Physics)',
            'MRG iyonize radyasyon kullanmaz; dozu 0 mSv\'dir.',
            'Mamografi düşük dozlu bir yöntemdir (~0.4 mSv bilateral).'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B3);
