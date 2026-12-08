// =====================================================================
// Tabak - ana JavaScript dosyası
// Tüm sayfalar bu dosyayı kullanır. Her bölüm kendi sayfasında çalışır:
// sayfada ilgili eleman yoksa fonksiyon hemen çıkar ve hiçbir şey yapmaz.
//
// İçindekiler
//   1. Yardımcı fonksiyonlar
//   2. Favoriler (localStorage)
//   3. Kart oluşturucular
//   4. Ana sayfa: günün ipucu, öne çıkan yazılar, hesaplayıcılar, tarif önizleme
//   5. Blog sayfası: arama ve kategori filtresi
//   6. Yazı sayfası
//   7. Tarifler sayfası
//   8. Quiz sayfası
//   9. İletişim formu
//  10. Hesabım sayfası
//  11. Başlatma
// =====================================================================


// ---------------------------------------------------------------------
// 1. YARDIMCI FONKSİYONLAR
// ---------------------------------------------------------------------

// document.querySelector için kısa yol
const $ = (secici, kapsam = document) => kapsam.querySelector(secici);

// Eleman oluşturur: el("a", { class: "x", href: "#", text: "Merhaba" }, çocuk1, çocuk2)
// Metni "text" ile verdiğimizde textContent kullanılır; bu, kullanıcıdan gelen
// bir yazı olsa bile sayfaya HTML olarak karışmasını engeller (güvenli yöntem).
function el(etiket, ozellikler = {}, ...cocuklar) {
  const eleman = document.createElement(etiket);
  for (const [anahtar, deger] of Object.entries(ozellikler)) {
    if (anahtar === "class") eleman.className = deger;
    else if (anahtar === "text") eleman.textContent = deger;
    else eleman.setAttribute(anahtar, deger);
  }
  cocuklar.forEach((cocuk) => eleman.append(cocuk));
  return eleman;
}

// localStorage'a güvenli okuma / yazma / silme (gizli sekmede hata verebilir)
function oku(anahtar, varsayilan) {
  try {
    const deger = localStorage.getItem(anahtar);
    return deger === null ? varsayilan : JSON.parse(deger);
  } catch (hata) {
    return varsayilan;
  }
}

function yaz(anahtar, deger) {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
  } catch (hata) {
    /* kaydedilemezse sessizce geç */
  }
}

function sil(anahtar) {
  try {
    localStorage.removeItem(anahtar);
  } catch (hata) {
    /* sessizce geç */
  }
}

// localStorage'da kullandığımız anahtarlar tek yerde dursun
const ANAHTAR = {
  favoriler: "tabak_favoriler",
  ad: "tabak_ad",
  quizSon: "tabak_quiz_son",
  quizEnIyi: "tabak_quiz_en_iyi"
};

// Kategori → görsel alanının rengi
const KATEGORI_RENK = {
  "kahvalti": "turuncu",
  "atistirmalik": "yesil",
  "vitamin-mineral": "sari",
  "su": "mavi",
  "pratik-menu": "pembe"
};

// Sayıyı Türkçe biçimde yazar: 22.4 → "22,4"
function sayiYaz(sayi, ondalik = 1) {
  return sayi.toLocaleString("tr-TR", { maximumFractionDigits: ondalik });
}

// Türkçe büyük/küçük harf farkını doğru yönetir (I/ı, İ/i)
function kucukHarf(metin) {
  return metin.toLocaleLowerCase("tr-TR");
}

// Form alanından sayı okur; boşsa veya sayı değilse NaN döner
function sayiAl(girdi) {
  const deger = girdi.value.trim().replace(",", ".");
  return deger === "" ? NaN : Number(deger);
}

function aralikta(deger, en_az, en_cok) {
  return Number.isFinite(deger) && deger >= en_az && deger <= en_cok;
}


// ---------------------------------------------------------------------
// 2. FAVORİLER (tarayıcıda saklanır)
// ---------------------------------------------------------------------

function favorileriAl() {
  const liste = oku(ANAHTAR.favoriler, []);
  return Array.isArray(liste) ? liste : [];
}

function favoriVarMi(id) {
  return favorileriAl().includes(id);
}

