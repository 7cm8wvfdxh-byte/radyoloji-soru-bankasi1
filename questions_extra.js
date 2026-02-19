// Ek Sorular - Genişletilmiş Soru Bankası
// Her modül için ek sorular (ABR Core / FRCR 2A / EDiR / ACR kaynaklı)

const EXTRA_QUESTIONS = [
    // ─── NÖRORADYOLOJİ (EK) ───
    {
        id: 101, category: 'noro', source: 'ABR Core; Radiopaedia: Subarachnoid Hemorrhage',
        question: 'Subaraknoid kanamada (SAK) ilk 6 saatte en duyarlı görüntüleme yöntemi hangisidir?',
        options: ['MRG FLAIR', 'Kontrastsız BT', 'BT anjiyografi', 'Lomber ponksiyon'], correctAnswer: 1,
        explanations: [
            'FLAIR SAK\'ı gösterebilir ancak BT\'ye göre sensitivitesi düşüktür ve akut dönemde yanlış negatif olabilir.',
            'Doğru. Kontrastsız BT ilk 6 saatte %98-100 sensitiviteye sahiptir. Bazal sisternlerde hiperdansite tipiktir. BT negatifse ancak klinik şüphe yüksekse LP yapılır. (Ref: Perry et al., BMJ 2011)',
            'BT-A kanama kaynağını (anevrizma) araştırmak için yapılır; SAK tespiti için ilk basamak değildir.',
            'LP BT negatif olduğunda ikinci basamak olarak yapılır; ksantokromi 12 saat sonra aranır.'
        ]
    },
    {
        id: 102, category: 'noro', source: 'FRCR 2A; Grainger & Allison Ch.56: CNS Infections',
        question: 'Beyin apsesinin MRG\'de en ayırt edici bulgusu hangisidir?',
        options: ['T2 hiperintens lezyon', 'DWI\'da difüzyon kısıtlanması (parlak sinyal)', 'Homojen kontrastlanma', 'Perilezyon ödem'], correctAnswer: 1,
        explanations: [
            'T2 hiperintens lezyon nonspesifiktir; tümör, infarkt ve demiyelinizasyonda da görülür.',
            'Doğru. Apse merkezinde viskoz pürülan materyal difüzyon kısıtlanması gösterir (DWI parlak, ADC düşük). Nekrotik tümörden ayırımda en önemli bulgu. Sensitivite %95. (Ref: Reddy et al., AJR)',
            'Ring enhancement hem apse hem nekrotik tümörde görülür; tek başına ayırt edici değildir.',
            'Perilezyon ödem hem apse hem tümörde bulunur; ayırıcı tanıda yardımcı değildir.'
        ]
    },
    {
        id: 103, category: 'noro', source: 'ABR Core; WHO CNS Tumor Classification 2021',
        question: 'Erişkinde en sık görülen primer beyin tümörü hangisidir?',
        options: ['Meningiom', 'Glioblastom (GBM)', 'Hemanjioblastom', 'Medulloblastom'], correctAnswer: 1,
        explanations: [
            'Meningiom en sık ekstra-aksiyel tümördür; en sık primer intra-aksiyel tümör GBM\'dir.',
            'Doğru. GBM (WHO Grade 4): en sık malign primer beyin tümörü. MRG\'de kalın düzensiz kontrast tutan halka + santral nekroz + "butterfly" patern (korpus kallozum geçişi). IDH-wildtype. (Ref: WHO CNS 2021)',
            'Hemanjioblastom nadir, serebellar, VHL ile ilişkili; erişkinlerde en sık tümör değildir.',
            'Medulloblastom çocukluk çağı tümörüdür; erişkinlerde nadir görülür.'
        ]
    },
    {
        id: 104, category: 'noro', source: 'EDiR; Radiopaedia: Meningioma Imaging',
        question: 'Meningiomun MRG\'de en ayırt edici bulgusu hangisidir?',
        options: ['İntra-aksiyel yerleşim', 'Dural kuyruk belirtisi + homojen kontrast tutulumu', 'DWI kısıtlanması', 'Kalsifikasyon'], correctAnswer: 1,
        explanations: [
            'Meningiomlar ekstra-aksiyel (dural kaynaklı) tümörlerdir; intra-aksiyel değildir.',
            'Doğru. Dural tail sign: tümöre komşu durada lineer kontrastlanma. Homojen yoğun boyanma karakteristiktir. Geniş tabanlı dural temas, BOS cleft ve korteks buckle sign ekstra-aksiyel yerleşimi doğrular. (Ref: Buetow et al., Radiographics)',
            'DWI kısıtlanması atipik/malign meningiomda görülebilir ancak ayırt edici bulgu değildir.',
            'Kalsifikasyon %20-25 meningiomda görülür ancak en karakteristik bulgu dural kuyruktur.'
        ]
    },

    // ─── TORAKS RADYOLOJİSİ (EK) ───
    {
        id: 111, category: 'toraks', source: 'ABR Core; Fleischner Society Guidelines 2017',
        question: 'Fleischner Society 2017 kılavuzuna göre, düşük riskli hastada 6mm altı soliter akciğer nodülü için önerilen yaklaşım nedir?',
        options: ['3 ayda BT kontrol', 'PET-BT', 'Takip gerekmez', 'Biyopsi'], correctAnswer: 2,
        explanations: [
            '3 ay takip gereksiz küçük benign nodüller için aşırı yaklaşımdır.',
            'PET-BT küçük nodüllerde (<8mm) yanlış negatif olabilir ve endike değildir.',
            'Doğru. Fleischner 2017: düşük riskli hastada <6mm solid nodülde rutin takip önerilmez. Yüksek riskli hastada ise 12 ay isteğe bağlı BT takip. (Ref: MacMahon et al., Radiology 2017)',
            'Biyopsi bu boyuttaki nodüller için endike değildir; gözlem yeterlidir.'
        ]
    },
    {
        id: 112, category: 'toraks', source: 'FRCR 2A; Radiopaedia: Pulmonary Hypertension Imaging',
        question: 'BT\'de pulmoner hipertansiyonu düşündüren en önemli bulgu hangisidir?',
        options: ['Kardiyomegali', 'Ana pulmoner arter çapının >29mm olması', 'Aort kalsifikasyonu', 'Bilateral plevral efüzyon'], correctAnswer: 1,
        explanations: [
            'Kardiyomegali pulmoner HT\'nin sonucu olabilir ancak spesifik bir bulgu değildir.',
            'Doğru. Ana PA çapı >29mm (veya PA/aorta oranı >1) pulmoner HT\'yi güçlü şekilde düşündürür. RV/LV oranı >1, septal bowing ve periferik arter pruning ek bulgulardır. (Ref: Tan et al., AJR; ESC/ERS PH Guidelines)',
            'Aort kalsifikasyonu ateroskleroz bulgusudur; pulmoner HT ile ilişkili değildir.',
            'Plevral efüzyon nonspesifiktir; kalp yetmezliği, enfeksiyon gibi birçok durumda görülür.'
        ]
    },
    {
        id: 113, category: 'toraks', source: 'ABR Core; ACR Appropriateness Criteria: Acute Respiratory Illness',
        question: 'COVID-19 pnömonisinin HRCT\'deki tipik bulgu paterni hangisidir?',
        options: ['Kavitasyonlu lezyonlar', 'Bilateral periferik buzlu cam opasiteleri ± organizing pnömoni', 'Tek taraflı konsolidasyon', 'Hiler LAP + plevral efüzyon'], correctAnswer: 1,
        explanations: [
            'Kavitasyon COVID-19\'da nadir görülür; süperimpoze bakteriyel enfeksiyon düşündürür.',
            'Doğru. CO-RADS/RSNA sınıflamasında tipik patern: bilateral, periferik/subplevral buzlu cam ± "crazy paving" ± organizing pnömoni. (Ref: RSNA Expert Consensus; Simpson et al., Radiology)',
            'Tek taraflı konsolidasyon daha çok bakteriyel pnömoniyi düşündürür.',
            'LAP ve plevral efüzyon COVID-19\'da atipik bulgulardır; görüldüğünde alternatif tanılar değerlendirilmeli.'
        ]
    },
    {
        id: 114, category: 'toraks', source: 'FRCR 2A; Radiopaedia: Aortic Dissection',
        question: 'Stanford Tip A aort diseksiyonunda tutulması gereken segment hangisidir?',
        options: ['Sadece inen aorta', 'Çıkan aorta (± inen)', 'Sadece aortik ark', 'Abdominal aorta'], correctAnswer: 1,
        explanations: [
            'Sadece inen aorta tutulumu Stanford Tip B\'dir; medikal tedavi ± TEVAR ile yönetilir.',
            'Doğru. Tip A: çıkan aorta tutulumu (± ark, inen aortaya yayılım). Acil cerrahi endikasyonu. İntimal flep ve gerçek/yalancı lümen BT-A ile gösterilir. (Ref: Nienaber & Clough, Lancet; ACR Appropriateness)',
            'İzole ark tutulumu nadir olup sınıflamada Tip A olarak kabul edilir.',
            'İzole abdominal aort diseksiyonu çok nadirdir; Stanford sınıflaması torasik aortayı kapsar.'
        ]
    },

    // ─── ABDOMEN RADYOLOJİSİ (EK) ───
    {
        id: 121, category: 'abdomen', source: 'ABR Core; ACR Appropriateness Criteria: RLQ Pain',
        question: 'Akut apandisitte BT\'de en güvenilir tanısal kriter hangisidir?',
        options: ['Serbest sıvı', 'Dilate apendiks (>6mm) + duvar kontrast tutulumu', 'Fekalit varlığı', 'Mezenterik LAP'], correctAnswer: 1,
        explanations: [
            'Serbest sıvı nonspesifiktir; birçok abdominal patolojide görülür.',
            'Doğru. Apendiks çapı >6mm, duvar kalınlaşması (>2mm), duvar kontrast tutulumu ve periapendisitik yağlı doku inflamasyonu. BT sensitivitesi %94, spesifitesi %95. (Ref: ACR Appropriateness Criteria)',
            'Fekalit %25-30 apandisitte görülür; varlığı tanıyı destekler ancak yokluğu ekarte ettirmez.',
            'Mezenterik LAP nonspesifiktir; mezenterik lenfadenit ayırıcı tanıda yer alır.'
        ]
    },
    {
        id: 122, category: 'abdomen', source: 'FRCR 2A; Radiopaedia: Crohn Disease Imaging',
        question: 'Crohn hastalığının BT enterografide en karakteristik bulgusu hangisidir?',
        options: ['Diffüz kolon tutulumu', 'Transmural tutulum + skip lezyonlar + mural stratifikasyon', 'Toksik megakolon', 'Rektal tutulum'], correctAnswer: 1,
        explanations: [
            'Diffüz kolon tutulumu ülseratif kolit için daha tipiktir; Crohn segmental tutulum gösterir.',
            'Doğru. Crohn: transmural inflamasyon, segmenter (skip) tutulum, mural kalınlaşma + target sign (mural stratifikasyon), fistül, apse ve striktür. İleum en sık tutulan segment. (Ref: ACR Appropriateness; Defined ABR Core GI)',
            'Toksik megakolon ülseratif kolit komplikasyonudur; Crohn\'da nadir görülür.',
            'Rektal tutulum ülseratif kolitin özelliğidir; Crohn rektumu genellikle atlar.'
        ]
    },
    {
        id: 123, category: 'abdomen', source: 'ABR Core; AASLD Guidelines: Hepatocellular Carcinoma',
        question: 'Sirotik karaciğerde <1cm nodülde önerilen yaklaşım nedir?',
        options: ['Hemen biyopsi', '3-6 ay aralıklarla US takip', 'PET-BT', 'Acil rezeksiyon'], correctAnswer: 1,
        explanations: [
            'Biyopsi <1cm lezyonlarda yetersiz örnekleme riski yüksektir ve önerilmez.',
            'Doğru. AASLD/EASL kılavuzu: <1cm nodüllerde 3-6 ay aralıklarla US takip. Büyüme saptanırsa kontrastlı MRG/BT ile LI-RADS değerlendirmesi yapılır. (Ref: AASLD HCC Guidelines; EASL CPG)',
            'PET-BT HCC tespitinde düşük duyarlılığa sahiptir; sirotik nodül değerlendirmesinde endike değildir.',
            'Acil rezeksiyon <1cm nodüller için uygun değildir; çoğu rejeneratif/displastik nodüldür.'
        ]
    },
    {
        id: 124, category: 'abdomen', source: 'EDiR; Radiopaedia: Small Bowel Obstruction',
        question: 'İnce barsak obstrüksiyonunda BT\'de "transition zone" neyi ifade eder?',
        options: ['En dilate barsak segmentini', 'Dilate proksimal ve dekomprese distal barsak arasındaki geçiş noktasını', 'Perfore barsak segmentini', 'Vasküler oklüzyon bölgesini'], correctAnswer: 1,
        explanations: [
            'En dilate segment obstrüksiyonun proksimalindedir; transition zone tam obstrüksiyon noktasıdır.',
            'Doğru. Transition zone: proksimalde dilate (>3cm), distalde dekomprese barsak arası ani kalibre değişikliği. Obstrüksiyon nedenini (band, herni, tümör) bu noktada aramak gerekir. (Ref: Silva et al., Radiographics)',
            'Perforasyon serbest hava ve ekstraluminal kontrast kaçağı ile tanınır.',
            'Vasküler oklüzyon mezenter iskemisini tanımlar; mekanik obstrüksiyondan farklıdır.'
        ]
    },

    // ─── KAS-İSKELET (EK) ───
    {
        id: 131, category: 'msk', source: 'ABR Core; WHO Classification of Bone Tumors',
        question: 'Ewing sarkomu hangi yaş grubunda, lokalizasyonda ve periost reaksiyonuyla görülür?',
        options: ['Erişkin, epifiz, sunburst', '5-15 yaş, diafiz/metafiz, soğan zarı (lameller)', '30-50 yaş, vertebra, codman', '0-5 yaş, kafatası, spikülasyon'], correctAnswer: 1,
        explanations: [
            'Sunburst periost reaksiyonu osteosarkom için tipiktir, Ewing için değil.',
            'Doğru. Ewing sarkomu: 5-15 yaş, uzun kemik diafiz-metafiz, "onion peel" (soğan zarı/lameller) periost reaksiyonu, geniş yumuşak doku komponenti. t(11;22) translokasyonu. (Ref: WHO Bone Tumors; Greenspan)',
            'Erişkinlerde vertebral Ewing nadir; primer vertebral tümörler genellikle metastaz veya kordomdur.',
            'Kafatası Ewing\'i çok nadirdir; en sık uzun kemiklerde ve pelvis\'te görülür.'
        ]
    },
    {
        id: 132, category: 'msk', source: 'FRCR 2A; Radiopaedia: Avascular Necrosis MRI',
        question: 'Femur başı avasküler nekrozunda (AVN) MRG\'de en erken ve en spesifik bulgu hangisidir?',
        options: ['Subkondral çökme (crescent sign)', 'T2A "double line sign"', 'Joint effüzyon', 'Eklem aralığında daralma'], correctAnswer: 1,
        explanations: [
            'Crescent sign ileri evre AVN bulgusudur (subkondral kırık); erken bulgu değildir.',
            'Doğru. Double line sign: T2A\'da düşük sinyalli dış halka (reaktif sklerotik kemik) + hiperintens iç halka (granülasyon dokusu/vasküler proliferasyon). AVN için patognomonik. (Ref: Mitchell Classification; Stoller)',
            'Effüzyon nonspesifiktir; transient osteoporoz ve septik artritte de görülür.',
            'Eklem aralığı daralması son evre AVN (osteoartrit gelişimi) bulgusudur.'
        ]
    },
    {
        id: 133, category: 'msk', source: 'ABR Core; ACR Appropriateness: Suspected Spine Trauma',
        question: 'Vertebra kompresyon kırığında benign ve malign ayrımında MRG\'de en önemli bulgu hangisidir?',
        options: ['Kırık yüksekliği', 'Posterior eleman tutulumu + peridiskal konveks yumuşak doku + pediküler sinyal değişikliği', 'Anterior wedging derecesi', 'Yaş'], correctAnswer: 1,
        explanations: [
            'Kırık yüksekliği tek başına benign-malign ayrımında güvenilir değildir.',
            'Doğru. Malign: posterior eleman/pedikül tutulumu, konveks posterior duvar, epidural kitle, T1 hipointens sinyal replasmanı. Benign: retropulse fragman, intraverikal vakum fenomeni, band patern ödem. (Ref: Jung et al., Radiology; Defined ABR Core MSK)',
            'Anterior wedging hem osteoporotik hem patolojik kırıklarda görülebilir.',
            'Yaş yardımcı olabilir ancak tek başına tanısal değildir.'
        ]
    },
    {
        id: 134, category: 'msk', source: 'FRCR 2A; Radiopaedia: Stress Fracture',
        question: 'Stres kırığı tanısında en erken bulgu gösteren yöntem hangisidir?',
        options: ['Direkt grafi', 'MRG', 'BT', 'Kemik sintigrafisi'], correctAnswer: 1,
        explanations: [
            'Direkt grafi ilk 2-3 haftada genellikle normaldir; periosteal reaksiyon geç ortaya çıkar.',
            'Doğru. MRG en erken tanı koyar: periosteal ödem ve kemik iliği ödemi T2/STIR\'da hiperintens izlenir. Sensitivite %99, spesifisite %80-85. (Ref: ACR Appropriateness Criteria: Stress Fractures)',
            'BT kortikal kırık hattını gösterebilir ancak erken dönem ödem değişikliklerini saptayamaz.',
            'Sintigrafi duyarlıdır ancak anatomik detay düşük, spesifitesi MRG\'den düşüktür.'
        ]
    },

    // ─── PEDİATRİK RADYOLOJİ (EK) ───
    {
        id: 141, category: 'pediatri', source: 'ABR Core; Radiopaedia: Necrotizing Enterocolitis',
        question: 'Yenidoğanda NEK (nekrotizan enterokolit) için en yüksek risk grubu hangisidir?',
        options: ['Term bebekler', 'Prematüre bebekler (özellikle <32 hafta, <1500g)', 'Postterm bebekler', 'Sezaryen doğan bebekler'], correctAnswer: 1,
        explanations: [
            'Term bebeklerde NEK nadirdir; genellikle konjenital kalp hastalığı gibi predispozan faktör gerekir.',
            'Doğru. NEK en sık prematürelerde (<32 hafta, <1500g) görülür. Barsak immatüritesi + iskemi + enteral beslenme tetikler. Pnömatozis intestinalis ve portal venöz gaz tanısal. (Ref: Bell Staging; Defined ABR Core Peds)',
            'Postterm bebeklerde NEK riski artmamıştır.',
            'Doğum şekli NEK riskini önemli ölçüde etkilemez.'
        ]
    },
    {
        id: 142, category: 'pediatri', source: 'FRCR 2A; Grainger & Allison: Pediatric Chest',
        question: 'Çocukluk çağında mediastinal kitlelerin en sık nedeni hangisidir?',
        options: ['Timoma', 'Lenfoma', 'Nöroblastom', 'Teratom'], correctAnswer: 1,
        explanations: [
            'Timoma erişkinlerde ön mediastinumun en sık tümörüdür; çocuklarda nadir görülür.',
            'Doğru. Çocuklarda mediastinal kitlelerin en sık nedeni lenfomadır (Hodgkin ve Non-Hodgkin). Ön mediastinumda timusun büyük kitle oluşturması tipiktir. (Ref: Defined FRCR 2A Pediatric Syllabus)',
            'Nöroblastom arka mediastinumun en sık çocukluk çağı tümörüdür; genel mediastinal kitle değildir.',
            'Teratom ön mediastinumda görülebilir ancak lenfomadan daha az sıktır.'
        ]
    },
    {
        id: 143, category: 'pediatri', source: 'ABR Core; ACR Appropriateness: Pediatric Limping Child',
        question: 'Legg-Calvé-Perthes hastalığının erken tanısında en uygun görüntüleme yöntemi hangisidir?',
        options: ['Direkt grafi bilateral kalça AP', 'MRG', 'BT', 'Ultrasonografi'], correctAnswer: 1,
        explanations: [
            'Grafi ilk değerlendirme için yapılır ancak erken dönemde normal olabilir.',
            'Doğru. MRG femur başı avasküler nekrozunu en erken saptayan yöntemdir. T1\'de subkondral hipointensite ve T2/STIR\'da marrow ödem görülür. Grafi negatifken MRG pozitif olabilir. (Ref: ACR Appropriateness; Herring Classification)',
            'BT Perthes tanısında rutin kullanılmaz; radyasyon dezavantajı vardır.',
            'US kalça effüzyonunu gösterebilir ancak kemik iliği değişikliklerini saptayamaz.'
        ]
    },

    // ─── MEME RADYOLOJİSİ (EK) ───
    {
        id: 151, category: 'meme', source: 'ABR Core; ACR BI-RADS Atlas 5th Edition',
        question: 'BI-RADS 0 kategorisi ne anlama gelir?',
        options: ['Normal – rutin tarama', 'Yetersiz değerlendirme – ek görüntüleme gerekli', 'Benign bulgu', 'Şüpheli – biyopsi önerilir'], correctAnswer: 1,
        explanations: [
            'Normal tarama BI-RADS 1\'dir.',
            'Doğru. BI-RADS 0: değerlendirme eksik, ek mamografik görüntü (spot kompresyon, magnifikasyon) veya US/MRG gibi ek görüntüleme gerektirir. (Ref: ACR BI-RADS Atlas 5th Ed.)',
            'Benign bulgu BI-RADS 2\'dir.',
            'Şüpheli anormallik BI-RADS 4\'tür.'
        ]
    },
    {
        id: 152, category: 'meme', source: 'FRCR 2A; Radiopaedia: Breast Fibroadenoma',
        question: 'Fibroadenomun US\'deki klasik görünümü nasıldır?',
        options: ['İrregüler hiperekojen kitle', 'Oval, yatay, düzgün sınırlı hipoekojen solid kitle', 'Kistik lezyon + internal septalar', 'Posterior akustik gölgeli kitle'], correctAnswer: 1,
        explanations: [
            'İrregüler hiperekojen kitle malignite şüphesi uyandırır; fibroadenom için tipik değildir.',
            'Doğru. Fibroadenom: oval/lobüle, paralel oryantasyon (genişlik>yükseklik), düzgün sınırlı, homojen hipoekojen solid kitle. 2-3 lobülasyon olabilir. BI-RADS 3 sınıflandırılabilir. (Ref: ACR BI-RADS US; Stavros Criteria)',
            'Kistik lezyon + septalar basit veya komplike kist düşündürür.',
            'Posterior akustik gölge daha çok malign lezyonlarda (dezmoplastik reaksiyon) veya kalsifiye fibroadenomda görülür.'
        ]
    },

    // ─── VASKÜLER/GİRİŞİMSEL (EK) ───
    {
        id: 161, category: 'vaskuler', source: 'ABR Core; SIR Clinical Practice Guidelines',
        question: 'TIPS işleminin en sık endikasyonu hangisidir?',
        options: ['Portal ven trombozu', 'Refrakter asit ve tekrarlayan varis kanaması', 'Hepatik ven trombozu (Budd-Chiari)', 'Hepatorenal sendrom'], correctAnswer: 1,
        explanations: [
            'Portal ven trombozu TIPS için rölatif kontrendikasyon olabilir; teknik başarıyı zorlaştırır.',
            'Doğru. TIPS: hepatik ven ile portal ven arası şant → portal basıncı düşürür. En sık endikasyon: Beta-blokör + banding\'e rağmen tekrarlayan varis kanaması veya diüretik dirençli asit. (Ref: AASLD TIPS Guideline; SIR)',
            'Budd-Chiari TIPS endikasyonu olabilir ancak en sık değildir.',
            'Hepatorenal sendrom TIPS\'in fayda gösterebileceği ancak en sık endikasyon olmayan bir durumdur.'
        ]
    },
    {
        id: 162, category: 'vaskuler', source: 'FRCR 2A; ACR Appropriateness: Peripheral Arterial Disease',
        question: 'Periferik arter hastalığında (PAH) ilk basamak noninvaziv görüntüleme yöntemi hangisidir?',
        options: ['Konvansiyonel anjiyografi', 'BT anjiyografi veya MR anjiyografi', 'Direkt grafi', 'Kemik sintigrafisi'], correctAnswer: 1,
        explanations: [
            'Konvansiyonel anjiyografi altın standart olmakla birlikte invazivdir; ilk basamak değildir.',
            'Doğru. BT-A ve MR-A noninvaziv ilk basamak görüntülemedir. BT-A: yüksek uzaysal çözünürlük, kalsifikasyon değerlendirmesi. MR-A: nefrotoksik kontrast riski yok, yumuşak doku kontrastı üstün. (Ref: ACR Appropriateness Criteria: PAD)',
            'Direkt grafi arter kalsifikasyonlarını gösterir ancak lümen değerlendirmesi yapamaz.',
            'Kemik sintigrafisi PAH değerlendirmesinde kullanılmaz.'
        ]
    },

    // ─── BAŞ-BOYUN (EK) ───
    {
        id: 171, category: 'basboyun', source: 'ABR Core; Radiopaedia: Cholesteatoma',
        question: 'Kolesteatomun MRG\'de granülasyon dokusundan ayırımında en yararlı sekans hangisidir?',
        options: ['T1 kontrastlı', 'DWI (difüzyon ağırlıklı)', 'T2 FSE', 'FLAIR'], correctAnswer: 1,
        explanations: [
            'T1 kontrastlı görüntülerde hem kolesteatom hem granülasyon dokusu benzer sinyal gösterebilir.',
            'Doğru. Non-EPI DWI\'da kolesteatom difüzyon kısıtlanması gösterir (parlak sinyal); granülasyon dokusu göstermez. Cerrahi sonrası rezidü/nüks değerlendirmesinde altın standart noninvaziv yöntem. (Ref: De Foer et al., Radiology)',
            'T2 FSE\'de her iki lezyon da hiperintens olabilir; ayırıcı değildir.',
            'FLAIR kolesteatom değerlendirmesinde rutin kullanılmaz.'
        ]
    },
    {
        id: 172, category: 'basboyun', source: 'FRCR 2A; ACR TI-RADS 2017',
        question: 'ACR TI-RADS sınıflamasında TR5 kategorisi ne anlama gelir?',
        options: ['Benign nodül', 'Hafif şüpheli', 'Orta şüpheli', 'Yüksek şüpheli – ≥1cm ise FNA önerilir'], correctAnswer: 3,
        explanations: [
            'Benign = TR1 (0 puan); kist veya spongiform izoekojenik nodül.',
            'Hafif şüpheli = TR3 (3 puan); ≥2.5cm ise FNA önerilir.',
            'Orta şüpheli = TR4 (4-6 puan); ≥1.5cm ise FNA önerilir.',
            'Doğru. TR5 (≥7 puan): yüksek şüpheli. Hipoekojen + mikrokalsifikasyon + düzensiz sınır + vertikal oryantasyon gibi bulgular. ≥1cm ise FNA, ≥0.5cm ise aktif sürveyans önerilir. (Ref: Tessler et al., JACR 2017)'
        ]
    },

    // ─── ÜROGENİTAL (EK) ───
    {
        id: 181, category: 'urogenital', source: 'ABR Core; ACR Appropriateness: Hematuria',
        question: 'Ağrısız makroskopik hematüride ≥35 yaş hastada önerilen ilk görüntüleme nedir?',
        options: ['Düz grafi (KUB)', 'BT ürografi (kontrastlı multifazik BT)', 'Ultrasonografi', 'İVP'], correctAnswer: 1,
        explanations: [
            'Düz grafi ürolojik patoloji değerlendirmesinde yetersizdir.',
            'Doğru. BT ürografi: kontrastsız + nefrogenik + ekskretuvar faz. Ürotelyal karsinom, RCC ve taş tespitinde altın standart. AUA/ACR kılavuzu ≥35 yaşta ağrısız hematüride önerir. (Ref: ACR Appropriateness; AUA Microhematuria Guideline)',
            'US ilk tarama olarak kullanılabilir ancak ürotelyal lezyonları atlamak riski vardır.',
            'İVP BT ürografi ile büyük ölçüde yerini bırakmıştır; daha düşük sensitiviteye sahiptir.'
        ]
    },
    {
        id: 182, category: 'urogenital', source: 'FRCR 2A; Radiopaedia: PI-RADS v2.1',
        question: 'Prostat MRG\'de PI-RADS v2.1\'e göre periferik zonda dominant dizi hangisidir?',
        options: ['T2 ağırlıklı görüntüleme', 'DWI (difüzyon ağırlıklı görüntüleme)', 'Dinamik kontrastlı MRG (DCE)', 'MR spektroskopi'], correctAnswer: 1,
        explanations: [
            'T2A periferik zonda yardımcı sekanstır; dominant sekans değildir (ancak transisyonel zonda dominanttır).',
            'Doğru. PI-RADS v2.1: periferik zonda DWI/ADC dominant dizedir. DWI\'da belirgin hiperintensite + ADC\'de hipointensite klinik anlamlı kanseri gösterir. (Ref: Turkbey et al., Radiology 2019; PI-RADS v2.1)',
            'DCE sekonder bir rol oynar; DWI belirsiz olduğunda (PI-RADS 3) upgrade için kullanılır.',
            'MR spektroskopi PI-RADS v2.1\'de artık önerilmemektedir.'
        ]
    },

    // ─── RADYOFİZİK (EK) ───
    {
        id: 191, category: 'fizik', source: 'ABR Core Physics; Bushberg: Essential Physics Ch.14',
        question: 'MRG\'de STIR sekansının temel amacı ve sınırlaması nedir?',
        options: ['Su sinyalini baskılamak', 'Yağ sinyalini baskılamak; kontrastlı görüntülemede kullanılamaz', 'Akım artefaktını azaltmak', 'Kontrast rezolüsyonunu artırmak'], correctAnswer: 1,
        explanations: [
            'Su sinyalini baskılamak FLAIR sekansının görevidir, STIR\'ın değil.',
            'Doğru. STIR yağı null eden TI değeri kullanır (~150ms 1.5T). Ödem/patoloji tespitinde çok duyarlıdır. Sınırlama: gadolinium sonrası T1 kısaltan yapıları da baskılar → kontrastlı incelemelerde kullanılmamalıdır. (Ref: Bushberg Ch.14)',
            'Akım artefaktı gradient moment nulling veya satürasyon bantları ile azaltılır.',
            'Kontrast rezolüsyonu T1/T2 parametreleri ve alan gücü ile belirlenir; STIR\'ın amacı bu değildir.'
        ]
    },
    {
        id: 192, category: 'fizik', source: 'FRCR Part 1 Physics; ACR Manual on Contrast Media',
        question: 'İyodlu kontrast madde sonrası en önemli akut ciddi yan etki hangisidir?',
        options: ['Nefrotoksisite', 'Anafilaktoid reaksiyon (bronkospazm, laringeal ödem, hipotansiyon)', 'Tirotoksikoz', 'Laktik asidoz'], correctAnswer: 1,
        explanations: [
            'Kontrast nefropati önemlidir ancak akut hayatı tehdit eden ciddi yan etki değildir.',
            'Doğru. Anafilaktoid reaksiyon: IgE aracılı değil, direkt mast hücre degranülasyonu. Ciddi: bronkospazm, laringeal ödem, hipotansiyon. Risk: önceki reaksiyon (5x↑), astım. Premedikasyon: steroid + antihistaminik. (Ref: ACR Manual on Contrast Media)',
            'Tirotoksikoz iyot yükü ile Graves/otonom nodülde tetiklenebilir; akut ciddi reaksiyon değildir.',
            'Laktik asidoz metformin + kontrast + böbrek yetmezliği kombinasyonunda gelişebilir; direkt kontrast etkisi değildir.'
        ]
    },
    {
        id: 193, category: 'fizik', source: 'ABR Core Physics; Bushberg: CT Technology',
        question: 'BT\'de "pitch" değerinin artırılması hangi etkiye sahiptir?',
        options: ['Doz artar, tarama yavaşlar', 'Doz azalır, tarama hızlanır', 'Rezolüsyon artar', 'Kontrast iyileşir'], correctAnswer: 1,
        explanations: [
            'Pitch artışı dozu azaltır (daha az örtüşme); dozu artırmaz.',
            'Doğru. Pitch = masa hareketi/kolimasyon. Pitch↑ → masa daha hızlı ilerler → daha az örtüşme → doz↓, tarama süresi↓. Ancak spatial rezolüsyon düşebilir. (Ref: Bushberg Ch.10; AAPM TG-23)',
            'Rezolüsyon pitch artışıyla düşme eğilimindedir, artmaz.',
            'Kontrast pitch ile doğrudan ilişkili değildir.'
        ]
    },
];

// Merge extra questions into main array
QUESTIONS.push(...EXTRA_QUESTIONS);
