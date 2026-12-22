/* Turkish strings. English lives in index.html; keys match data-i18n attributes. */
window.I18N_TR = {
  docTitle: 'Yiğit Can Girgin, Backend Geliştirici (Python, C#)',
  docDesc: 'Yiğit Can Girgin; FastAPI, ASP.NET Core, PostgreSQL ve SQL Server ile test edilmiş REST API’ler geliştiren bir backend geliştirici. Uzaktan çalışmaya ve taşınmaya açık.',
  skip: 'İçeriğe geç',
  navLabel: 'Ana menü', navWork: 'Projeler', navExperience: 'Deneyim', navSkills: 'Yetenekler', navAbout: 'Hakkımda', navContact: 'İletişim',
  langLabel: 'Dil', menuLabel: 'Menüyü aç', menuClose: 'Menüyü kapat', themeDark: 'Koyu temaya geç', themeLight: 'Açık temaya geç',

  role: 'Backend geliştirici, Python ve C#',
  pitch: 'FastAPI ve ASP.NET Core ile, işler ters gittiğinde de doğru çalışan REST API’ler geliştiriyorum: paralel istekler, yarıda kalan işler, tekrarlanan çağrılar. Aşağı inin ve birini bozmayı deneyin.',
  ctaWork: 'Projelerimi gör',
  heroMeta: 'Backend pozisyonlarına açığım: uzaktan ya da taşınarak. Manisa’da yaşıyorum (GMT+3).',
  portraitAlt: 'Koyu renk gömlekli Yiğit Can Girgin’in portresi',

  workTitle: 'Öne çıkan projeler',
  workLede: 'Dört proje; her birinde zor bir problem ve onu nasıl çözdüğüm. Kodların tamamı açık.',
  viewCode: 'Kodu incele',

  sfSub: 'Küçük işletmeler için satın alma, stok ve fatura API’si',
  sf1: 'Beş adet kalmış bir ürüne aynı anda yirmi istek geliyor. Tam beşi başarılı olmalı ve stok hiçbir zaman sıfırın altına düşmemeli.',
  sf2: 'Tek bir koşullu UPDATE, kontrolü ve yazmayı birlikte yapıyor; CHECK kısıtı da son güvence. 138 xUnit testi CI’da gerçek bir SQL Server üzerinde çalışıyor.',
  raceSeg: 'Stok kontrolü', raceGuard: 'Korumayla', raceNaive: 'Koruma olmadan', raceRun: 'Tekrar çalıştır',
  raceQueue: '20 paralel istek', raceStock: 'Stoktaki adet', raceSql: 'Stok değişikliğinde kullanılan SQL',
  raceNote: 'Parallel_removals_never_go_negative entegrasyon testinin canlandırmasıdır, canlı bir çağrı değildir.',
  raceRunning: 'İstekler satır kilidinde sıraya giriyor…',
  raceDoneGuard: '5 istek başarılı, 15 istek reddedildi. Stok 0.',
  raceDoneNaive: '20 isteğin tamamı başarılı. Stok −15: olmayan 15 ürün satıldı.',

  iuSub: 'İlanları CV’nize göre sıralayan iş başvurusu takip uygulaması',
  iu1: 'Uyum analizi bir dil modelini çağırıyor; bu saniyeler sürüyor ve bazen başarısız oluyor. API hemen 202 dönüyor, yavaş kısmı bir Celery worker üstleniyor ve hata olursa artan aralıklarla yeniden deniyor.',
  iu2: 'Başka bir kullanıcının kaydı 403 değil 404 döner; böylece kaydın varlığı bile açığa çıkmaz. Her push’ta 360 pytest testi çalışıyor.',
  iuDemo: 'Canlı demoyu aç',
  iuNote: 'Demo ücretsiz bir sunucuda; ilk açılış yaklaşık bir dakika sürebilir.',
  iuAlt: 'İlanUyum’un en iyi eşleşmeler ekranı: örnek bir CV’ye göre 100 üzerinden 86, 40 ve 33 puan alan ilanlar ve her gereksinimin karşılığı olan CV cümlesi',
  flowLabel: 'Analiz istendiğinde olanlar', fl1: '202 döner', fl2: 'işi kuyrukta tutar', fl3: 'modeli çağırır', fl4: 'sonucu saklar',

  ktSub: 'Herkese açık takip sayfası olan kargo takip API’si',
  kt1: 'Teslim edilmiş bir kargo yeniden yola çıkamaz. Gönderi durumu bir durum makinesi: geçersiz geçişler 409 ile reddediliyor, geçerli olanlar geçmiş kaydıyla aynı transaction’da yazılıyor.',
  kt2: '2022 stajımda geliştirdiğim uygulamanın yeniden yazılmış hâli.',
  smTitle: 'Sonraki durumu seçin', smReset: 'Yeni gönderi', smLog: 'Gönderi geçmişi',
  smStart: 'Gönderi oluşturuldu. Herhangi bir durumu deneyin.', smOk: '201 Created. Durum ve geçmiş kaydı birlikte yazıldı.', smNo: '409 Conflict. {a} durumundan {b} durumuna geçilemez.', smEnd: '201 Created. Bu son durum, buradan çıkış yok.',

  dgSub: 'Cilt lezyonu sınıflandırma; 2024 bitirme tezim, 2026’da yeniden yazıldı',
  dg1: 'Veri setinde aynı lezyonun birden çok fotoğrafı var. Fotoğraf bazında ayırınca neredeyse aynı görüntüler hem eğitime hem teste düşüyor ve sonuçlar olduğundan iyi görünüyor.',
  dg2: 'Bu sızıntıyı kendi tezimde buldum ve projeyi, her lezyonu tek tarafta tutan testli bir paket olarak yeniden yazdım. GAN görüntüleri yalnızca eğitimde kullanılıyor.',
  dgNote: 'Araştırma projesidir, tıbbi cihaz değildir.',
  spSeg: 'Ayırma yöntemi', spPhoto: 'Fotoğrafa göre', spLesion: 'Lezyona göre', spTrain: 'Eğitim fotoğrafları', spTest: 'Test fotoğrafları',
  spNote: 'Her harf, üç kez fotoğraflanmış bir lezyon.',
  spLeak: 'Sızıntı: üç test fotoğrafının üçü de modelin eğitimde gördüğü lezyonlardan.', spClean: 'Temiz: hiçbir lezyon iki tarafta birden yok.',

  moreTitle: 'Diğer işler',
  gbAlt: 'Ana sayfayı ve soruları gösteren üç telefon ekranlı Günlük Bilgi kapağı',
  gbDesc: 'Her gün on soruluk Türkçe bilgi yarışması; 998 kaynaklı soru. Flutter ile Android için yazıldı, Google Play’e hazırlanıyor.',
  ftAlt: 'Algılanan yüzün etrafında yeşil çerçeve ve merkezinde kırmızı nokta bulunan kamera görüntüsü',
  ftTitle: 'Yüz takip eden kamera',
  ftDesc: 'Bir servo motor, algılanan yüzü kadrajda tutmak için kamerayı çeviriyor. C++ ve OpenCV, 2025.',

  expTitle: 'Deneyim',
  d1: 'Eyl 2026 – bugün', d2: 'Ağu 2025 – Ağu 2026', d3: 'Ağu – Eyl 2023', d4: 'Ağu – Eyl 2022',
  e1t: 'Backend geliştirici, açık kaynak projeler', e1: 'Bağımsız çalışma: yukarıdaki projeler dahil, Python ve C# ile testli ve konteynerize servisler geliştirip yayımlıyorum.',
  e2t: 'Yedek subay, Türk Silahlı Kuvvetleri', e2: 'Görev planlaması ile personel sevk ve idaresinden sorumluydum. Askerlik tamamlandı.',
  e3t: 'Yazılım stajyeri, Kıyı Emniyeti Genel Müdürlüğü', e3: 'İstanbul’da, personel kayıtlarını yöneten tam CRUD işlevli bir C# uygulaması geliştirdim.',
  e4t: 'Yazılım stajyeri, Epsilon Ar-Ge', e4: 'Malatya’da, coğrafi web servisleriyle gönderileri anlık izleyen Python tabanlı bir kargo takip uygulaması geliştirdim.',
  e5t: 'Yazılım Mühendisliği (lisans), Bandırma Onyedi Eylül Üniversitesi', e5: 'Tez: “Dermatological Image Synthesis via GANs”, danışman Dr. Buket Toptaş.',

  skillsTitle: 'Yetenekler', sk1t: 'API', sk2t: 'Veri', sk3t: 'Test', sk4t: 'Yayına alma', sk5t: 'Makine öğrenmesi',
  sk2: 'PostgreSQL, SQL Server, Redis, SQLAlchemy, EF Core, migration, transaction yönetimi',
  sk3: 'pytest, xUnit, gerçek veritabanında entegrasyon testleri',

  aboutTitle: 'Hakkımda',
  about1: 'En çok keyif aldığım şey, bir ürünün kimsenin görmediği kısmı: iyi tasarlanmış bir API, sağlam bir şema ve hatayı kullanıcıdan önce yakalayan testler.',
  about2: 'Bir şeyi değiştirmeden önce mevcut kodu okur, kapsamı yazılı olarak netleştiririm. Hızlanmak için Claude gibi yapay zekâ araçlarını kullanırım; teslim etmeden önce her satırı inceler ve anlarım.',
  about3: 'Ana dilim Türkçe. İngilizcem orta düzeyde (B1, okuma B2), Almancam başlangıç düzeyinde.',

  contactTitle: 'Backend geliştirici mi arıyorsunuz?',
  contactLede: 'LinkedIn’den bana yazabilirsiniz. Freelance projeler için Upwork’te de varım.',
  ctaMessage: 'LinkedIn’den yazın'
};