// Favoriyi ekler ya da çıkarır; yeni durumu (true = favori) döndürür
function favoriDegistir(id) {
  const liste = favorileriAl();
  const sira = liste.indexOf(id);
  if (sira === -1) liste.push(id);
  else liste.splice(sira, 1);
  yaz(ANAHTAR.favoriler, liste);
  return sira === -1;
}

// Sayfadaki herhangi bir kalp düğmesine tıklanınca çalışır (olay delegasyonu)
document.addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".favori-dugme");
  if (!dugme) return;

  const id = dugme.dataset.tarif;
  const simdiFavori = favoriDegistir(id);

  // aynı tarifin sayfadaki tüm kalp düğmelerini güncelle
  document.querySelectorAll(`.favori-dugme[data-tarif="${id}"]`).forEach((d) => {
    d.setAttribute("aria-pressed", String(simdiFavori));
  });

  // "Sadece favoriler" açıksa listeyi yeniden çiz
  if (sadeceFavoriler) tarifListesiniCiz();
});


// ---------------------------------------------------------------------
// 3. KART OLUŞTURUCULAR
// ---------------------------------------------------------------------

// Blog yazıları için konuya uygun yerel fotoğraf; diğer yazılarda renkli alan yedeği.
function gorselOlustur(renk, yaziId = "") {
  const foto = {
    "dengeli-kahvalti": "blog-kahvalti",
    "vitamin-mineral-rehberi": "blog-vitamin",
    "gun-boyu-su": "blog-su",
    "saglikli-atistirmaliklar": "blog-atistirmalik",
    "haftalik-menu-plani": "blog-menu",
    "tabak-modeli": "blog-tabak"
  }[yaziId];

  if (foto) return el("img", {
    class: "gorsel gorsel--blog-foto",
    src: `images/${foto}.webp`,
    alt: "",
    loading: "lazy",
    decoding: "async"
  });

  return el("div", {
    class: `gorsel gorsel--${renk}`,
    "aria-hidden": "true"
  });
}
// Tarif kartlarında her tarife ait yerel yemek fotoğrafı gösterilir.
function tarifGorselOlustur(tarif) {
  return el("img", {
    class: "gorsel gorsel--foto",
    src: `images/${tarif.id}.webp`,
    alt: tarif.ad,
    loading: "lazy",
    decoding: "async"
  });
}

// Kalp simgesi (sabit, güvenli bir SVG metni)
function kalpIkonu() {
  const kap = document.createElement("span");
  kap.innerHTML =
    '<svg width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 21C7 17 3 13.5 3 9.5 3 7 5 5 7.5 5c1.7 0 3.4.9 4.5 2.5C13.1 5.9 14.8 5 16.5 5 19 5 21 7 21 9.5c0 4-4 7.5-9 11.5z"></path>' +
    "</svg>";
  return kap.firstChild;
}

// Blog yazısı kartı. tur: "" | "yazi-karti--buyuk" | "yazi-karti--kucuk"
function yaziKartiOlustur(yazi, tur = "") {
  return el(
    "a",
    { class: `yazi-karti ${tur}`.trim(), href: `yazi.html?id=${encodeURIComponent(yazi.id)}` },
    gorselOlustur(KATEGORI_RENK[yazi.kategori], yazi.id),
    el(
      "div",
      { class: "yazi-icerik" },
      el(
        "div",
        { class: "yazi-ust" },
        el("span", { class: "rozet", "data-kategori": yazi.kategori, text: KATEGORILER[yazi.kategori] }),
        el("span", { text: `${yazi.sure} dk okuma` })
      ),
      el("h3", { text: yazi.baslik }),
      el("p", { text: yazi.ozet })
    )
  );
}

