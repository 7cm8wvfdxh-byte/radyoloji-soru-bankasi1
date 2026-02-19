// Batch 6 - Yıl 1 & 2 ağırlıklı, tüm modüller
const EXTRA_QUESTIONS_B6 = [

    // ─── NÖRORADYOLOJİ ───
    {
        id: 601, category: 'noro', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Normal Brain Anatomy',
        question: 'BT\'de bazal ganglionlar hangi yapılardan oluşur?',
        options: ['Talamus + hipotalamus', 'Kaudat nükleus + putamen + globus pallidus', 'Hipokampus + amigdala', 'Substansiya nigra + red nükleus'], correctAnswer: 1,
        explanations: [
            'Talamus diensefalon yapısıdır; bazal ganglionlar telensefalon yapılarıdır.',
            'Doğru. Bazal ganglionlar: kaudat nükleus + putamen (birlikte striatum) + globus pallidus (pallidum). Lentiform nükleus = putamen + globus pallidus. Internal kapsül lentiform nükleusu kaudat nüklesustan ayırır. (Ref: Defined ABR Core Neuro Anatomy)',
            'Hipokampus ve amigdala limbik sistem yapılarıdır; temporal lob medialinde yer alır.',
            'Substansiya nigra ve red nükleus mezensefalon (orta beyin) yapılarıdır.'
        ]
    },
    {
        id: 602, category: 'noro', difficulty: 'kolay', year: 1, source: 'FRCR 2A; Radiopaedia: Circle of Willis',
        question: 'Willis poligonunda anterior serebral arterleri birbirine bağlayan arter hangisidir?',
        options: ['Posterior kommunikan arter', 'Anterior kommunikan arter (AComA)', 'Orta serebral arter', 'Baziler arter'], correctAnswer: 1,
        explanations: [
            'PComA posterior sirkülasyonu anterior\'a bağlar (ICA→PCA).',
            'Doğru. AComA iki anterior serebral arteri (ACA) birbirine bağlar; anevrizma en sık lokalizasyondur (%30). Rüptürde interhemisferik SAK ve frontal lob hematom beklenir. (Ref: Defined FRCR 2A; Netter Anatomy)',
            'MCA Willis poligonunun direkt parçası değildir; ICA\'nın terminal dalıdır.',
            'Baziler arter posterior fossada vertebral arterlerin birleşiminden oluşur.'
        ]
    },
    {
        id: 603, category: 'noro', difficulty: 'orta', year: 2, source: 'ABR Core; Radiopaedia: Cerebral Venous Anatomy',
        question: 'Superior sagittal sinüs hangi venöz yapıya drene olur?',
        options: ['Kavernöz sinüs', 'Konfluens sinuum (torcular Herophili)', 'Sigmoid sinüs doğrudan', 'İnternal serebral ven'], correctAnswer: 1,
        explanations: [
            'Kavernöz sinüs lateralde yer alır ve süperior/inferior petrozal sinüslerle drene olur.',
            'Doğru. SSS posterior olarak konfluens sinuuma (torcular Herophili) drene olur. Buradan transvers sinüs → sigmoid sinüs → internal juguler ven şeklinde devam eder. SSS parasagittal meningiomlar ve tromboz (SVT) açısından önemli. (Ref: Defined ABR Core Neuro)',
            'Sigmoid sinüs SSS\'den direkt drenaj almaz; transvers sinüs aracılığıyladır.',
            'İnternal serebral ven derin venöz sisteme ait olup vena magna (Galen) ile birleşir.'
        ]
    },
    {
        id: 604, category: 'noro', difficulty: 'zor', year: 4, source: 'ABR Core; WHO 2021 CNS Classification',
        question: 'WHO 2021 sınıflamasına göre "diffüz midline gliom, H3 K27M-mutant" hangi yapılarda görülür?',
        options: ['Serebral korteks', 'Talamus, beyin sapı (pons), spinal kord midline', 'Serebellum laterali', 'Optik sinir'], correctAnswer: 1,
        explanations: [
            'Kortikal yerleşim bu tümör tipi için tipik değildir.',
            'Doğru. Diffüz midline gliom (DMG): talamus, pons, spinal kord midline yapılarda. Histon H3 K27M mutasyonu tanımlayıcı. Eski adı: DIPG (diffuse intrinsic pontine glioma). WHO Grade 4. Çocuklarda sık, prognoz çok kötü (medyan sağkalım ~11 ay). MRG: T2 hiperintens, genişleyen pons, minimal/heteroch kontrast. (Ref: WHO 2021 CNS; Defined ABR Core Neuro)',
            'Serebellar lateral kitleler hemanjioblastom veya metastaz düşündürür.',
            'Optik sinir gliomu NF1 ile ilişkili pilositik astrositomdur; farklı bir antitedir.'
        ]
    },

    // ─── TORAKS ───
    {
        id: 611, category: 'toraks', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Chest X-ray Anatomy',
        question: 'PA akciğer grafisinde sağ hemidiyafragma normalde sol taraftan ne kadar yüksektir?',
        options: ['Aynı seviyede', 'Sağ 1-3 cm daha yüksek (karaciğer etkisi)', 'Sol daha yüksek', '5cm fark'], correctAnswer: 1,
        explanations: [
            'Normalde aynı seviyede değildir; sağ taraf daha yüksektir.',
            'Doğru. Sağ hemidiyafragma karaciğerin elevasyonu nedeniyle soldan 1-3 cm daha yüksekte yer alır. Sağ tarafta diyafragma 6. kosta anteriorunun seviyesindedir. Bu normallik bilinmezse yanlışlıkla patoloji düşünülebilir. (Ref: Felson; Defined ABR Core Thoracic)',
            'Sol diyafragma midenin gaz kabarcığı ile ilişkisi nedeniyle normalden yüksekte ise frenik sinir patolojisi düşünülür.',
            '5cm fark patolojiktir; frenik sinir paralizisi veya hepatomegali düşündürür.'
        ]
    },
    {
        id: 612, category: 'toraks', difficulty: 'kolay', year: 1, source: 'FRCR 2A; Radiopaedia: Pleural Effusion',
        question: 'Plevral efüzyonda PA akciğer grafisinde ilk bulgu hangi miktarda sıvıda ortaya çıkar?',
        options: ['50 mL', '200-300 mL (kostofrenik sinüs küntleşmesi)', '500 mL', '1000 mL'], correctAnswer: 1,
        explanations: [
            '50 mL lateral dekübitte saptanabilir ancak PA grafide görülmez.',
            'Doğru. PA grafide kostofrenik sinüs küntleşmesi ~200-300 mL sıvıda ortaya çıkar. Lateral grafide posterior kostofren sinüs ~75-100 mL\'de küntleşir. Lateral dekübitte en az ~5-50 mL bile saptanabilir. Masif efüzyonda opak hemitoraks + mediastinal shift. (Ref: Defined FRCR 2A Thoracic)',
            '500 mL\'de efüzyon zaten belirgin şekilde görünür ve menisküs oluşturur.',
            '1000 mL masif efüzyondur; tüm alt zon opasite gösterir.'
        ]
    },
    {
        id: 613, category: 'toraks', difficulty: 'orta', year: 2, source: 'ABR Core; ACR Appropriateness: Solitary Pulmonary Nodule',
        question: 'Soliter pulmoner nodülde BT\'de hangi özellik benigniteyi en güçlü şekilde destekler?',
        options: ['Düzensiz kenar', 'Diffüz/santral/laminer/popcorn kalın kalsifikasyon', 'Spikülasyon', 'Part-solid yapı'], correctAnswer: 1,
        explanations: [
            'Düzensiz kenar malignite şüphesini artırır.',
            'Doğru. Benign kalsifikasyon paternleri: diffüz (granülom), santral (granülom), laminer/konsantrik (granülom), popcorn (hamartom). Bu paternlerde kontrol gerekmez. Eksentrik veya amorf kalsifikasyon maligniteden dışlamaz. >2 yıl stabil boyutta nodül de benign kabul edilir. (Ref: Fleischner 2017; ACR Appropriateness: SPN)',
            'Spikülasyon (korona radiata) malignite için yüksek PPV\'ye sahiptir.',
            'Part-solid nodül saf buzlu cam veya solid nodüle göre daha yüksek malignite riski taşır.'
        ]
    },
    {
        id: 614, category: 'toraks', difficulty: 'zor', year: 3, source: 'FRCR 2A; Defined Thoracic: ILD',
        question: 'NSIP (nonspesifik interstisyel pnömoni) HRCT\'de UIP\'den nasıl ayrılır?',
        options: ['Honeycombing varlığı', 'NSIP: bazal buzlu cam dominant, subplevral sparing; UIP: bazal honeycombing, subplevral baskın', 'Nodüler patern', 'Üst lob tutulumu'], correctAnswer: 1,
        explanations: [
            'Honeycombing UIP\'nin (IPF) tanımlayıcı bulgusudur; NSIP\'de yoktur veya çok azdır.',
            'Doğru. NSIP: bilateral simetrik bazal buzlu cam opasiteler, retiküler patern, subplevral sparing (koruyuculuk), traksiyon bronşektazisi olabilir ancak honeycombing yok/minimal. UIP: subplevral/bazal honeycombing + traksiyon bronşektazisi. NSIP tedaviye yanıt verir (steroid); UIP vermez. (Ref: ATS/ERS ILD Classification 2013; Defined FRCR 2A)',
            'Nodüler patern sarkoidoz veya silikozis düşündürür.',
            'Üst lob tutulumu hipersensitivite pnömonisi, sarkoidoz veya langerhans hücreli histiositoz için tipiktir.'
        ]
    },

    // ─── ABDOMEN ───
    {
        id: 621, category: 'abdomen', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Abdominal X-ray',
        question: 'Direkt karın grafisinde "çift kontur" (double wall sign / Rigler sign) neyi gösterir?',
        options: ['Barsak obstrüksiyonu', 'Serbest intraperitoneal hava (pnömoperitoneum)', 'Asit', 'İleus'], correctAnswer: 1,
        explanations: [
            'Obstrüksiyonda hava-sıvı seviyeleri ve dilate barsak ansları görülür.',
            'Doğru. Rigler sign: serbest hava barsak duvarının hem iç (luminal) hem dış (peritoneal) yüzeyini görünür kılar → çift kontur. Başka pnömoperitoneum bulguları: supine\'de falciform ligament altında hava, erect\'te subdiyafragmatik hava. En sık neden: perforasyon. (Ref: Defined ABR Core GI; Felson)',
            'Asit perihepatik/perisplenik sıvı olarak görülür; çift kontur oluşturmaz.',
            'İleus diffüz barsak dilatasyonu gösterir ancak duvar çift kontur vermez.'
        ]
    },
    {
        id: 622, category: 'abdomen', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined GI: Liver',
        question: 'Fokal nodüler hiperplazi (FNH) dinamik kontrastlı BT\'de tipik bulgusu nedir?',
        options: ['Periferik nodüler boyanma', 'Homojen arteriyel boyanma + santral skar (geç faz boyanma)', 'Washout paterni', 'Rim enhancement'], correctAnswer: 1,
        explanations: [
            'Periferik nodüler boyanma hemanjiom için klasiktir.',
            'Doğru. FNH: arteriyel fazda homojen hiper/isodens boyanma, portovenöz fazda izodens, geç fazda santral skar kontrastlanması (fibröz yapı). Hepatosit-spesifik kontrastta (Gd-EOB-DTPA) hepatobiliyer fazda hiperintens kalır (fonksiyonel hepatositler). Genellikle tedavi gerektirmez. (Ref: Defined FRCR 2A GI; EASL Benign Liver Tumors)',
            'Washout HCC\'nin LI-RADS bulgusudur; FNH\'de görülmez.',
            'Rim enhancement apse veya metastaz düşündürür.'
        ]
    },
    {
        id: 623, category: 'abdomen', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Appendicitis',
        question: 'Akut apandisitte US\'de apendiks çapı kaç mm üzerinde patolojik kabul edilir?',
        options: ['4mm', '6mm', '10mm', '15mm'], correctAnswer: 1,
        explanations: [
            '4mm normal apendiks çapı sınırları içindedir.',
            'Doğru. US\'de apendiks çapı ≥6mm (komprese edilemez, aperistaltik), periapandiküler yağ inflamasyonu ve apendikolitin varlığı akut apandisiti destekler. Çapı <6mm ve komprese edilebilen apendiks normal kabul edilir. Çocuklarda US ilk tercih, erişkinde BT daha sık kullanılır. (Ref: ACR Appropriateness: RLQ Pain)',
            '10mm ileri derecede dilate apendikstir; perforasyon şüphesi artar.',
            '15mm periapandiküler apse oluşumunu düşündürür.'
        ]
    },
    {
        id: 624, category: 'abdomen', difficulty: 'zor', year: 4, source: 'ABR Core; EASL Clinical Practice Guidelines',
        question: 'Budd-Chiari sendromunda hepatik venöz akım paterni ve en sık neden nedir?',
        options: ['Portal ven trombozu – siroz', 'Hepatik ven trombozu/oklüzyonu – myeloproliferatif hastalıklar', 'Hepatik arter anevrizması – travma', 'İnferior vena kava filtresi – PE'], correctAnswer: 1,
        explanations: [
            'Portal ven trombozu farklı bir klinik tablodur (prehepatik portal HT).',
            'Doğru. Budd-Chiari: hepatik ven çıkım obstrüksiyonu. En sık nedenler: myeloproliferatif hastalıklar (polisitemia vera, esansiyel trombositoz), oral kontraseptifler, protrombotik durumlar. BT/MRG: hepatik ven trombüsü, kaudat lob hipertrofisi (bağımsız venöz drenaj), periferal hepatik atrofi, mozaik perfüzyon. Triphasic pattern: acute-subacute-chronic. (Ref: EASL; Defined ABR Core GI)',
            'Hepatik arter anevrizması nadir bir vasküler patolojidir; Budd-Chiari ile ilişkisi yoktur.',
            'IVC filtresi PE tedavisinde kullanılır; Budd-Chiari mekanizması ile ilişkili değildir.'
        ]
    },

    // ─── KAS-İSKELET ───
    {
        id: 631, category: 'msk', difficulty: 'kolay', year: 1, source: 'ABR Core; Defined MSK Blueprint: Trauma',
        question: 'Colles kırığında deformitenin yönü nasıldır?',
        options: ['Volar açılanma', 'Distal radius distal fragmentinin dorsal açılanması ("dinner fork")', 'Lateral açılanma', 'Rotasyonel deformite'], correctAnswer: 1,
        explanations: [
            'Volar açılanma Smith kırığı (reverse Colles) için tipiktir.',
            'Doğru. Colles kırığı: distal radius ekstraartiküler kırık + distal parçanın dorsal açılanması ve dorsale yer değiştirmesi. "Dinner fork" deformitesi. Mekanizma: düşme sırasında dorsifleksiyondaki el ayasına düşme (FOOSH). En sık yaşlı osteoporotik kadınlarda. (Ref: Defined ABR Core MSK; Greenspan)',
            'Lateral (radyal) açılanma Colles kırığının sekonder bulgusudur; primer deformite dorsaldir.',
            'Rotasyonel deformite genellikle falanks veya metakarp kırıklarında ön plandadır.'
        ]
    },
    {
        id: 632, category: 'msk', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined MSK: Tumors',
        question: 'Kemik tümörlerinde Lodwick sınıflamasında Tip III destrüksiyon paterni neyi gösterir?',
        options: ['Coğrafi litik lezyon, sklerotik kenar', 'Coğrafi litik, kısmen belirsiz kenar', 'Permeativ destrüksiyon – agresif tümör', 'Ekspansil lezyon'], correctAnswer: 2,
        explanations: [
            'Lodwick IA: coğrafi litik + sklerotik kenar = düşük agresivite (NOF, UBC, fibröz displazi).',
            'Lodwick IB-IC: coğrafi litik, belirsiz veya keskin kenarsız = orta agresivite (GCT, ABC).',
            'Doğru. Lodwick III: permeativ destrüksiyon patern, korteks boyunca yaygın küçük delikler, net sınır yok. Yüksek agresivite: Ewing sarkomu, osteosarkom, lenfoma, osteomiyelit. Agresif periost reaksiyonu eşlik eder. (Ref: Defined FRCR 2A MSK; Greenspan Orthopedic Imaging)',
            'Ekspansil lezyon Lodwick IA\'nın alt tipidir; düşük agresivite gösterir.'
        ]
    },
    {
        id: 633, category: 'msk', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Salter-Harris Classification',
        question: 'Salter-Harris Tip II kırık çocuklarda en sık görülen epifiz plağı kırığıdır. Tanımı nedir?',
        options: ['Sadece epifiz plağı', 'Epifiz plağı + metafiz (Thurston-Holland fragmanı)', 'Epifiz plağı + epifiz', 'Epifiz plağı + metafiz + epifiz'], correctAnswer: 1,
        explanations: [
            'Sadece epifiz plağı (fiz) kırığı Salter-Harris Tip I\'dir; grafide görülmeyebilir.',
            'Doğru. SH Tip II: kırık hattı fiz + metafize uzanır → Thurston-Holland fragmanı (metafizer üçgen kemik parçası). Tüm SH kırıklarının %75\'ini oluşturur. Genellikle iyi prognoz. SALTR mnemonik: Same-Above-Lower-Through-Rammed. (Ref: Defined ABR Core MSK; Greenspan)',
            'Fiz + epifiz kırığı Salter-Harris Tip III\'tür; eklem içi uzanım söz konusu.',
            'Fiz + metafiz + epifiz kırığı Salter-Harris Tip IV\'tür; cerrahi fiksasyon genellikle gerekir.'
        ]
    },
    {
        id: 634, category: 'msk', difficulty: 'zor', year: 3, source: 'FRCR 2A; Radiopaedia: Sacroiliitis MRI',
        question: 'Aksiyel spondilartropati (ankilozan spondilit) tanısında MRG\'de sakroiliit kriterleri nelerdir?',
        options: ['Sadece eklem aralığı daralması', 'Sakroiliak eklem periartikülär kemik iliği ödemi (STIR hiperintens) + subkondral erozyon', 'Osteofitler', 'Vakum fenomeni'], correctAnswer: 1,
        explanations: [
            'Eklem aralığı daralması kronik evrede görülür; erken tanı için yetersizdir.',
            'Doğru. ASAS/EULAR kriterleri: aktif sakroiliit = periartikülär kemik iliği ödemi (STIR/T2FS hiperintens) tipik lokalizasyonda (subkondral). Yapısal lezyonlar: erozyon, yağlı metaplazi, ankiloz, skleroz. Bilateral Grade 2+ veya unilateral Grade 3+ radyografik kriter (mNY). MRG erken tanıda altın standart. (Ref: ASAS Classification 2009; Defined FRCR 2A MSK)',
            'Osteofitler dejeneratif hastalığın bulgusudur; spondiloartropati değil.',
            'Vakum fenomeni disk dejenerasyonunu gösterir.'
        ]
    },

    // ─── PEDİATRİK ───
    {
        id: 641, category: 'pediatri', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Croup vs Epiglottitis',
        question: 'Çocukta krupta (viral laringotrakeobronşit) lateral boyun grafisinde beklenen bulgu hangisidir?',
        options: ['Başparmak işareti (thumb sign)', 'Çan kulesi/steeple sign (subglottik daralma)', 'Normal grafi', 'Retroparageal genişleme'], correctAnswer: 1,
        explanations: [
            'Başparmak işareti (thumb sign) epiglottiti gösterir; krup değil.',
            'Doğru. Krup: subglottik havayolu ödeminden dolayı AP grafide steeple/çan kulesi sign = trakeanın subglottik kısmın daralması. 6 ay-3 yaş, parainfluenza virüsü en sık. Lateral grafide subglottik distansiyon. Epiglottitten ayrımı kritik: epiglottit = thumb sign, hastanenin yoğun bakımı gerektirir. (Ref: Defined ABR Core Peds; Defined FRCR 2A)',
            'Normal grafi krupu dışlamaz (%50 normal olabilir) ancak beklenen bulgu değildir.',
            'Retrofaringeal genişleme retrofaringeal apse veya hematom düşündürür.'
        ]
    },
    {
        id: 642, category: 'pediatri', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined Peds: GI',
        question: 'Duodenal atrezi akciğer grafisinde/karın grafisinde hangi klasik bulguyu gösterir?',
        options: ['Üçlü kabarcık (triple bubble)', 'Çift kabarcık (double bubble sign)', 'Normal gaz dağılımı', 'Diffüz distansiyon'], correctAnswer: 1,
        explanations: [
            'Üçlü kabarcık jejunal atrezi veya daha distal obstrüksiyonda görülür.',
            'Doğru. Double bubble sign: mide (sol üst) + dilate duodenum proksimali (sağ üst) ile iki ayrı hava-sıvı seviyesi. Distalde gaz yoktur (komplet atrezi). Down sendromu ile %30 ilişkili. Cerrahi onarım (duodenoduodenostomi) gerekir. Annüler pankreas da benzer görünüm verebilir. (Ref: Defined FRCR 2A Peds; Defined ABR Core)',
            'Normal gaz dağılımı duodenal atreziyi dışlar.',
            'Diffüz distansiyon distal obstrüksiyon veya Hirschsprung hastalığına daha uygun.'
        ]
    },

    // ─── MEME ───
    {
        id: 651, category: 'meme', difficulty: 'kolay', year: 2, source: 'ABR Core; ACR BI-RADS Atlas',
        question: 'BI-RADS 3 kategorisi ne anlama gelir ve önerilen yaklaşım nedir?',
        options: ['Normal mamografi – rutin takip', 'Muhtemelen benign (<2% malignite) – 6 ay kısa süreli takip', 'Şüpheli – biyopsi', 'Bilinen kanser'], correctAnswer: 1,
        explanations: [
            'Normal mamografi BI-RADS 1\'dir; rutin tarama devam eder.',
            'Doğru. BI-RADS 3: muhtemelen benign lezyon, malignite riski <%2. 6 ay sonra kontrol mamografi, ardından toplam 2 yıl takip. Tipik örnekler: nonpalpabl solid kitle düzgün sınırlı, asimetri stabilize, gruplu yuvarlak kalsifikasyonlar. İlk kez saptanan lezyonlara verilmez (screening\'den gelen). (Ref: ACR BI-RADS 5th Ed.; Defined ABR Core Breast)',
            'Biyopsi BI-RADS 4-5 içindir.',
            'Bilinen kanser BI-RADS 6\'dır.'
        ]
    },
    {
        id: 652, category: 'meme', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined Breast Blueprint',
        question: 'Meme MRG\'de kontrastlanma kinetik eğrisi analizinde Type II (plato) eğrisi ne anlama gelir?',
        options: ['Kesinlikle benign', 'İndeterminate – hem benign hem malign olabilir', 'Kesinlikle malign', 'Normal doku'], correctAnswer: 1,
        explanations: [
            'Kesinlikle benign Type I (progresif artış) eğrisidir.',
            'Doğru. Type II plato: erken hızlı kontrastlanma sonrası stabil kalma. %30-40 malign lezyonlarda, %40-60 benign lezyonlarda görülür → indeterminate. Morfolojik kriterlere (düzensiz kenar, rim enhancement) birlikte değerlendirilmeli. PPV tek başına %30-40. (Ref: Kuhl Classification; Defined FRCR 2A Breast)',
            'Kesinlikle malign Type III (washout) eğrisine daha yakındır; ancak Type III bile %100 spesifik değildir.',
            'Normal doku genellikle kontrastlanmaz veya çok minimal kontrastlanır.'
        ]
    },

    // ─── VASKÜLER ───
    {
        id: 661, category: 'vaskuler', difficulty: 'kolay', year: 1, source: 'ABR Core; SIR Guidelines',
        question: 'İyotlu kontrast madde reaksiyonunda ilk yapılacak müdahale hangisidir?',
        options: ['IV steroid', 'Kontrast enjeksiyonunu durdurmak + havayolu güvenliği + epinefrin (anafilakside)', 'Antihistaminik', 'CT çekmaya devam'], correctAnswer: 1,
        explanations: [
            'IV steroid gecikmiş etki gösterir (4-6 saat); akut anafilakside faydasızdır.',
            'Doğru. Contrast reakcionu tedavi algoritması: 1) Enjeksiyonu durdur, 2) Havayolu değerlendir, 3) Ciddi reaksiyonda (anafilaksi): IM epinefrin (0.3-0.5mg 1:1000), IV sıvı, O2. Hafif reaksiyonda: difenhidramin. ACR Contrast Manual tüm radyologların bilmesi gereken acil protokollerini içerir. (Ref: ACR Manual on Contrast Media v2024; Defined ABR Core)',
            'Antihistaminik hafif reaksiyonlarda (ürtiker) yeterli olabilir; anafilakside tek başına yetersizdir.',
            'Reaksiyon sırasında tetkike devam etmek contraendikedir.'
        ]
    },
    {
        id: 662, category: 'vaskuler', difficulty: 'orta', year: 2, source: 'FRCR 2A; Defined IR Blueprint',
        question: 'Arteriyovenöz fistül (AVF) ile AVM arasındaki temel fark nedir?',
        options: ['Boyut farkı', 'AVF: direkt arter-ven bağlantısı (nidus yok); AVM: nidüs (anormal damar yumağı) var', 'Lokalizasyon', 'Yaş dağılımı'], correctAnswer: 1,
        explanations: [
            'Boyut her iki patolojide de değişkendir.',
            'Doğru. AVF (arteriyovenöz fistül): arter ile ven arasında direkt bağlantı, araya giren nidus yoktur. Genellikle travmatik veya iyatrojenik. AVM: nidüs (patolojik damar yumağı) mevcuttur, kapiller yatak yoktur. Konjenitaldir. Tedavi stratejileri farklıdır: AVF → coil/plug oklüzyon; AVM → nidüs embolizasyonu. (Ref: Defined FRCR 2A IR; Defined ABR Core)',
            'Her ikisi de herhangi bir lokalizasyonda olabilir.',
            'Her ikisi de her yaşta görülebilir; konjenital vs akkiz ayrımı daha önemlidir.'
        ]
    },

    // ─── BAŞ-BOYUN ───
    {
        id: 671, category: 'basboyun', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Thyroid Anatomy',
        question: 'Tiroid bezinin normal US görünümü nasıldır?',
        options: ['Hipoekoik homojen', 'Hiperekoik homojen (ince granüler eko yapısı)', 'Heterojen', 'Kistik'], correctAnswer: 1,
        explanations: [
            'Hipoekoik görünüm tiroidit (Hashimoto) veya diffüz hastalık düşündürür.',
            'Doğru. Normal tiroid: homojen hiperekoik (çevre kaslara göre parlak), ince granüler eko, düzgün kontur. Normal boyutlar: her lob ~4-6cm uzunluk, ~1.5-2cm AP çap. İstmus <5mm. Parankim ekojenitesinde düşüş diffüz tiroid hastalığını düşündürür. (Ref: Defined ABR Core H&N; ACR TI-RADS)',
            'Heterojen yapı multinodüler guatr veya tiroiditi düşündürür.',
            'Kistik görünüm tiroid kisti veya kistik dejenerasyonu düşündürür.'
        ]
    },
    {
        id: 672, category: 'basboyun', difficulty: 'orta', year: 3, source: 'FRCR 2A; Defined H&N: Neck Spaces',
        question: 'Parafaringeal boşlukta yerleşen kitlenin en sık nedeni hangisidir?',
        options: ['Primer tümör', 'Komşu boşluklardan uzanım (özellikle parotisten pleomorfik adenom)', 'Lenf nodu metastazı', 'Vasküler malformasyon'], correctAnswer: 1,
        explanations: [
            'Primer parafaringeal boşluk tümörleri nadirdir (%0.5 baş-boyun tümörleri).',
            'Doğru. Parafaringeal boşlukta en sık kitleler komşu boşlukların tümörlerinin uzanımıdır. Parotis derin lobundan pleomorfik adenom en sık. Bunun dışında schwannom, paraganglioma da görülebilir. BT/MRG: parastyloid vs prestyloid ayrımı nedeni gösterir. (Ref: Defined FRCR 2A H&N; Harnsberger)',
            'Lenf nodu metastazı servikal lenf nodlarında daha sıktır; parafaringeal boşlukta lenf nodu azdır.',
            'Vasküler malformasyon çocuklarda düşünülür; erişkinde nadir.'
        ]
    },

    // ─── ÜROGENİTAL ───
    {
        id: 681, category: 'urogenital', difficulty: 'kolay', year: 1, source: 'ABR Core; Radiopaedia: Kidney Anatomy',
        question: 'Normal böbrek boyutu erişkinde US\'de yaklaşık kaç cm\'dir?',
        options: ['6-7cm', '9-12cm', '15-18cm', '20cm'], correctAnswer: 1,
        explanations: [
            '6-7cm atrofik böbreği düşündürür.',
            'Doğru. Normal erişkin böbrek boyutu: 9-12cm (ortalama ~10-11cm). Sağ genellikle soldan biraz küçüktür. 2cm üzeri asimetri patolojiktir. Kompansatuar hipertrofi (tek böbrek) 13-15cm\'e ulaşabilir. Pediatrik böbrek boyutu yaşa göre değerlendirilir. (Ref: Rumack Diagnostic Ultrasound; Defined ABR Core GU)',
            '15-18cm belirgin böbrek büyümesi olup hidronefrozu düşündürür.',
            '20cm horseshoe böbrek veya renal kitle düşünülür; normal boyut değildir.'
        ]
    },
    {
        id: 682, category: 'urogenital', difficulty: 'zor', year: 4, source: 'FRCR 2A; ACR PI-RADS v2.1',
        question: 'PI-RADS v2.1\'e göre periferal zonda dominant sekans hangisidir ve PI-RADS 4 neyi temsil eder?',
        options: ['T1 ağırlıklı – düşük şüphe', 'DWI/ADC – klinik olarak anlamlı kanser olasılığı yüksek', 'T2 ağırlıklı – orta şüphe', 'Kontrastlı dinamik – çok yüksek şüphe'], correctAnswer: 1,
        explanations: [
            'T1 PI-RADS\'da dominant sekans olarak kullanılmaz.',
            'Doğru. Periferal zon: DWI/ADC dominant sekans. Transizyonel zon: T2W dominant. PI-RADS 4: klinik olarak anlamlı kanser olasılığı yüksek. PZ\'de: fokal belirgin DWI hiperintensite/ADC hipointensite ≥1.5cm, veya <1.5cm + dikkat çekici DCE. Biyopsi önerilir. (Ref: PI-RADS v2.1; Defined FRCR 2A GU)',
            'T2W transizyonel zonda dominant sekanstır; periferal zonda değil.',
            'DCE periferal zonda sekonder/yardımcı sekanstır; dominant değildir.'
        ]
    },

    // ─── FİZİK ───
    {
        id: 691, category: 'fizik', difficulty: 'kolay', year: 1, source: 'ABR Core Physics; Bushberg: X-ray Production',
        question: 'BT\'de kVp artışı görüntüyü nasıl etkiler?',
        options: ['Spatial rezolüsyon artar', 'Kontrast azalır (düşük kontrast rezolüsyon ↓) ancak penetrasyon ve foton enerjisi artar', 'Radyasyon dozu azalır', 'Gürültü artar'], correctAnswer: 1,
        explanations: [
            'Spatial rezolüsyon kVp ile değişmez; dedektör boyutu ve matris tarafından belirlenir.',
            'Doğru. kVp artışı → foton enerjisi artar → penetrasyon artar → doku kontrast farkları azalır (foton enerji bağımlılığı). Ancak obez hastalarda yeterli penetrasyon için yüksek kVp gerekir. İyotlu kontrast: düşük kVp (80-100) iyodun K-edge\'ine (33 keV) yaklaşarak kontrast rezolüsyonu artırır. (Ref: Bushberg Ch.10; Defined ABR Core Physics)',
            'kVp artışı radyasyon dozunu artırır, azaltmaz (doz ∝ kVp²).',
            'Gürültü genellikle mA ile ilişkilidir; kVp artışı gürültüyü azaltır (daha fazla foton).'
        ]
    },
    {
        id: 692, category: 'fizik', difficulty: 'orta', year: 2, source: 'FRCR Part 1; Defined Physics: MRI',
        question: 'MRG\'de "chemical shift artifact" nerede görülür ve ne yönde oluşur?',
        options: ['Tüm yönlerde', 'Frekans kodlama yönünde, yağ-su arayüzünde', 'Faz kodlama yönünde', 'Kesit seçim yönünde'], correctAnswer: 1,
        explanations: [
            'Chemical shift artifact tek bir yönde oluşur.',
            'Doğru. Chemical shift (Tip 1): yağ ve su protonlarının farklı rezonans frekansı (3.5 ppm fark) → frekans kodlama yönünde yağ-su arayüzünde parlak ve koyu bant artefaktı. Böbrek-perirenal yağ, safra kesesi-karaciğer arayüzünde en belirgin. Yüksek alan (3T) ve dar bandgenişliğinde artar. (Ref: Defined FRCR Part 1; Bushberg Ch.15)',
            'Faz yönünde chemical shift Tip 2 (in-phase/out-of-phase) artefaktı oluşur; farklı bir fenomen.',
            'Kesit seçim yönünde chemical shift etkisi minimal düzeydedir.'
        ]
    },
    {
        id: 693, category: 'fizik', difficulty: 'zor', year: 3, source: 'ABR Core Physics; AAPM TG-18',
        question: 'Dijital görüntülemede DICOM GSDF (Grayscale Standard Display Function) ne amaçla kullanılır?',
        options: ['Görüntü sıkıştırma', 'Monitör kalibrasyonu – algısal olarak eşit parlaklık aralıkları sağlama', 'Hasta dozu hesaplama', 'Kontrast rezolüsyon ölçümü'], correctAnswer: 1,
        explanations: [
            'DICOM GSDF sıkıştırma ile ilgilenmez.',
            'Doğru. GSDF: Barten modeline dayalı olarak monitördeki her gri ton basamağının insan gözü tarafından eşit algılanmasını sağlar. AAPM TG-18: tıbbi monitörlerin kalibrasyon standardı. Maximum luminance, luminance ratio, minimum luminance ölçülür. Diagnostik monitörler ≥350 cd/m², mammografi ≥420 cd/m² gerektirir. (Ref: AAPM TG-18; DICOM PS3.14)',
            'Doz hesaplama CTDIvol ve DLP ile yapılır.',
            'Kontrast rezolüsyon LCD ve MTF ile ölçülür.'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B6);
