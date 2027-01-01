# Tiny You: yayın planı

Dikey (1080x1920), 25-40 saniye, konuşmasız, İngilizce yazılı boy karşılaştırma Shorts'ları. Her karede ölçek için "YOU" etiketli küçük insan bulunur. Günde en fazla 1 yayın.

## Takvim
| Tarih | Konu | Durum |
|---|---|---|
| 26 Aralık | Dinozorlar | yayında (001) |
| 27 Aralık | Deniz devleri | yayında (002) |
| 28 Aralık | Güneş ne kadar büyük? Ay'dan en büyük yıldızlara | yayında (003) |
| 29 Aralık | Megalodon ve günümüz köpekbalıkları | yayında (004) |
| 30 Aralık | En yüksek binalar | yayında (005) |
| 31 Aralık | YENİ KONSEPT A: T. rex'ten kaçabilir misin? | yayında (007, 4a1cFn98BO8) |
| 1 Ocak | KONSEPT B: Okyanusun en derinine düşersen ne olur? (sesli anlatım, YOU başrolde, 20-30 sn) | yayında (008, bRgWcYs-Y8w) |
| 2 Ocak | KONSEPT D: Tarihin en kısa savaşı, 38 dakika (sesli tarih hikâyesi, 25-30 sn) | hazır (009) |
| 3 Ocak | KONSEPT C: Hangisi daha ağır? (geri sayımlı tahmin oyunu, ~20 sn) | |
| 4 Ocak | Roketler (eski format, karşılaştırma için) | hazır (006) |
| 5 Ocak | A, B, C, D ve eski formatı karşılaştır; kazanan formattan yeni bölüm (Uçan devler yedek) | |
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

### 006 Roketler
- V-2 14 m, uzaya ulaşan ilk roket: https://en.wikipedia.org/wiki/V-2_rocket ; 46 ft: https://www.nationalmuseum.af.mil/Visit/Museum-Exhibits/Fact-Sheets/Display/Article/195894/v-2-rocket/
- Electron 18 m, 3B baskı motorlar: https://rocketlabcorp.com/launch/electron/
- Soyuz ~46 m (sürüme göre 43-51 m), en çok fırlatılan aile: https://en.wikipedia.org/wiki/Soyuz_(rocket_family)
- Uzay Mekiği 56 m: https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Space_Shuttle/Shuttle_technical_facts ; 135 görev: https://www.nasa.gov/reference/the-space-shuttle
- Falcon 9 70 m: https://www.spacex.com/vehicles/falcon-9/
- SLS 98 m: https://www.nasa.gov/exploration/systems/sls/fs/sls.html ; Artemis II, Nisan 2026: https://www.cbsnews.com/live-updates/artemis-ii-splashdown-return/
- Saturn V 363 ft = 110,6 m: https://www.collectspace.com/news/news-031722a-artemis-first-space-launch-system-sls-rollout.html
- Starship V3 124 m: https://www.scientificamerican.com/article/spacex-launches-starship-v3-the-worlds-most-powerful-and-tallest-rocket-ever/ ; güçlendirici 72,3 m: https://en.wikipedia.org/wiki/SpaceX_Super_Heavy
- V3 güçlendirici yakalama, 21 Aralık 2026: https://spaceflightnow.com/2026/12/20/live-coverage-spacex-attempts-full-rocket-recovery-with-starship-flight-16/
- Vostok boyu kaynaklarda çelişkili (30,8 / 38,4 m), kullanılmadı.
- Yayın başlığı: How Big Is Starship? 🚀 Wait for the Catch #shorts
- Açıklama: From the first rocket in space to the tallest one ever built. Then the tower catches the booster in mid-air. Animation, not real footage. Soyuz height varies by version.
- Etiketler: starship, rocket, size comparison, saturn v, falcon 9, space shuttle, sls, soyuz, space, animation, shorts

## Format denemesi (31 Aralık 2026, kullanıcı isteği: izlenme ve abone artsın, farklı konseptler)
- Eski formatın verisi: her video ilk gün ~1.200-1.800 izlenip duruyor; ilk gün ortalama izleme yüzdesi 86 (dinozor), 75 (balina), 67 (Güneş).
- Yeni video kuralları: en çok ~20 sn, ilk karede tehlike/soru, izleyici her 2 sn'de tahmin yapsın, cevap sonda, son kare ilk kareye bağlansın, YOU her videoda başrol.
- Karşılaştırma ölçüsü: ilk 24 saat izlenme, ortalama izleme yüzdesi, kazanılan abone, yorum. 5-10 Ocak takvimi kazanan formata göre yeniden yazılır; eski 2-10 Ocak konuları yedek.

### 007 T. rex'ten kaçabilir misin?
- YOU ~20 km/h: sıradan yetişkinin kısa depar hızı 19-24 km/h https://www.discoverwildlife.com/animal-facts/reptiles/humans-outrun-crocodiles
- Tavuk ~14 km/h (9 mph, hakemli ölçüm bulunamadı): https://animalfunfacts.net/chickens/164-chicken.html
- Timsah (tatlı su) 17 km/h: https://guinnessworldrecords.com/world-records/93335-fastest-crocodile-on-land
- Kara mamba 16-19 km/h: https://www.guinnessworldrecords.com/world-records/70269-fastest-land-snake
- Fil 24 km/h (kayıtlı; başka kaynaklar daha yüksek): https://www.wikipedia.org/wiki/List_of_heaviest_land_mammals
- Boz ayı 56 km/h: https://home.nps.gov/articles/denali-bear-management.htm
- Çita ~104 km/h (103,5; Sharp 1965): https://www.nationalgeographic.com/news/2013/6/130612-cheetah-speed-hunting-big-cats-animal-science/
- T. rex ~19 km/h (12 mph, 2017 modeli; başka tahminler 18-54 km/h): https://nationalgeographic.com/science/article/tyrannosaur-trex-running-speed
- Yayın başlığı: Can You Outrun a T. Rex? 🦖 #shorts
- Açıklama: 7 animals. 1 you. Which ones could you escape? Tell me your score. Short sprint speeds, approximate. T. rex speed is a 2017 model estimate, and other studies say faster.
- Etiketler: t rex, can you outrun, animal speed, dinosaur, cheetah, grizzly bear, crocodile, black mamba, elephant, animation, shorts