// Tarif kartı. detayli = true ise malzemeler ve yapılış da açılır kutuda gösterilir
function tarifKartiOlustur(tarif, detayli = false) {
  const dugme = el(
    "button",
    {
      type: "button",
      class: "favori-dugme",
      "data-tarif": tarif.id,
      "aria-pressed": String(favoriVarMi(tarif.id)),
      "aria-label": `${tarif.ad} tarifini favorilere ekle`
    },
    kalpIkonu()
  );

  // detaylı kartta başlık düz yazı, önizlemede tarifler sayfasına bağlantı
  const baslik = detayli
    ? el("h3", { text: tarif.ad })
    : el("h3", {}, el("a", { href: `tarifler.html#tarif-${tarif.id}`, text: tarif.ad }));

  const icerik = el(
    "div",
    { class: "tarif-icerik" },
    baslik,
    el("span", { class: "tarif-bilgi", text: `Hazırlık ${tarif.sure} dk · ${tarif.kisi} kişilik` })
  );

  if (detayli) {
    icerik.append(el("button", { type: "button", class: "tarif-ac-dugme", "data-tarif-ac": tarif.id, text: "Tarifi görüntüle →" }));
  }

  return el(
    "article",
    { class: "tarif-karti", id: `tarif-${tarif.id}` },
    tarifGorselOlustur(tarif),
    dugme,
    icerik
  );
}


// ---------------------------------------------------------------------
// 4. ANA SAYFA
// ---------------------------------------------------------------------

// Günün ipucu: yılın kaçıncı günüyse o sıradaki ipucu gösterilir
function gununIpucuGoster() {
  const metin = $("#gunun-ipucu");
  if (!metin) return;

  const bugun = new Date();
  const yilBasi = new Date(bugun.getFullYear(), 0, 0);
  const gunNo = Math.floor((bugun - yilBasi) / 86400000);
  const ipucu = ipuclari[gunNo % ipuclari.length];

  metin.textContent = ipucu.metin;
  $("#ipucu-kaynak").textContent = `Kaynak: ${ipucu.kaynak}`;
}

// Öne çıkan yazılar: ilki büyük, diğerleri küçük kart
function oneCikanYazilariCiz() {
  const kap = $("#one-cikan-yazilar");
  if (!kap) return;

  yazilar
    .filter((yazi) => yazi.oneCikan)
    .slice(0, 3)
    .forEach((yazi, sira) => {
      kap.append(yaziKartiOlustur(yazi, sira === 0 ? "yazi-karti--buyuk" : "yazi-karti--kucuk"));
    });
}

// Ana sayfadaki tarif önizlemesi (ilk dört tarif)
function tarifOnizlemeCiz() {
  const kap = $("#tarif-onizleme");
  if (!kap) return;
  tarifler.slice(0, 4).forEach((tarif) => kap.append(tarifKartiOlustur(tarif)));
}

// Hesap sonucunu kutuya yazar. durum: "dolu" (başarılı) | "hata" | ""
function sonucYaz(kutu, mesaj, durum = "") {
  kutu.textContent = mesaj;
  kutu.className = `sonuc ${durum}`.trim();
}

// --- Vücut Kitle İndeksi ---
function vkiHesaplayici() {
  const form = $("#vki-formu");
  if (!form) return;

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const boy = sayiAl($("#vki-boy"));
    const kilo = sayiAl($("#vki-kilo"));
    const kutu = $("#vki-sonuc");

    if (!aralikta(boy, 100, 250) || !aralikta(kilo, 30, 300)) {
      sonucYaz(kutu, "Lütfen boyu 100–250 cm, kiloyu 30–300 kg arasında gir.", "hata");
      return;
    }

    const vki = kilo / (boy / 100) ** 2;
    let grup;
    if (vki < 18.5) grup = "zayıf aralığında";
    else if (vki < 25) grup = "normal aralıkta";
    else if (vki < 30) grup = "fazla kilolu aralığında";
    else grup = "obezite aralığında";

    sonucYaz(
      kutu,
      `VKİ: ${sayiYaz(vki)} (${grup}). Bu, yetişkinler için genel bir sınıflandırmadır ve kas kütlesi gibi etkenleri hesaba katmaz.`,
      "dolu"
    );
  });
}

// --- Günlük su ihtiyacı (genel tahmin: kilo başına yaklaşık 33 ml + aktivite eki) ---
function suHesaplayici() {
  const form = $("#su-formu");
  if (!form) return;

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const kilo = sayiAl($("#su-kilo"));
    const ek = Number($("#su-aktivite").value); // ml cinsinden
    const kutu = $("#su-sonuc");

    if (!aralikta(kilo, 30, 300)) {
      sonucYaz(kutu, "Lütfen kiloyu 30–300 kg arasında gir.", "hata");
      return;
    }

    const litre = (kilo * 33 + ek) / 1000;
    sonucYaz(
      kutu,
      `Günlük yaklaşık ${sayiYaz(litre)} litre sıvı alımı için genel bir tahmin. Sıcak havada, egzersizde ve bazı sağlık durumlarında ihtiyaç değişir.`,
      "dolu"
    );
  });
}

