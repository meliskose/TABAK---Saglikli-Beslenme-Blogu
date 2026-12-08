// =====================================================================
// Tabak - site verileri
// Yazılar, tarifler, günün ipuçları ve quiz soruları burada tutulur.
// Yeni içerik eklemek için ilgili diziye yeni bir nesne eklemen yeterli.
// Bu dosya main.js'den ÖNCE yüklenmelidir (HTML'de sıralamaya dikkat).
// =====================================================================

// Kategori anahtarı → ekranda görünen ad
const KATEGORILER = {
  "kahvalti": "Kahvaltı",
  "atistirmalik": "Sağlıklı atıştırmalık",
  "vitamin-mineral": "Vitamin ve mineral",
  "su": "Su tüketimi",
  "pratik-menu": "Pratik menüler"
};

// Yazılarda gösterilen kaynaklar (bağlantıların açıldığı kontrol edildi)
const KAYNAK = {
  who: {
    ad: "Dünya Sağlık Örgütü (WHO) – Healthy diet",
    url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"
  },
  harvardTabak: {
    ad: "Harvard T.H. Chan Halk Sağlığı Okulu – Healthy Eating Plate",
    url: "https://nutritionsource.hsph.harvard.edu/healthy-eating-plate/"
  },
  harvardSu: {
    ad: "Harvard T.H. Chan Halk Sağlığı Okulu – How Much Water Do You Need?",
    url: "https://nutritionsource.hsph.harvard.edu/water/"
  },
  nih: {
    ad: "NIH Office of Dietary Supplements – Fact Sheets",
    url: "https://ods.od.nih.gov/factsheets/list-all/"
  },
  tuber: {
    ad: "T.C. Sağlık Bakanlığı – Türkiye Beslenme Rehberi (TÜBER) 2022",
    url: "https://hsgm.saglik.gov.tr/media/attachments/2025/05/12/turkiye-beslenme-rehberi-2022.pdf"
  }
};

