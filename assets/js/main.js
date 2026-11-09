/* Theme toggle, EN/TR language toggle and mobile menu. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
    return null;
  }

  var TR = {
    docTitle: 'Yiğit Can Girgin, Python Backend Geliştirici (FastAPI, Django)',
    docDesc: 'Yiğit Can Girgin, Türkiye’de (GMT+3) FastAPI, Django ve PostgreSQL ile temiz ve test edilmiş REST API’ler geliştiren bir Python backend geliştiricisi. Uzaktan freelance projelere açık.',
    skip: 'İçeriğe geç',
    brandLabel: 'Yiğit Can Girgin, sayfanın başına dön',
    navLabel: 'Ana menü',
    navWork: 'Projeler',
    navExperience: 'Deneyim',
    navSkills: 'Yetenekler',
    navAbout: 'Hakkımda',
    navContact: 'İletişim',
    langLabel: 'Dil',
    menuLabel: 'Menüyü aç',
    menuClose: 'Menüyü kapat',
    themeDark: 'Koyu temaya geç',
    themeLight: 'Açık temaya geç',
    badge: 'Freelance projelere açığım',
    role: 'Python backend geliştirici',
    pitch: 'Temiz ve test edilmiş Python backend’leri geliştiriyor ve düzeltiyorum: FastAPI ve Django ile REST API’ler, kimlik doğrulama, veritabanı tasarımı, migration’lar, Docker ve canlıya alma. PyTorch ile uygulamalı makine öğrenmesi ve bilgisayarlı görü projeleri de yapıyorum.',
    ctaUpwork: 'Upwork’te birlikte çalışalım',
    ctaGithub: 'GitHub profilim',
    linkedinLabel: 'LinkedIn profili',
    heroMeta: 'Türkiye’de yaşıyorum (GMT+3), uzaktan çalışıyorum.',
    portraitAlt: 'Gözlüklü Yiğit Can Girgin’in portresi, arkasında şehir manzarası',
    exchangeLabel: 'API yanıtı biçiminde profil özeti',
    exStatus: 'müsait',
    exFocus: 'Python backend',
    workTitle: 'Öne çıkan projeler',
    workLede: 'Üretim alışkanlıklarıyla geliştirdiğim iki proje: tip tanımlı kod, testler ve her push’ta CI.',
    techLabel: 'Teknolojiler',
    iuSub: 'İş başvurusu takip REST API’si',
    iu1: 'PUT ve PATCH dahil tam CRUD, filtreleme, sayfalama ve bir istatistik endpoint’i.',
    iu2: 'Kullanıcı bazında sıkı veri izolasyonu: başka kullanıcıların kayıtları 403 yerine 404 döner, böylece varlıkları bile açığa çıkmaz.',
    iu3: 'Sürümlenmiş Alembic migration’ları ve yalnızca sorunsuz senaryoyu değil, hata durumlarını da kapsayan testler.',
    iu4: 'API’nin üzerinde, açık ve koyu modu olan, sade JavaScript ile yazılmış küçük bir panel.',
    iuVideo: '90 saniyelik bir demo videosu API’yi ve paneli adım adım gösteriyor.',
    viewCode: 'Kodu incele',
    dgSub: 'GAN ile veri artırımı kullanarak cilt lezyonu sınıflandırma',
    dgContext: 'Lisans bitirme tezi (2024); 2026’da test edilmiş bir Python paketi olarak yeniden yazıldı.',
    dg1: 'Koşullu bir DCGAN, HAM10000’deki yedi lezyon türünden az örneği olan sınıflar için sentetik görüntüler üretiyor.',
    dg2: 'VGG16, GoogLeNet ve ResNet50 ile transfer öğrenme; CNN öznitelikleri üzerinde Random Forest, KNN ve karar ağacı.',
    dg3: 'Veri sızıntısını önlemek için lezyon düzeyinde eğitim/test ayrımı; sentetik görüntüler yalnızca eğitimde kullanılıyor.',
    dg4: 'CLI pipeline, pytest test paketi, GitHub Actions CI ve tek tıkla çalışan bir Google Colab not defteri.',
    dgNote: 'Araştırma projesidir, tıbbi cihaz değildir.',
    otherTitle: 'Önceki projeler',
    ftAlt: 'Algılanan yüzün etrafında yeşil bir çerçeve ve merkezinde kırmızı bir nokta bulunan web kamerası görüntüsü',
    ftTitle: 'Gerçek zamanlı yüz algılama ve kamera takibi',
    ftDesc: 'Bir servo motor, algılanan yüzü kadrajda tutmak için kamerayı döndürüyor.',
    gdTitle: 'Random Forest ile gerçek zamanlı cinsiyet tespiti',
    gdDesc: 'Kaggle yüz veri setiyle eğitilmiş, kamera görüntüsünden canlı tahmin yapan bir Random Forest modeli.',
    ytTitle: 'YouTube dönüştürücü',
    ytDesc: 'Video bağlantısını yapıştırın, MP3 ya da MP4 olarak indirin.',
    vaTitle: 'Sesli asistan',
    vaDesc: 'Tarayıcıda görevleri yerine getiren Selenium botlarını yöneten sesli komutlar.',
    expTitle: 'Deneyim',
    d2023: 'Ağu–Eyl 2023',
    d2022: 'Ağu–Eyl 2022',
    intern: 'Yazılım mühendisliği stajyeri',
    kegmGloss: '',
    kegmDesc: 'Bir departmandaki personel, yönetici ve stajyer kayıtlarını yönetmek için manuel takibin yerini alan bir CRUD veritabanı uygulaması geliştirdim.',
    epsilonGloss: 'Banvit için yürütülen proje',
    epsilonDesc: 'Banvit’in lojistik departmanı için ürünlerin üretim bantlarındaki konumunu, tahmini yükleme süresini ve canlı konum bilgisini gösteren bir web uygulaması geliştirdim.',
    eduTitle: 'Eğitim',
    degree: 'Yazılım Mühendisliği, lisans',
    uni: 'Bandırma Onyedi Eylül Üniversitesi, 2020–2024',
    thesis: 'Tez: “Dermatological Image Synthesis via GANs”, danışman: Dr. Buket Toptaş.',
    certTitle: 'Sertifika',
    certDate: 'Haziran 2023',
    skillsTitle: 'Yetenekler',
    skRest: 'REST API tasarımı',
    skJwt: 'JWT kimlik doğrulama',
    skDataTitle: 'Veri ve DevOps',
    skLinux: 'Temel Linux',
    skMlTitle: 'Makine öğrenmesi ve otomasyon',
    skScraping: 'Web scraping',
    howTitle: 'Nasıl çalışırım',
    how1t: 'Önce kapsam',
    how1: 'Bir şeye dokunmadan önce mevcut kodu ve gereksinimleri okur, kapsamı yazılı olarak netleştiririm.',
    how2t: 'Günlük bilgilendirme',
    how2: 'Kısa günlük ilerleme notları paylaşır, bir engelle karşılaştığımda bunu hemen bildiririm.',
    how3t: 'Yapay zekâ destekli, insan kontrollü',
    how3: 'Daha hızlı ilerlemek için Claude gibi yapay zekâ araçlarını kullanırım; teslim etmeden önce her satırı inceler ve anlarım.',
    how4t: 'Kolay devredilebilir',
    how4: 'Bir sonraki geliştiricinin bana ihtiyaç duymadan devralabileceği temiz, belgelenmiş ve test edilmiş kod.',
    aboutTitle: 'Hakkımda',
    about1: 'Ben Yiğit Can, junior bir backend geliştiriciyim. 2002’de Manisa’nın Salihli ilçesinde doğdum ve Bandırma Onyedi Eylül Üniversitesi’nde yazılım mühendisliği okudum.',
    about2: 'Tezim beni derin öğrenmeye yönlendirdi; ama en çok keyif aldığım şey, bir ürünün kimsenin görmediği kısmı: iyi tasarlanmış bir API, sağlam bir veritabanı şeması ve hatayı kullanıcıdan önce yakalayan testler.',
    langTitle: 'Diller',
    lTr: 'Türkçe',
    lNative: 'Ana dil',
    lEn: 'İngilizce',
    lConv: 'Günlük konuşma düzeyinde',
    lDe: 'Almanca',
    lBasic: 'Başlangıç düzeyinde',
    contactTitle: 'Python backend’inizi birlikte kuralım ya da düzeltelim.',
    contactLede: 'Proje ayrıntılarını Upwork üzerinden gönderin ya da LinkedIn’den ulaşın.',
    built: 'Sade HTML, CSS ve JavaScript ile yapıldı'
  };

  /* English strings come from the markup itself, captured once. */
  var EN = {
    docTitle: document.title,
    menuClose: 'Close menu',
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme'
  };
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) EN.docDesc = metaDesc.getAttribute('content');

  var textNodes = document.querySelectorAll('[data-i18n]');
  var attrNodes = document.querySelectorAll('[data-i18n-attr]');

  function attrPairs(el) {
    return el.getAttribute('data-i18n-attr').split(';').map(function (p) {
      var i = p.indexOf(':');
      return [p.slice(0, i).trim(), p.slice(i + 1).trim()];
    });
  }

  Array.prototype.forEach.call(textNodes, function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in EN)) EN[k] = el.textContent;
  });
  Array.prototype.forEach.call(attrNodes, function (el) {
    attrPairs(el).forEach(function (pair) {
      if (!(pair[1] in EN)) EN[pair[1]] = el.getAttribute(pair[0]);
    });
  });

  var lang = 'en';
  function t(key) {
    var dict = lang === 'tr' ? TR : EN;
    return dict[key] != null ? dict[key] : EN[key];
  }

  function setLang(next) {
    lang = next === 'tr' ? 'tr' : 'en';
    root.setAttribute('lang', lang);
    Array.prototype.forEach.call(textNodes, function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(attrNodes, function (el) {
      attrPairs(el).forEach(function (pair) { el.setAttribute(pair[0], t(pair[1])); });
    });
    document.title = t('docTitle');
    if (metaDesc) metaDesc.setAttribute('content', t('docDesc'));
    Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });
    syncThemeLabel();
    syncMenuLabel();
  }

  /* Theme */
  var themeBtn = document.querySelector('.theme-toggle');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isDark() {
    var forced = root.getAttribute('data-theme');
    if (forced) return forced === 'dark';
    return !!(mq && mq.matches);
  }
  function syncThemeLabel() {
    var dark = isDark();
    root.classList.toggle('is-dark', dark);
    if (themeBtn) themeBtn.setAttribute('aria-label', t(dark ? 'themeLight' : 'themeDark'));
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store('theme', next);
      syncThemeLabel();
    });
  }
  if (mq) {
    var onScheme = function () { syncThemeLabel(); };
    if (mq.addEventListener) mq.addEventListener('change', onScheme);
    else if (mq.addListener) mq.addListener(onScheme);
  }

  /* Mobile menu */
  var menuBtn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  function menuOpen() { return menuBtn && menuBtn.getAttribute('aria-expanded') === 'true'; }
  function syncMenuLabel() {
    if (menuBtn) menuBtn.setAttribute('aria-label', t(menuOpen() ? 'menuClose' : 'menuLabel'));
  }
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    syncMenuLabel();
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () { setMenu(!menuOpen()); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuOpen()) { setMenu(false); menuBtn.focus(); }
    });
  }

  /* Language buttons */
  Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (b) {
    b.addEventListener('click', function () {
      var next = b.getAttribute('data-lang');
      setLang(next);
      store('lang', next);
    });
  });

  var saved = store('lang');
  setLang(saved === 'tr' ? 'tr' : 'en');
})();