// --- Günlük kalori ihtiyacı (Mifflin-St Jeor denklemi + aktivite çarpanı) ---
function kaloriHesaplayici() {
  const form = $("#kalori-formu");
  if (!form) return;

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const cinsiyet = $("#kal-cinsiyet").value;
    const yas = sayiAl($("#kal-yas"));
    const boy = sayiAl($("#kal-boy"));
    const kilo = sayiAl($("#kal-kilo"));
    const carpan = Number($("#kal-aktivite").value);
    const kutu = $("#kal-sonuc");

    if (!aralikta(yas, 18, 100) || !aralikta(boy, 100, 250) || !aralikta(kilo, 30, 300)) {
      sonucYaz(kutu, "Yaş 18–100, boy 100–250 cm, kilo 30–300 kg arasında olmalı. Bu araç yetişkinler içindir.", "hata");
      return;
    }

    const bazal = 10 * kilo + 6.25 * boy - 5 * yas + (cinsiyet === "erkek" ? 5 : -161);
    const toplam = Math.round((bazal * carpan) / 10) * 10;

    sonucYaz(
      kutu,
      `Mevcut kilonu korumak için günlük yaklaşık ${sayiYaz(toplam, 0)} kcal. Bu, Mifflin-St Jeor denklemine dayanan bir tahmindir; kilo vermek ya da almak gibi hedefler için bir diyetisyene danış.`,
      "dolu"
    );
  });
}


// ---------------------------------------------------------------------
// 5. BLOG SAYFASI: arama ve kategori filtresi
// ---------------------------------------------------------------------

function blogSayfasi() {
  const liste = $("#blog-listesi");
  if (!liste) return;

  const aramaKutusu = $("#blog-arama");
  const kategoriKap = $("#blog-kategoriler");
  const sayiYazisi = $("#blog-sonuc-sayisi");
  const bosMesaj = $("#blog-bos");

  // Adres çubuğundaki ?kategori=...&q=... bilgisini oku
  const parametreler = new URLSearchParams(location.search);
  const istenenKategori = parametreler.get("kategori") || "";
  let seciliKategori = Object.keys(KATEGORILER).includes(istenenKategori) ? istenenKategori : "";
  let aranan = (parametreler.get("q") || "").trim();
  aramaKutusu.value = aranan;

  // Kategori düğmeleri
  const secenekler = [["", "Tümü"], ...Object.entries(KATEGORILER)];
  const dugmeler = secenekler.map(([anahtar, ad]) => {
    const ozellikler = { type: "button", class: "kategori-etiket", text: ad };
    if (anahtar) ozellikler["data-kategori"] = anahtar;
    const dugme = el("button", ozellikler);
    dugme.addEventListener("click", () => {
      seciliKategori = anahtar;
      ciz();
    });
    return { anahtar, dugme };
  });
  kategoriKap.append(el("ul", { class: "kategori-listesi" }, ...dugmeler.map((d) => el("li", {}, d.dugme))));

  function ciz() {
    // 1) düğmelerin seçili görünümünü güncelle
    dugmeler.forEach(({ anahtar, dugme }) => {
      const secili = anahtar === seciliKategori;
      dugme.classList.toggle("aktif", secili);
      dugme.setAttribute("aria-pressed", String(secili));
    });

    // 2) yazıları süz
    const arama = kucukHarf(aranan);
    const sonuc = yazilar.filter((yazi) => {
      const kategoriUyar = seciliKategori === "" || yazi.kategori === seciliKategori;
      const metin = kucukHarf(`${yazi.baslik} ${yazi.ozet} ${KATEGORILER[yazi.kategori]}`);
      return kategoriUyar && metin.includes(arama);
    });

    // 3) ekrana çiz
    liste.replaceChildren(...sonuc.map((yazi) => yaziKartiOlustur(yazi)));
    sayiYazisi.textContent = `${sonuc.length} yazı bulundu`;
    bosMesaj.hidden = sonuc.length > 0;

    // 4) adres çubuğunu güncelle (sayfa yenilenmeden)
    const yeni = new URLSearchParams();
    if (seciliKategori) yeni.set("kategori", seciliKategori);
    if (aranan) yeni.set("q", aranan);
    try {
      history.replaceState(null, "", yeni.toString() ? `?${yeni}` : location.pathname);
    } catch (hata) {
      /* bazı ortamlarda izin verilmez; sorun değil */
    }
  }

  aramaKutusu.addEventListener("input", () => {
    aranan = aramaKutusu.value.trim();
    ciz();
  });
  $("#blog-arama-formu").addEventListener("submit", (olay) => olay.preventDefault());

  ciz();
}