// ---------------------------------------------------------------------
// YAZILAR
// icerik: düz metin = paragraf, { baslik } = ara başlık, { liste } = madde listesi
// ---------------------------------------------------------------------
const yazilar = [
  {
    id: "dengeli-kahvalti",
    kategori: "kahvalti",
    baslik: "Güne iyi başlamak: dengeli bir kahvaltı tabağı nasıl olur?",
    ozet: "Protein, lif ve sağlıklı yağları tek tabakta buluşturmanın basit yollarını anlattık.",
    sure: 4,
    oneCikan: true,
    icerik: [
      "Kahvaltı, günün ilk öğünü olarak farklı besin gruplarını bir araya getirmek için güzel bir fırsat. Amaç mükemmel bir tabak hazırlamak değil, birkaç basit parçayı dengelemek.",
      { baslik: "Tabağa neler girebilir?" },
      {
        liste: [
          "Protein kaynağı: yumurta, peynir, yoğurt ya da baklagil",
          "Lifli karbonhidrat: tam tahıllı ekmek, yulaf",
          "Sebze ve meyve: domates, salatalık, yeşillik, mevsim meyveleri",
          "Az miktarda sağlıklı yağ: ceviz, zeytin, zeytinyağı"
        ]
      },
      { baslik: "Sana uyan düzeni bul" },
      "Herkesin sabah iştahı ve programı farklı. Kahvaltıya çok vakit ayıramıyorsan, bir gece önceden yulafı yoğurtla hazırlamak ya da sebzeleri önceden doğrayıp saklamak işini kolaylaştırır.",
      "Bu yazı genel bilgilendirme amaçlıdır. Sağlık durumun ya da özel bir beslenme ihtiyacın varsa bir diyetisyene danışmalısın."
    ],
    kaynaklar: [KAYNAK.who, KAYNAK.tuber]
  },
  {
    id: "vitamin-mineral-rehberi",
    kategori: "vitamin-mineral",
    baslik: "Vitaminler ve mineraller: hangi besinde ne var?",
    ozet: "Sık duyduğumuz vitamin ve minerallerin hangi besinlerde bulunduğuna kısa bir bakış.",
    sure: 5,
    oneCikan: true,
    icerik: [
      "Vitamin ve mineraller, vücudun az miktarda ama düzenli olarak ihtiyaç duyduğu maddeler. Çeşitli beslenerek çoğunu besinlerden almak mümkündür.",
      { baslik: "Hangi besinde ne bulunur?" },
      {
        liste: [
          "C vitamini: turunçgiller, biber, kivi",
          "A vitamini (beta-karoten olarak): havuç, tatlı patates, koyu yeşil yapraklı sebzeler",
          "D vitamini: yağlı balıklar, yumurta sarısı; ayrıca güneş ışığıyla vücutta üretilir",
          "Kalsiyum: süt, yoğurt, peynir",
          "Demir: baklagiller, koyu yeşil yapraklı sebzeler, kırmızı et",
          "Magnezyum: kuruyemişler, tam tahıllar, baklagiller"
        ]
      },
      { baslik: "Küçük bir ipucu: demir ve C vitamini" },
      "Bitkisel kaynaklı demirin emilimi, C vitamini içeren besinlerle birlikte tüketildiğinde artabilir. Örneğin mercimek yemeğine limon sıkmak ya da nohutlu salataya biber eklemek basit bir yöntemdir.",
      { baslik: "Takviyeler hakkında" },
      "Vitamin ve mineral takviyeleri her kişi için gerekli değildir ve fazlası zarar verebilir. Takviye kullanmayı düşünüyorsan önce bir hekime ya da diyetisyene danış.",
      "Bu yazı genel bilgilendirme amaçlıdır ve kişiye özel tavsiye yerine geçmez."
    ],
    kaynaklar: [KAYNAK.nih, KAYNAK.who]
  },
  {
    id: "gun-boyu-su",
    kategori: "su",
    baslik: "Gün boyu su içmeyi alışkanlığa çevirmenin yolları",
    ozet: "Su içmeyi hatırlamak zor geliyorsa, günlük rutine yerleştirebileceğin küçük fikirler.",
    sure: 3,
    oneCikan: true,
    icerik: [
      "Su ihtiyacı kişiden kişiye, hava sıcaklığına, hareket düzeyine ve sağlık durumuna göre değişir. Pek çok kişi için asıl zorluk, su içmeyi hatırlamak.",
      { baslik: "Alışkanlık haline getirmek için fikirler" },
      {
        liste: [
          "Su şişeni her zaman görebileceğin bir yere koy.",
          "Güne bir bardak suyla başla.",
          "Her öğünün yanında bir bardak su bulundur.",
          "Telefonuna hatırlatıcı kur ya da bir su takip uygulaması dene.",
          "Sade su sıkıcı geliyorsa limon, nane ya da salatalık dilimi ekle.",
          "Şekerli içecekler yerine su içmeyi dene."
        ]
      },
      { baslik: "Kendi ihtiyacını nasıl anlarsın?" },
      "Ana sayfadaki günlük su hesaplayıcısı genel bir tahmin verir, ama kesin bir değer değildir. Böbrek ya da kalp hastalığı gibi bir durumun varsa, içmen gereken su miktarını hekiminle konuşmalısın.",
      "Bu yazı genel bilgilendirme amaçlıdır."
    ],
    kaynaklar: [KAYNAK.harvardSu, KAYNAK.tuber]
  },
  {
    id: "saglikli-atistirmaliklar",
    kategori: "atistirmalik",
    baslik: "Atıştırmalıkta pratik seçenekler: altı basit fikir",
    ozet: "Öğün aralarında elinin altında bulunabilecek, hazırlaması kolay atıştırmalık fikirleri.",
    sure: 3,
    oneCikan: false,
    icerik: [
      "Atıştırmalık kötü bir şey değil; önemli olan ne atıştırdığın ve ne kadar. Önceden hazırlıklı olmak, aç kalınca aklına gelen ilk şeye yönelmeni önler.",
      { baslik: "Altı fikir" },
      {
        liste: [
          "Yoğurt ve mevsim meyvesi",
          "Bir avuç çiğ ya da kavrulmamış kuruyemiş",
          "Havuç ya da salatalık çubukları ve humus",
          "Haşlanmış yumurta",
          "Bir porsiyon meyve",
          "Ayran ve bir dilim tam tahıllı ekmek"
        ]
      },
      { baslik: "Porsiyona dikkat" },
      "Kuruyemiş gibi besleyici ama enerjisi yüksek atıştırmalıklarda porsiyon önemlidir. Paketten doğrudan yemek yerine küçük bir kaseye ayırmak işini kolaylaştırır.",
      "Bu yazı genel bilgilendirme amaçlıdır."
    ],
    kaynaklar: [KAYNAK.harvardTabak, KAYNAK.who]
  },
  {
    id: "haftalik-menu-plani",
    kategori: "pratik-menu",
    baslik: "Hafta içi için pratik bir menü planı nasıl yapılır?",
    ozet: "Her gün \"bugün ne yesem?\" diye düşünmemek için basit bir planlama yöntemi.",
    sure: 4,
    oneCikan: false,
    icerik: [
      "Menü planlamak ilk başta zahmetli görünse de, birkaç basit alışkanlıkla hem zaman hem de karar yorgunluğu kazandırır.",
      { baslik: "Adım adım" },
      {
        liste: [
          "Önce evde ne olduğuna bak ve onları kullanacak yemekleri seç.",
          "Her öğüne bir protein kaynağı, bir sebze ve bir lifli karbonhidrat eklemeyi hedefle.",
          "Haftada birkaç öğünü baklagille yapmayı dene.",
          "Bir yemeği iki öğün yetecek kadar pişir.",
          "Alışverişe liste ve tok karnına git."
        ]
      },
      { baslik: "Esnek kal" },
      "Planın bir sözleşme olmadığını unutma. Bir gün programın değişirse yemekleri yer değiştirebilir ya da dondurucudaki hazır bir yemeği kullanabilirsin.",
      "Bu yazı genel bilgilendirme amaçlıdır."
    ],
    kaynaklar: [KAYNAK.tuber, KAYNAK.who]
  },
  {
    id: "tabak-modeli",
    kategori: "pratik-menu",
    baslik: "Sağlıklı tabak modeli: öğünlerini gözünle ölçmek",
    ozet: "Gram hesabı yapmadan öğünleri dengelemenin görsel bir yolu: tabak modeli.",
    sure: 4,
    oneCikan: false,
    icerik: [
      "Tabak modeli, yemek hazırlarken tartı ve hesap makinesi kullanmak yerine tabağı bölümlere ayırarak düşünmeni sağlar. Harvard T.H. Chan Halk Sağlığı Okulu'nun \"Healthy Eating Plate\" modeli bunun yaygın bir örneğidir.",
      { baslik: "Tabağın bölümleri" },
      {
        liste: [
          "Tabağın yaklaşık yarısı: sebze ve meyve, mümkünse çeşitli ve renkli",
          "Yaklaşık dörtte biri: tam tahıllar",
          "Yaklaşık dörtte biri: sağlıklı protein kaynakları (balık, tavuk, baklagil, kuruyemiş)",
          "Yemek hazırlarken zeytinyağı gibi sağlıklı yağlar ölçülü kullanılır",
          "İçecek olarak su, kahve ya da çay tercih edilir, şekerli içeceklerden kaçınılır"
        ]
      },
      { baslik: "Nasıl kullanılır?" },
      "Bunu katı bir kural gibi değil, kabaca bir yönlendirme olarak düşün. Bazı öğünlerde oran değişebilir. Fikir, tabağa baktığında dengenin nerede olduğunu hızlıca görmek.",
      "Bu yazı genel bilgilendirme amaçlıdır; özel bir sağlık durumun varsa bir diyetisyene danış."
    ],
    kaynaklar: [KAYNAK.harvardTabak]
  }
];

