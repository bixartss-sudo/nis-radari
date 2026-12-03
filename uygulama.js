/* Niş Radarı — stüdyo arayüzü */
(() => {
  const R = window.RADAR || { kanallar: [], kategoriler: [], gruplar: [], viral: [], guncel: "—", toplam_taranan: 0 };
  const FIKIR = window.FIKIRLER || [];
  const $ = (s, k = document) => k.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------------------------------------------------------------- ikonlar
  const IK = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r=".8"/><circle cx="15.5" cy="15.5" r=".8"/><circle cx="15.5" cy="8.5" r=".8"/><circle cx="8.5" cy="15.5" r=".8"/><circle cx="12" cy="12" r=".8"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 3v4M17 5h4"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    film: '<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    play: '<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  const ik = (ad, cls = "") => `<span class="ik ${cls}"><svg viewBox="0 0 24 24">${IK[ad] || ""}</svg></span>`;
  document.querySelectorAll("[data-ik]").forEach(e => { e.outerHTML = ik(e.dataset.ik); });

  // ---------------------------------------------------------------- biçimleme
  const sayi = n => {
    if (n == null) return "—";
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(".", ",") + " Mr";
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(".", ",") + " Mn";
    if (n >= 1e3) return (n >= 1e4 ? Math.round(n / 1e3) : (n / 1e3).toFixed(1).replace(".", ",")) + " B";
    return String(Math.round(n));
  };
  const virg = (n, d = 1) => (n ?? 0).toFixed(d).replace(".", ",");
  const kat = o => o >= 100 ? Math.round(o) + "×" : virg(o, o >= 10 ? 0 : 1) + "×";
  const sure = s => {
    if (!s) return "";
    s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sn = s % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(sn).padStart(2, "0")}` : `${m}:${String(sn).padStart(2, "0")}`;
  };
  const sureYazi = s => !s ? "—" : s >= 3600 ? virg(s / 3600) + " sa" : Math.round(s / 60) + " dk";
  const yasYazi = g => g == null ? "—" : g < 60 ? `${g} gün` : g < 730 ? `${Math.round(g / 30)} ay` : `${virg(g / 365)} yıl`;
  const thumb = (id, q = "mqdefault") => id ? `https://i.ytimg.com/vi/${id}/${q}.jpg` : "";
  const BICIM_AD = { shorts: "Shorts", karisik: "Uzun + Shorts", uzun: "Uzun" };
  const DIL = { en: "İngilizce", es: "İspanyolca", pt: "Portekizce", tr: "Türkçe", ru: "Rusça", ar: "Arapça", hi: "Hintçe", ja: "Japonca", ko: "Korece", de: "Almanca", fr: "Fransızca", id: "Endonezce", bn: "Bengalce", ta: "Tamilce", zh: "Çince", vi: "Vietnamca", th: "Tayca" };
  const ULKE = { "United States": "us", "India": "in", "United Kingdom": "gb", "Canada": "ca", "Pakistan": "pk", "Indonesia": "id", "Australia": "au", "Germany": "de", "Bangladesh": "bd",
    "Türkiye": "tr", "Turkey": "tr", "South Korea": "kr", "Japan": "jp", "Brazil": "br", "France": "fr", "Spain": "es", "Ukraine": "ua", "Vietnam": "vn", "Netherlands": "nl", "Italy": "it",
    "Philippines": "ph", "Poland": "pl", "Mexico": "mx", "Switzerland": "ch", "Nigeria": "ng", "Ireland": "ie", "Czechia": "cz", "Romania": "ro", "Thailand": "th", "Norway": "no", "Sweden": "se",
    "Portugal": "pt", "Egypt": "eg", "Taiwan": "tw", "Denmark": "dk", "Finland": "fi", "South Africa": "za", "Austria": "at", "Russia": "ru", "Malaysia": "my", "Argentina": "ar", "Belgium": "be",
    "United Arab Emirates": "ae", "Singapore": "sg", "Saudi Arabia": "sa", "New Zealand": "nz", "Israel": "il", "Greece": "gr", "Hungary": "hu", "Colombia": "co", "Chile": "cl", "Peru": "pe",
    "Kenya": "ke", "Nepal": "np", "Sri Lanka": "lk", "Hong Kong": "hk", "China": "cn", "Morocco": "ma", "Algeria": "dz", "Iraq": "iq", "Jordan": "jo", "Kazakhstan": "kz", "Serbia": "rs", "Croatia": "hr", "Bulgaria": "bg", "Slovakia": "sk", "Lithuania": "lt", "Latvia": "lv", "Estonia": "ee" };
  const bayrak = c => { const k = ULKE[c.ulke]; return k ? `<img class="bayrak" loading="lazy" src="https://flagcdn.com/w40/${k}.png" alt="${esc(c.ulke)}" title="${esc(c.ulke)}">` : ""; };

  const katAd = Object.fromEntries(R.kategoriler.map(k => [k.key, k.ad]));
  const katGrup = Object.fromEntries(R.kategoriler.map(k => [k.key, k.grup]));
  const kanalById = new Map(R.kanallar.map(c => [c.id, c]));
  const anaKat = c => Object.entries(c.kat || {}).filter(([k]) => k !== "patlayan" || Object.keys(c.kat).length === 1).sort((a, b) => b[1] - a[1])[0]?.[0] || "patlayan";
  const GRUP_IK = { cocuk: "smile", uzun: "film", yetiskin: "user", shorts: "phone", ozel: "sparkles" };
  const GRUP_AD = { cocuk: "Çocuk", uzun: "Uzun İçerik", yetiskin: "Yetişkin", shorts: "Shorts", ozel: "Özel" };

  // ---------------------------------------------------------------- durum
  const FAV = "nisradar.fav";
  const durum = {
    sayfa: "ana", grup: "tumu", kat: null, bicim: "hepsi", sira: "p", boy: "hepsi", dil: "hepsi", ara: "", gorunum: "kart",
    vsira: "o", sinir: 48, acikGruplar: new Set(), fav: new Set(JSON.parse(localStorage.getItem(FAV) || "[]"))
  };
  const favKaydet = () => localStorage.setItem(FAV, JSON.stringify([...durum.fav]));
  const ANAHTAR = ["sayfa", "grup", "kat", "bicim", "sira", "boy", "dil", "gorunum", "vsira", "ara"];
  const VARSAYILAN = { sayfa: "ana", grup: "tumu", kat: null, bicim: "hepsi", sira: "p", boy: "hepsi", dil: "hepsi", gorunum: "kart", vsira: "o", ara: "" };
  const hashYaz = () => {
    const p = new URLSearchParams();
    for (const k of ANAHTAR) if (durum[k] && durum[k] !== VARSAYILAN[k]) p.set(k, durum[k]);
    history.replaceState(null, "", p.toString() ? "#" + p : location.pathname);
  };
  const hashOku = () => {
    const p = new URLSearchParams(location.hash.slice(1));
    for (const k of ANAHTAR) if (p.get(k)) durum[k] = p.get(k);
    if (p.get("gorunum") === "raf") durum.gorunum = "kart";
    if (!p.get("sayfa") && (p.get("grup") || p.get("kat"))) durum.sayfa = "kanal";
    if (p.get("gorunum") === "fikir") durum.sayfa = "fikir";
    if (p.get("gorunum") === "viral") durum.sayfa = "viral";
    if (p.get("gorunum") === "liste") { durum.sayfa = "kanal"; durum.gorunum = "liste"; }
    return p.get("k");
  };

  // ---------------------------------------------------------------- filtre
  const SIRA = {
    p: ["Potansiyel", "sparkles", "c-pembe", c => c.p], x: ["Patlama", "rocket", "c-yesil", c => c.x], e: ["Yatırım", "chart", "c-mavi", c => c.e],
    oran: ["Viral oran", "eye", "c-turuncu", c => c.abone ? c.oran || 0 : 0], genc: ["En yeni", "trend", "c-mor", c => -(c.yas ?? 99999)], abone: ["Abone", "users", "", c => c.abone || 0]
  };
  const BOY = { hepsi: ["Hepsi", () => true], kucuk: ["< 100 B", c => (c.abone || 0) < 1e5], orta: ["100 B – 1 Mn", c => c.abone >= 1e5 && c.abone < 1e6], buyuk: ["> 1 Mn", c => c.abone >= 1e6] };
  const bicimUyar = (c, b) => b === "uzun" ? c.bicim !== "shorts" : b === "shorts" ? (c.bicim !== "uzun" || c.n_kisa >= 8) : true;
  const araUyar = (c, q) => (c.ad + " " + (c.h || "") + " " + (c.ac || "") + " " + (c.vid || []).map(v => v.b).join(" ")).toLocaleLowerCase("tr").includes(q);

  function filtrele(opt = {}) {
    let l = R.kanallar;
    const grup = opt.grup ?? durum.grup;
    if (grup === "fav") l = l.filter(c => durum.fav.has(c.id));
    else if (grup === "patlayan") l = l.filter(c => c.pt || (c.kat || {}).patlayan);
    else if (grup !== "tumu") l = l.filter(c => Object.keys(c.kat || {}).some(k => katGrup[k] === grup));
    if (durum.kat && !opt.katYok) l = l.filter(c => (c.kat || {})[durum.kat]);
    l = l.filter(c => bicimUyar(c, durum.bicim) && BOY[durum.boy][1](c));
    if (durum.dil === "en") l = l.filter(c => c.dil === "en");
    else if (durum.dil === "tr") l = l.filter(c => c.dil === "tr" || c.ulke === "Türkiye");
    else if (durum.dil === "diger") l = l.filter(c => c.dil !== "en");
    if (durum.ara) { const q = durum.ara.toLocaleLowerCase("tr"); l = l.filter(c => araUyar(c, q)); }
    const sk = grup === "patlayan" && durum.sira === "p" ? SIRA.x[3] : SIRA[durum.sira][3];
    return [...l].sort((a, b) => sk(b) - sk(a));
  }

  // ---------------------------------------------------------------- kanal kartı
  const enIyiVid = (c, n = 2) => {
    const v = [...(c.vid || [])];
    const tercih = c.bicim === "shorts" ? v : v.filter(x => !x.sh).concat(v.filter(x => x.sh));
    return tercih.slice(0, n);
  };
  const miniVid = v => `<a class="mini-vid" href="https://www.youtube.com/${v.sh ? "shorts/" : "watch?v="}${esc(v.id)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">
      <div class="th"><img loading="lazy" src="${thumb(v.id)}" alt="">${v.s ? `<span class="sure">${sure(v.s)}</span>` : ""}${v.sh ? '<span class="sh-et">SHORTS</span>' : ""}</div>
      <p>${esc(v.b)}</p><small>${ik("eye")}${sayi(v.v)} izlenme</small></a>`;

  function nedenler(c) {
    const p = [];
    if (c.vsay != null && c.vsay < 6) p.push(`Dikkat: kanalda yalnız ${c.vsay} video var; tek viral videoyla yükselmiş olabilir, tekrarlanabilir model değil`);
    if (c.oran >= 1) p.push(`Videoları abone sayısının ${virg(c.oran)} katı izleniyor; algoritma dışarıya itiyor`);
    else if (c.oran >= 0.3) p.push(`Medyan video abonelerin %${Math.round(c.oran * 100)}'ine ulaşıyor`);
    if (c.yas != null && c.yas <= 365) p.push(`Kanal ${yasYazi(c.yas)} önce açılmış`);
    if (c.pt) p.push("İlk yılında hızla büyüyor");
    if (c.eskime >= 1.2 && c.bicim !== "shorts") p.push(`Eski videoları yenilerden ${virg(c.eskime)}× fazla izleniyor (evergreen)`);
    if (c.ort_sure >= 3600 && c.bicim !== "shorts") p.push(`Ortalama video ${sureYazi(c.ort_sure)}; uzun izlenme süresi`);
    if (c.haftalik && c.haftalik <= 1 && (c.m_uzun || 0) > 50000) p.push(`Haftada ${c.haftalik} video ile yüksek izlenme; az üretimle verim`);
    if (c.buyume) p.push(`Günde ${sayi(c.buyume)} abone kazanıyor`);
    if (c.toplam && c.vsay && c.vsay <= 60 && c.toplam / c.vsay > 500000) p.push(`Sadece ${c.vsay} videoyla video başına ${sayi(c.toplam / c.vsay)} izlenme`);
    return p.length ? p : ["Kategori aramalarında öne çıkan kanal"];
  }

  function kanalKart(c, opt = {}) {
    const d = el("article", "kkart");
    const k = anaKat(c);
    const med = c.bicim === "shorts" ? c.m_kisa : (c.m_uzun || c.m_kisa);
    const vids = enIyiVid(c);
    const fav = durum.fav.has(c.id);
    const ilkNeden = nedenler(c)[0];
    d.innerHTML = `
      <div class="kk-bas"><span class="ok-kutu">${ik("trend")}</span>
        <div><small>Viral oran</small><strong>${c.abone ? kat(c.oran || 0) : "—"}</strong></div>
        <div class="kk-puan"><span title="Potansiyel">P <b>${c.p}</b></span><span title="Patlama">X <b>${c.x}</b></span><span title="Yatırım (evergreen)">E <b>${c.e}</b></span>
          <button class="yildiz ${fav ? "on" : ""}" title="Favori">★</button></div></div>
      <div class="kk-govde">
        <div class="kk-kimlik"><img class="av" loading="lazy" src="${esc(c.av || "")}" alt="">
          <div><div class="ad"><span>${esc(c.ad)}</span>${bayrak(c)}</div><div class="h">${esc(c.h || "")}</div>
          <div class="istat"><span>${ik("users", "i-mor")}${c.abone ? sayi(c.abone) + " abone" : "gizli"}</span><span>${ik("eye", "i-tur")}${sayi(med)} medyan</span><span>${ik("video", "i-pem")}${c.vsay ?? "?"} video</span></div></div></div>
        <div class="etiketler">${c.pt ? `<span class="etiket kirmizi">🔥 Patlayan</span>` : ""}${c.vsay != null && c.vsay < 6 ? `<span class="etiket uyari">Az video</span>` : ""}
          <span class="etiket">${esc(katAd[k] || "")}</span><span class="etiket">${BICIM_AD[c.bicim] || ""}</span><span class="etiket">${yasYazi(c.yas)}</span>
          ${c.bicim !== "shorts" && c.ort_sure ? `<span class="etiket">ort. ${sureYazi(c.ort_sure)}</span>` : ""}</div>
        ${opt.neden ? `<div class="neden-kutu"><b>NEDEN</b>${esc(ilkNeden)}.</div>${c.ac ? `<div class="neden-kutu" style="background:none"><b>KANAL</b>${esc(c.ac.slice(0, 150))}${c.ac.length > 150 ? "…" : ""}</div>` : ""}` : ""}
        ${vids.length ? `<div class="vid-kutu"><div class="ust-s"><span>${ik("video")}En çok izlenenler</span><span>${(c.vid || []).length} video</span></div>
          <div class="vid-ikili">${vids.map(miniVid).join("")}</div></div>` : ""}
      </div>`;
    d.onclick = () => cekmeceAc(c);
    d.querySelector(".yildiz").onclick = e => {
      e.stopPropagation(); favDegis(c.id); e.currentTarget.classList.toggle("on", durum.fav.has(c.id));
    };
    return d;
  }
  const favDegis = id => { durum.fav.has(id) ? durum.fav.delete(id) : durum.fav.add(id); favKaydet(); yanCiz(); };

  // ---------------------------------------------------------------- yan menü
  function yanCiz() {
    const m = $("#yanMenu"); m.innerHTML = "";
    const oge = (ikon, ad, aktif, tik, ek = "") => { const b = el("button", "yan-oge" + (aktif ? " aktif" : ""), `${ik(ikon)}<span>${ad}</span>${ek}`); b.onclick = () => { tik(); yanKapat(); }; m.appendChild(b); return b; };
    const bolum = (ad, anahtar) => {
      const kapali = durum.acikGruplar.has("_" + anahtar);
      const b = el("button", "yan-bolum" + (kapali ? " kapali" : ""), `${ik("chev")}${ad}<i></i>`);
      b.onclick = () => { durum.acikGruplar.has("_" + anahtar) ? durum.acikGruplar.delete("_" + anahtar) : durum.acikGruplar.add("_" + anahtar); yanCiz(); };
      m.appendChild(b); return kapali;
    };
    const git = (sayfa, ek = {}) => { Object.assign(durum, { sayfa, kat: null, sinir: 48 }, ek); yenile(); window.scrollTo(0, 0); };
    const s = durum.sayfa, g = durum.grup;
    const patSay = R.kanallar.filter(c => c.pt || (c.kat || {}).patlayan).length;
    if (!bolum("Stüdyo", "studyo")) {
      oge("home", "Ana Sayfa", s === "ana", () => git("ana"));
      oge("users", "Kanal Keşfi", s === "kanal" && g === "tumu", () => git("kanal", { grup: "tumu" }), `<span class="say">${R.kanallar.length.toLocaleString("tr")}</span>`);
      oge("dice", "Gizli Cevher", s === "cark", () => git("cark"), `<span class="rozet-yeni">YENİ</span>`);
      oge("flame", "Bir Anda Patlayan", s === "kanal" && g === "patlayan", () => git("kanal", { grup: "patlayan" }), `<span class="say">${patSay}</span>`);
      oge("play", "Kanalını Aşan Videolar", s === "viral", () => git("viral"), `<span class="say">${(R.viral || []).length}</span>`);
      oge("target", "Niş Fırsatları", s === "firsat", () => git("firsat"));
      oge("bulb", "Niş Fikirleri", s === "fikir", () => git("fikir"), `<span class="say">${FIKIR.length}</span>`);
      const r = el("a", "yan-oge", `${ik("file")}<span>Araştırma Raporu</span>${ik("ext")}`); r.href = "rapor.html"; m.appendChild(r);
      oge("star", "Favoriler", s === "kanal" && g === "fav", () => git("kanal", { grup: "fav" }), `<span class="say">${durum.fav.size}</span>`);
    }
    if (!bolum("Raflar", "raflar")) {
      for (const gr of R.gruplar) {
        const acik = durum.acikGruplar.has(gr.key) || g === gr.key;
        const n = R.kanallar.filter(c => Object.keys(c.kat || {}).some(k => katGrup[k] === gr.key)).length;
        oge(GRUP_IK[gr.key] || "layers", GRUP_AD[gr.key] || gr.ad, s === "kanal" && g === gr.key && !durum.kat, () => {
          durum.acikGruplar.add(gr.key); git("kanal", { grup: gr.key, bicim: gr.key === "shorts" ? "shorts" : durum.bicim === "shorts" ? "hepsi" : durum.bicim });
        }, `<span class="say">${n}</span>`);
        if (acik) for (const k of R.kategoriler.filter(k => k.grup === gr.key && k.key !== "patlayan")) {
          const b = el("button", "yan-oge yan-alt-oge" + (durum.kat === k.key && s === "kanal" ? " aktif" : ""), `<span>${esc(k.ad)}</span>`);
          b.onclick = () => { Object.assign(durum, { sayfa: "kanal", grup: gr.key, kat: k.key, sinir: 48 }); if (k.bicim === "shorts") durum.bicim = "shorts"; yenile(); yanKapat(); window.scrollTo(0, 0); };
          m.appendChild(b);
        }
      }
    }
  }
  const yanKapat = () => { $("#yan").classList.remove("acik"); $("#perdeYan").classList.remove("acik"); };

  // ---------------------------------------------------------------- araç çubuğu
  function aracCubugu({ sira = true, gorunum = true, boy = true } = {}) {
    const a = el("div", "arac panel");
    const seg = el("div", "segment");
    for (const [k, ad, i] of [["hepsi", "Tümü", "grid"], ["uzun", "Yatay", "play"], ["shorts", "Shorts", "phone"]]) {
      const b = el("button", durum.bicim === k ? "aktif" : "", `${ik(i)}${ad}`); b.onclick = () => { durum.bicim = k; durum.sinir = 48; yenile(); }; seg.appendChild(b);
    }
    a.appendChild(seg);
    const secim = (etiket, ikon, sec, anahtar) => {
      const w = el("label", "secim", `${ik(ikon)}${etiket}`);
      const s = el("select"); for (const [k, ad] of Object.entries(sec)) { const o = el("option", "", ad); o.value = k; o.selected = durum[anahtar] === k; s.appendChild(o); }
      s.onchange = () => { durum[anahtar] = s.value; durum.sinir = 48; yenile(); }; w.appendChild(s); a.appendChild(w);
    };
    secim("Dil", "globe", { hepsi: "Tümü", en: "İngilizce", tr: "Türkçe", diger: "İngilizce dışı" }, "dil");
    if (boy) secim("Kanal", "users", Object.fromEntries(Object.entries(BOY).map(([k, v]) => [k, v[0]])), "boy");
    if (sira) {
      a.appendChild(el("span", "ayrac"));
      const c = el("div", "cipler");
      for (const [k, [ad, i, cls]] of Object.entries(SIRA)) {
        const b = el("button", `cip ${cls}${durum.sira === k ? " aktif" : ""}`, `${ik(i)}${ad}`); b.onclick = () => { durum.sira = k; durum.sinir = 48; yenile(); }; c.appendChild(b);
      }
      a.appendChild(c);
    }
    if (gorunum) {
      const u = el("div", "sag-uc"); const s2 = el("div", "segment");
      for (const [k, i, t] of [["kart", "grid", "Kart"], ["liste", "list", "Liste"]]) {
        const b = el("button", durum.gorunum === k ? "aktif" : "", `${ik(i)}${t}`); b.onclick = () => { durum.gorunum = k; yenile(); }; s2.appendChild(b);
      }
      u.appendChild(s2); a.appendChild(u);
    }
    return a;
  }

  // ---------------------------------------------------------------- sayfalar
  const BASLIK = {
    ana: ["Ana Sayfa", "Bugün öne çıkan kanallar, videolar ve fırsatlar"],
    kanal: ["Kanal Keşfi", "Kategorilere göre yüksek potansiyelli kanallar"],
    cark: ["Gizli Cevher Bulucu", "Her çevirişte 3 küçük ama güçlü kanal"],
    viral: ["Kanalını Aşan Videolar", "Abone sayısının çok üstünde izlenen yeni videolar"],
    firsat: ["Niş Fırsatları", "Hangi rafta yeni girene alan açık?"],
    fikir: ["Niş Fikirleri", "Araştırmadan çıkan dar, uzun vadeli kanal konseptleri"]
  };
  const sayfaBas = (ikon, baslik, alt, sagHtml = "") => el("div", "sayfa-bas", `<span class="kutu-ik">${ik(ikon)}</span><div><h2>${baslik}</h2><p>${alt}</p></div>${sagHtml ? `<div class="sag">${sagHtml}</div>` : ""}`);

  function kanalSayfa(k) {
    const l = filtrele();
    const g = durum.grup;
    const baslik = g === "fav" ? "Favoriler" : g === "patlayan" ? "Bir Anda Patlayan" : g === "tumu" ? "Kanal Keşfi" : durum.kat ? katAd[durum.kat] : GRUP_AD[g] || g;
    const alt = g === "patlayan" ? "Son 12 ayda açılıp hızla büyüyen kanallar (patlama puanına göre)" : g === "fav" ? "Yıldızladığın kanallar (bu tarayıcıda saklanır)" : "Kartın üst şeridi: viral oran = medyan izlenme ÷ abone. P / X / E puanları sağda.";
    k.appendChild(sayfaBas(g === "patlayan" ? "flame" : g === "fav" ? "star" : GRUP_IK[g] || "users", esc(baslik), alt));
    k.appendChild(aracCubugu());
    if (!["tumu", "fav", "patlayan"].includes(g)) {
      const kc = el("div", "kat-cipler");
      const h = el("button", "kat-cip" + (!durum.kat ? " aktif" : ""), "Hepsi"); h.onclick = () => { durum.kat = null; yenile(); }; kc.appendChild(h);
      for (const kk of R.kategoriler.filter(x => x.grup === g && x.key !== "patlayan")) {
        const n = R.kanallar.filter(c => (c.kat || {})[kk.key]).length;
        const b = el("button", "kat-cip" + (durum.kat === kk.key ? " aktif" : ""), `${esc(kk.ad)}<b>${n}</b>`);
        b.onclick = () => { durum.kat = kk.key; if (kk.bicim === "shorts") durum.bicim = "shorts"; durum.sinir = 48; yenile(); }; kc.appendChild(b);
      }
      k.appendChild(kc);
    }
    k.appendChild(el("p", "sayac", `<b>${l.length.toLocaleString("tr")}</b> kanal · sıralama: ${SIRA[durum.sira][0].toLocaleLowerCase("tr")}${durum.ara ? ` · “${esc(durum.ara)}” araması` : ""}`));
    if (!l.length) { k.appendChild(el("div", "panel bos", g === "fav" ? "Henüz favori yok. Kartlardaki ★ ile ekleyebilirsin." : "Bu filtrede kanal yok.")); return; }
    if (durum.gorunum === "liste") k.appendChild(listeTablo(l));
    else { const iz = el("div", "izgara"); l.slice(0, durum.sinir).forEach(c => iz.appendChild(kanalKart(c))); k.appendChild(iz); }
    dahaDugmesi(k, l.length);
  }
  function dahaDugmesi(k, n, adim = 48) {
    if (n <= durum.sinir) return;
    const w = el("div", "daha"); const b = el("button", "btn", `Daha fazla göster (${(n - durum.sinir).toLocaleString("tr")})`);
    b.onclick = () => { durum.sinir += adim; const y = window.scrollY; yenile(); window.scrollTo(0, y); };
    w.appendChild(b); k.appendChild(w);
  }

  function listeTablo(l) {
    const w = el("div", "panel tablo-sar");
    const t = el("table", "liste");
    const th = (s, ad, cls = "") => `<th data-s="${s}" class="${cls}${durum.sira === s ? " aktif" : ""}">${ad}</th>`;
    t.innerHTML = `<thead><tr><th>#</th><th>Kanal</th><th>Raf</th>${th("abone", "Abone", "sag")}<th class="sag">Medyan izl.</th>${th("oran", "Viral oran", "sag")}${th("genc", "Yaş", "sag")}<th class="sag">Hafta</th><th>Süre</th>${th("p", "Potansiyel")}${th("x", "Patlama")}${th("e", "Yatırım")}</tr></thead>`;
    const tb = el("tbody");
    const cub = v => `<span class="cubuk"><i style="width:${v}%"></i></span>${v}`;
    l.slice(0, durum.sinir).forEach((c, i) => {
      const tr = el("tr");
      tr.innerHTML = `<td class="no">${i + 1}</td>
        <td><div class="kanal"><img loading="lazy" src="${esc(c.av || "")}" alt=""><div>${esc(c.ad)}${c.pt ? " 🔥" : ""}${durum.fav.has(c.id) ? " ★" : ""}<small>${esc(c.h || "")} · ${BICIM_AD[c.bicim] || ""}</small></div></div></td>
        <td>${esc(katAd[anaKat(c)] || "")}</td><td class="sag">${c.abone ? sayi(c.abone) : "gizli"}</td>
        <td class="sag">${sayi(c.bicim === "shorts" ? c.m_kisa : c.m_uzun || c.m_kisa)}</td><td class="sag">${c.abone ? kat(c.oran || 0) : "—"}</td>
        <td class="sag">${yasYazi(c.yas)}</td><td class="sag">${c.haftalik ?? "—"}</td><td>${c.bicim === "shorts" ? "—" : sureYazi(c.ort_sure)}</td>
        <td>${cub(c.p)}</td><td>${cub(c.x)}</td><td>${cub(c.e)}</td>`;
      tr.onclick = () => cekmeceAc(c); tb.appendChild(tr);
    });
    t.appendChild(tb); w.appendChild(t);
    t.querySelectorAll("th[data-s]").forEach(h => h.onclick = () => { durum.sira = h.dataset.s; yenile(); });
    return w;
  }

  // ---- viral videolar
  function viralListe() {
    let l = R.viral || [];
    if (durum.bicim === "shorts") l = l.filter(v => v.sh); else if (durum.bicim === "uzun") l = l.filter(v => !v.sh);
    l = l.filter(v => BOY[durum.boy][1]({ abone: v.ab }));
    if (durum.dil !== "hepsi") l = l.filter(v => { const c = kanalById.get(v.c); return !c || (durum.dil === "en" ? c.dil === "en" : durum.dil === "tr" ? c.dil === "tr" : c.dil !== "en"); });
    if (durum.ara) { const q = durum.ara.toLocaleLowerCase("tr"); l = l.filter(v => (v.b + " " + v.ca).toLocaleLowerCase("tr").includes(q)); }
    const s = { o: (a, b) => b.o - a.o, v: (a, b) => b.v - a.v, y: (a, b) => (a.y ?? 99999) - (b.y ?? 99999), ab: (a, b) => a.ab - b.ab }[durum.vsira] || ((a, b) => b.o - a.o);
    return [...l].sort(s);
  }
  const vidUrl = v => `https://www.youtube.com/${v.sh ? "shorts/" : "watch?v="}${esc(v.id)}`;
  const kanalSatir = v => { const c = kanalById.get(v.c); return `<div class="kanal-satir">${c?.av ? `<img loading="lazy" src="${esc(c.av)}" alt="">` : ""}<span>${esc(v.ca || "")}</span><span>· ${sayi(v.ab)} abone</span></div>`; };
  function viralKart(v) {
    const a = el("a", "vkart"); a.href = vidUrl(v); a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = `<div class="th"><img loading="lazy" src="${thumb(v.id)}" alt=""><span class="kat-rozet">${kat(v.o)}</span>${v.s ? `<span class="sure">${sure(v.s)}</span>` : ""}${v.sh ? '<span class="sh-et">SHORTS</span>' : ""}</div>
      <h3>${esc(v.b)}</h3>${kanalSatir(v)}<div class="alt"><b>${sayi(v.v)}</b> izlenme${v.y != null && v.y < 365 ? ` · <span class="yeni-k">${yasYazi(v.y)}lık kanal</span>` : ""}</div>`;
    return a;
  }
  function oneCikanViral(v) {
    const a = el("a", "panel vo-kart"); a.href = vidUrl(v); a.target = "_blank"; a.rel = "noopener";
    const mx = Math.max(v.v, v.ab || 1);
    a.innerHTML = `<div class="th"><img loading="lazy" src="${thumb(v.id, "hqdefault")}" alt="">${v.s ? `<span class="sure">${sure(v.s)}</span>` : ""}</div>
      <div><div class="kat">${kat(v.o)}<small>abone sayısının üstünde</small></div><h3>${esc(v.b)}</h3>${kanalSatir(v)}
        <div class="kiyas"><div><span>Bu video</span><b>${sayi(v.v)}</b><i style="--w:${100 * v.v / mx}%"></i></div>
        <div><span>Kanal abonesi</span><b>${sayi(v.ab)}</b><i style="--w:${Math.max(1.5, 100 * (v.ab || 0) / mx)}%"></i></div></div></div>`;
    return a;
  }
  function viralSayfa(k) {
    k.appendChild(sayfaBas("play", "Kanalını Aşan Videolar", "Son 30 günde yüklenip aramalarda öne çıkan videolar. Rozet: izlenme ÷ kanal abonesi."));
    const a = aracCubugu({ sira: false, gorunum: false });
    a.appendChild(el("span", "ayrac"));
    const c = el("div", "cipler");
    for (const [kk, ad, i, cls] of [["o", "En yüksek oran", "trend", "c-pembe"], ["v", "En çok izlenen", "eye", "c-turuncu"], ["y", "En yeni kanal", "sparkles", "c-yesil"], ["ab", "En küçük kanal", "users", "c-mor"]]) {
      const b = el("button", `cip ${cls}${durum.vsira === kk ? " aktif" : ""}`, `${ik(i)}${ad}`); b.onclick = () => { durum.vsira = kk; yenile(); }; c.appendChild(b);
    }
    a.appendChild(c); k.appendChild(a);
    const l = viralListe();
    k.appendChild(el("p", "sayac", `<b>${l.length}</b> video`));
    if (!l.length) { k.appendChild(el("div", "panel bos", "Bu filtrede video yok.")); return; }
    const g = el("div", "vizgara"); l.slice(0, durum.sinir).forEach(v => g.appendChild(viralKart(v))); k.appendChild(g);
    dahaDugmesi(k, l.length);
  }

  // ---- fırsat
  let firsatOnbellek = null;
  function firsatlar() {
    if (firsatOnbellek) return firsatOnbellek;
    const med = xs => { const a = xs.filter(x => x != null).sort((p, q) => p - q); return a.length ? a[Math.floor(a.length / 2)] : 0; };
    firsatOnbellek = R.kategoriler.filter(k => k.key !== "patlayan").map(k => {
      const l = R.kanallar.filter(c => (c.kat || {})[k.key]);
      const ust = [...l].sort((a, b) => b.p - a.p).slice(0, 30);
      const genc = l.filter(c => c.yas != null && c.yas <= 365);
      const kg = l.filter(c => c.abone < 100000 && c.oran >= 1 && (c.vsay ?? 99) >= 6);
      const oran = med(ust.map(c => c.oran));
      const firsat = Math.round(0.35 * med(ust.map(c => c.p)) + 25 * Math.min(1, genc.length / 15) + 25 * Math.min(1, kg.length / 10) + 15 * Math.min(1, oran / 1.5));
      return { k, n: l.length, genc: genc.length, kg: kg.length, oran, e: med(ust.map(c => c.e)), firsat, ornek: kg.sort((a, b) => b.e + b.p - a.e - a.p).slice(0, 3) };
    }).sort((a, b) => b.firsat - a.firsat);
    return firsatOnbellek;
  }
  function firsatKart(r, i) {
    const d = el("div", "panel firsat-kart");
    d.innerHTML = `<span class="sira">${String(i + 1).padStart(2, "0")}</span><h3>${esc(r.k.ad)}</h3><span class="puan">${r.firsat}</span>
      <div class="bar"><i style="width:${r.firsat}%"></i></div>
      <div class="detay"><span>${r.n} kanal</span><span>${r.genc} yeni (≤12 ay)</span><span>${r.kg} küçük & güçlü</span><span>medyan oran ${kat(r.oran)}</span><span>yatırım ${r.e}</span></div>
      ${r.ornek.length ? `<div class="detay ornekler">${r.ornek.map(c => `<span class="ornek" data-id="${esc(c.id)}"><img loading="lazy" src="${esc(c.av || "")}" alt="">${esc(c.ad)} · ${sayi(c.abone)}</span>`).join("")}</div>` : ""}`;
    d.onclick = e => {
      const o = e.target.closest(".ornek"); if (o) { cekmeceAc(kanalById.get(o.dataset.id)); return; }
      Object.assign(durum, { sayfa: "kanal", grup: katGrup[r.k.key], kat: r.k.key, sira: "p", sinir: 48 }); if (r.k.bicim === "shorts") durum.bicim = "shorts"; yenile(); window.scrollTo(0, 0);
    };
    return d;
  }
  function firsatSayfa(k) {
    k.appendChild(sayfaBas("target", "Niş Fırsatları", "Her raf için: ilk 30 kanalın medyan potansiyeli, son 12 ayda açılan kanal sayısı, 100 B altında olup izlenmesi aboneyi geçen kanallar ve medyan viral oran. Yüksek = yeni girene alan açık."));
    const g = el("div", "firsat-liste"); firsatlar().forEach((r, i) => g.appendChild(firsatKart(r, i))); k.appendChild(g);
  }

  // ---- fikirler
  function fikirSayfa(k) {
    k.appendChild(sayfaBas("bulb", "Niş Fikirleri", "Araştırma raporundan çıkan dar niş fikirleri. Örnek kanala tıkla: radarda varsa ayrıntısı açılır.", `<a class="btn dolu" href="rapor.html">${ik("file")}Tam raporu oku</a>`));
    if (!FIKIR.length) { k.appendChild(el("div", "panel bos", "Fikir listesi henüz yok.")); return; }
    const byH = new Map(R.kanallar.filter(c => c.h).map(c => [c.h.toLowerCase(), c]));
    const q = durum.ara.toLocaleLowerCase("tr");
    const g = el("div", "fikirler");
    FIKIR.forEach((f, i) => {
      if (q && !JSON.stringify(f).toLocaleLowerCase("tr").includes(q)) return;
      const d = el("div", "panel fikir");
      const ornek = (f.ornekler || []).map(h => {
        const c = byH.get(String(h).toLowerCase());
        return c ? `<a href="#" class="ornek" data-id="${esc(c.id)}"><img loading="lazy" src="${esc(c.av || "")}" alt="">${esc(c.ad)} · ${sayi(c.abone)}</a>`
          : `<a class="ornek dis" href="https://www.youtube.com/${esc(h)}" target="_blank" rel="noopener">${esc(h)} ↗</a>`;
      }).join("");
      d.innerHTML = `<div class="ust-s"><span class="no">${String(i + 1).padStart(2, "0")}</span>${f.grup ? `<span class="grp">${esc(f.grup)}</span>` : ""}</div>
        <h3>${esc(f.baslik)}</h3><div class="etiketler">${(f.etiket || []).map(e => `<span class="etiket">${esc(e)}</span>`).join("")}</div>
        ${f.neden ? `<p>${esc(f.neden)}</p>` : ""}${f.kavram ? `<p class="kavram">${esc(f.kavram)}</p>` : ""}<div class="ornekler">${ornek}</div>`;
      d.querySelectorAll("a[data-id]").forEach(x => x.onclick = e => { e.preventDefault(); cekmeceAc(kanalById.get(x.dataset.id)); });
      g.appendChild(d);
    });
    k.appendChild(g);
  }

  // ---- gizli cevher
  let cevherler = [];
  function cevherHavuz() {
    return R.kanallar.filter(c => c.abone && c.abone <= 150000 && (c.oran || 0) >= 1 && (c.son_yukleme ?? 999) <= 60 && (c.vsay ?? 0) >= 6 && bicimUyar(c, durum.bicim)
      && (durum.dil === "hepsi" || (durum.dil === "en" ? c.dil === "en" : durum.dil === "tr" ? c.dil === "tr" : c.dil !== "en")));
  }
  function cevir() {
    const h = cevherHavuz(); const secilen = new Set();
    // ağırlık: yatırım + potansiyel; aynı rafa iki kez düşmesin
    const raflar = new Set();
    for (let deneme = 0; secilen.size < 3 && deneme < 400; deneme++) {
      const c = h[Math.floor(Math.random() * h.length)]; if (!c) break;
      if (Math.random() * 100 > Math.max(25, (c.e + c.p) / 2)) continue;
      if (raflar.has(anaKat(c)) && deneme < 300) continue;
      secilen.add(c); raflar.add(anaKat(c));
    }
    cevherler = [...secilen];
  }
  function carkSayfa(k) {
    const p = el("div", "panel cark-panel");
    p.innerHTML = `<div><h2>Gizli <em>Cevherleri</em> Keşfet</h2><p>Her tıklamada 3 kanal: 150 B altı abone, izlenmesi abonesini geçiyor, son 60 günde aktif ve en az 6 videosu var. Havuz: <b>${cevherHavuz().length}</b> kanal.</p></div>`;
    const b = el("button", "cevir", `${ik("dice")}ÇEVİR`); p.appendChild(b);
    const seg = el("div", "segment");
    for (const [kk, ad, i] of [["hepsi", "Tümü", "grid"], ["uzun", "Yatay", "play"], ["shorts", "Shorts", "phone"]]) {
      const x = el("button", durum.bicim === kk ? "aktif" : "", `${ik(i)}${ad}`); x.onclick = () => { durum.bicim = kk; cevir(); yenile(); }; seg.appendChild(x);
    }
    p.appendChild(seg); k.appendChild(p);
    k.appendChild(el("div", "cevher-bas", "GİZLİ CEVHERLER"));
    const iz = el("div", "izgara uc"); k.appendChild(iz);
    const ciz = () => { iz.innerHTML = ""; if (!cevherler.length) cevir(); cevherler.forEach(c => iz.appendChild(kanalKart(c, { neden: true }))); if (!cevherler.length) iz.appendChild(el("div", "panel bos", "Bu filtrede uygun kanal yok.")); };
    ciz();
    b.onclick = () => {
      b.classList.add("donuyor"); iz.style.opacity = ".35";
      setTimeout(() => { cevir(); ciz(); iz.style.opacity = ""; b.classList.remove("donuyor"); }, 450);
    };
  }

  // ---- ana sayfa
  function anaSayfa(k) {
    const [tarih] = String(R.guncel).split(" ");
    const gun = new Date(tarih + "T12:00:00");
    const tarihYazi = isNaN(gun) ? R.guncel : gun.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" });
    const pat = R.kanallar.filter(c => c.pt);
    const shortsN = R.kanallar.filter(c => c.bicim === "shorts").length;
    const gencN = R.kanallar.filter(c => c.yas != null && c.yas <= 365).length;
    const h = el("section", "panel karsilama");
    h.innerHTML = `<span class="tarih">${esc(tarihYazi)} · son tarama ${esc(String(R.guncel).split(" ")[1] || "")}</span>
      <h2>Dar nişleri <mark>YouTube</mark> verisiyle bul.</h2>
      <p>${(R.toplam_taranan || 0).toLocaleString("tr")} kanal tarandı, ${R.kanallar.length.toLocaleString("tr")} tanesi radara girdi. Uzun vadeli (evergreen) içerik, çocuk, yetişkin ve Shorts rafları her gece 04:30'da kendiliğinden yenilenir.</p>
      <div class="btnlar"></div>`;
    const btnlar = h.querySelector(".btnlar");
    for (const [ad, i, f, dolu] of [["Kanal Keşfi", "users", () => git("kanal", { grup: "tumu" }), true], ["Gizli Cevher", "dice", () => git("cark")], ["Bir Anda Patlayan", "flame", () => git("kanal", { grup: "patlayan" })], ["Niş Fikirleri", "bulb", () => git("fikir")]]) {
      const b = el("button", "btn" + (dolu ? " dolu" : ""), `${ik(i)}${ad}`); b.onclick = f; btnlar.appendChild(b);
    }
    const r = el("a", "btn", `${ik("file")}Araştırma raporu`); r.href = "rapor.html"; btnlar.appendChild(r);
    k.appendChild(h);
    const karo = el("div", "karo-satir");
    for (const [n, ad, i, c] of [[R.kanallar.length, "kanal radarda", "users", "var(--mor)"], [shortsN, "Shorts kanalı", "phone", "var(--pembe)"], [gencN, "son 12 ayda açılmış", "rocket", "var(--yesil)"], [(R.viral || []).length, "kanalını aşan video", "play", "var(--turuncu)"]])
      karo.appendChild(el("div", "panel karo", `<span class="kutu-ik" style="--c:${c}">${ik(i)}</span><div><b>${n.toLocaleString("tr")}</b><small>${ad}</small></div>`));
    k.appendChild(karo);

    // kanalını aşan videolar
    const vb = el("div", "bolum-bas", `<h2>${ik("trend")}Kanalını Aşan Videolar</h2>`);
    const vt = el("button", "link", "Tümünü gör →"); vt.onclick = () => git("viral"); vb.appendChild(vt);
    k.appendChild(vb);
    k.appendChild(el("p", "bolum-alt", "Son 30 günde yüklenen, kendi abone sayısının en çok katı izlenen videolar."));
    const vl = [...(R.viral || [])].filter(v => !v.sh && v.ab >= 1000).sort((a, b) => b.o - a.o);
    const oc = el("div", "one-cikan"); vl.slice(0, 2).forEach(v => oc.appendChild(oneCikanViral(v))); k.appendChild(oc);
    const vg = el("div", "vizgara"); vl.slice(2, 10).forEach(v => vg.appendChild(viralKart(v))); k.appendChild(vg);

    // patlayanlar
    const pb = el("div", "bolum-bas", `<h2>${ik("flame")}Bir Anda Patlayanlar</h2>`);
    const pt = el("button", "link", "Tümünü gör →"); pt.onclick = () => git("kanal", { grup: "patlayan" }); pb.appendChild(pt);
    k.appendChild(pb);
    k.appendChild(el("p", "bolum-alt", "Son 12 ayda açılıp en hızlı büyüyen kanallar."));
    const pz = el("div", "izgara"); [...pat].filter(c => (c.vsay ?? 0) >= 6).sort((a, b) => b.x - a.x).slice(0, 6).forEach(c => pz.appendChild(kanalKart(c))); k.appendChild(pz);

    // fırsatlar
    const fb = el("div", "bolum-bas", `<h2>${ik("target")}En Açık Nişler</h2>`);
    const ft = el("button", "link", "Tüm raflar →"); ft.onclick = () => git("firsat"); fb.appendChild(ft);
    k.appendChild(fb);
    k.appendChild(el("p", "bolum-alt", "Yeni girene en çok alan bırakan raflar; tıklayınca o rafın kanalları açılır."));
    const fl = el("div", "firsat-liste"); firsatlar().slice(0, 6).forEach((r, i) => fl.appendChild(firsatKart(r, i))); k.appendChild(fl);
  }
  const git = (sayfa, ek = {}) => { Object.assign(durum, { sayfa, kat: null, sinir: 48 }, ek); yenile(); window.scrollTo(0, 0); };

  // ---------------------------------------------------------------- çekmece
  function cekmeceAc(c) {
    if (!c) return;
    const url = c.h ? `https://www.youtube.com/${c.h}` : `https://www.youtube.com/channel/${c.id}`;
    const katlar = Object.keys(c.kat || {}).map(k => katAd[k]).filter(Boolean);
    const favMi = durum.fav.has(c.id);
    const n = nedenler(c);
    const kut = (ad, v) => `<div><small>${ad}</small><span>${v}</span></div>`;
    $("#cekmeceIc").innerHTML = `
      <div class="c-banner" style="background-image:url('${esc(c.bn || thumb(enIyiVid(c, 1)[0]?.id, "maxresdefault"))}')"></div>
      <div class="c-ic">
        <div class="c-kimlik"><img class="av" src="${esc(c.av || "")}" alt=""><div><h2>${esc(c.ad)}</h2><div class="h">${esc(c.h || c.id)}${c.ulke ? " · " + esc(c.ulke) : ""}</div></div></div>
        <div class="etiketler" style="margin-top:12px">${c.pt ? '<span class="etiket kirmizi">🔥 Patlayan</span>' : ""}${katlar.map(k => `<span class="etiket">${esc(k)}</span>`).join("")}</div>
        <div class="c-dugmeler"><a class="btn dolu" href="${url}" target="_blank" rel="noopener">${ik("ext")}Kanalı aç</a>
          <a class="btn" href="${url}/videos?view=0&sort=p" target="_blank" rel="noopener">${ik("trend")}En popüler</a>
          ${c.n_kisa ? `<a class="btn" href="${url}/shorts" target="_blank" rel="noopener">${ik("phone")}Shorts</a>` : ""}
          <button class="btn" id="favDugme">${ik("star")}${favMi ? "Favoride" : "Favoriye ekle"}</button></div>
        <div class="c-puanlar">
          <div class="c-puan vurgu"><small>Viral oran</small><b>${c.abone ? kat(c.oran || 0) : "—"}</b></div>
          <div class="c-puan"><small>Potansiyel</small><b>${c.p}</b><span class="cubuk"><i style="width:${c.p}%"></i></span></div>
          <div class="c-puan"><small>Patlama</small><b>${c.x}</b><span class="cubuk"><i style="width:${c.x}%"></i></span></div>
          <div class="c-puan"><small>Yatırım</small><b>${c.e}</b><span class="cubuk"><i style="width:${c.e}%"></i></span></div></div>
        <div class="neden-kutu c-neden"><b>NEDEN RADARDA</b><ul>${n.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div class="c-tablo">
          ${kut("Abone", sayi(c.abone))}${kut("Kuruluş", c.kurulus || "—")}${kut("Yaş", yasYazi(c.yas))}
          ${kut("Medyan uzun izl.", sayi(c.m_uzun))}${kut("Medyan Shorts izl.", sayi(c.m_kisa))}${kut("Haftalık yükleme", c.haftalik ?? "—")}
          ${kut("Ort. uzun süre", sureYazi(c.ort_sure))}${kut("Son yükleme", c.son_yukleme != null ? Math.round(c.son_yukleme) + " gün önce" : "—")}${kut("Eskime oranı", virg(c.eskime || 0, 2))}
          ${kut("Toplam izlenme", sayi(c.toplam))}${kut("Video sayısı", c.vsay ?? "—")}${kut("İzlenme / video", c.toplam && c.vsay ? sayi(c.toplam / c.vsay) : "—")}
          ${kut("Biçim", BICIM_AD[c.bicim] || "—")}${kut("Dil (tahmin)", DIL[c.dil] || c.dil || "—")}${kut("Günlük izlenme", c.gunluk_izl != null ? sayi(c.gunluk_izl) : sayi(c.hiz) + "*")}</div>
        ${c.ac ? `<div class="c-ac">${esc(c.ac)}</div>` : ""}
        <div class="c-bolum">${ik("video")}En çok izlenenler (örneklem)</div>
        <div class="c-videolar">${(c.vid || []).map(miniVid).join("")}</div>
      </div>`;
    $("#favDugme").onclick = () => { favDegis(c.id); cekmeceAc(c); document.querySelectorAll(".kkart").forEach(() => {}); };
    $("#cekmece").classList.add("acik"); $("#perde").classList.add("acik"); $("#cekmece").setAttribute("aria-hidden", "false"); $("#cekmece").scrollTop = 0;
  }
  const cekmeceKapat = () => { $("#cekmece").classList.remove("acik"); $("#perde").classList.remove("acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };

  // ---------------------------------------------------------------- yenile
  function yenile() {
    const k = $("#icerik"); k.innerHTML = "";
    const [b, a] = BASLIK[durum.sayfa] || BASLIK.ana;
    $("#sayfaBaslik").textContent = durum.sayfa === "kanal" && durum.grup === "patlayan" ? "Bir Anda Patlayan" : durum.sayfa === "kanal" && durum.grup === "fav" ? "Favoriler" : b;
    $("#sayfaAlt").textContent = a;
    ({ ana: anaSayfa, kanal: kanalSayfa, cark: carkSayfa, viral: viralSayfa, firsat: firsatSayfa, fikir: fikirSayfa }[durum.sayfa] || anaSayfa)(k);
    yanCiz(); hashYaz();
  }

  // ---------------------------------------------------------------- olaylar
  const temaIkon = () => { $("#temaBtn").innerHTML = ik(document.documentElement.classList.contains("dark") ? "sun" : "moon"); };
  $("#temaBtn").onclick = () => { const d = document.documentElement.classList.toggle("dark"); localStorage.setItem("nisradar.tema", d ? "koyu" : "acik"); temaIkon(); };
  $("#yanBtn").innerHTML = ik("panel");
  $("#yanBtn").onclick = () => { $("#yan").classList.add("acik"); $("#perdeYan").classList.add("acik"); };
  $("#perdeYan").onclick = yanKapat;
  $("#marka").onclick = e => { e.preventDefault(); Object.assign(durum, VARSAYILAN); $("#ara").value = ""; yenile(); window.scrollTo(0, 0); };
  $("#kapat").innerHTML = ik("x"); $("#yardimKapat").innerHTML = ik("x");
  $("#kapat").onclick = cekmeceKapat; $("#perde").onclick = cekmeceKapat;
  $("#yardimKapat").onclick = () => $("#yardim").hidden = true;
  $("#yardim").onclick = e => { if (e.target.id === "yardim") $("#yardim").hidden = true; };
  let araZ; $("#ara").oninput = e => {
    clearTimeout(araZ);
    araZ = setTimeout(() => { durum.ara = e.target.value.trim(); if (durum.ara && !["kanal", "viral", "fikir"].includes(durum.sayfa)) { durum.sayfa = "kanal"; durum.grup = "tumu"; durum.kat = null; } durum.sinir = 48; yenile(); }, 250);
  };
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") { if (e.key === "Escape") e.target.blur(); return; }
    if (e.key === "Escape") { cekmeceKapat(); $("#yardim").hidden = true; yanKapat(); }
    else if (e.key === "/") { e.preventDefault(); $("#ara").focus(); }
  });

  // alt bilgi kutusu
  $("#yanAlt").innerHTML = `<span class="canli">Her gece 04:30 güncellenir</span>
    <div class="satir"><span class="soluk">Son tarama</span><b>${esc(R.guncel)}</b></div>
    <div class="satir"><span class="soluk">Taranan</span><b>${(R.toplam_taranan || 0).toLocaleString("tr")}</b></div>
    <button id="yardimBtn">Puanlar nasıl okunur?</button>`;
  $("#yardimBtn").onclick = () => $("#yardim").hidden = false;

  // başlangıç
  temaIkon();
  const hk = hashOku(); $("#ara").value = durum.ara;
  yenile();
  if (hk && kanalById.get(hk)) cekmeceAc(kanalById.get(hk));
})();