// ---------------------------------------------------------------------
// 6. YAZI SAYFASI (yazi.html?id=...)
// ---------------------------------------------------------------------

function yaziSayfasi() {
  const kap = $("#yazi-detay");
  if (!kap) return;

  const id = new URLSearchParams(location.search).get("id");
  const yazi = yazilar.find((y) => y.id === id);

  if (!yazi) {
    document.title = "Yazı bulunamadı | Tabak";
    kap.replaceChildren(
      el("h1", { text: "Yazı bulunamadı" }),
      el("p", { text: "Aradığın yazı mevcut değil ya da kaldırılmış olabilir. Blog sayfasından diğer yazılara göz atabilirsin." })
    );
    return;
  }

  document.title = `${yazi.baslik} | Tabak`;

 const yaziFotolari = {
  "dengeli-kahvalti": "blog-kahvalti",
  "vitamin-mineral-rehberi": "blog-vitamin",
  "gun-boyu-su": "blog-su",
  "saglikli-atistirmaliklar": "blog-atistirmalik",
  "haftalik-menu-plani": "blog-menu",
  "tabak-modeli": "blog-tabak"
};
  const parcalar = [];
  if (yaziFotolari[yazi.id]) parcalar.push(el("img", { class: "yazi-detay-foto", src: `images/${yaziFotolari[yazi.id]}.webp`, alt: yazi.baslik }));
  parcalar.push(
    el(
      "div",
      { class: "yazi-ust" },
      el("span", { class: "rozet", "data-kategori": yazi.kategori, text: KATEGORILER[yazi.kategori] }),
      el("span", { text: `${yazi.sure} dk okuma` })
    ),
    el("h1", { text: yazi.baslik })
  );

  // içerik bloklarını türüne göre çiz
  yazi.icerik.forEach((blok) => {
    if (typeof blok === "string") parcalar.push(el("p", { text: blok }));
    else if (blok.baslik) parcalar.push(el("h2", { text: blok.baslik }));
    else if (blok.liste) parcalar.push(el("ul", {}, ...blok.liste.map((madde) => el("li", { text: madde }))));
  });

  parcalar.push(
    el(
      "section",
      { class: "kaynaklar" },
      el("h2", { text: "Kaynaklar" }),
      el(
        "ul",
        {},
        ...yazi.kaynaklar.map((k) =>
          el("li", {}, el("a", { href: k.url, target: "_blank", rel: "noopener noreferrer", text: k.ad }))
        )
      )
    )
  );

  kap.replaceChildren(...parcalar);
}