// ---------------------------------------------------------------------
// TARİFLER (kalori bilgisi bilerek yok; kişiye göre değiştiği için)
// ---------------------------------------------------------------------
const tarifler = [
  {
    id: "yulafli-muzlu-kase",
    ad: "Yulaflı muzlu kahvaltı kasesi",
    renk: "sari",
    sure: 10,
    kisi: 1,
    malzemeler: [
      "½ su bardağı yulaf ezmesi",
      "1 su bardağı süt (ya da bitkisel süt)",
      "1 adet olgun muz",
      "1 yemek kaşığı ceviz",
      "1 tutam tarçın"
    ],
    yapilis: [
      "Yulafı sütle birlikte küçük bir tencerede kısık ateşte 3–4 dakika, koyulaşana kadar pişir.",
      "Kaseye aktar, muzu dilimleyip üzerine diz.",
      "Ceviz ve tarçınla servis et."
    ]
  },
  {
    id: "nohutlu-salata",
    ad: "Nohutlu renkli salata",
    renk: "yesil",
    sure: 15,
    kisi: 2,
    malzemeler: [
      "1 su bardağı haşlanmış nohut",
      "1 salatalık",
      "2 domates",
      "1 küçük kırmızı soğan",
      "Bir avuç maydanoz",
      "2 yemek kaşığı zeytinyağı",
      "1 limonun suyu",
      "Tuz, karabiber"
    ],
    yapilis: [
      "Salatalık, domates ve soğanı küçük küçük doğra, maydanozu ince kıy.",
      "Nohutla birlikte geniş bir kaseye al.",
      "Zeytinyağı, limon suyu, tuz ve karabiberi karıştırıp üzerine dök.",
      "Servis etmeden önce 5 dakika dinlendir."
    ]
  },
  {
    id: "mercimek-corbasi",
    ad: "Mercimek çorbası",
    renk: "turuncu",
    sure: 25,
    kisi: 4,
    malzemeler: [
      "1 su bardağı kırmızı mercimek",
      "1 soğan",
      "1 havuç",
      "1 yemek kaşığı zeytinyağı",
      "5 su bardağı su",
      "Tuz, kimyon",
      "Servis için limon"
    ],
    yapilis: [
      "Soğan ve havucu doğrayıp zeytinyağında birkaç dakika kavur.",
      "Yıkanmış mercimeği ve suyu ekle, mercimek yumuşayana kadar yaklaşık 15–20 dakika pişir.",
      "Blenderdan geçir, tuz ve kimyonla tatlandır.",
      "Limon sıkarak sıcak servis et."
    ]
  },
  {
    id: "firinda-sebzeli-tavuk",
    ad: "Fırında sebzeli tavuk",
    renk: "pembe",
    sure: 40,
    kisi: 3,
    malzemeler: [
      "400 g tavuk göğsü (küp doğranmış)",
      "2 kabak",
      "1 kırmızı biber",
      "1 patlıcan",
      "2 yemek kaşığı zeytinyağı",
      "Tuz, karabiber, kekik"
    ],
    yapilis: [
      "Fırını 200 °C'ye ısıt.",
      "Tavuğu ve doğranmış sebzeleri zeytinyağı ve baharatlarla karıştırıp tepsiye diz.",
      "Tavuk tamamen pişene (içi pembe kalmayana) ve sebzeler kızarana kadar yaklaşık 25–30 dakika pişir."
    ]
  },
  {
    id: "meyveli-yogurt",
    ad: "Meyveli yoğurt tabağı",
    renk: "mavi",
    sure: 5,
    kisi: 1,
    malzemeler: [
      "1 kase yoğurt",
      "1 avuç mevsim meyvesi",
      "1 yemek kaşığı kırılmış fındık",
      "İsteğe bağlı: 1 tatlı kaşığı bal"
    ],
    yapilis: [
      "Yoğurdu bir kaseye al.",
      "Meyveleri doğrayıp üzerine ekle.",
      "Fındık ve istersen bal ile servis et."
    ]
  },
  {
    id: "sebzeli-omlet",
    ad: "Sebzeli omlet",
    renk: "sari",
    sure: 15,
    kisi: 1,
    malzemeler: [
      "2 yumurta",
      "1 avuç ıspanak",
      "1 domates",
      "1 tatlı kaşığı zeytinyağı",
      "Tuz, karabiber"
    ],
    yapilis: [
      "Domatesi küçük doğra, ıspanağı kabaca kıy.",
      "Tavada zeytinyağıyla sebzeleri birkaç dakika çevir.",
      "Çırpılmış yumurtayı ekle, tuz ve karabiberle tatlandır.",
      "Yumurta pişene kadar kısık ateşte bekleyip ikiye katla."
    ]
  },
  {
    id: "havuc-humus",
    ad: "Havuç çubukları ve humus",
    renk: "turuncu",
    sure: 10,
    kisi: 2,
    malzemeler: [
      "1 su bardağı haşlanmış nohut",
      "2 yemek kaşığı tahin",
      "1 limonun suyu",
      "1 diş sarımsak",
      "2 yemek kaşığı zeytinyağı",
      "Tuz",
      "2 adet havuç"
    ],
    yapilis: [
      "Nohut, tahin, limon suyu, sarımsak, zeytinyağı ve tuzu blenderdan geçir; gerekirse biraz su ekle.",
      "Havucu çubuk şeklinde doğra.",
      "Humusu kaseye alıp havuç çubuklarıyla servis et."
    ]
  },
  {
    id: "zeytinyagli-taze-fasulye",
    ad: "Zeytinyağlı taze fasulye",
    renk: "yesil",
    sure: 40,
    kisi: 4,
    malzemeler: [
      "500 g taze fasulye",
      "1 soğan",
      "2 domates",
      "3 yemek kaşığı zeytinyağı",
      "1 su bardağı sıcak su",
      "Tuz"
    ],
    yapilis: [
      "Fasulyelerin uçlarını ayıklayıp yıka.",
      "Soğanı zeytinyağında hafifçe kavur, rendelenmiş domatesi ekle.",
      "Fasulyeleri, suyu ve tuzu ekleyip kısık ateşte kapağı kapalı olarak yaklaşık 30 dakika pişir.",
      "Ilık ya da soğuk servis edebilirsin."
    ]
  }
];

