// Zorluk seviyesi ve uzmanlık yılı eşlemeleri
// difficulty: 'kolay' | 'orta' | 'zor'
// year: 1 | 2 | 3 | 4
const QUESTION_META = {
    // ─── NÖRORADYOLOJİ ───
    1: { difficulty: 'kolay', year: 1 },  // Akut inme DWI
    2: { difficulty: 'orta', year: 2 },  // MS Dawson parmakları
    3: { difficulty: 'orta', year: 2 },  // Posterior fossa tümör çocuk
    4: { difficulty: 'kolay', year: 1 },  // Epidural hematom bikonveks
    5: { difficulty: 'orta', year: 2 },  // Hipofiz makroadenom
    6: { difficulty: 'zor', year: 3 },  // MR spektroskopi
    101: { difficulty: 'kolay', year: 1 },  // SAK ilk görüntüleme
    102: { difficulty: 'orta', year: 2 },  // Beyin apsesi DWI
    103: { difficulty: 'orta', year: 2 },  // En sık primer beyin tümörü
    104: { difficulty: 'orta', year: 3 },  // Meningiom dural tail
    201: { difficulty: 'zor', year: 3 },  // SVT delta sign
    202: { difficulty: 'zor', year: 3 },  // Vertebral arter diseksiyonu
    203: { difficulty: 'zor', year: 4 },  // WHO 2021 IDH-mutant
    204: { difficulty: 'zor', year: 3 },  // Spinal intrameduller tümör
    401: { difficulty: 'zor', year: 4 },  // AVM anjiyografi
    402: { difficulty: 'zor', year: 4 },  // CPM osmotik demiyelinizasyon
    403: { difficulty: 'orta', year: 2 },  // Thunderclap baş ağrısı
    404: { difficulty: 'orta', year: 2 },  // HSE temporal lob
    405: { difficulty: 'zor', year: 4 },  // PML

    // ─── TORAKS RADYOLOJİSİ ───
    11: { difficulty: 'kolay', year: 1 },  // Siluet bulgusu
    12: { difficulty: 'orta', year: 2 },  // Hampton hörgücü
    13: { difficulty: 'orta', year: 3 },  // UIP/IPF HRCT
    14: { difficulty: 'kolay', year: 1 },  // Ön mediastinum 4T
    15: { difficulty: 'zor', year: 3 },  // Akciğer kanseri T4
    16: { difficulty: 'orta', year: 2 },  // Sarkoidoz evreleme
    111: { difficulty: 'zor', year: 4 },  // Fleischner 2017
    112: { difficulty: 'orta', year: 2 },  // Pulmoner HT BT bulgusu
    113: { difficulty: 'orta', year: 2 },  // COVID-19 HRCT
    114: { difficulty: 'orta', year: 2 },  // Stanford aort diseksiyonu
    211: { difficulty: 'orta', year: 2 },  // Deep sulcus sign
    212: { difficulty: 'kolay', year: 1 },  // Primer spontan pnömotoraks
    213: { difficulty: 'zor', year: 3 },  // PET yanlış pozitif
    214: { difficulty: 'zor', year: 4 },  // Mezotelyom BT
    411: { difficulty: 'zor', year: 4 },  // Lung-RADS 4B
    412: { difficulty: 'zor', year: 3 },  // Silikozis HRCT
    413: { difficulty: 'orta', year: 2 },  // Tree-in-bud
    414: { difficulty: 'orta', year: 2 },  // Perikardiyal tamponad
    415: { difficulty: 'kolay', year: 1 },  // Sail sign timus

    // ─── ABDOMEN RADYOLOJİSİ ───
    20: { difficulty: 'orta', year: 2 },  // Hemanjiom dinamik BT
    21: { difficulty: 'zor', year: 3 },  // LI-RADS 5
    22: { difficulty: 'kolay', year: 1 },  // Safra taşı US triadı
    23: { difficulty: 'orta', year: 2 },  // Pankreas ca lokalizasyon
    121: { difficulty: 'kolay', year: 1 },  // Akut apandisit BT
    122: { difficulty: 'orta', year: 2 },  // Crohn BT enterografi
    123: { difficulty: 'zor', year: 3 },  // Sirotik KC <1cm nodül
    124: { difficulty: 'orta', year: 2 },  // SBO transition zone
    221: { difficulty: 'orta', year: 2 },  // Akut pankreatit BT zamanlama
    222: { difficulty: 'zor', year: 3 },  // Hepatik adenom komplikasyon
    223: { difficulty: 'kolay', year: 1 },  // Ağrısız sarılık ilk görüntüleme
    224: { difficulty: 'zor', year: 4 },  // FNH vs adenom hepatosit kontrast
    421: { difficulty: 'orta', year: 2 },  // Akut kolesistit HIDA
    422: { difficulty: 'zor', year: 3 },  // Mezenter iskemi BT
    423: { difficulty: 'zor', year: 4 },  // IPMN Fukuoka
    424: { difficulty: 'orta', year: 2 },  // Künt travma en sık organ

    // ─── KAS-İSKELET ───
    29: { difficulty: 'kolay', year: 1 },  // Osteosarkom radyoloji
    30: { difficulty: 'orta', year: 2 },  // GCT epifiz
    31: { difficulty: 'orta', year: 2 },  // ACL pivot shift bone bruise
    32: { difficulty: 'orta', year: 2 },  // Rotator cuff supraspinatus
    131: { difficulty: 'orta', year: 2 },  // Ewing sarkomu
    132: { difficulty: 'orta', year: 3 },  // AVN double line sign
    133: { difficulty: 'zor', year: 3 },  // Vertebra kırığı benign-malign
    134: { difficulty: 'orta', year: 2 },  // Stres kırığı erken tanı
    231: { difficulty: 'orta', year: 2 },  // RA erken bulguları
    232: { difficulty: 'kolay', year: 1 },  // Kemik metastaz lokalizasyon
    233: { difficulty: 'zor', year: 3 },  // Sinir kılıfı tümörü MRG
    234: { difficulty: 'orta', year: 2 },  // Full-thickness supraspinatus
    431: { difficulty: 'orta', year: 2 },  // Osteomiyelit MRG erken
    432: { difficulty: 'zor', year: 4 },  // PVNS hemosiderin
    433: { difficulty: 'zor', year: 3 },  // Paget hastalığı fazları
    434: { difficulty: 'kolay', year: 1 },  // ATFL inversyon yaralanma

    // ─── PEDİATRİK RADYOLOJİ ───
    37: { difficulty: 'kolay', year: 1 },  // HPS US kriterleri
    38: { difficulty: 'kolay', year: 1 },  // İntussusepsiyon target sign
    39: { difficulty: 'orta', year: 2 },  // Wilms vs nöroblastom
    141: { difficulty: 'orta', year: 2 },  // NEK prematüre
    142: { difficulty: 'orta', year: 2 },  // Mediastinal kitle çocuk
    143: { difficulty: 'orta', year: 2 },  // Perthes MRG
    301: { difficulty: 'zor', year: 3 },  // NAI spesifik kırıklar
    302: { difficulty: 'kolay', year: 1 },  // RDS akciğer grafisi
    303: { difficulty: 'orta', year: 2 },  // GKD Graf sınıflaması
    304: { difficulty: 'orta', year: 2 },  // Malrotasyon UGI
    441: { difficulty: 'kolay', year: 1 },  // Fallot tetralojisi
    442: { difficulty: 'orta', year: 2 },  // MCDK vs hidronefroz
    443: { difficulty: 'kolay', year: 1 },  // Bochdalek hernisi

    // ─── MEME RADYOLOJİSİ ───
    42: { difficulty: 'kolay', year: 2 },  // BI-RADS 4
    43: { difficulty: 'orta', year: 3 },  // DCIS kalsifikasyon
    44: { difficulty: 'orta', year: 3 },  // Type III kinetik eğri
    151: { difficulty: 'kolay', year: 2 },  // BI-RADS 0
    152: { difficulty: 'kolay', year: 2 },  // Fibroadenom US
    311: { difficulty: 'kolay', year: 1 },  // ACR mammografi tarama yaşı
    312: { difficulty: 'zor', year: 4 },  // ILC okkültlük
    313: { difficulty: 'zor', year: 4 },  // NME (non-mass enhancement)
    501: { difficulty: 'orta', year: 3 },  // US malignite bulgusu
    502: { difficulty: 'orta', year: 3 },  // Dense breast ACR D
    503: { difficulty: 'zor', year: 4 },  // Stereotaktik VAB

    // ─── VASKÜLER/GİRİŞİMSEL ───
    46: { difficulty: 'kolay', year: 1 },  // Seldinger tekniği
    47: { difficulty: 'zor', year: 3 },  // NASCET karotis stenoz
    48: { difficulty: 'kolay', year: 1 },  // DVT kompresyon US
    161: { difficulty: 'zor', year: 3 },  // TIPS endikasyon
    162: { difficulty: 'orta', year: 2 },  // PAH noninvaziv görüntüleme
    321: { difficulty: 'zor', year: 4 },  // TACE HCC
    322: { difficulty: 'zor', year: 4 },  // UFE embolizan
    323: { difficulty: 'zor', year: 3 },  // GIS kanama anjiyografi eşik
    511: { difficulty: 'orta', year: 3 },  // IVC filtre endikasyon
    512: { difficulty: 'orta', year: 3 },  // Apse drenaj başarı kriteri
    513: { difficulty: 'orta', year: 2 },  // SVK uç pozisyonu

    // ─── BAŞ-BOYUN ───
    51: { difficulty: 'orta', year: 2 },  // TI-RADS mikrokalsifikasyon
    52: { difficulty: 'orta', year: 2 },  // Pleomorfik adenom parotis
    171: { difficulty: 'zor', year: 3 },  // Kolesteatom DWI
    172: { difficulty: 'orta', year: 3 },  // ACR TI-RADS TR5
    331: { difficulty: 'zor', year: 4 },  // NPC lenf nodu
    332: { difficulty: 'kolay', year: 1 },  // Peritonsillar apse BT
    333: { difficulty: 'orta', year: 2 },  // Vestibüler schwannom
    521: { difficulty: 'zor', year: 4 },  // Orbital lenfoma
    522: { difficulty: 'orta', year: 3 },  // Ranula plunging
    523: { difficulty: 'zor', year: 4 },  // Larinks anterior komissür

    // ─── ÜROGENİTAL ───
    56: { difficulty: 'orta', year: 2 },  // Clear cell RCC BT
    57: { difficulty: 'zor', year: 3 },  // Bosniak III
    181: { difficulty: 'orta', year: 2 },  // Hematüri BT ürografi
    182: { difficulty: 'zor', year: 4 },  // PI-RADS periferik zon DWI
    341: { difficulty: 'kolay', year: 1 },  // Renal kolik kontrastsız BT
    342: { difficulty: 'orta', year: 2 },  // Seminom US
    343: { difficulty: 'orta', year: 3 },  // Adrenal insidentaloma ≤10 HU
    531: { difficulty: 'kolay', year: 1 },  // Testis torsiyonu Doppler
    532: { difficulty: 'orta', year: 2 },  // Ürotelyal karsinom mesane
    533: { difficulty: 'orta', year: 3 },  // Renovasküler HT tarama

    // ─── RADYOFİZİK ───
    61: { difficulty: 'kolay', year: 1 },  // Hounsfield skalası
    62: { difficulty: 'kolay', year: 1 },  // T1 hiperintens dokular
    63: { difficulty: 'kolay', year: 1 },  // ALARA prensibi
    64: { difficulty: 'orta', year: 2 },  // NSF gadolinium riski
    191: { difficulty: 'orta', year: 2 },  // STIR amacı ve sınırlaması
    192: { difficulty: 'orta', year: 2 },  // İyodlu kontrast anafilaktoid
    193: { difficulty: 'orta', year: 1 },  // BT pitch
    351: { difficulty: 'orta', year: 2 },  // US lateral rezolüsyon
    352: { difficulty: 'zor', year: 3 },  // Efektif doz wT
    353: { difficulty: 'zor', year: 3 },  // Beam hardening
    354: { difficulty: 'kolay', year: 1 },  // En yüksek dozlu yöntem
    541: { difficulty: 'orta', year: 2 },  // Tc-99m özellikleri
    542: { difficulty: 'zor', year: 3 },  // Exposure index EI
    543: { difficulty: 'orta', year: 2 },  // SAR MRG güvenlik
};

// Apply metadata to all questions (only if not already set inline)
QUESTIONS.forEach(q => {
    const meta = QUESTION_META[q.id];
    if (meta) {
        q.difficulty = meta.difficulty;
        q.year = meta.year;
    } else if (!q.difficulty) {
        q.difficulty = q.difficulty || 'orta';
        q.year = q.year || 2;
    }
});