// Tarif ayrıntıları kartların boyunu değiştirmesin diye tek bir modal içinde gösterilir.
function tarifModaliniAc(id) {
  const tarif = tarifler.find((t) => t.id === id);
  if (!tarif) return;
  let modal = $("#tarif-modal");
  if (!modal) {
    modal = el("div", { id: "tarif-modal", class: "tarif-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "tarif-modal-baslik", hidden: "" });
    document.body.append(modal);
  }
  const kapat = el("button", { type: "button", class: "tarif-modal-kapat", "aria-label": "Pencereyi kapat", text: "×" });
  kapat.addEventListener("click", tarifModaliniKapat);
  const govde = el("div", { class: "tarif-modal-kutu" },
    kapat,
    el("img", { class: "tarif-modal-foto", src: `images/${tarif.id}.webp`, alt: tarif.ad }),
    el("div", { class: "tarif-modal-icerik" },
      el("span", { class: "tarif-modal-bilgi", text: `Hazırlık ${tarif.sure} dk · ${tarif.kisi} kişilik` }),
      el("h2", { id: "tarif-modal-baslik", text: tarif.ad }),
      el("h3", { text: "Malzemeler" }),
      el("ul", {}, ...tarif.malzemeler.map((m) => el("li", { text: m }))),
      el("h3", { text: "Yapılışı" }),
      el("ol", {}, ...tarif.yapilis.map((adim) => el("li", { text: adim })))
    )
  );
  modal.replaceChildren(govde);
  modal.hidden = false;
  document.body.classList.add("modal-acik");
  kapat.focus();
}

function tarifModaliniKapat() {
  const modal = $("#tarif-modal");
  if (modal) modal.hidden = true;
  document.body.classList.remove("modal-acik");
}

document.addEventListener("click", (olay) => {
  const ac = olay.target.closest("[data-tarif-ac]");
  if (ac) tarifModaliniAc(ac.dataset.tarifAc);
  if (olay.target.id === "tarif-modal") tarifModaliniKapat();
});
document.addEventListener("keydown", (olay) => {
  if (olay.key === "Escape") tarifModaliniKapat();
});

// ---------------------------------------------------------------------
// 7. TARİFLER SAYFASI
// ---------------------------------------------------------------------

let sadeceFavoriler = false;

function tarifListesiniCiz() {
  const kap = $("#tarif-listesi");
  if (!kap) return;

  const gosterilecek = sadeceFavoriler ? tarifler.filter((t) => favoriVarMi(t.id)) : tarifler;
  kap.replaceChildren(...gosterilecek.map((tarif) => tarifKartiOlustur(tarif, true)));
  $("#tarif-bos").hidden = gosterilecek.length > 0;
  $("#tarif-sonuc-sayisi").textContent = `${gosterilecek.length} tarif gösteriliyor`;
}

function tarifSayfasi() {
  if (!$("#tarif-listesi")) return;

  const filtre = $("#favori-filtre");
  filtre.addEventListener("click", () => {
    sadeceFavoriler = !sadeceFavoriler;
    filtre.setAttribute("aria-pressed", String(sadeceFavoriler));
    filtre.textContent = sadeceFavoriler ? "Tüm tarifleri göster" : "Sadece favorileri göster";
    tarifListesiniCiz();
  });

  tarifListesiniCiz();

  // Ana sayfadan ya da hesabımdan #tarif-... ile gelindiyse o karta git
  if (location.hash.startsWith("#tarif-")) {
    const kart = document.getElementById(location.hash.slice(1));
    if (kart) {
      kart.scrollIntoView();
      tarifModaliniAc(location.hash.slice("#tarif-".length));
    }
  }
}


// ---------------------------------------------------------------------
// 8. QUIZ SAYFASI
// ---------------------------------------------------------------------

function quizSayfasi() {
  const alan = $("#quiz-alani");
  if (!alan) return;

  let sorular = [];
  let sira = 0;
  let puan = 0;

  // Fisher-Yates karıştırma
  function karistir(dizi) {
    const kopya = [...dizi];
    for (let i = kopya.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
    }
    return kopya;
  }

  function baslangicGoster() {
    const enIyi = oku(ANAHTAR.quizEnIyi, null);
    const baslat = el("button", { type: "button", class: "buton", text: "Başla" });
    baslat.addEventListener("click", baslat_);

    alan.replaceChildren(
      el("h2", { class: "quiz-soru", text: "Hazır mısın?" }),
      el("p", { text: `${quizSorulari.length} kısa soru var. Her cevaptan sonra açıklamasını okuyabilirsin.` }),
      el("p", {
        text: enIyi === null ? "Henüz bir sonucun yok." : `En yüksek skorun: ${enIyi} / ${quizSorulari.length}`
      }),
      el("div", { class: "quiz-butonlar" }, baslat)
    );
  }

  function baslat_() {
    sorular = karistir(quizSorulari);
    sira = 0;
    puan = 0;
    soruGoster();
  }

  function soruGoster() {
    const soru = sorular[sira];

    const dolgu = el("div", { class: "ilerleme-dolgu" });
    dolgu.style.width = `${(sira / sorular.length) * 100}%`;

    const bildirim = el("div", { class: "geri-bildirim", "aria-live": "polite" });
    bildirim.hidden = true;

    const sonraki = el("button", {
      type: "button",
      class: "buton",
      text: sira === sorular.length - 1 ? "Sonucu gör" : "Sonraki soru"
    });
    sonraki.hidden = true;
    sonraki.addEventListener("click", () => {
      sira++;
      if (sira < sorular.length) soruGoster();
      else sonucGoster();
    });

    const liste = el("ul", { class: "secenekler" });
    const dugmeler = soru.secenekler.map((metin, i) => {
      const dugme = el("button", { type: "button", class: "secenek", text: metin });
      dugme.addEventListener("click", () => {
        dugmeler.forEach((d) => (d.disabled = true));
        const dogruMu = i === soru.dogru;
        if (dogruMu) puan++;

        dugmeler[soru.dogru].classList.add("dogru");
        if (!dogruMu) dugme.classList.add("yanlis");

        bildirim.textContent = `${dogruMu ? "Doğru!" : "Yanlış."} ${soru.aciklama}`;
        bildirim.hidden = false;
        sonraki.hidden = false;
        sonraki.focus();
      });
      liste.append(el("li", {}, dugme));
      return dugme;
    });

    alan.replaceChildren(
      el("div", { class: "quiz-ilerleme", text: `Soru ${sira + 1} / ${sorular.length}` }),
      el("div", { class: "ilerleme-cubugu", "aria-hidden": "true" }, dolgu),
      el("h2", { class: "quiz-soru", text: soru.soru }),
      liste,
      bildirim,
      el("div", { class: "quiz-butonlar" }, sonraki)
    );
  }

  function sonucGoster() {
    yaz(ANAHTAR.quizSon, puan);
    const eskiEnIyi = oku(ANAHTAR.quizEnIyi, 0);
    if (puan > eskiEnIyi) yaz(ANAHTAR.quizEnIyi, puan);

    const oran = puan / sorular.length;
    let yorum;
    if (oran >= 0.75) yorum = "Harika! Beslenme konusunda iyi bir temelin var.";
    else if (oran >= 0.5) yorum = "İyi gidiyorsun. Blog yazılarımıza göz atarak daha da pekiştirebilirsin.";
    else yorum = "Sorun değil, öğrenmek için buradasın. Yazılarımız yardımcı olabilir.";

    const tekrar = el("button", { type: "button", class: "buton", text: "Tekrar dene" });
    tekrar.addEventListener("click", baslat_);

    alan.replaceChildren(
      el("div", { class: "quiz-ilerleme", text: "Sonuç" }),
      el("p", { class: "quiz-puan", text: `${puan} / ${sorular.length}` }),
      el("p", { text: yorum }),
      el(
        "div",
        { class: "quiz-butonlar" },
        tekrar,
        el("a", { href: "blog.html", class: "buton buton--ikincil", text: "Yazıları oku" })
      )
    );
  }

  baslangicGoster();
}


// ---------------------------------------------------------------------
// 9. İLETİŞİM FORMU (doğrulama; mesaj hiçbir yere gönderilmez)
// ---------------------------------------------------------------------

function iletisimFormu() {
  const form = $("#iletisim-formu");
  if (!form) return;

  // Her alan için: id, geçerlilik kontrolü, hata mesajı
  const alanlar = [
    { id: "ad", gecerli: (d) => d.trim().length >= 2, mesaj: "Lütfen adını yaz (en az 2 karakter)." },
    { id: "eposta", gecerli: (d) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.trim()), mesaj: "Geçerli bir e-posta adresi yaz." },
    { id: "konu", gecerli: (d) => d !== "", mesaj: "Lütfen bir konu seç." },
    { id: "mesaj", gecerli: (d) => d.trim().length >= 10, mesaj: "Mesajın en az 10 karakter olmalı." }
  ];

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    let ilkHatali = null;

    alanlar.forEach((alan) => {
      const girdi = $(`#${alan.id}`);
      const gecerli = alan.gecerli(girdi.value);
      $(`#${alan.id}-hata`).textContent = gecerli ? "" : alan.mesaj;
      girdi.setAttribute("aria-invalid", String(!gecerli));
      if (!gecerli && !ilkHatali) ilkHatali = girdi;
    });

    if (ilkHatali) {
      ilkHatali.focus();
      return;
    }

    $("#basari-ad").textContent = $("#ad").value.trim();
    form.hidden = true;
    $("#iletisim-basari").hidden = false;
  });

  $("#yeni-mesaj").addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    $("#iletisim-basari").hidden = true;
  });
}