// ---------------------------------------------------------------------
// GÜNÜN İPUÇLARI (her gün bir tanesi gösterilir)
// ---------------------------------------------------------------------
const ipuclari = [
  { metin: "Tabağının yarısını sebze ve meyveyle doldurmayı dene.", kaynak: "Harvard Healthy Eating Plate" },
  { metin: "Rafine tahıllar yerine tam tahıllı seçenekleri tercih etmeyi dene.", kaynak: "Harvard Healthy Eating Plate" },
  { metin: "Yemeklerde tuzu azaltıp baharat ve otlarla lezzet katmayı dene.", kaynak: "WHO – Healthy diet" },
  { metin: "Şekerli içecekler yerine su, ayran ya da şekersiz içecekleri tercih et.", kaynak: "WHO – Healthy diet" },
  { metin: "Haftada birkaç öğünü baklagille yapmayı dene.", kaynak: "Genel beslenme önerisi" },
  { metin: "Alışverişe aç gitme ve bir liste hazırla.", kaynak: "Genel beslenme önerisi" },
  { metin: "Yavaş ye; doyma hissi gelmesi biraz zaman alır.", kaynak: "Genel beslenme önerisi" },
  { metin: "Her gün farklı renklerde sebze ve meyve seçmeye çalış.", kaynak: "Harvard Healthy Eating Plate" },
  { metin: "Su şişeni görebileceğin bir yere koy; görünen su daha kolay içilir.", kaynak: "Genel beslenme önerisi" }
];

