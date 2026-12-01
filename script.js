/* Göçük Sihirbazı — saf JavaScript etkileşimleri */
(function () {
  var D = window.GOCUK, $ = function (s, r) { return (r || document).querySelector(s); },
    $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function setVariant(btn, active) { btn.className = active ? D.btnActive : D.btnOutline; }

  /* Header scroll gölgesi */
  var header = $(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Mobil menü */
  var toggle = $(".mobile-menu-toggle"), mobileNav = null;
  var menuIcon = toggle ? toggle.innerHTML : "";
  var closeIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  if (toggle) toggle.addEventListener("click", function () {
    if (mobileNav) { mobileNav.remove(); mobileNav = null; toggle.innerHTML = menuIcon;
      toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Menüyü aç"); return; }
    mobileNav = document.createElement("nav"); mobileNav.className = "mobile-nav"; mobileNav.setAttribute("aria-label", "Mobil menü");
    [["index.html","Anasayfa"],["hizmetler.html","Hizmetler"],["galeri.html","Öncesi–Sonrası"],["egitim.html","Eğitim"],["hakkimizda.html","Hakkımızda"],["sss.html","SSS"],["iletisim.html","İletişim"]]
      .forEach(function (n) { var a = document.createElement("a"); a.href = n[0]; a.textContent = n[1]; mobileNav.appendChild(a); });
    var tel = document.createElement("a"); tel.href = "tel:+905308711185"; tel.textContent = "0530 871 11 85"; mobileNav.appendChild(tel);
    var wa = document.createElement("a"); wa.href = "https://wa.me/905308711185?text=Merhaba%2C%20arac%C4%B1m%C4%B1n%20%C5%9Fu%20b%C3%B6lgesinde%20g%C3%B6%C3%A7%C3%BCk%20var%2C%20fiyat%20alabilir%20miyim%3F"; wa.target = "_blank"; wa.rel = "noopener noreferrer"; wa.textContent = "WhatsApp'tan Fotoğraf Gönder"; mobileNav.appendChild(wa);
    header.appendChild(mobileNav); toggle.innerHTML = closeIcon;
    toggle.setAttribute("aria-expanded", "true"); toggle.setAttribute("aria-label", "Menüyü kapat");
  });

  /* Çerez bandı */
  var KEY = "gocuk-cookie-choice-v2";

  /* Google Haritalar yalnızca izinle yüklenir */
  var maps = $$("iframe.map-frame[data-src]");
  function loadMap(f) {
    f.src = f.getAttribute("data-src"); f.hidden = false;
    var box = f.previousElementSibling;
    if (box && box.classList.contains("map-consent")) box.hidden = true;
  }
  function applyMaps(choice) {
    maps.forEach(function (f) {
      if (choice === "all") return loadMap(f);
      f.removeAttribute("src"); f.hidden = true; f.previousElementSibling.hidden = false;
    });
  }
  maps.forEach(function (f) {
    var box = document.createElement("div"); box.className = "map-consent";
    box.innerHTML = '<p>Harita Google tarafından sunulur. Yüklenince Google çerez kullanabilir ve IP adresinizi işleyebilir. <a href="cerez-politikasi.html">Çerez Politikası</a></p><button type="button">Haritayı göster</button>';
    $("button", box).addEventListener("click", function () { loadMap(f); });
    f.before(box); f.hidden = true;
  });
  try { if (localStorage.getItem(KEY) === "all") applyMaps("all"); } catch (e) {}
  function showCookie() {
    if ($(".cookie-banner")) return;
    var s = document.createElement("section"); s.className = "cookie-banner"; s.setAttribute("aria-label", "Çerez tercihleri");
    s.innerHTML = '<h2>Gizliliğiniz önemli.</h2><p>Reklam veya analiz çerezi kullanmıyoruz. Google Haritalar yalnızca izin verirseniz yüklenir. Seçiminiz bu cihazda saklanır. <a href="cerez-politikasi.html">Çerez Politikası</a></p><div class="cookie-actions"><button data-c="all">Haritaya izin ver</button><button data-c="necessary">Yalnızca gerekli</button></div>';
    var b = $$("button", s); setVariant(b[0], false); setVariant(b[1], false);
    b.forEach(function (x) { x.addEventListener("click", function () { try { localStorage.setItem(KEY, x.dataset.c); } catch (e) {} applyMaps(x.dataset.c); s.remove(); }); });
    document.body.appendChild(s);
  }
  try { if (!localStorage.getItem(KEY)) showCookie(); } catch (e) { showCookie(); }
  $$(".footer-legal button").forEach(function (b) { if (/çerez/i.test(b.textContent)) b.addEventListener("click", showCookie); });

  /* Öncesi–sonrası kaydırıcı */
  function bindComparison(c) {
    var r = $("input[type=range]", c); if (!r) return;
    r.addEventListener("input", function () { c.style.setProperty("--position", r.value + "%"); });
  }
  $$(".comparison").forEach(bindComparison);

  /* Anasayfa galeri sekmeleri */
  var feature = $(".gallery-feature");
  if (feature) $$(".gallery-tabs button", feature).forEach(function (btn, i, all) {
    btn.addEventListener("click", function () {
      var g = D.gallery[i], c = $(".comparison", feature), imgs = $$("img", c);
      imgs[0].src = g.after; imgs[0].alt = g.title + ", onarım sonrası";
      imgs[1].src = g.before; imgs[1].alt = g.title + ", onarım öncesi";
      var r = $("input", c); r.value = 50; c.style.setProperty("--position", "50%");
      var t = $(".gallery-copy .text-xs", feature); if (t) t.lastChild.textContent = g.title;
      all.forEach(function (b, j) { b.classList.toggle("active", j === i); });
    });
  });

  /* Atölye fotoğraf filtreleri */
  var ws = $(".workshop-block");
  if (ws) { var wb = $$(".gallery-tabs button", ws);
    wb.forEach(function (btn) { btn.addEventListener("click", function () {
      var cat = btn.textContent.trim();
      $$(".workshop-grid figure", ws).forEach(function (f) {
        f.style.display = cat === "Tümü" || $("figcaption", f).textContent.trim() === cat ? "" : "none"; });
      wb.forEach(function (b) { setVariant(b, b === btn); });
    }); });
  }

  /* Galeri sayfası: büyüt + "Daha fazla göster" */
  var grid = $(".gallery-grid");
  if (grid) {
    var arts = $$("article", grid), more = $(".gallery-more"), units = 0, STEP = 9, limit = STEP;
    /* Geniş kart 2, dikey kart 1 yer kaplar: her adım 3 tam satır (yaklaşık 8 görsel) açar */
    var ends = arts.map(function (a) { units += a.classList.contains("wide") ? 2 : 1; return units; });
    function reveal() {
      var n = 0;
      arts.forEach(function (a, i) { a.hidden = ends[i] > limit; if (!a.hidden) n++; });
      $(".gallery-count", more).textContent = n + " / " + arts.length + " uygulama";
      $("button", more).hidden = n === arts.length;
    }
    if (more) {
      more.hidden = false; reveal();
      $("button", more).addEventListener("click", function () { limit += STEP; reveal(); });
    }
    arts.forEach(function (a) {
      var btn = $(".gallery-meta button", a); if (!btn) return;
      btn.addEventListener("click", function () {
        var box = document.createElement("div"); box.className = "lightbox";
        box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Büyük görüntü");
        var close = document.createElement("button"); close.className = "lightbox-close";
        close.setAttribute("aria-label", "Büyük görüntüyü kapat"); close.innerHTML = closeIcon;
        var content = document.createElement("div"); content.className = "lightbox-content";
        var cmp = $(".comparison", a).cloneNode(true); if (a.classList.contains("wide")) cmp.classList.add("is-wide");
        content.appendChild(cmp); bindComparison(cmp);
        box.appendChild(close); box.appendChild(content); document.body.appendChild(box);
        var prev = document.body.style.overflow; document.body.style.overflow = "hidden"; close.focus();
        function shut() { box.remove(); document.body.style.overflow = prev; document.removeEventListener("keydown", key); btn.focus(); }
        function key(e) { if (e.key === "Escape") shut(); }
        document.addEventListener("keydown", key);
        close.addEventListener("click", shut);
        box.addEventListener("click", function (e) { if (e.target === box || e.target === content) shut(); });
      });
    });
  }

  /* Atölye videosu: tuşsuz, sessiz, sonsuz döngü. Tarayıcı otomatik oynatmayı engellerse ilk dokunuşta başlar */
  var vid = $(".work-video");
  if (vid) {
    var playVid = function () { if (vid.paused) { vid.muted = true; var p = vid.play(); if (p) p.catch(function () {}); } };
    playVid();
    vid.addEventListener("pause", function () { if (!document.hidden) setTimeout(playVid, 200); });
    ["touchstart", "click", "scroll"].forEach(function (ev) { window.addEventListener(ev, playVid, { passive: true }); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) playVid(); });
  }

  /* Hizmet sayfası fotoğrafları: dokununca büyür */
  $$(".photo-item").forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      var box = document.createElement("div"); box.className = "lightbox";
      box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Büyük görüntü");
      var close = document.createElement("button"); close.className = "lightbox-close";
      close.setAttribute("aria-label", "Büyük görüntüyü kapat"); close.innerHTML = closeIcon;
      var img = document.createElement("img"); img.className = "lightbox-photo"; img.src = item.href; img.alt = $("img", item).alt;
      box.appendChild(close); box.appendChild(img); document.body.appendChild(box);
      var prev = document.body.style.overflow; document.body.style.overflow = "hidden"; close.focus();
      function shut() { box.remove(); document.body.style.overflow = prev; document.removeEventListener("keydown", key); item.focus(); }
      function key(ev) { if (ev.key === "Escape") shut(); }
      document.addEventListener("keydown", key);
      close.addEventListener("click", shut);
      box.addEventListener("click", function (ev) { if (ev.target === box) shut(); });
    });
  });

  /* Ana sayfa "Bu göçükler sonra ne oldu?": her kart kendi aracının öncesi/sonrası karşılaştırmasını açar */
  $$(".teaser[data-after]").forEach(function (t) {
    t.addEventListener("click", function (e) {
      e.preventDefault();
      var box = document.createElement("div"); box.className = "lightbox";
      box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", t.dataset.label);
      var close = document.createElement("button"); close.className = "lightbox-close";
      close.setAttribute("aria-label", "Büyük görüntüyü kapat"); close.innerHTML = closeIcon;
      var content = document.createElement("div"); content.className = "lightbox-content";
      var cmp = document.createElement("div"); cmp.className = "comparison is-wide"; cmp.style.setProperty("--position", "50%");
      cmp.innerHTML = '<img src="' + t.dataset.after + '" alt="' + t.dataset.label + ', onarım sonrası">' +
        '<div class="comparison-before"><img src="' + t.dataset.before + '" alt="' + t.dataset.label + ', onarım öncesi"></div>' +
        '<span class="comparison-tag before">ÖNCESİ</span><span class="comparison-tag after">SONRASI</span>' +
        '<div class="comparison-handle"><span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 7-5 5 5 5"></path><path d="m15 7 5 5-5 5"></path></svg></span></div>' +
        '<input type="range" min="0" max="100" value="50" aria-label="' + t.dataset.label + ' karşılaştırma oranı">';
      content.appendChild(cmp); bindComparison(cmp);
      var more = document.createElement("a"); more.href = "galeri.html"; more.className = "lightbox-more"; more.textContent = "Tüm uygulamaları gör →";
      content.appendChild(more);
      box.appendChild(close); box.appendChild(content); document.body.appendChild(box);
      var prev = document.body.style.overflow; document.body.style.overflow = "hidden"; close.focus();
      function shut() { box.remove(); document.body.style.overflow = prev; document.removeEventListener("keydown", key); t.focus(); }
      function key(ev) { if (ev.key === "Escape") shut(); }
      document.addEventListener("keydown", key);
      close.addEventListener("click", shut);
      box.addEventListener("click", function (ev) { if (ev.target === box || ev.target === content) shut(); });
    });
  });

  /* WhatsApp formu */
  $$("form.form-grid").forEach(function (form) {
    var training = !form.querySelector("[name=car]"), files = [];
    var submitWrap = $("button[type=submit]", form).parentNode;
    function setError(msg) {
      var e = $(".form-error", form);
      if (!msg) { if (e) e.remove(); return; }
      if (!e) { e = document.createElement("p"); e.className = "form-error form-full"; e.setAttribute("role", "alert"); submitWrap.before(e); }
      e.textContent = msg;
    }
    var fileInput = $("input[type=file]", form);
    if (fileInput) fileInput.addEventListener("change", function () {
      var chosen = Array.prototype.slice.call(fileInput.files || []);
      var note = $(".file-count", form); if (note) note.remove();
      var bad = chosen.length > 6 || chosen.some(function (f) { return f.size > 10485760 || ["image/jpeg","image/png","image/webp"].indexOf(f.type) < 0; });
      if (bad) { setError("En fazla 6 adet JPEG, PNG veya WebP fotoğraf seçin; her biri 10 MB sınırında olmalıdır."); fileInput.value = ""; files = []; return; }
      setError(""); files = chosen;
      if (files.length) { var s = document.createElement("span"); s.className = "form-notice file-count";
        s.textContent = files.length + " fotoğraf seçildi. Gönderirken WhatsApp’ta yeniden ekleyin."; fileInput.after(s); }
    });
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault(); setError("");
      var v = function (n) { var el = form.elements[n]; return el ? String(el.value).trim() : ""; };
      var name = v("name"), phone = v("phone"), car = v("car"), damage = v("damage"), msg = v("message");
      if (v("website")) return setError("Başvuru gönderilemedi.");
      if (name.length < 2 || name.length > 100) return setError("Adınızı girin.");
      if (!/^[+\d\s()-]{10,20}$/.test(phone)) return setError("Geçerli bir telefon numarası girin.");
      if (!form.elements.consent.checked) return setError("Devam etmek için KVKK Aydınlatma Metni’ni okuduğunuzu işaretleyin.");
      var text = (training ? "Merhaba, PDR eğitimi hakkında bilgi almak istiyorum." : "Merhaba, aracım için hasar değerlendirmesi ve fiyat bilgisi almak istiyorum.") +
        "\nAd: " + name + "\nTelefon: " + phone + (car ? "\nAraç: " + car : "") + (damage ? "\nHasar: " + damage : "") + (msg ? "\nMesaj: " + msg : "");
      var url = "https://wa.me/" + D.wa + "?text=" + encodeURIComponent(text);
      var old = $(".form-result", form); if (old) old.remove();
      var r = document.createElement("div"); r.className = "form-result form-full"; r.setAttribute("role", "status");
      r.innerHTML = "<strong>Mesajınız hazır; henüz gönderilmedi.</strong><p>WhatsApp’ı açın ve mesajı işletmeye gönderin." +
        (files.length ? " Seçtiğiniz fotoğrafları WhatsApp’ta eklemeyi unutmayın." : "") + '</p><a target="_blank" rel="noopener noreferrer">WhatsApp’ta Aç</a>';
      var a = $("a", r); a.href = url; a.className = D.btnActive.replace(/h-8 rounded-md px-3 text-xs/, "h-10 rounded-md px-4") + " mt-3";
      form.appendChild(r);
    });
  });
})();
