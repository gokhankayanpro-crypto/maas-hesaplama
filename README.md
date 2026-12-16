# Maaş Hesaplama

Maaşından eline ne geçeceğini, gece mesaisini, ödenmeyen mesainin kanuni karşılığını ve 2027 asgari ücret zammıyla yeni maaşını hesaplayan küçük bir telefon uygulaması. Telefona uygulama olarak kurulabilir, internet olmadan da çalışır.

**Uygulama:** https://gokhankayanpro-crypto.github.io/maas-hesaplama/

<img src="screenshots/ana-ekran.png" alt="Ana ekran" width="320">

## Ne yapar?

- **Ay seçimi:** Uygulama her açılışta bugünün ayıyla açılır. Üstteki oklarla önceki aylara bakabilirsin; her ayın bilgileri ayrı saklanır. Yeni yıla geçince 2027 ayları kendiliğinden eklenir.
- **Maaşın:** Maaşını elle yazarsın ("44.040", "44 bin" ya da sadece "44"). Tutarın eline geçen mi, brüt mü olduğunu seçersin. "Hızlı doldur" düğmeleri asgari ücreti ya da asgari brüt + 1/4, 1/3, 1/2 tutarını tek dokunuşla yazar.
- **Eline geçen:** SGK (%14), işsizlik primi (%1), gelir vergisi ve damga vergisi düşülerek hesaplanır. Asgari ücret istisnası ve yıl içinde artan vergi dilimi hesaba katılır. "Kesintileri göster" her kalemi açıklamasıyla listeler. "Özeti paylaş" sonucu mesaj olarak gönderir.
- **Bu ay:** Gece mesaisi (işyeri kuralı: ör. 00:00 sonrası çıkılan her gece sabit 3.000 TL; elden ya da bordroda), iş olmayan (ücretsiz) gün, elden ek ödeme ve avans gibi kesintiler. Kesinti eline geçenden fazlaysa uyarır.
- **Mesai defteri:** İşten çıkarken "Şimdi çıktım"a dokunursun, saat kaydedilir. Gece yarısından sonra çıkış, işe gittiğin güne yazılır. Elle ekleme, düzeltme, silme ve geri alma var. Kayıtlardan gece ödemesi ve ödenmeyen mesai kendiliğinden hesaplanır; ay listesi paylaşılabilir. Ana ekrandaki simgeye basılı tutunca "Şimdi çıktım" kısayolu çıkar.
- **Ödenmeyen mesai:** Normal çıkıştan sonra kalıp gece ödemesi almadığın saatler. Kanuna göre (saatlik ücretin 1,5 katı) eline ne geçmesi gerektiğini gösterir. Gece ödemesi alınan günler buraya karışmaz.
- **Bordro kontrolü:** Bankaya yatan tutarı yazarsın, beklenenle karşılaştırılır: tutuyor, eksik ya da fazla.
- **2027'de:** 2027 asgari ücretini yazınca maaşın aynı oranda artırılır ve Ocak 2027, Ocak 2026 ile karşılaştırılır. 2027 maaşını elle de yazabilirsin. Yeni yılda bir kez hatırlatma çıkar.
- **Çalışma saatlerin:** Giriş, çıkış, öğle arası, haftalık gün ve gece ödemesi saati. Haftalık 45 saati aşan çalışmayı ve kanuni karşılığını gösterir (ör. 08:30–17:30, 6 gün = haftada 48 saat).
- **Yedek:** Bilgiler telefonda (tarayıcıda) saklanır, başka yere gönderilmez. "Yedeği paylaş" hepsini bir yazı olarak verir; yeni telefonda "Yedeği geri yükle"ye yapıştırırsın.

## Telefona kurma

Siteyi Chrome'da aç, menüden (⋮) "Ana ekrana ekle" ya da "Uygulamayı yükle"yi seç. Uygulama içinde de "Uygulamayı yükle" düğmesi çıkabilir.

## Dosyalar

| Dosya | Ne |
|---|---|
| `index.html` | Uygulama |
| `sw.js`, `manifest.webmanifest`, `icons/` | Telefona kurma ve internetsiz çalışma |
| `fonts/` | Red Hat yazı tipleri (SIL Open Font License, `fonts/OFL.txt`) |
| `detayli.html` | Önceki ayrıntılı sürüm: ay ay tablo, yasal fazla mesai (%50/%25), Pazar ve resmî tatil çalışması, oran ve vergi dilimi ayarları, terimler rehberi |
| `screenshots/` | Ekran görüntüsü |

## Kullanılan oranlar

| | 2026 (resmî) | 2027 (tahmini) |
|---|---|---|
| Asgari ücret (net / brüt) | 28.075,50 / 33.030,00 TL | 36.500 TL net varsayıldı (uygulamada değiştirilebilir) |
| SGK işçi payı + işsizlik | %14 + %1 | %14 + %1 |
| Damga vergisi | binde 7,59 | binde 7,59 |
| SGK tavanı | asgari brütün 9 katı | asgari brütün 9 katı |
| Gelir vergisi dilimleri (ücret) | 190.000 / 400.000 / 1.500.000 / 5.300.000 TL | 240.000 / 500.000 / 1.900.000 / 6.700.000 TL |

2027 dilimleri %27,83 yeniden değerleme oranına göre basında çıkan tahminlerdir; resmî rakamlar açıklanınca `index.html` içindeki `DEF[2027]` değerleri güncellenmeli ve `sw.js` içindeki sürüm adı (`V`) bir artırılmalıdır.

Kaynaklar: [2026 gelir vergisi tarifesi](https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/) · [2026 SGK primleri ve tavan](https://www.alomaliye.com/2026/07/29/sgk-primleri-rehberi-2026/) · [2027 dilim tahmini](https://www.tgrthaber.com/ekonomi/milyonlarca-calisani-dogrudan-ilgilendiriyor-2027-gelir-vergisi-dilimleri-belli-old-3374540)

## Not

Sonuçlar tahminidir, resmî bordronun yerine geçmez. Ödenmeyen mesai ve çalışma hakları için ücretsiz bilgi: ALO 170.