// ---------------------------------------------------------------------
// QUIZ SORULARI (dogru = doğru seçeneğin sırası, 0'dan başlar)
// ---------------------------------------------------------------------
const quizSorulari = [
  {
    soru: "Aşağıdakilerden hangisi C vitamini açısından zengin bir besindir?",
    secenekler: ["Portakal", "Pirinç", "Beyaz ekmek", "Tereyağı"],
    dogru: 0,
    aciklama: "Turunçgiller, biber ve kivi C vitamininin iyi kaynaklarındandır."
  },
  {
    soru: "Sağlıklı tabak modelinde tabağın yaklaşık yarısı neyle doldurulur?",
    secenekler: ["Et", "Sebze ve meyve", "Ekmek", "Tatlı"],
    dogru: 1,
    aciklama: "Harvard'ın Healthy Eating Plate modelinde tabağın yarısı sebze ve meyveye ayrılır."
  },
  {
    soru: "Kalsiyum için en iyi kaynaklardan biri hangisidir?",
    secenekler: ["Elma", "Zeytinyağı", "Süt ve yoğurt", "Pirinç"],
    dogru: 2,
    aciklama: "Süt, yoğurt ve peynir gibi süt ürünleri kalsiyum bakımından zengindir."
  },
  {
    soru: "Aşağıdakilerden hangisi lif açısından zengin bir besindir?",
    secenekler: ["Şeker", "Tereyağı", "Bal", "Mercimek"],
    dogru: 3,
    aciklama: "Baklagiller, tam tahıllar, sebze ve meyveler lif bakımından zengindir."
  },
  {
    soru: "Yetişkin bir insan vücudunun büyük bölümü neden oluşur?",
    secenekler: ["Su", "Yağ", "Kemik", "Protein"],
    dogru: 0,
    aciklama: "Yetişkin vücudunun yarısından fazlası sudur; bu yüzden düzenli sıvı alımı önemlidir."
  },
  {
    soru: "Hangisi D vitamini için bilinen kaynaklardandır?",
    secenekler: ["Beyaz un", "Şeker", "Yağlı balık", "Pirinç"],
    dogru: 2,
    aciklama: "Yağlı balıklar ve yumurta sarısı besinsel kaynaklardandır; vücut ayrıca güneş ışığıyla D vitamini üretir."
  },
  {
    soru: "Hangisi bitkisel bir protein kaynağıdır?",
    secenekler: ["Nohut", "Tereyağı", "Bal", "Tuz"],
    dogru: 0,
    aciklama: "Nohut, mercimek ve fasulye gibi baklagiller iyi bitkisel protein kaynaklarıdır."
  },
  {
    soru: "Bitkisel kaynaklı demirin emilimini artırmaya yardımcı olan vitamin hangisidir?",
    secenekler: ["K vitamini", "C vitamini", "E vitamini", "A vitamini"],
    dogru: 1,
    aciklama: "C vitamini, bitkisel kaynaklı demirin emilimini artırabilir. Mercimeğe limon sıkmak buna bir örnektir."
  }
];