// ---------------------------------------------------------------------
// 10. HESABIM SAYFASI (bilgiler sadece bu tarayıcıda saklanır)
// ---------------------------------------------------------------------

// Menüdeki hesap simgesi: ad kaydedilmişse adın ilk harfini gösterir
function hesapSimgesiniGuncelle() {
  const dugme = $(".hesap-dugmesi");
  if (!dugme) return;

  if (!dugme.dataset.orijinal) dugme.dataset.orijinal = dugme.innerHTML;

  const ad = oku(ANAHTAR.ad, "");
  if (ad) {
    dugme.textContent = ad.trim().charAt(0).toLocaleUpperCase("tr-TR");
    dugme.setAttribute("aria-label", `Hesabım: ${ad}`);
  } else {
    dugme.innerHTML = dugme.dataset.orijinal;
    dugme.setAttribute("aria-label", "Hesabım");
  }
}

function hesapSayfasi() {
  const form = $("#profil-formu");
  if (!form) return;

  const girdi = $("#ad-girdisi");

  function ciz() {
    // selamlama
    const ad = oku(ANAHTAR.ad, "");
    $("#profil-selam").textContent = ad
      ? `Merhaba ${ad}, hoş geldin.`
      : "Henüz bir ad kaydetmedin. İstersen aşağıdan bir ad yazabilirsin.";
    girdi.value = ad;

    // favori tarifler
    const favoriler = tarifler.filter((t) => favoriVarMi(t.id));
    $("#profil-favori-bos").hidden = favoriler.length > 0;
    $("#profil-favoriler").replaceChildren(
      ...favoriler.map((tarif) => {
        const kaldir = el("button", {
          type: "button",
          class: "link-dugme",
          "aria-label": `${tarif.ad} tarifini favorilerden kaldır`,
          text: "Kaldır"
        });
        kaldir.addEventListener("click", () => {
          favoriDegistir(tarif.id);
          ciz();
        });
        return el(
          "li",
          { class: "favori-satir" },
          el("a", { href: `tarifler.html#tarif-${tarif.id}`, text: tarif.ad }),
          kaldir
        );
      })
    );

    // quiz sonuçları
    const son = oku(ANAHTAR.quizSon, null);
    const enIyi = oku(ANAHTAR.quizEnIyi, null);
    $("#profil-quiz").textContent =
      son === null
        ? "Henüz quiz çözmedin."
        : `Son sonucun: ${son} / ${quizSorulari.length}. En yüksek skorun: ${enIyi} / ${quizSorulari.length}.`;

    hesapSimgesiniGuncelle();
  }

  form.addEventListener("submit", (olay) => {
    olay.preventDefault();
    const yeniAd = girdi.value.trim().slice(0, 30);
    if (yeniAd) yaz(ANAHTAR.ad, yeniAd);
    else sil(ANAHTAR.ad);
    ciz();
  });

  $("#verileri-sil").addEventListener("click", () => {
    if (confirm("Bu tarayıcıda saklanan adın, favorilerin ve quiz sonuçların silinecek. Emin misin?")) {
      Object.values(ANAHTAR).forEach(sil);
      ciz();
    }
  });

  ciz();
}


// ---------------------------------------------------------------------
// 11. BAŞLATMA: her sayfada tüm fonksiyonlar çağrılır,
//     ilgili eleman yoksa fonksiyon kendiliğinden çıkar
// ---------------------------------------------------------------------

hesapSimgesiniGuncelle();
gununIpucuGoster();
oneCikanYazilariCiz();
tarifOnizlemeCiz();
vkiHesaplayici();
suHesaplayici();
kaloriHesaplayici();
blogSayfasi();
yaziSayfasi();
tarifSayfasi();
quizSayfasi();
iletisimFormu();
hesapSayfasi();
