/* Niş Radarı — VHS raf arayüzü */
(() => {
  const R = window.RADAR || { kanallar: [], kategoriler: [], gruplar: [], guncel: "—", toplam_taranan: 0 };
  const FIKIR = window.FIKIRLER || [];
  const $ = (s, el = document) => el.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const JP = {
    cocuk: "ÇOCUK", cocuk_egitim: "EĞİTİM", cocuk_uyku: "NİNNİ", uzun_uyku: "UYKU", uzun_belgesel: "BELGESEL", tarih: "TARİH",
    bilim_uzay: "UZAY", cografya_harita: "HARİTA", muhendislik_teknoloji: "TEKNİK", ambient_muzik: "AMBİYANS", hikaye_anlatimi: "HİKÂYE",
    gizem_suc: "GİZEM", finans_ekonomi: "EKONOMİ", oyun_lore: "LORE", yetiskin_animasyon: "ANİMASYON", doga_hayvan: "DOĞA", hobi_zanaat: "ZANAAT",
    shorts_animasyon: "ANİMASYON", shorts_bilgi: "BİLGİ", shorts_hikaye: "HİKÂYE", shorts_tatmin: "TATMİN", oyun_animasyon: "OYUN",
    yapay_zeka_uretim: "YAPAY ZEKÂ", patlayan: "PATLAYAN"
  };
  const katAd = Object.fromEntries(R.kategoriler.map(k => [k.key, k.ad]));
  const katGrup = Object.fromEntries(R.kategoriler.map(k => [k.key, k.grup]));
  const DIL = { en: "İNG", es: "İSP", pt: "POR", tr: "TÜR", ru: "RUS", ar: "ARP", hi: "HİN", ja: "JAP", ko: "KOR", de: "ALM", fr: "FRA", id: "END", "?": "?" };

  // ---------------------------------------------------------------- biçimleme
  const sayi = n => {
    if (n == null) return "—";
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(".", ",") + " Mr";
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(".", ",") + " Mn";
    if (n >= 1e3) return Math.round(n / 1e3) + " B";
    return String(Math.round(n));
  };
  const sure = s => {
    if (!s) return "";
    s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sn = s % 60;
    return h ? `${h}:${String(m).padStart(2, "0")}:${String(sn).padStart(2, "0")}` : `${m}:${String(sn).padStart(2, "0")}`;
  };
  const sureYazi = s => !s ? "—" : s >= 3600 ? (s / 3600).toFixed(1).replace(".", ",") + " sa" : Math.round(s / 60) + " dk";
  const yasYazi = g => g == null ? "—" : g < 60 ? `${g} gün` : g < 730 ? `${Math.round(g / 30)} ay` : `${(g / 365).toFixed(1).replace(".", ",")} yıl`;
  const anaKat = c => Object.entries(c.kat || {}).filter(([k]) => k !== "patlayan" || Object.keys(c.kat).length === 1).sort((a, b) => b[1] - a[1])[0]?.[0] || "patlayan";

  // ---------------------------------------------------------------- tema (sırt tasarımı)
  const PALET = [
    ["#efe6cf", "#1b1b1b", "#c4161c", "#c4161c"], ["#16244a", "#f4efe2", "#e0b000", "#f2c200"], ["#0e0e10", "#f3f0e6", "#d6262b", "#e8452c"],
    ["#4b2a7b", "#ffe9a8", "#ff7ab8", "#ffd34d"], ["#f4f1ea", "#20201f", "#1d5fbf", "#1d5fbf"], ["#7a1515", "#f7e9d0", "#f2c200", "#ffe6a8"],
    ["#1f3d2b", "#efe8cf", "#e7a73c", "#f3c062"], ["#2b2b2b", "#e8f0ff", "#36c2ff", "#47d0ff"], ["#d9cdb0", "#311", "#7b1d12", "#7b1d12"],
    ["#0b2d4a", "#cfe9ff", "#ff5a36", "#ff7a52"], ["#c9c2b2", "#151515", "#0b6b4f", "#0b6b4f"], ["#151a3d", "#fff", "#6af0c4", "#7df3d0"],
    ["#e9e2f2", "#2a1050", "#8a2be2", "#8a2be2"], ["#202020", "#f6d36b", "#f6d36b", "#f6d36b"], ["#3a0f2a", "#ffd9ec", "#ff4f9a", "#ff86b8"]
  ];
  const FONT = ["f-bebas", "f-abril", "f-play", "f-pacifico", "f-yellow", "f-oswald", "f-archivo", "f-marker", "f-bebas", "f-oswald"];
  const DAG = ["NİŞ", "RADAR", "VHS", "HOME VIDEO", "KOLEKSİYON", "SERİ", "ARŞİV"];
  const hash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const tema = c => {
    const h = hash(c.id);
    const p = PALET[h % PALET.length];
    const f = /[぀-ヿ一-鿿]/.test(c.ad) ? "f-jp" : FONT[(h >>> 4) % FONT.length];
    return { bg: p[0], fg: p[1], ac: p[2], ac2: p[3], font: f, yerlesim: (h >>> 8) % 4, dag: DAG[(h >>> 12) % DAG.length], wear: (0.35 + ((h >>> 16) % 40) / 100).toFixed(2),
      sx: (h >>> 3) % 90 + 5, sy: (h >>> 9) % 90 + 5, sx2: (h >>> 14) % 90 + 5, sy2: (h >>> 19) % 90 + 5 };
  };
  const kapakVid = c => (c.vid || []).find(v => !v.sh) || (c.vid || [])[0];
  const thumb = (id, q = "hqdefault") => id ? `https://i.ytimg.com/vi/${id}/${q}.jpg` : "";

  // ---------------------------------------------------------------- durum
  const FAV_KEY = "nisradar.fav";
  const durum = {
    grup: "tumu", kat: null, bicim: "hepsi", sira: "p", boy: "hepsi", dil: "hepsi", ara: "",
    gorunum: "raf", secili: 0, liste: [], listeSinir: 50,
    fav: new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"))
  };
  const favKaydet = () => { localStorage.setItem(FAV_KEY, JSON.stringify([...durum.fav])); $("#favSay").textContent = durum.fav.size; };

  // URL hash ile durum (yer imi / paylaşım)
  const hashYaz = () => {
    const p = new URLSearchParams();
    for (const k of ["grup", "kat", "bicim", "sira", "boy", "dil", "gorunum"]) if (durum[k] && durum[k] !== "hepsi") p.set(k, durum[k]);
    if (durum.ara) p.set("ara", durum.ara);
    const c = durum.liste[durum.secili]; if (c) p.set("k", c.id);
    history.replaceState(null, "", "#" + p.toString());
  };
  const hashOku = () => {
    const p = new URLSearchParams(location.hash.slice(1));
    for (const k of ["grup", "kat", "bicim", "sira", "boy", "dil", "gorunum", "ara"]) if (p.get(k)) durum[k] = p.get(k);
    return p.get("k");
  };

  // ---------------------------------------------------------------- filtre
  const SIRA = { p: ["POTANSİYEL", c => c.p], x: ["PATLAMA", c => c.x], e: ["YATIRIM", c => c.e], abone: ["ABONE", c => c.abone || 0],
    oran: ["ORAN", c => c.oran || 0], genc: ["EN YENİ", c => -(c.yas ?? 99999)] };
  const BOY = { hepsi: ["HEPSİ", () => true], kucuk: ["<100B", c => (c.abone || 0) < 1e5], orta: ["100B–1Mn", c => c.abone >= 1e5 && c.abone < 1e6], buyuk: [">1Mn", c => c.abone >= 1e6] };
  const BICIM = { hepsi: "HEPSİ", uzun: "UZUN", shorts: "SHORTS" };

  function filtrele() {
    let l = R.kanallar;
    if (durum.grup === "fav") l = l.filter(c => durum.fav.has(c.id));
    else if (durum.grup === "patlayan") l = l.filter(c => c.pt || (c.kat || {}).patlayan);
    else if (durum.grup !== "tumu") l = l.filter(c => Object.keys(c.kat || {}).some(k => katGrup[k] === durum.grup));
    if (durum.kat) l = l.filter(c => (c.kat || {})[durum.kat]);
    if (durum.bicim === "uzun") l = l.filter(c => c.bicim !== "shorts");
    if (durum.bicim === "shorts") l = l.filter(c => c.bicim !== "uzun" || c.n_kisa >= 8);
    l = l.filter(BOY[durum.boy][1]);
    if (durum.dil === "en") l = l.filter(c => c.dil === "en");
    if (durum.dil === "diger") l = l.filter(c => c.dil !== "en");
    if (durum.ara) {
      const q = durum.ara.toLocaleLowerCase("tr");
      l = l.filter(c => (c.ad + " " + (c.h || "") + " " + (c.ac || "") + " " + (c.vid || []).map(v => v.b).join(" ")).toLocaleLowerCase("tr").includes(q));
    }
    const sk = durum.grup === "patlayan" && durum.sira === "p" ? SIRA.x[1] : SIRA[durum.sira][1];
    return [...l].sort((a, b) => sk(b) - sk(a));
  }

  // ---------------------------------------------------------------- filtre çubukları
  function grupCiz() {
    const nav = $("#grupFiltre"); nav.innerHTML = "";
    const gruplar = [["tumu", "TÜMÜ"], ...R.gruplar.filter(g => g.key !== "ozel").map(g => [g.key, g.ad]), ["ozel", "ÖZEL"], ["patlayan", "PATLAYAN"], ["viral", "VİRAL VİDEO"]];
    for (const [k, ad] of gruplar) {
      const b = el("button", durum.grup === k ? "aktif" : "", `${ad}`);
      b.onclick = () => {
        if (k === "viral") { durum.gorunum = "viral"; durum.grup = "tumu"; }
        else { durum.grup = k; if (durum.gorunum === "viral") durum.gorunum = "raf"; }
        if (k === "shorts") durum.bicim = "shorts"; else if (durum.bicim === "shorts") durum.bicim = "hepsi";
        durum.kat = null; durum.secili = 0; yenile();
      };
      if (k === "viral") b.className = durum.gorunum === "viral" ? "aktif" : "";
      else if (durum.gorunum === "viral") b.className = "";
      nav.appendChild(b);
    }
    const kn = $("#katFiltre"); kn.innerHTML = "";
    const katlar = R.kategoriler.filter(k => durum.grup === "tumu" ? false : durum.grup === "patlayan" ? false : k.grup === durum.grup);
    kn.hidden = !katlar.length;
    if (katlar.length) {
      const hepsi = el("button", !durum.kat ? "aktif" : "", "HEPSİ"); hepsi.onclick = () => { durum.kat = null; durum.secili = 0; yenile(); }; kn.appendChild(hepsi);
      for (const k of katlar) {
        const n = R.kanallar.filter(c => (c.kat || {})[k.key]).length;
        const b = el("button", durum.kat === k.key ? "aktif" : "", `${esc(k.ad).toLocaleUpperCase("tr")} <span class="n">${n}</span>`);
        b.onclick = () => { durum.kat = k.key; if (k.bicim === "shorts") durum.bicim = "shorts"; durum.secili = 0; yenile(); };
        kn.appendChild(b);
      }
    }
    const secmeli = (id, secenek, anahtar) => {
      const d = $(id); d.innerHTML = "";
      for (const [k, ad] of Object.entries(secenek)) {
        const b = el("button", durum[anahtar] === k ? "aktif" : "", Array.isArray(ad) ? ad[0] : ad);
        b.onclick = () => { durum[anahtar] = k; durum.secili = 0; yenile(); }; d.appendChild(b);
      }
    };
    secmeli("#bicimSec", BICIM, "bicim");
    secmeli("#siraSec", SIRA, "sira");
    secmeli("#boySec", BOY, "boy");
    secmeli("#dilSec", { hepsi: "HEPSİ", en: "İNGİLİZCE", diger: "DİĞER" }, "dil");
  }

  // ---------------------------------------------------------------- raf
  function sirtYap(c, i) {
    const t = tema(c);
    const s = el("div", "sirt" + (durum.fav.has(c.id) ? " fav" : ""));
    s.style.cssText = `--bg:${t.bg};--fg:${t.fg};--ac:${t.ac};--wear:${t.wear};--sx:${t.sx}%;--sy:${t.sy}%;--sx2:${t.sx2}%;--sy2:${t.sy2}%`;
    const v = kapakVid(c);
    const ad = c.ad || "?";
    const uzunluk = [...ad].length;
    const fs = uzunluk > 26 ? 0.05 : uzunluk > 18 ? 0.06 : uzunluk > 12 ? 0.072 : 0.088;
    const ust = t.yerlesim === 1
      ? `<div class="ust-blok"><img class="av" loading="lazy" src="${esc(c.av || "")}" alt=""></div>`
      : `<div class="ust-blok"><span class="dag">${esc(t.dag)}</span>${t.yerlesim === 3 ? `<img class="av" loading="lazy" src="${esc(c.av || "")}" alt="">` : ""}</div>`;
    const foto = (t.yerlesim === 0 || t.yerlesim === 2) && v ? `<img class="foto" loading="lazy" src="${thumb(v.id, "mqdefault")}" alt="">` : "";
    const adHtml = `<div lang="en" class="ad ${t.font}" style="--fs:calc(var(--raf-h)*${fs})">${esc(ad)}</div>`;
    s.innerHTML = `<span class="yildiz">★</span>${ust}${t.yerlesim === 2 ? adHtml + foto : foto + adHtml}
      <div class="alt-blok"><span class="yas-daire" title="Potansiyel puanı">${c[durum.sira in { p: 1, x: 1, e: 1 } ? durum.sira : "p"]}</span>
      <span class="${(hash(c.id) & 1) ? "vhs" : "jp"}">${(hash(c.id) & 1) ? "VHS" : esc(JP[anaKat(c)] || "NİŞ")}</span></div>
      ${c.pt ? '<span class="yeni">PATLAYAN</span>' : ""}`;
    s.title = `${ad} — ${sayi(c.abone)} abone`;
    s.onclick = () => sec(i);
    return s;
  }

  function kutuYap(c) {
    const t = tema(c);
    const v = kapakVid(c);
    const w = el("div", "kutu-sar");
    const bicim = c.bicim === "shorts" ? "SHORTS" : c.bicim === "karisik" ? "UZUN + SHORTS" : "UZUN";
    const kat = anaKat(c);
    w.innerHTML = `<div class="kilif"></div><div class="kaset"></div>
      <div class="kutu" style="--bg:${t.bg};--fg:${t.fg};--ac:${t.ac};--ac2:${t.ac2}">
        <div class="k-ust"><div class="k-seri"><span>${esc(t.dag)} · ${esc(JP[kat] || "")}</span><span>${c.kurulus ? c.kurulus.slice(0, 4) : ""}</span></div>
          <div lang="en" class="k-ad ${t.font}">${esc(c.ad)}</div></div>
        <div class="k-foto">${v ? `<img src="${thumb(v.id, "hqdefault")}" alt="">` : ""}${c.av ? `<img class="k-av" src="${esc(c.av)}" alt="">` : ""}
          <div class="k-rozet">P ${c.p}<br>${c.pt ? "YENİ!" : bicim.split(" ")[0]}</div></div>
        <div class="k-alt"><div class="k-buyuk">${esc((katAd[kat] || "").toLocaleUpperCase("tr"))}</div>
          <div class="k-bilgi"><span>${sayi(c.abone)} ABONE</span><span>${bicim}</span></div></div>
      </div>`;
    w.onclick = () => cekmeceAc(c);
    return w;
  }

  let rafOgeleri = [];
  function rafCiz() {
    const raf = $("#raf"); raf.innerHTML = ""; rafOgeleri = [];
    $("#bos").hidden = durum.liste.length > 0;
    const max = Math.min(durum.liste.length, 300);
    for (let i = 0; i < max; i++) {
      const c = durum.liste[i];
      const o = i === durum.secili ? kutuYap(c) : sirtYap(c, i);
      raf.appendChild(o); rafOgeleri.push(o);
    }
    requestAnimationFrame(() => { sigdir(raf); ortala(); });
  }
  function sigdir(kok) {
    kok.querySelectorAll(".ad,.k-ad").forEach(a => {
      for (let i = 0; i < 4; i++) {
        const dikey = a.classList.contains("ad");
        const tasma = dikey ? a.scrollHeight / Math.max(1, a.clientHeight) : a.scrollHeight / Math.max(1, a.clientHeight);
        if (tasma <= 1.01) break;
        const fs = parseFloat(getComputedStyle(a).fontSize);
        a.style.fontSize = Math.max(8, fs / tasma * 0.96) + "px";
      }
    });
  }
  function ortala(animsiz) {
    const o = rafOgeleri[durum.secili]; if (!o) return;
    const raf = $("#raf"), alan = $("#rafAlan");
    if (animsiz) raf.style.transition = "none";
    const x = alan.clientWidth / 2 - (o.offsetLeft + o.offsetWidth / 2);
    raf.style.transform = `translate(${x}px,-50%)`;
    if (animsiz) { raf.offsetWidth; raf.style.transition = ""; }
  }
  function sec(i) {
    if (!durum.liste.length) return;
    i = Math.max(0, Math.min(Math.min(durum.liste.length, 300) - 1, i));
    if (i === durum.secili && rafOgeleri[i]?.classList.contains("kutu-sar")) { cekmeceAc(durum.liste[i]); return; }
    const eski = durum.secili; durum.secili = i;
    const raf = $("#raf");
    if (rafOgeleri[eski]) { const s = sirtYap(durum.liste[eski], eski); raf.replaceChild(s, rafOgeleri[eski]); rafOgeleri[eski] = s; }
    const k = kutuYap(durum.liste[i]); raf.replaceChild(k, rafOgeleri[i]); rafOgeleri[i] = k;
    sigdir(k); if (rafOgeleri[eski]) sigdir(rafOgeleri[eski]);
    ortala(); baslikCiz(); hashYaz();
  }

  function baslikCiz() {
    const c = durum.liste[durum.secili];
    $("#sayac").textContent = durum.liste.length ? `${durum.secili + 1} / ${durum.liste.length}` : "0 / 0";
    if (!c) { $("#kAd").textContent = "—"; $("#kAlt").textContent = ""; $("#kYil").textContent = ""; return; }
    const kat = anaKat(c);
    $("#kAd").textContent = c.ad;
    $("#kAlt").innerHTML = `<span lang="en">${esc(c.h || "")}</span> / ${esc(katAd[kat] || "")}`;
    $("#kYil").innerHTML = `${c.kurulus ? c.kurulus.slice(0, 4) : "—"} · ${sayi(c.abone)} abone
      <span class="pz"><span>P <b>${c.p}</b></span><span>X <b>${c.x}</b></span><span>E <b>${c.e}</b></span><span>oran <b>${(c.oran || 0).toFixed(2).replace(".", ",")}</b></span></span>`;
  }

  // ---------------------------------------------------------------- liste
  function listeCiz() {
    const a = $("#listeAlan"); a.innerHTML = "";
    const t = el("table", "liste");
    t.innerHTML = `<thead><tr><th>#</th><th>KANAL</th><th class="gizle">RAF</th><th class="sag">ABONE</th><th class="sag gizle">MEDYAN İZL.</th>
      <th class="sag">ORAN</th><th class="sag gizle">YAŞ</th><th class="sag gizle">HAFTA</th><th class="gizle">SÜRE</th><th data-s="p">POTANSİYEL</th><th data-s="x" class="gizle">PATLAMA</th><th data-s="e" class="gizle">YATIRIM</th></tr></thead>`;
    const tb = el("tbody");
    durum.liste.slice(0, durum.listeSinir).forEach((c, i) => {
      const kat = anaKat(c);
      const tr = el("tr");
      const cub = v => `<span class="cubuk"><i style="width:${v}%"></i></span>${v}`;
      tr.innerHTML = `<td class="sira">${i + 1}</td>
        <td><div class="kanal"><img loading="lazy" src="${esc(c.av || "")}" alt=""><div>${esc(c.ad)}${c.pt ? '<span class="rozet kirmizi">PATLAYAN</span>' : ""}${durum.fav.has(c.id) ? ' <span style="color:#ffd24a">★</span>' : ""}
          <small>${esc(c.h || "")} · ${c.bicim === "shorts" ? "Shorts" : c.bicim === "karisik" ? "Karışık" : "Uzun"} · ${DIL[c.dil] || c.dil}</small></div></div></td>
        <td class="gizle">${esc(katAd[kat] || "")}</td><td class="sag">${c.abone ? sayi(c.abone) : "gizli"}</td>
        <td class="sag gizle">${sayi(c.bicim === "shorts" ? c.m_kisa : c.m_uzun || c.m_kisa)}</td>
        <td class="sag">${c.abone ? (c.oran || 0).toFixed(2).replace(".", ",") : "—"}</td><td class="sag gizle">${yasYazi(c.yas)}</td>
        <td class="sag gizle">${c.haftalik ?? "—"}</td><td class="gizle">${c.bicim === "shorts" ? "—" : sureYazi(c.ort_sure)}</td>
        <td>${cub(c.p)}</td><td class="gizle">${cub(c.x)}</td><td class="gizle">${cub(c.e)}</td>`;
      tr.onclick = () => { durum.secili = i; cekmeceAc(c); };
      tb.appendChild(tr);
    });
    t.appendChild(tb); a.appendChild(t);
    t.querySelectorAll("th[data-s]").forEach(th => th.onclick = () => { durum.sira = th.dataset.s; yenile(); });
    if (durum.liste.length > durum.listeSinir) {
      const b = el("button", "daha", `DAHA FAZLA (${durum.liste.length - durum.listeSinir})`);
      b.onclick = () => { durum.listeSinir += 50; listeCiz(); }; a.appendChild(b);
    }
  }

  // ---------------------------------------------------------------- viral videolar
  function viralCiz() {
    const a = $("#viralAlan"); a.innerHTML = "";
    let l = R.viral || [];
    if (durum.bicim === "shorts") l = l.filter(v => v.sh);
    if (durum.bicim === "uzun") l = l.filter(v => !v.sh);
    l = l.filter(v => BOY[durum.boy][1]({ abone: v.ab }));
    if (durum.ara) { const q = durum.ara.toLocaleLowerCase("tr"); l = l.filter(v => (v.b + " " + v.ca).toLocaleLowerCase("tr").includes(q)); }
    if (durum.sira === "abone") l = [...l].sort((x, y) => y.ab - x.ab);
    else if (durum.sira === "oran") l = [...l].sort((x, y) => y.o - x.o);
    else if (durum.sira === "genc") l = [...l].sort((x, y) => (x.y ?? 99999) - (y.y ?? 99999));
    $("#sayac").textContent = `${l.length} video`;
    a.appendChild(el("p", "fikir-giris", "Son 30 günde yüklenip arama sonuçlarında öne çıkan videolar. Rozet: izlenme ÷ kanal abonesi — yüksekse video kanalın kendi kitlesinin çok dışına taşmış demektir."));
    const g = el("div", "viral");
    l.slice(0, durum.listeSinir * 2).forEach(v => {
      const c = R.kanallar.find(k => k.id === v.c);
      const d = el("div", "vkart" + (v.sh ? " dik" : ""));
      d.innerHTML = `<a class="th" href="https://www.youtube.com/${v.sh ? "shorts/" : "watch?v="}${esc(v.id)}" target="_blank" rel="noopener">
          <img loading="lazy" src="${thumb(v.id, "mqdefault")}" alt="">${v.s ? `<span class="sure">${sure(v.s)}</span>` : ""}${v.sh ? '<span class="sh">SHORTS</span>' : ""}
          <span class="oran" title="izlenme / abone">×${v.o >= 100 ? Math.round(v.o) : v.o.toFixed(1).replace(".", ",")}</span></a>
        <p>${esc(v.b)}</p>
        <small><b>${sayi(v.v)}</b> izlenme · <a href="#" class="kn">${esc(v.ca || "")}</a> · ${sayi(v.ab)} abone${v.y != null && v.y < 365 ? ` · <span class="kirmizi">${yasYazi(v.y)}lık kanal</span>` : ""}</small>`;
      d.querySelector(".kn").onclick = e => { e.preventDefault(); c ? cekmeceAc(c) : window.open(`https://www.youtube.com/channel/${v.c}`, "_blank"); };
      g.appendChild(d);
    });
    a.appendChild(g);
    if (l.length > durum.listeSinir * 2) { const b = el("button", "daha", `DAHA FAZLA (${l.length - durum.listeSinir * 2})`); b.onclick = () => { durum.listeSinir += 50; viralCiz(); }; a.appendChild(b); }
  }

  // ---------------------------------------------------------------- raf fırsat tablosu
  function firsatTablo() {
    const med = xs => { const a = xs.filter(x => x != null).sort((p, q) => p - q); return a.length ? a[Math.floor(a.length / 2)] : 0; };
    const satir = R.kategoriler.filter(k => k.key !== "patlayan").map(k => {
      const l = R.kanallar.filter(c => (c.kat || {})[k.key]);
      const ust = [...l].sort((a, b) => b.p - a.p).slice(0, 30);
      const genc = l.filter(c => c.yas != null && c.yas <= 365);
      const kucukGuclu = l.filter(c => c.abone < 100000 && c.oran >= 1);
      const firsat = Math.round(0.35 * med(ust.map(c => c.p)) + 25 * Math.min(1, genc.length / 15) + 25 * Math.min(1, kucukGuclu.length / 10) + 15 * Math.min(1, med(ust.map(c => c.oran)) / 1.5));
      return { k, n: l.length, genc: genc.length, kg: kucukGuclu.length, oran: med(ust.map(c => c.oran)), e: med(ust.map(c => c.e)), firsat };
    }).sort((a, b) => b.firsat - a.firsat);
    const w = el("div", "firsat");
    w.innerHTML = `<h3>RAF FIRSAT SIRALAMASI</h3>
      <p>Her raf için: ilk 30 kanalın medyan potansiyeli, son 12 ayda açılmış kanal sayısı, 100B altında olup izlenmesi aboneyi geçen kanal sayısı ve medyan izlenme/abone oranı. Yüksek = yeni girene alan açık.</p>
      <table class="liste"><thead><tr><th>#</th><th>RAF</th><th class="sag">FIRSAT</th><th class="sag">KANAL</th><th class="sag">≤12 AY</th><th class="sag">KÜÇÜK & GÜÇLÜ</th><th class="sag">MEDYAN ORAN</th><th class="sag">MEDYAN YATIRIM</th></tr></thead>
      <tbody>${satir.map((r, i) => `<tr data-k="${r.k.key}"><td class="sira">${i + 1}</td><td>${esc(r.k.ad)}</td>
        <td class="sag"><span class="cubuk"><i style="width:${r.firsat}%"></i></span>${r.firsat}</td><td class="sag">${r.n}</td><td class="sag">${r.genc}</td><td class="sag">${r.kg}</td>
        <td class="sag">${r.oran.toFixed(2).replace(".", ",")}</td><td class="sag">${r.e}</td></tr>`).join("")}</tbody></table>`;
    w.querySelectorAll("tr[data-k]").forEach(tr => tr.onclick = () => {
      const k = tr.dataset.k; Object.assign(durum, { grup: katGrup[k], kat: k, gorunum: "liste", secili: 0, sira: "p" }); yenile();
    });
    return w;
  }

  // ---------------------------------------------------------------- fikirler
  function fikirCiz() {
    const a = $("#fikirAlan"); a.innerHTML = "";
    if (!FIKIR.length) { a.innerHTML = `<p class="fikir-giris">Fikir listesi henüz yok.</p>`; return; }
    a.appendChild(firsatTablo());
    a.appendChild(el("p", "fikir-giris", "Araştırma raporundan çıkan dar niş fikirleri. Örnek kanallara tıklayınca radardaki kaydı açılır; radarda yoksa YouTube'a gider."));
    const g = el("div", "fikirler");
    const byH = new Map(R.kanallar.filter(c => c.h).map(c => [c.h.toLowerCase(), c]));
    FIKIR.forEach((f, i) => {
      const d = el("div", "fikir");
      const ornek = (f.ornekler || []).map(h => {
        const c = byH.get(String(h).toLowerCase());
        return c ? `<a href="#" data-id="${esc(c.id)}">${esc(c.ad)} · ${sayi(c.abone)}</a>` : `<a href="https://www.youtube.com/${esc(h)}" target="_blank" rel="noopener">${esc(h)}</a>`;
      }).join("");
      d.innerHTML = `<span class="no">${String(i + 1).padStart(2, "0")}</span><h3>${esc(f.baslik)}</h3>
        <div class="etk">${f.grup ? `<span class="k">${esc(f.grup)}</span>` : ""}${(f.etiket || []).map(e => `<span>${esc(e)}</span>`).join("")}</div>
        ${f.neden ? `<p>${esc(f.neden)}</p>` : ""}${f.kavram ? `<p class="kavram">${esc(f.kavram)}</p>` : ""}
        <div class="ornek">${ornek}</div>`;
      d.querySelectorAll("a[data-id]").forEach(x => x.onclick = e => { e.preventDefault(); cekmeceAc(R.kanallar.find(c => c.id === x.dataset.id)); });
      g.appendChild(d);
    });
    a.appendChild(g);
  }

  // ---------------------------------------------------------------- çekmece
  function neden(c) {
    const p = [];
    if (c.vsay != null && c.vsay < 6) p.push(`DİKKAT: kanalda yalnız ${c.vsay} video var — tek viral videoyla yükselmiş olabilir, tekrarlanabilir model değil`);
    if (c.oran >= 1) p.push(`videoları abone sayısının ${c.oran.toFixed(1).replace(".", ",")} katı izleniyor — algoritma dışarıya itiyor`);
    else if (c.oran >= 0.3) p.push(`medyan video abonelerin %${Math.round(c.oran * 100)}'ine ulaşıyor`);
    if (c.yas != null && c.yas <= 365) p.push(`kanal ${yasYazi(c.yas)} önce açılmış`);
    if (c.pt) p.push("ilk yılında hızla büyüyor");
    if (c.eskime >= 1.2 && c.bicim !== "shorts") p.push(`eski videoları yenilerden ${c.eskime.toFixed(1).replace(".", ",")}× fazla izleniyor (evergreen)`);
    if (c.ort_sure >= 3600 && c.bicim !== "shorts") p.push(`ortalama video ${sureYazi(c.ort_sure)} — uzun izlenme süresi`);
    if (c.haftalik && c.haftalik <= 1 && (c.m_uzun || 0) > 50000) p.push(`haftada ${c.haftalik} video ile yüksek izlenme — az üretimle verim`);
    if (c.buyume) p.push(`takipte günde ${sayi(c.buyume)} abone kazanıyor`);
    if (c.toplam && c.vsay && c.vsay <= 60 && c.toplam / c.vsay > 500000) p.push(`sadece ${c.vsay} videoyla video başına ${sayi(c.toplam / c.vsay)} izlenme`);
    return p.length ? p.join("; ") + "." : "Kategori aramalarında öne çıkan kanal.";
  }

  function cekmeceAc(c) {
    if (!c) return;
    const ic = $("#cekmeceIc");
    const url = c.h ? `https://www.youtube.com/${c.h}` : `https://www.youtube.com/channel/${c.id}`;
    const katlar = Object.keys(c.kat || {}).map(k => katAd[k]).filter(Boolean).join(", ");
    const favMi = durum.fav.has(c.id);
    ic.innerHTML = `
      <div class="c-banner" style="background-image:url('${esc(c.bn || thumb(kapakVid(c)?.id, "maxresdefault"))}')"></div>
      <div class="c-bas"><img src="${esc(c.av || "")}" alt=""><div><h2>${esc(c.ad)}</h2><div class="h">${esc(c.h || c.id)} · ${esc(katlar)}</div></div></div>
      <div class="c-dugme"><a class="dolu" href="${url}" target="_blank" rel="noopener">KANALI AÇ ↗</a>
        <a href="${url}/videos?view=0&sort=p" target="_blank" rel="noopener">EN POPÜLER</a>
        ${c.n_kisa ? `<a href="${url}/shorts" target="_blank" rel="noopener">SHORTS</a>` : ""}
        <button id="favDugme" class="${favMi ? "fav-aktif" : ""}">${favMi ? "★ FAVORİDE" : "☆ FAVORİ"}</button></div>
      <div class="c-puan">
        <div><small>POTANSİYEL</small><b>${c.p}</b><span class="cubuk"><i style="width:${c.p}%"></i></span></div>
        <div><small>PATLAMA</small><b>${c.x}</b><span class="cubuk"><i style="width:${c.x}%"></i></span></div>
        <div><small>YATIRIM (EVERGREEN)</small><b>${c.e}</b><span class="cubuk"><i style="width:${c.e}%"></i></span></div></div>
      <div class="c-neden">${esc(neden(c))}</div>
      <div class="c-tablo">
        <div><small>ABONE</small><span>${sayi(c.abone)}</span></div>
        <div><small>KURULUŞ</small><span>${c.kurulus || "—"}</span></div>
        <div><small>YAŞ</small><span>${yasYazi(c.yas)}</span></div>
        <div><small>MEDYAN UZUN İZL.</small><span>${sayi(c.m_uzun)}</span></div>
        <div><small>MEDYAN SHORTS İZL.</small><span>${sayi(c.m_kisa)}</span></div>
        <div><small>İZLENME / ABONE</small><span>${(c.oran || 0).toFixed(2).replace(".", ",")}</span></div>
        <div><small>HAFTALIK YÜKLEME</small><span>${c.haftalik ?? "—"}</span></div>
        <div><small>ORT. UZUN SÜRE</small><span>${sureYazi(c.ort_sure)}</span></div>
        <div><small>SON YÜKLEME</small><span>${c.son_yukleme != null ? Math.round(c.son_yukleme) + " gün önce" : "—"}</span></div>
        <div><small>ESKİME ORANI</small><span>${(c.eskime || 0).toFixed(2).replace(".", ",")}</span></div>
        <div><small>BİÇİM</small><span>${c.bicim === "shorts" ? "Shorts" : c.bicim === "karisik" ? "Karışık" : "Uzun"}</span></div>
        <div><small>DİL (TAHMİN)</small><span>${DIL[c.dil] || c.dil}</span></div>
        <div><small>TOPLAM İZLENME</small><span>${sayi(c.toplam)}</span></div>
        <div><small>VİDEO SAYISI</small><span>${c.vsay ?? "—"}</span></div>
        <div><small>İZLENME / VİDEO</small><span>${c.toplam && c.vsay ? sayi(c.toplam / c.vsay) : "—"}</span></div>
        <div><small>ÜLKE</small><span>${esc(c.ulke || "—")}</span></div>
        <div><small>GÜNLÜK İZLENME</small><span>${c.gunluk_izl != null ? sayi(c.gunluk_izl) : sayi(c.hiz) + "*"}</span></div>
        <div><small>GÜNLÜK ABONE</small><span>${c.buyume != null ? sayi(c.buyume) : "takipte"}</span></div>
      </div>
      ${c.ac ? `<div class="c-ac">${esc(c.ac)}</div>` : ""}
      <div class="c-bolum">EN ÇOK İZLENENLER (ÖRNEKLEM)</div>
      <div class="c-videolar">${(c.vid || []).map(v => `
        <a href="https://www.youtube.com/${v.sh ? "shorts/" : "watch?v="}${esc(v.id)}" target="_blank" rel="noopener">
          <div class="th"><img loading="lazy" src="${thumb(v.id, "mqdefault")}" alt="">${v.s ? `<span class="sure">${sure(v.s)}</span>` : ""}${v.sh ? '<span class="sh">SHORTS</span>' : ""}</div>
          <p>${esc(v.b)}</p><small>${sayi(v.v)} izlenme</small></a>`).join("")}</div>`;
    $("#favDugme").onclick = () => {
      durum.fav.has(c.id) ? durum.fav.delete(c.id) : durum.fav.add(c.id); favKaydet(); cekmeceAc(c);
      if (durum.gorunum === "raf") { const i = durum.liste.indexOf(c); if (i >= 0 && rafOgeleri[i]?.classList.contains("sirt")) rafOgeleri[i].classList.toggle("fav", durum.fav.has(c.id)); }
    };
    $("#cekmece").classList.add("acik"); $("#perde").classList.add("acik"); $("#cekmece").setAttribute("aria-hidden", "false");
    $("#cekmece").scrollTop = 0;
  }
  const cekmeceKapat = () => { $("#cekmece").classList.remove("acik"); $("#perde").classList.remove("acik"); $("#cekmece").setAttribute("aria-hidden", "true"); };

  // ---------------------------------------------------------------- genel
  function gorunumAyarla() {
    const g = durum.gorunum;
    $("#rafAlan").hidden = g !== "raf"; $("#baslikAlan").hidden = g !== "raf";
    $("#listeAlan").hidden = g !== "liste"; $("#fikirAlan").hidden = g !== "fikir"; $("#viralAlan").hidden = g !== "viral";
    $("#katFiltre").hidden = g === "viral" || !$("#katFiltre").children.length;
    $("#gorunumBtn").textContent = g === "liste" ? "RAF" : "LİSTE";
    $("#gorunumBtn").classList.toggle("aktif", g === "liste");
    $("#fikirBtn").classList.toggle("aktif", g === "fikir");
    $("#grupFiltre").style.display = $("#arac").style.display = g === "fikir" ? "none" : "";
    $("#katFiltre").style.display = g === "fikir" ? "none" : "";
  }
  function yenile() {
    durum.liste = filtrele(); durum.listeSinir = 50;
    if (durum.secili >= durum.liste.length) durum.secili = 0;
    grupCiz(); gorunumAyarla();
    if (durum.gorunum === "raf") { rafCiz(); baslikCiz(); }
    else if (durum.gorunum === "liste") listeCiz();
    else if (durum.gorunum === "viral") { viralCiz(); hashYaz(); return; }
    else fikirCiz();
    $("#sayac").textContent = durum.liste.length ? `${durum.secili + 1} / ${durum.liste.length}` : "0 / 0";
    hashYaz();
  }

  // olaylar
  $("#geri").onclick = () => sec(durum.secili - 1);
  $("#ileri").onclick = () => sec(durum.secili + 1);
  $("#gorunumBtn").onclick = () => { durum.gorunum = durum.gorunum === "liste" ? "raf" : "liste"; yenile(); };
  $("#fikirBtn").onclick = () => { durum.gorunum = durum.gorunum === "fikir" ? "raf" : "fikir"; yenile(); };
  $("#favBtn").onclick = () => { durum.grup = durum.grup === "fav" ? "tumu" : "fav"; durum.kat = null; durum.secili = 0; if (durum.gorunum === "fikir") durum.gorunum = "raf"; yenile(); };
  $("#logo").onclick = () => { Object.assign(durum, { grup: "tumu", kat: null, bicim: "hepsi", sira: "p", boy: "hepsi", dil: "hepsi", ara: "", gorunum: "raf", secili: 0 }); $("#ara").value = ""; yenile(); };
  $("#kapat").onclick = cekmeceKapat; $("#perde").onclick = cekmeceKapat;
  $("#yardimBtn").onclick = e => { e.preventDefault(); $("#yardim").hidden = false; };
  $("#yardimKapat").onclick = () => $("#yardim").hidden = true;
  $("#yardim").onclick = e => { if (e.target.id === "yardim") $("#yardim").hidden = true; };
  let araZ; $("#ara").oninput = e => { clearTimeout(araZ); araZ = setTimeout(() => { durum.ara = e.target.value.trim(); durum.secili = 0; yenile(); }, 220); };

  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") { if (e.key === "Escape") e.target.blur(); return; }
    if (e.key === "Escape") { cekmeceKapat(); $("#yardim").hidden = true; }
    else if (e.key === "ArrowRight" && durum.gorunum === "raf") sec(durum.secili + 1);
    else if (e.key === "ArrowLeft" && durum.gorunum === "raf") sec(durum.secili - 1);
    else if (e.key === "Enter" && durum.gorunum === "raf") cekmeceAc(durum.liste[durum.secili]);
    else if (e.key === "/") { e.preventDefault(); $("#ara").focus(); }
    else if (e.key.toLowerCase() === "l") $("#gorunumBtn").click();
    else if (e.key.toLowerCase() === "f") $("#fikirBtn").click();
  });
  // tekerlek / dokunmatik kaydırma
  let tekerKilit = 0, tekerBirikim = 0;
  $("#rafAlan").addEventListener("wheel", e => {
    e.preventDefault();
    tekerBirikim += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    const simdi = performance.now();
    if (Math.abs(tekerBirikim) > 40 && simdi - tekerKilit > 120) { sec(durum.secili + Math.sign(tekerBirikim)); tekerBirikim = 0; tekerKilit = simdi; }
  }, { passive: false });
  let dokX = null;
  $("#rafAlan").addEventListener("pointerdown", e => { dokX = e.clientX; });
  $("#rafAlan").addEventListener("pointerup", e => {
    if (dokX == null) return; const d = e.clientX - dokX; dokX = null;
    if (Math.abs(d) > 40) sec(durum.secili - Math.round(d / 60));
  });
  window.addEventListener("resize", () => ortala(true));

  // başlangıç
  $("#guncelBilgi").innerHTML = `GÜNCEL ${esc(R.guncel)}<br>${R.kanallar.length.toLocaleString("tr")} KANAL · ${(R.toplam_taranan || 0).toLocaleString("tr")} TARANDI`;
  favKaydet();
  const hk = hashOku(); $("#ara").value = durum.ara;
  durum.liste = filtrele();
  if (hk) { const i = durum.liste.findIndex(c => c.id === hk); if (i >= 0) durum.secili = i; }
  yenile();
  if (document.fonts) document.fonts.ready.then(() => ortala(true));
})();
