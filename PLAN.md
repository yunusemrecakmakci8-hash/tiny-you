# Tiny You: yayın planı

Dikey (1080x1920), 25-40 saniye, konuşmasız, İngilizce yazılı boy karşılaştırma Shorts'ları. Her karede ölçek için "YOU" etiketli küçük insan bulunur. Günde en fazla 1 yayın.

## Takvim
| Tarih | Konu | Durum |
|---|---|---|
| 26 Aralık | Dinozorlar | yayında (001) |
| 27 Aralık | Deniz devleri | yayında (002) |
| 28 Aralık | Güneş ne kadar büyük? Ay'dan en büyük yıldızlara | yayında (003) |
| 29 Aralık | Megalodon ve günümüz köpekbalıkları | yayında (004) |
| 30 Aralık | En yüksek binalar | hazır (005) |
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

### 003 Güneş ve yıldızlar
- Ay 3.475 km, Dünya 12.756 km, Jüpiter 142.984 km: https://nssdc.gsfc.nasa.gov/planetary/factsheet/index.html
- Güneş 109 Dünya genişliğinde: https://coolcosmos.ipac.caltech.edu/ask/5-How-large-is-the-Sun-compared-to-Earth
- Aldebaran ~45 Güneş yarıçapı: https://arxiv.org/abs/astro-ph/0502181 (44), Wikipedia (45,1)
- Betelgeuse 764 Güneş yarıçapı (belirsizlik +116/-62): https://arxiv.org/abs/2006.09837
- WOH G64 ~1.500: https://www.sciencenews.org/article/first-close-image-star-beyond-galaxy (ESO ~2.000 der, düşük değer kullanıldı)
- Sirius A 1,71: Wikipedia listesi. UY Scuti boyu tartışmalı olduğu için alınmadı.
- Yayın başlığı: How Big Is the Sun? ☀️ Watch What Happens Next #shorts
- Açıklama: From the Moon to one of the biggest stars known. Star sizes are estimates. Feeling tiny yet?
- Etiketler: space, sun, size comparison, planets, stars, betelgeuse, jupiter, earth, universe, astronomy, shorts

### 004 Megalodon
- Megalodon en çok ~24,3 m (kanıtla savunulabilir en yüksek tahmin, tipik boy değil): https://www.depaul.edu/news/megalodon-study-2025
- Cüce fener köpekbalığı 20 cm: https://www.fishbase.se/summary/50209 ; elden küçük: https://ocean.si.edu/ocean-life/sharks-rays/dwarf-lantern-shark
- Grönland köpekbalığı 502 cm örnek, en az 272 yıl ömür: https://pubmed.ncbi.nlm.nih.gov/27516602/
- Kaplan köpekbalığı 5,5 m ve plaka: https://marinesanctuary.org/blog/sea-wonder-tiger-shark/ , https://oceanconservancy.org/wildlife-factsheet/tiger-shark
- Büyük çekiç başlı 6,1 m: https://www.flmnh.ufl.edu/fish/Education/sharkkey/greathammerhead.html
- Büyük camgöz 12,27 m, balina köpekbalığı 18,8 m: https://peerj.com/articles/715/
- Yayın başlığı: How Big Was Megalodon? 🦈 Don't Blink at the End #shorts
- Açıklama: From a shark smaller than your hand to the biggest shark that ever lived. Lengths are near the maximum reported. Megalodon is an estimate from fossils.
- Etiketler: megalodon, shark, size comparison, great white shark, whale shark, hammerhead, greenland shark, ocean, prehistoric, animation, shorts

### 005 En yüksek binalar
- Özgürlük Heykeli 92,99 m (yerden meşale ucuna): https://www.nps.gov/stli/historyculture/statue-statistics.htm
- Büyük Piramit özgün 146,6 m, 3.800 yıl en yüksek yapı: https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza
- Eyfel 330 m, yazın uzuyor: https://www.toureiffel.paris/en/news/history-and-culture/why-does-eiffel-tower-change-size
- Empire State 381 m, 410 gün: https://www.history.com/articles/10-surprising-facts-about-the-empire-state-building
- Shanghai Tower 632 m: https://gensler.com/projects/shanghai-tower ; 120 derece: https://www.thorntontomasetti.com/project/shanghai-tower
- Merdeka 118 678,9 m, ikinci: https://www.skyscrapercenter.com/118-tallest
- Burj Khalifa 828 m (CTBUH verisi): https://en.wikipedia.org/wiki/List_of_tallest_buildings
- Jeddah Tower inşaatta, 1.000 m hedef, 2028: https://www.arabianbusiness.com/real-estate/jeddah-tower-tallest-by-2028 (çizimde ~480 m, Kasım 2026)
- Yayın başlığı: How Tall Is Burj Khalifa? 🏙️ Then We Fall Off #shorts
- Açıklama: From the Statue of Liberty to a tower planned to reach 1,000 m. Jeddah Tower is still under construction, so its height is the goal, not the current height.
- Etiketler: burj khalifa, tallest building, size comparison, skyscraper, jeddah tower, eiffel tower, empire state building, great pyramid, merdeka 118, animation, shorts
