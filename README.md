# Maaş Hesaplama

Bu ay eline ne geçeceğini, gece mesaisinin ve iş olmayan günlerin maaşa etkisini, ödenmeyen mesainin kanuni karşılığını ve 2027 asgari ücret zammıyla yeni maaşını hesaplayan küçük bir telefon uygulaması.

**Uygulama:** https://gokhankayanpro-crypto.github.io/maas-hesaplama/

<img src="screenshots/ana-ekran.png" alt="Ana ekran" width="320">

## Ne yapar?

- **Maaşın:** Maaşını elle yazarsın ("44.040", "44 bin" ya da sadece "44"). Tutarın eline geçen mi, brüt mü olduğunu seçersin. "Hızlı doldur" düğmeleri asgari ücreti ya da asgari brüt + 1/4, 1/3, 1/2 tutarını tek dokunuşla yazar.
- **Bu ay eline geçen:** SGK (%14), işsizlik primi (%1), gelir vergisi ve damga vergisi düşülerek hesaplanır. Asgari ücret istisnası ve yıl içinde artan vergi dilimi hesaba katılır. "Kesintileri göster" her kalemi tek satırlık açıklamayla listeler.
- **Gece mesaisi:** İşyerinin kuralına göre (ör. 00:00'dan sonra çıkılan her gece sabit 3.000 TL). Tutar değiştirilebilir; elden ya da bordroda (kesintili) verilmesi seçilebilir.
- **İş olmayan (ücretsiz) gün:** Her gün için maaştan ne kadar düşeceğini gösterir.
- **Elden ek ödeme ve kesinti:** Prim, yol, yemek parası eklenir; avans, borç düşülür.
- **Ödenmeyen mesai:** Kaç gün, saat kaçta çıktığını girersin. Kanuna göre (saatlik ücretin 1,5 katı) eline ne geçmesi gerektiğini gösterir.
- **2027'de:** 2027 asgari ücretini yazınca maaşın aynı oranda artırılır ve Ocak 2027'de eline geçecek tutar gösterilir. 2027 maaşını elle de yazabilirsin.
- Girdiğin değerler telefonunda (tarayıcıda) saklanır, başka yere gönderilmez.

## Dosyalar

| Dosya | Ne |
|---|---|
| `index.html` | Uygulama (tek dosya) |
| `detayli.html` | Önceki ayrıntılı sürüm: ay ay tablo, yasal fazla mesai (%50/%25), Pazar ve resmî tatil çalışması, oran ve vergi dilimi ayarları, terimler rehberi |
| `screenshots/` | README görselleri |

## Kullanılan oranlar

| | 2026 (resmî) | 2027 (tahmini) |
|---|---|---|
| Asgari ücret (net / brüt) | 28.075,50 / 33.030,00 TL | 36.500 TL net varsayıldı (uygulamada değiştirilebilir) |
| SGK işçi payı + işsizlik | %14 + %1 | %14 + %1 |
| Damga vergisi | binde 7,59 | binde 7,59 |
| SGK tavanı | asgari brütün 9 katı | asgari brütün 9 katı |
| Gelir vergisi dilimleri (ücret) | 190.000 / 400.000 / 1.500.000 / 5.300.000 TL | 240.000 / 500.000 / 1.900.000 / 6.700.000 TL |

2027 dilimleri %27,83 yeniden değerleme oranına göre basında çıkan tahminlerdir; resmî tebliğ yayımlanınca `index.html` içindeki `DEF` değerleri güncellenmelidir.

Kaynaklar: [2026 gelir vergisi tarifesi](https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/) · [2026 SGK primleri ve tavan](https://www.alomaliye.com/2026/07/29/sgk-primleri-rehberi-2026/) · [2027 dilim tahmini](https://www.tgrthaber.com/ekonomi/milyonlarca-calisani-dogrudan-ilgilendiriyor-2027-gelir-vergisi-dilimleri-belli-old-3374540)

## Not

Sonuçlar tahminidir, resmî bordronun yerine geçmez. Ödenmeyen mesai ve çalışma hakları için ücretsiz bilgi: ALO 170.
