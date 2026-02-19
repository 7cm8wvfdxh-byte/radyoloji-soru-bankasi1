// Batch 4 - Nöro, Toraks, Abdomen, MSK, Pediatri ek soruları
const EXTRA_QUESTIONS_B4 = [

    // ─── NÖRORADYOLOJİ ───
    {
        id: 401, category: 'noro', source: 'ABR Core; Defined Neuro: Vascular Malformations',
        question: 'Parankimal AVM\'nin anjiyografide en önemli bulgusu hangisidir?',
        options: ['Anevrizma', 'Erken venöz drenaj (arteriyovenöz şant) + nidus', 'Damar oklüzyonu', 'Kapiller boynanma'], correctAnswer: 1,
        explanations: [
            'Anevrizma AVM ile birlikte olabilir (intranidal veya akım ilişkili) ancak AVM\'nin primer bulgusu değildir.',
            'Doğru. AVM: beslenen arter → nidus (anormal damar yumağı) → drene edici ven arası kapiller yatak yokluğu nedeniyle erken venöz dolum. Spetzler-Martin sınıflaması nidus boyutu, eloquent alan komşuluğu ve venöz drenaj tipine göre yapılır. Kanama riski %2-4/yıl. (Ref: Defined ABR Core Neuro; Defined FRCR 2A)',
            'Damar oklüzyonu tromboz veya emboliyi tanımlar; AVM bulgusu değildir.',
            'Kapiller boyanma normal parankimal perfüzyonu gösterir; AVM\'de kapiller faz izlenmez.'
        ]
    },
    {
        id: 402, category: 'noro', source: 'FRCR 2A; Radiopaedia: Osmotic Demyelination Syndrome',
        question: 'Santral pontin miyelinoliz (CPM) en sık hangi durumda gelişir ve MRG bulgusu nedir?',
        options: ['Hipokalsemi – serebellar atrofi', 'Hiponatreminin hızlı düzeltilmesi – ponsta "trident sign"', 'Hiperglisemi – bazal ganglion tutulumu', 'Hipopotasemi – kortikal atrofi'], correctAnswer: 1,
        explanations: [
            'Hipokalsemi ile CPM arasında doğrudan ilişki yoktur.',
            'Doğru. CPM (osmotik demiyelinizasyon sendromu): kronik hiponatreminin >10-12 mEq/L/gün hızla düzeltilmesi sonucu pons santralinde simetrik demiyelinizasyon. T2/FLAIR\'de "trident/bat-wing" patern. DWI\'da erken dönem kısıtlanma. Ekstrapontin tutulum (bazal ganglia, talamus) %10 olguda eşlik eder. (Ref: Defined FRCR 2A; Martin, AJNR)',
            'Hiperglisemi bazal ganglion lezyonlarına neden olabilir ancak CPM farklı bir patolojidir.',
            'Hipopotasemi rabdomiyoliz yapabilir ancak CPM ile ilişkili değildir.'
        ]
    },
    {
        id: 403, category: 'noro', source: 'ABR Core; ACR Appropriateness: Headache',
        question: 'Gürültücü (thunderclap) baş ağrısında ilk görüntüleme adımı nedir?',
        options: ['MRG beyin', 'Kontrastsız BT + negatifse LP', 'BT anjiyografi', 'Direkt grafi servikal'], correctAnswer: 1,
        explanations: [
            'MRG daha uzun sürer ve akut SAK tespitinde BT\'den sonra gelir.',
            'Doğru. Thunderclap baş ağrısı = SAK ekarte edilene kadar SAK. İlk adım: kontrastsız BT (ilk 6 saatte %98+ sensitivite). BT negatifse LP (ksantokromi). BT veya LP pozitifse → BT-A veya DSA ile anevrizma araştırılır. (Ref: ACR Appropriateness: Headache; Perry et al., BMJ 2011)',
            'BT-A SAK doğrulandıktan sonra anevrizma aramak için yapılır; ilk basamak değildir.',
            'Servikal grafi baş ağrısı değerlendirmesinde endike değildir.'
        ]
    },
    {
        id: 404, category: 'noro', source: 'EDiR; Radiopaedia: Herpes Simplex Encephalitis',
        question: 'Herpes simpleks ensefalitinin (HSE) MRG\'de en karakteristik tutulum bölgesi neresidir?',
        options: ['Bazal ganglia bilateral', 'Temporal lob medial + insüla + singulat girus', 'Beyin sapı', 'Serebellum'], correctAnswer: 1,
        explanations: [
            'Bilateral bazal ganglion tutulumu metabolik veya toksik ensefalopati için daha tipiktir.',
            'Doğru. HSE (HSV-1): temporal lob anteromedial, insüler korteks ve singulat girus asimetrik tutulumu patognomoniktir. DWI\'da erken difüzyon kısıtlanması, FLAIR\'de sinyal artışı. Hemoraji eşlik edebilir. Acil asiklovir tedavisi mortaliteyi %70→%20 düşürür. (Ref: Defined EDiR; Defined FRCR 2A; Defined ABR Core Neuro)',
            'Beyin sapı tutulumu HSV-1\'de nadir; romboensefalit listeria ile ilişkilidir.',
            'Serebellar tutulum HSE\'de beklenmez; ADEM veya akut serebellitte görülür.'
        ]
    },
    {
        id: 405, category: 'noro', source: 'ABR Core; Defined Neuro Blueprint: White Matter',
        question: 'Progresif multifokal lökoensefalopati (PML) hangi hastalarDA görülür ve MRG bulgusu nedir?',
        options: ['Hipertansif hastalar – bazal ganglion hematom', 'İmmünosüprese hastalar – asimetrik subkortikal beyaz cevher T2 hiperintensitesi', 'Diyabetik hastalar – laküner infarkt', 'Atletler – diffüz aksonal hasar'], correctAnswer: 1,
        explanations: [
            'Hipertansif hematom bazal ganglion hemorajisidir; PML ile ilişkisi yoktur.',
            'Doğru. PML: JC virüsü → oligodendrosit yıkımı → demiyelinizasyon. HIV/AIDS, organ nakli, natalizumab tedavisi risk faktörleri. Subkortikal U-lifleri tutulur (MS\'ten farklı olarak), kontrast tutulumu yok/minimal, kütle etkisi yok. Scalloped kenar, paryeto-oksipital baskın. (Ref: Defined ABR Core Neuro; Defined FRCR 2A)',
            'Laküner infarkt küçük damar hastalığıdır; viral demyelinizasyon değildir.',
            'Diffüz aksonal hasar (DAI) travma sonucu gelişir; viral enfeksiyon değildir.'
        ]
    },

    // ─── TORAKS RADYOLOJİSİ ───
    {
        id: 411, category: 'toraks', source: 'ABR Core; ACR Lung-RADS v2022',
        question: 'Akciğer tarama BT\'de Lung-RADS 4B kategorisi ne anlama gelir?',
        options: ['Negatif tarama', 'Benign görünümlü nodül', '≥15mm solid nodül veya büyüme gösteren malignite şüpheli lezyon', 'Part-solid nodül <6mm'], correctAnswer: 2,
        explanations: [
            'Negatif tarama Lung-RADS 1\'dir.',
            'Benign görünümlü nodül Lung-RADS 2\'dir (perifissüral nodül, kalsifiye granülom gibi).',
            'Doğru. Lung-RADS 4B: ≥15mm solid nodül, ≥8mm büyüyen solid nodül, veya ≥8mm solid komponent gösteren part-solid nodül. Malignite olasılığı >15%. Doku tanısı (biyopsi) veya PET-BT önerilir. 3 ay LDCT takip alternatif. (Ref: ACR Lung-RADS v2022; Defined ABR Core Thoracic)',
            'Part-solid <6mm Lung-RADS 2; takip gerekmez.'
        ]
    },
    {
        id: 412, category: 'toraks', source: 'FRCR 2A; Defined Thoracic: Occupational Lung Disease',
        question: 'Silikozis HRCT\'de en karakteristik bulgusu hangisidir?',
        options: ['Alt lob dominant buzlu cam', 'Üst lob dominant sentriloluler ve subplevral nodüller + yumurta kabuğu LAP kalsifikasyonu', 'Honeycombing + traksiyon bronşektazisi', 'Diffüz plevral kalınlaşma'], correctAnswer: 1,
        explanations: [
            'Alt lob buzlu cam hipersensitivite pnömonisini düşündürür; silikozis üst lob tutulumu gösterir.',
            'Doğru. Silikozis: üst lob baskın küçük yuvarlak opasiteler (sentriloluler + subplaveral nodüller). Progressive massive fibrosis (PMF): bilateral üst lob konglomerat kitleler. Hiler/mediastinal LAP\'da "eggshell" (yumurta kabuğu) kalsifikasyon patognomonik. Silika maruziyeti sorgulanmalı. (Ref: Defined FRCR 2A Thoracic; Defined ABR Core)',
            'Honeycombing UIP/IPF\'nin alt lob dominant bulgusudur.',
            'Diffüz plevral kalınlaşma asbest maruziyeti ile ilişkilidir; silikoz değil.'
        ]
    },
    {
        id: 413, category: 'toraks', source: 'ABR Core; Defined Thoracic: Airways Disease',
        question: 'HRCT\'de "tree-in-bud" paterni hangi patolojiyi en güçlü şekilde düşündürür?',
        options: ['Pulmoner ödem', 'Endobronşiyal yayılımlı enfeksiyon (özellikle tüberküloz)', 'İnterstisyel akciğer hastalığı', 'Pulmoner emboli'], correctAnswer: 1,
        explanations: [
            'Pulmoner ödem septal kalınlaşma ve peribronkovasküler konsolidasyon gösterir; tree-in-bud yapmaz.',
            'Doğru. Tree-in-bud: dolu/inflame terminal ve respiratuar bronşiyollerin HRCT görünümü. En sık aktif tüberkülozda görülür. Diğer nedenler: atipik mikobakteri (MAC), bronşiyolit, aspire pnömoni, diffüz panbrönşiyolit. Sentriloblüler nodüller dalları + tomurcukları oluşturur. (Ref: Defined ABR Core Thoracic; Defined FRCR 2A)',
            'İAH tipik olarak retikülasyon, buzlu cam veya honeycombing gösterir.',
            'PE Hampton hörgücü, Westermark sign ve mozaik perfüzyon gösterir; tree-in-bud tipik değildir.'
        ]
    },
    {
        id: 414, category: 'toraks', source: 'FRCR 2A; Defined Thoracic: Cardiac',
        question: 'Perikardiyal efüzyonda ekokardiyografide tamponadı gösteren en önemli bulgu hangisidir?',
        options: ['Efüzyon miktarı', 'Sağ ventrikül diyastolik kollapsı + respiratuar IVS değişimi', 'Sol ventrikül hipertrofisi', 'Aort kökü genişlemesi'], correctAnswer: 1,
        explanations: [
            'Efüzyon miktarı tamponad ile korele değildir; yavaş biriken büyük efüzyonlar semptom vermeyebilir.',
            'Doğru. Tamponad hemodinamik tanıdır: sağ atriyum sistolik kollapsı (en erken), sağ ventrikül diyastolik kollapsı (en spesifik), respiratuar IVS shift (septumun inspiryumda sola bowing yapması), inferior vena kava dilatasyonu + ekspiratuvar kollaps kaybı. Perikardiyosentez acil endikedir. (Ref: Defined FRCR 2A Cardiac; Defined ABR Core)',
            'Sol ventrikül hipertrofisi aort stenozu veya hipertansiyonla ilişkilidir; tamponad bulgusu değildir.',
            'Aort kökü genişlemesi aort diseksiyonu veya Marfan sendromunu düşündürür.'
        ]
    },
    {
        id: 415, category: 'toraks', source: 'ABR Core; Defined Thoracic Blueprint',
        question: 'Akciğer grafisinde "sail sign" (yelken işareti) hangi patolojiyi gösterir?',
        options: ['Pnömomediastinum', 'Pediatrik normal timus veya timus hiperplazisi', 'Aort anevrizması', 'Superior mediastinal kitle'], correctAnswer: 1,
        explanations: [
            'Pnömomediastinum "continuous diaphragm sign" ve "Naclerio V sign" ile tanınır.',
            'Doğru. Sail sign: normal timusun anterior mediastinumda yelken şeklinde üçgen görünümü. Özellikle 0-2 yaş infantlarda fizyolojik. Timus thymic wave sign (kostaların baskısına uyan dalgalı kontur) de gösterir. Radyolojide normal anatomik yapı olarak tanınması gereksiz cerrahi/biyopsiden kaçınmak için önemli. (Ref: Defined ABR Core Thoracic/Peds)',
            'Aort anevrizması sol mediastinal genişleme ve aortik kontur düzensizliği gösterir.',
            'Superior mediastinal kitle paratrakeal genişleme ve trakea kompresyonu gösterir.'
        ]
    },

    // ─── ABDOMEN RADYOLOJİSİ ───
    {
        id: 421, category: 'abdomen', source: 'ABR Core; ACR Appropriateness: Acute Cholecystitis',
        question: 'Akut kolesistitte en duyarlı görüntüleme yöntemi hangisidir?',
        options: ['Direkt karın grafisi', 'Hepatobiliyer sintigrafi (HIDA)', 'Ultrasonografi', 'Oral kolesistografi'], correctAnswer: 1,
        explanations: [
            'Direkt grafi safra taşlarının sadece %15-20\'sini gösterir; kolesistit tanısında yetersizdir.',
            'Doğru. HIDA sintigrafisi akut kolesistitte en yüksek sensitiviteye (%97) ve spesifisiteye (%90) sahiptir. Kistik duktus obstrüksiyonunda safra kesesi dolmaz (4 saatte bile). Ancak pratik nedenlerle US ilk tercih olarak kullanılır (Murphy+duvar kalınlığı+efüzyon). HIDA US belirsiz olduğunda ikinci basamaktır. (Ref: ACR Appropriateness: RUQ Pain; Defined ABR Core GI)',
            'US ilk tercih olarak yaygın kullanılır (sensitivite %88-95) ancak en duyarlı yöntem HIDA\'dır.',
            'Oral kolesistografi artık kullanılmayan eski bir yöntemdir.'
        ]
    },
    {
        id: 422, category: 'abdomen', source: 'FRCR 2A; Defined GI Blueprint: Bowel',
        question: 'Mezenter iskemisinde BT\'de en spesifik bulgu hangisidir?',
        options: ['Barsak duvar kalınlaşması', 'Pnömatozis intestinalis + portal venöz gaz + SMA/SMV trombüs/emboli', 'Asit', 'Barsak dilatasyonu'], correctAnswer: 1,
        explanations: [
            'Duvar kalınlaşması non-spesifik olup inflamatuar, enfeksiyöz ve iskemik durumlarda görülür.',
            'Doğru. İleri iskemi bulguları: pnömatozis intestinalis (barsak duvarında intramural gaz), portal venöz gaz (karaciğer periferinde gaz), SMA/SMV\'de trombüs/emboli, barsak duvarında kontrast tutulumu kaybı, mezenterik yağ inflamasyonu. Venöz vs arteriyel ayrımı: arteriyel → emboli/trombüs SMA\'da; venöz → SMV trombüsü + duvar kalınlaşması. (Ref: Defined FRCR 2A GI; Defined ABR Core)',
            'Asit nonspesifik bulgudur; birçok abdominal patolojide görülür.',
            'Barsak dilatasyonu mekanik obstrüksiyonda da sıktır; iskemiye spesifik değildir.'
        ]
    },
    {
        id: 423, category: 'abdomen', source: 'ABR Core; Defined GI: Pancreas',
        question: 'IPMN (intraduktal papiller müsinöz neoplazm) sınıflamasında "worrisome features" (endişe verici bulgular) hangilerini kapsar?',
        options: ['Sadece kist boyutu >1cm', 'Kist boyutu ≥3cm, kalın duvar, ana kanal 5-9mm, mural nodül <5mm', 'Ana kanal >10mm', 'Sadece kalsifikasyon'], correctAnswer: 1,
        explanations: [
            '1cm kist çok küçüktür ve endişe verici olarak kabul edilmez.',
            'Doğru. Fukuoka/Sendai 2017 kılavuzuna göre worrisome features: kist ≥3cm, kalınlaşmış kontrastlanan duvar, ana pankreatik kanal 5-9mm, kontrast tutan mural nodül <5mm, lenfadenopati, CA 19-9 yüksekliği. High-risk stigmata: solid kontrastlanan komponent ≥5mm, ana kanal ≥10mm, obstrüktif sarılık. (Ref: Tanaka et al., Pancreatology 2017; Defined ABR Core GI)',
            'Ana kanal >10mm "high-risk stigmata" kapsamındadır; worrisome\'dan farklı düzeydedir.',
            'Kalsifikasyon IPMN worrisome kriterleri arasında yer almaz.'
        ]
    },
    {
        id: 424, category: 'abdomen', source: 'FRCR 2A; ACR Appropriateness: Blunt Abdominal Trauma',
        question: 'Künt karın travmasında en sık yaralanma gösteren solid organ hangisidir?',
        options: ['Karaciğer', 'Dalak', 'Böbrek', 'Pankreas'], correctAnswer: 1,
        explanations: [
            'Karaciğer ikinci en sık yaralanan organdır; travma ağırlığına göre değişebilir.',
            'Doğru. Dalak künt abdominal travmada en sık yaralanan solid organdır. AAST Grade I-V sınıflaması: Grade I (subkapsüler hematom <10%), Grade V (parçalanmış/devaskülarin). Kontrastlı BT arteriyel faz aktif kanamanın tespitinde kritiktir. Nonoperatif yönetim hemodinamik stabil hastada tercih edilir; splenik arter embolizasyonu Grade III+ yaralanmalarda non-operatif yönetimi destekler. (Ref: ACR Appropriateness; AAST Injury Scoring; Defined FRCR 2A)',
            'Böbrek üçüncü sıklıkta yaralanan organdır.',
            'Pankreas en az sıklıkta yaralanan solid organdır; retroperitoneal konumu koruyucudur.'
        ]
    },

    // ─── KAS-İSKELET ───
    {
        id: 431, category: 'msk', source: 'ABR Core; Defined MSK Blueprint: Infection',
        question: 'Osteomiyelitte MRG\'de en erken bulgu hangisidir?',
        options: ['Kortikal destrüksiyon', 'Kemik iliği ödemi (T1 hipointens, T2/STIR hiperintens)', 'Sekestrum oluşumu', 'Periost reaksiyonu'], correctAnswer: 1,
        explanations: [
            'Kortikal destrüksiyon ileri evre osteomiyelit bulgusudur; erken dönemde korteks sağlamdır.',
            'Doğru. Osteomiyelitin en erken MRG bulgusu kemik iliği sinyal değişikliğidir: T1\'de normal yüksek sinyalli yağlı iliğin yerini düşük sinyal alır, T2/STIR\'da hiperintensite. MRG direkt grafiden 7-10 gün önce bulgu verir. Kontrastlı MRG apse formasyonu ve yumuşak doku yayılımını gösterir. Sensitivite %82-100, spesifisite %75-99. (Ref: Defined ABR Core MSK; ACR Appropriateness: Osteomyelitis)',
            'Sekestrum (nekrotik kemik parçası) kronik osteomiyelit bulgusudur.',
            'Periost reaksiyonu direkt grafide 10-14 günde ortaya çıkar; MRG\'den geç bir bulgudur.'
        ]
    },
    {
        id: 432, category: 'msk', source: 'FRCR 2A; Radiopaedia: Pigmented Villonodular Synovitis',
        question: 'PVNS\'nin (pigmente villonodüler sinovit) MRG\'deki patognomonik bulgusu hangisidir?',
        options: ['Eklem efüzyonu', 'Tüm sekanslarda düşük sinyalli nodüler sinovyal proliferasyon (hemosiderin)', 'Menisküs yırtığı', 'Kıkırdak hasarı'], correctAnswer: 1,
        explanations: [
            'Eklem efüzyonu nonspesifik olup birçok eklem patolojisinde görülür.',
            'Doğru. PVNS (diffüz tip): sinovyumda hemosiderin birikimi → T1 ve T2\'de düşük sinyalli (blooming on GRE) nodüler/villöz sinovyal kalınlaşma. Gradient echo (GRE) sekansında "blooming artifact" tanısaldır. En sık diz eklemini tutar. Lokalize form: "giant cell tumor of tendon sheath". Kemik erozyonları eşlik edebilir. (Ref: Defined FRCR 2A MSK; Murphey et al., Radiographics)',
            'Menisküs yırtığı sinovyal hastalık değildir ve PVNS ile karışmaz.',
            'Kıkırdak hasarı sekonder gelişebilir ancak PVNS\'nin karakteristik bulgusu değildir.'
        ]
    },
    {
        id: 433, category: 'msk', source: 'ABR Core; Defined MSK: Metabolic Bone Disease',
        question: 'Paget hastalığının radyolojik seyri hangi üç fazdan oluşur?',
        options: ['Akut, subakut, kronik', 'Litik (aktif rezorpsiyon), mikst, blastik (sklerotik)', 'İnflamatuar, reparatif, remodeling', 'Vasküler, sellüler, fibroz'], correctAnswer: 1,
        explanations: [
            'Bu terimler genel patolojik fazlardır; Paget\'e özgü değildir.',
            'Doğru. Paget: (1) Litik faz: osteolizis (calvaryumda "osteoporosis circumscripta", uzun kemiklerde "blade of grass/flame-shaped" ilerleme). (2) Mikst faz: litik+blastik birlikte. (3) Blastik faz: kortikal kalınlaşma, kemik genişleme, trabeküler kableşme, "cotton wool" calvaryum. Sarkomu transformasyonu %1 olguda gelişir. Alkalen fosfataz yüksektir. (Ref: Defined ABR Core MSK; Defined FRCR 2A)',
            'Bu fazlar kırık iyileşmesinin aşamalarıdır; Paget\'e ait değildir.',
            'Bu terimler Paget hastalığının fazları ile ilişkili değildir.'
        ]
    },
    {
        id: 434, category: 'msk', source: 'FRCR 2A; Radiopaedia: Ankle Ligament Injuries',
        question: 'Ayak bileği inversyon travmasında en sık yaralanan ligament hangisidir?',
        options: ['Deltoid ligament', 'Anterior talofibüler ligament (ATFL)', 'Kalkaneofibüler ligament (CFL)', 'Posterior talofibüler ligament (PTFL)'], correctAnswer: 1,
        explanations: [
            'Deltoid (medial) ligament eversyon yaralanmalarında tutulur; inversyonda değil.',
            'Doğru. ATFL lateral ligament kompleksinin en zayıf bileşenidir ve inversyonda ilk yırtılır. Yaralanma sıklığı: ATFL (%85) > CFL (%30-50) > PTFL (nadir). MRG\'de ligament kalınlaşması, sinyal artışı veya devamlılık kaybı. Kronik instabilitede cerrahi sıklıkla Broström-Gould prosedürüdür. (Ref: Defined FRCR 2A MSK; Defined ABR Core)',
            'CFL ikinci sıklıkta yaralanır ve genellikle ATFL ile birlikte tutulur.',
            'PTFL en güçlü lateral ligamenttir ve nadiren yırtılır; genellikle masif travma gerektirir.'
        ]
    },

    // ─── PEDİATRİK RADYOLOJİ ───
    {
        id: 441, category: 'pediatri', source: 'ABR Core; Defined Peds: Congenital Heart Disease',
        question: 'Çocukluk çağında en sık siyanotik konjenital kalp hastalığı hangisidir?',
        options: ['Ventriküler septal defekt', 'Fallot tetralojisi', 'Atriyal septal defekt', 'Patent duktus arteriozus'], correctAnswer: 1,
        explanations: [
            'VSD en sık konjenital kalp hastalığıdır ancak asiyanotik (sol→sağ şant) grupta yer alır.',
            'Doğru. Fallot tetralojisi: (1) VSD, (2) sağ ventrikül çıkım yolu obstrüksiyonu, (3) overriding aorta, (4) sağ ventrikül hipertrofisi. Akciğer grafisinde "boot-shaped heart" (coeur-en-sabot). Pulmoner vaskülarite azalmıştır. BT/MRG kardiyak morfoloji ve pulmoner arter anatomisi gösterir. (Ref: Defined ABR Core Peds/Cardiac; Defined FRCR 2A)',
            'ASD asiyanotik gruptadır; sol→sağ şant yapar.',
            'PDA asiyanotik gruptadır ve prematürelerde sıktır.'
        ]
    },
    {
        id: 442, category: 'pediatri', source: 'FRCR 2A; Defined Peds Blueprint: Renal',
        question: 'Multikistik displastik böbrek (MCDK) ile hidronefrozun US ayırıcı tanısı nasıl yapılır?',
        options: ['Boyut farkı', 'MCDK: birbirleriyle bağlantısız farklı boyutlarda kistler. Hidronefrozda: santral birleşik pelvikasiliyel sistem dilatasyonu', 'Reniform şekil korunması', 'Doppler bulguları'], correctAnswer: 1,
        explanations: [
            'Boyut tek başına ayırıcı değildir; her iki durumda da böbrek büyüyebilir.',
            'Doğru. MCDK: farklı boyutlarda non-komunikatig kistler, en büyüğü her zaman periferde, renal parankimal sinüs yoktur, fonksiyonu yoktur (DMSA negatif). Hidronefroz: pelvis+kaliksler birbiriyle bağlantılı (santral), reniform şekil genellikle korunur, parankimal rim görülür. MCDK genellikle involusyona uğrar, kontralateral böbrek VUR açısından değerlendirilmeli. (Ref: Defined FRCR 2A Peds; Defined ABR Core)',
            'Reniform korunma hidronefrozda görülür; MCDK\'da görülmez. Bu cevap kısmen doğru ancak tam ayırıcı kriteri değil.',
            'Doppler yardımcı olabilir ancak temel ayırıcı kist iletişimi paternine dayanır.'
        ]
    },
    {
        id: 443, category: 'pediatri', source: 'ABR Core; Radiopaedia: Congenital Diaphragmatic Hernia',
        question: 'Konjenital diyafragmatik herninin (Bochdalek) en sık lokalizasyonu ve akciğer grafisi bulgusu nedir?',
        options: ['Sağ anterior – mediastinal kitle', 'Sol posterolateral – toraks içinde barsak ansları + mediastinal karşı tarafa kayma', 'Bilateral – pnömoperitoneum', 'Retrosternal (Morgagni) – kardiyomegali'], correctAnswer: 1,
        explanations: [
            'Sağ anterior Morgagni hernisidir; Bochdalek\'ten farklıdır.',
            'Doğru. Bochdalek hernisi: %80-85 sol taraf, posterolateral diyafram defekti. Akciğer grafisinde sol hemitoraksta barsak gaz paterni, mediastinal shift sağa, sol akciğer hipoplazisi. Pulmoner hipoplazi ve pulmoner hipertansiyon ana mortalite nedenleri. Prenatal US ile tanı konabilir. (Ref: Defined ABR Core Peds; Defined FRCR 2A)',
            'Bilateral diyafragmatik herni çok nadirdir.',
            'Morgagni hernisi anterior retrosternal yerleşimli ve genellikle sağ taraftır; Bochdalek\'ten belirgin farklıdır.'
        ]
    },
];
QUESTIONS.push(...EXTRA_QUESTIONS_B4);