### 008 Okyanusun en derinine düşersen ne olur?
- Dosya: videos/008-deepest.mp4 (30 sn). Üretim: src/derin içinde voice.py, audio_s.py, build.sh.
- En derin nokta 10.935 m, basınç yüzeyin 1.000 katından fazla: https://www.livescience.com/how-deep-is-the-mariana-trench , https://www.Wikipedia.com/wiki/Challenger_Deep
- Işık bölgeleri 200 m ve 1.000 m: https://oceanservice.noaa.gov/facts/light_travel.html
- Batma: akciğerler sıkışır, serbest dalışta nötr nokta genelde 10-12 m: https://www.divessi.com/en/blog/how-to-master-freediving-buoyancy-10370.html , https://www.frontiersin.org/articles/10.3389/fphys.2021.639377/full
- Titanic ~3.800 m: https://oceanexplorer.noaa.gov/?p=13754
- Filme alınan en derin balık 8.336 m (salyangoz balığı): https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html
- Plastik poşet, Mariana Çukuru, 1998 (yaklaşık 10.898 m): https://www.nippon.com/en/currents/d00418/ , https://www.whoi.edu/ocean-learning-hub/ocean-facts/how-deep-do-marine-plastics-go/
- Yayın başlığı: You Fell Into the Deepest Place on Earth 🌊 #shorts
- Açıklama: Almost 11 km down. Someone's trash got there first. Depths are approximate. The plastic bag was seen in the Mariana Trench in 1998, at about 10,898 m. What would you want to see down there?
- Etiketler: mariana trench, challenger deep, deepest place on earth, deep sea, ocean, titanic depth, anglerfish, snailfish, what if, animation, shorts

### 009 Tarihin en kısa savaşı
- Dosya: videos/009-shortest-war.mp4 (28 sn). Üretim: src/savas içinde voice.py, audio_s.py, build.sh.
- Süre 38-45 dk (videoda "about 38"); Guinness 45 dk sayar: https://guinnessworldrecords.com/world-records/65353-shortest-war , https://www.atlasobscura.com/articles/worlds-shortest-war
- 09.00 son süre, 09.02 ateş, 09.40 bitiş: https://en.wikipedia.org/wiki/Anglo-Zanzibar_War , https://www.historytoday.com/archive/months-past/anglo-zanzibar-war
- Kraliyet yatı Glasgow ateş açtı ve battı: https://en.wikipedia.org/wiki/HHS_Glasgow
- Halid'in Alman konsolosluğuna sığınması (saati kaynaklarda farklı, anlatımda saat verilmedi) ve yaklaşık 500 ölü/yaralı: https://www.sahistory.org.za/article/anglo-zanzibar-war-1896
- Yayın başlığı: The Shortest War in History Lasted 38 Minutes ⏱️ #shorts
- Açıklama: Zanzibar, 27 August 1896. Fighting began at about 9:02 and was over by about 9:40. Sources put the war at 38 to 45 minutes. Around 500 people were killed or wounded. Did you know about this war?
- Etiketler: shortest war in history, anglo zanzibar war, zanzibar, 1896, history, 38 minutes, british empire, history facts, animation, shorts
- Ölçüm: 007 (T. rex) ilk 24 saatte 1.843 izlenme, 3 beğeni, abone artışı yok.

### Konsept B ve D için notlar (31 Aralık 2026 araştırması)
- Örnekler: Zack D. Films (3B, merak, anlatıcılı; Short başına ortalama ~5 milyon izlenme) https://vidiq.com/youtube-stats/channel/@zackdfilms/ ; The Art of War (savaş/tarih, 3B, günde 2 Short; en iyi videosu 85,9 milyon) https://www.themeasure.net/the-art-of-wars-shorts-charge-toward-history-channels-audience-youtube/
- Bunlardan yalnız yapı dersi alınır (ilk cümlede şaşırtıcı iddia, tek olay, sonda cevap); senaryo, çizim, başlık kopyalanmaz.
- Seçilen ses (kullanıcı onayı, 31 Aralık): am_michael, hız 1.12, en-us. Ekranda büyük İngilizce altyazı da olsun; izleyicinin çoğu ana dili İngilizce olmayan ülkelerden.
- Anlatıcı: Kokoro-82M (Apache 2.0), kokoro-onnx; model dosyaları github.com/thewh1teagle/kokoro-onnx/releases model-files-v1.0. Gerçek kişi sesi taklit edilmez.
- Savaş kuralları: kan, ceset, can kaybıyla eğlenme yok; güncel çatışma, propaganda ve gerçek kişiyi aşağılama yok; belirsiz sayı aralıkla yazılır.
- Tekrarlayan şablon içerik para kazanma dışı: https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
- 38 dakika savaşı: 27 Ağustos 1896, ateş 09.02, süre 38-45 dk, neden: Sultan Hamad'ın ölümü sonrası taht: https://www.historytoday.com/archive/months-past/anglo-zanzibar-war , https://www.atlasobscura.com/articles/worlds-shortest-war (üretimden önce ayrıntılar yeniden doğrulanacak)
