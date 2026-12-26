# Tiny You: yayın planı

Dikey (1080x1920), 25-40 saniye, konuşmasız, İngilizce yazılı boy karşılaştırma Shorts'ları. Her karede ölçek için "YOU" etiketli küçük insan bulunur. Günde en fazla 1 yayın.

## Takvim
| Tarih | Konu | Durum |
|---|---|---|
| 26 Aralık | Dinozorlar | yayında (001) |
| 27 Aralık | Deniz devleri | hazır (002) |
| 28 Aralık | Güneş ne kadar büyük? Ay'dan en büyük yıldızlara | |
| 29 Aralık | Megalodon ve günümüz köpekbalıkları | |
| 30 Aralık | En yüksek binalar | |
| 31 Aralık | Roketler | |
| 1 Ocak | Okyanus ne kadar derin? (aşağı inen kamera) | |
| 2 Ocak | Nesli tükenen dev memeliler | |
| 3 Ocak | Yılanlar ve Titanoboa | |
| 4 Ocak | Gemiler: Titanic ve bugünküler | |
| 5 Ocak | Uçan devler: kuşlar ve Quetzalcoatlus | |
| 6 Ocak | Uçaklar | |
| 7 Ocak | Ağaçlar | |
| 8 Ocak | Tarih öncesi dev böcekler | |
| 9 Ocak | Dalgalar | |
| 10 Ocak | Değerlendirme: izlenme ve izlenme oranına göre yeni takvim | |

## Kurallar
- Her sayı yayından önce güvenilir kaynaktan doğrulanır (müze, NASA, NOAA, Guinness, hakemli yayın, üretici) ve aşağıya yazılır. Doğrulanamayan canlı veya nesne videoya girmez; tahminler "~" ile gösterilir.
- Her bölümün kendi sorusu, sürprizi ve finali olur. Aynı kurgu yalnızca resim değiştirilerek tekrarlanmaz; kamera hareketi ve final değişir.
- Tüm çizim, ses ve müzik özgün üretilir. Film, marka logosu veya başkasının görseli kullanılmaz.
- Kitle: çocuklara özel değil. Kategori 27. Başlık en çok 100 karakter, sonunda #shorts.
- Yayından önce kare tablosu, süre, çözünürlük, ses düzeyi ve yazı taşması kontrol edilir. Kusurlu video yayımlanmaz, o gün atlanır.
- Bu depo herkese açık: kişisel bilgi yazılmaz.

## Üretim
Örnek: `src/deniz` ve `src/dino`. Klasör içinde `SC=short.html OUT=/tmp node r.js still 1 5 9` deneme karesi, `SC=short.html OUT=/tmp node r.js seg 0 4` (0-3, paralel) video parçası, `python3 audio_s.py` ses üretir. Parçalar ffmpeg concat ile birleştirilir (`loudnorm I=-14 TP=-1.5`, faststart), `videos/NNN-konu.mp4` olarak kaydedilir. Yükleme, commit numaralı raw.githubusercontent.com bağlantısından yapılır.

## Kaynaklar
