// KSRU Sınavı çevrimdışı çalışma (servis çalışanı). Flutter'ın kendi servis çalışanı kullanılmaz (bkz. flutter_bootstrap.js).
//  - Her sürümün KENDİ önbelleği vardır (ksru1-<sürüm>) ve uygulama yalnızca oradan açılır; internet olsa da olmasa da aynı
//    dosyalar gelir.
//  - Kurulum ya hep ya hiç: listedeki bütün dosyalar indirilip özetleri (SHA-256) doğrulanmadan yeni sürüm devreye girmez.
//    Bir dosya eksik ya da eski kalırsa kurulum başarısız sayılır, çalışan sürüm olduğu gibi kalır, sonra yeniden denenir
//    (yarıda kalan indirme kaldığı yerden sürer). Değişmeyen dosyalar önceki önbellekten kopyalanır, yeniden indirilmez.
//  - Yeni sürüm kurulunca hemen devreye girer, ama AÇIK sayfalar kendi sürümlerinin dosyalarını almayı sürdürür: her sayfa
//    sürümünü bildirir (index.html), eski sürümün önbelleği o sayfa kapanana kadar silinmez. Böylece açık bir sayfaya başka
//    sürümün dosyası karışmaz; yeni sürüm sayfa yenilenince ("Güncelle") ya da bir sonraki açılışta gelir.
// Önbelleğe giren içerik dosyaları şifrelidir; çözme anahtarı sitede bulunmaz (etkinleştirme kodundan gelir).
// 20261213-202045-7ec199b6 ve __KSRU_DOSYALAR__ değerlerini araclar/web_hazirla.py yazar (dosya yolu → özet).
const SURUM = '20261213-202045-7ec199b6';
const ONEK = 'ksru1-';
const ONBELLEK = ONEK + SURUM;
const DOSYALAR = (() => {
  try {
    return JSON.parse("{\"\": \"b9d09748e3cb51fb725af1bba2d58740\", \"apple-touch-icon-precomposed.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"apple-touch-icon.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"assets/AssetManifest.bin\": \"235d0f2b6d9515a36a672101e5a20981\", \"assets/AssetManifest.bin.json\": \"a917f59d72d5cdaf30ac892c8e296ad7\", \"assets/assets/fonts/ksru_yedek/KSRUYedek-Bold.ttf\": \"8c42a58fc0df71885cd5e38d39d6f304\", \"assets/assets/fonts/ksru_yedek/KSRUYedek-Regular.ttf\": \"341f272231ac352f4438a958d7851a32\", \"assets/assets/fonts/Nunito-Bold.ttf\": \"1a025dfce6e6e03bbe31ba82277ec5ed\", \"assets/assets/fonts/Nunito-ExtraBold.ttf\": \"c5776505c7b3df3c3ca763477b795d6b\", \"assets/assets/fonts/Nunito-Regular.ttf\": \"9ecbdba35fa74f10a1a916c31649b802\", \"assets/assets/fonts/Nunito-SemiBold.ttf\": \"1506fc96971e84d1a4ca89f0d1157a88\", \"assets/assets/icerik/.gitkeep\": \"e3b0c44298fc1c149afbf4c8996fb924\", \"assets/assets/icerik/ANL_00.json\": \"9d048f86ca7f2b5e771be9f91bf9dcf4\", \"assets/assets/icerik/ANL_01.json\": \"224b73e88b3296f9fb27794e908d5383\", \"assets/assets/icerik/ANL_02.json\": \"f5848cf694ae4b07ddaa1cc5ca92453e\", \"assets/assets/icerik/ANL_03.json\": \"1c21357c4a876f672392cd23ff646595\", \"assets/assets/icerik/ANL_04.json\": \"e326be349667763eecd6364c3c5c2312\", \"assets/assets/icerik/ANL_05.json\": \"3bdd2be7a3a6777eccb21083bef0c517\", \"assets/assets/icerik/ANL_06.json\": \"12a57e458afd2450faa578c60396a1c9\", \"assets/assets/icerik/ANL_07.json\": \"28f99f9e5b7d203afe351250dc390bc7\", \"assets/assets/icerik/ANL_08.json\": \"864ceaf6d70b1f1982c3f411a9840ddf\", \"assets/assets/icerik/ANL_09.json\": \"ba9b15a3907d17865cc576954d70d007\", \"assets/assets/icerik/ANL_10.json\": \"32ff9bc07694de7fc1c23576517facf5\", \"assets/assets/icerik/ANL_11.json\": \"9ee2de343b53bacb2eae7f53b03ae6c3\", \"assets/assets/icerik/ANL_12.json\": \"71ba29c4c87cf4b74456b8cb38497104\", \"assets/assets/icerik/ANL_13.json\": \"e6e1ec87280176c4d4045597e8a111a7\", \"assets/assets/icerik/ANL_14.json\": \"cdf202acc7d0019d76471a073ee3df84\", \"assets/assets/icerik/ANL_15.json\": \"114d6f8eb4d1e2e434758424f6ec2045\", \"assets/assets/icerik/ANL_16.json\": \"7ebe1606623222f6ced77fc597adf54a\", \"assets/assets/icerik/CIK_2024_09.json\": \"f48a9d956c3fccce9e5f7cab4ceb34c3\", \"assets/assets/icerik/CIK_2024_11.json\": \"0b548dbf779213cf356791901bcff30b\", \"assets/assets/icerik/CIK_2025_01.json\": \"981e27e8962214960b4f8f16a41b37f0\", \"assets/assets/icerik/CIK_2025_04.json\": \"47d5f449548ab6dfb7e0da8932870bc0\", \"assets/assets/icerik/CIK_2025_06.json\": \"5e0fce3277c1ca04ad60634be6dd211d\", \"assets/assets/icerik/CIK_2025_11.json\": \"32a0192430095debcad3df284b2fecb7\", \"assets/assets/icerik/CIK_2026_06.json\": \"4427629b26366291f3253879721a3110\", \"assets/assets/icerik/DIG_B09.json\": \"336f9b208dee290c6410f1da929b847f\", \"assets/assets/icerik/DIG_B10.json\": \"2b8d176336d61c5888cdbee007245b8e\", \"assets/assets/icerik/DIG_B11.json\": \"46583f7a9f58c762771179254fa233eb\", \"assets/assets/icerik/DIG_B12.json\": \"c9978b9750ec2b8c7278a49dd2a371b3\", \"assets/assets/icerik/DIG_B13.json\": \"ded2bf4fa165602218bac8cbb0dbf6ff\", \"assets/assets/icerik/DIG_B14.json\": \"4137be1fe77c3d797e22586d3ff07ca5\", \"assets/assets/icerik/DIG_B15.json\": \"f504ce28eaf8f07f249a035807e897ff\", \"assets/assets/icerik/kaynaklar.json\": \"1290c452267657052852913ea6468b77\", \"assets/assets/icerik/KSRU_D1.json\": \"08f186fb0f2cf218863afe1502202f29\", \"assets/assets/icerik/KSRU_D2.json\": \"581b5ff2c29cbb326c6ae5dc29bb48b5\", \"assets/assets/icerik/KSRU_D3.json\": \"cc92100928873f80dcc05c26431cfc38\", \"assets/assets/icerik/manifest.json\": \"c105cab0e90bf063164d87f03ec4aff3\", \"assets/assets/icerik/MII_B16.json\": \"474ceeda4119b0824d6407b6a8f8dd86\", \"assets/assets/icerik/MII_B17.json\": \"a71a24de50400b88af311d634a24108c\", \"assets/assets/icerik/MII_B18.json\": \"e98b8f6b082139c9483104ce16de7921\", \"assets/assets/icerik/REH_00.json\": \"20ba71b5b92e103d6567328eff466691\", \"assets/assets/icerik/REH_01.json\": \"c2ab3caf797a5de4ec0508e4dc85e1a9\", \"assets/assets/icerik/REH_02.json\": \"84e2955fa9054954d65e637fe6b46698\", \"assets/assets/icerik/REH_03.json\": \"c46a6836ddf4b5076144f30aadcd671c\", \"assets/assets/icerik/REH_04.json\": \"8f8f1a458bd6db2613780a48f0fc8cc2\", \"assets/assets/icerik/REH_05.json\": \"d357bc5522f5d5e2330bc79aef581a49\", \"assets/assets/icerik/REH_06.json\": \"9273c1214decb194bd599220cd778f58\", \"assets/assets/icerik/REH_07.json\": \"4958ae8f22b7ec1b3cf5ca54f08936fc\", \"assets/assets/icerik/REH_08.json\": \"c9c75dfd85174c62e02121e32b924716\", \"assets/assets/icerik/REH_09.json\": \"6019ac07f4ea77f89553d6032142f2d8\", \"assets/assets/icerik/TEO_B05.json\": \"3d44aed833cc5ab12392e17085da90c2\", \"assets/assets/icerik/TEO_B06.json\": \"b04debe3f8b0082648ab28b01a6c34a9\", \"assets/assets/icerik/TEO_B07.json\": \"50b8d182f5f52d1504ee55c4381de6cc\", \"assets/assets/icerik/TEO_B08.json\": \"b1a198db3905b7f8318cfe9ee929ca3a\", \"assets/assets/icerik/UYG_B01.json\": \"e13c00cc3474d2461f013daff2d4ad5b\", \"assets/assets/icerik/UYG_B02.json\": \"5b09fe7dfa35d022da9f2ed3b832d1d2\", \"assets/assets/icerik/UYG_B03.json\": \"f3c81e8748ed4e36e88c490bc347d8e0\", \"assets/assets/icerik/UYG_B04.json\": \"9af664b30f22ae9739fc3865ac14599b\", \"assets/assets/simge/abacus.png\": \"85d0c6771052754de74aef75c4643dae\", \"assets/assets/simge/balance_scale.png\": \"eb15c97b92556bb2d3ced0c40a1110f8\", \"assets/assets/simge/bank.png\": \"40feb8e05d78842f4824b5e34dc25b16\", \"assets/assets/simge/bar_chart.png\": \"0d83833e992b128aa00b85220fc2f777\", \"assets/assets/simge/bookmark.png\": \"23e7f305882c70e9bc875a4bdb3bf456\", \"assets/assets/simge/books.png\": \"36f75eaa1e1a849fc950f43962b447c2\", \"assets/assets/simge/briefcase.png\": \"b1cee11c4212de4d401109251f79ee87\", \"assets/assets/simge/bullseye.png\": \"2b2a2d9eec76c5649b8207b050f9135c\", \"assets/assets/simge/card_index_dividers.png\": \"a995ccc3acb244234587675ffab838ab\", \"assets/assets/simge/chart_increasing.png\": \"dd5e6b29aa4067c5a4d9e15211949783\", \"assets/assets/simge/gear.png\": \"415296d4fadabc2e0f6593143ea63294\", \"assets/assets/simge/graduation_cap.png\": \"af7b4d07c067b9cdb4fa7b717c1c2bcb\", \"assets/assets/simge/high_voltage.png\": \"f8f9d3ed8a6f350f1e3f009fb8b3f3bc\", \"assets/assets/simge/joker.png\": \"f08837fd5257214390ed5a4dd59b6f8a\", \"assets/assets/simge/ksru_logo.png\": \"b99ce082b0eaec0d1203ecce06bc3073\", \"assets/assets/simge/light_bulb.png\": \"df7b09aa18301507e6fb8c279df66d9a\", \"assets/assets/simge/locked_with_key.png\": \"abbbf211bc22973bd6697e18d130b1e0\", \"assets/assets/simge/magnifying_glass_tilted_left.png\": \"e8fea91e4652a36486aa9392a67873c9\", \"assets/assets/simge/memo.png\": \"bddf602ea6a0988a77ef51187a3ac8b5\", \"assets/assets/simge/newspaper.png\": \"57d73f2f7135b8ec56815285af79e4f8\", \"assets/assets/simge/open_book.png\": \"c6b7de9724d8ca47f900238d8cb34c2a\", \"assets/assets/simge/party_popper.png\": \"70a8e2f9daf1646be9e773751b7f3b6b\", \"assets/assets/simge/puzzle_piece.png\": \"c0f47e02e87bd61118985d8ab7b5f40f\", \"assets/assets/simge/seedling.png\": \"b16c51b1b36c68b87bc05b92841d3cbd\", \"assets/assets/simge/speaker_high_volume.png\": \"fd343b44a0fd2de6019a24a061d7954b\", \"assets/assets/simge/stopwatch.png\": \"8dc8f855072855723fde9ef8d6ce5b25\", \"assets/assets/simge/trophy.png\": \"7c4a9805f354eb2aec35063a95a40433\", \"assets/assets/simge/umbrella.png\": \"40310c005cf390796e3558d7d2a07586\", \"assets/FontManifest.json\": \"ab4cbe555b28173df2e4658290f69e32\", \"assets/fonts/fallback/Roboto-Regular.ttf\": \"79e851404657dac2106b3d22ad256d47\", \"assets/fonts/MaterialIcons-Regular.otf\": \"a0ab79b6ff833377660730b37a33e8c6\", \"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf\": \"9d8d1c5ec8089b5396386bd145d98f12\", \"assets/packages/material_ui/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/stretch_effect.frag\": \"ab412f07a5b9b50b67a885b24dbe1692\", \"canvaskit/canvaskit.js\": \"4719b51c8e2a4e2371c3b35286db039e\", \"canvaskit/canvaskit.wasm\": \"f3c2ff164f324217ebe1d84900110e42\", \"canvaskit/chromium/canvaskit.js\": \"b836e30a284ba783ffc91cc6adbedaa5\", \"canvaskit/chromium/canvaskit.wasm\": \"e269e717aad848981ed07db8573b4f79\", \"favicon.png\": \"2898396677d5d52fd91d66035224c6e6\", \"flutter.js\": \"d2e7708f08b4a5b2a1bcd9671d2ff96f\", \"flutter_bootstrap.js\": \"aa6ff0a9da8e1a4741a16f3c098171a1\", \"icons/apple-touch-icon-120.png\": \"cb3f3e8745200988de116cded6f43d88\", \"icons/apple-touch-icon-152.png\": \"70406e21aa781fd3e6c3e7ed00053350\", \"icons/apple-touch-icon-167.png\": \"ba49cde92b9a4e9ba60f362a25b350ba\", \"icons/apple-touch-icon-180.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"icons/apple-touch-icon.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"icons/Icon-192.png\": \"41468a8ece40f3e79df1ff19dc2fec01\", \"icons/Icon-512.png\": \"6c2ea5690485a33ea50cacbb38dc57fb\", \"icons/Icon-maskable-192.png\": \"06bfe6c0519700028b4d60f43dfca53f\", \"icons/Icon-maskable-512.png\": \"709cd300be60f467b0c99e28855849b2\", \"main.dart.js\": \"7ec199b6d3ed4b0b00fc69f09b4da429\", \"manifest.json\": \"1888a73335a4bfed2cf40202078ef820\"}");
  } catch (_) {
    return {};
  }
})();
// Liste yazılmamışsa (geliştirme: flutter run) hiçbir isteğe karışılmaz.
const HAZIR = Object.keys(DOSYALAR).length > 0;
const KAPSAM = new URL('./', self.location).pathname; // /ksru/
// Listedeki boş yol ana sayfadır (/ksru/). Boş göreli adres sw.js'in kendisine çözüldüğü için './' olarak verilir.
const adres = (yol) => new URL(yol || './', self.location).href;
// Adres yolu (kodlanmış hâliyle) → listedeki dosya yolu.
const YOLLAR = new Map(Object.keys(DOSYALAR).map((yol) => [new URL(adres(yol)).pathname, yol]));
const ESLE = { ignoreVary: true };
// Her zaman ağdan okunanlar (servis çalışanı karışmaz).
const AGDAN = new Set(['surum.txt', 'sw.js']);
// Açık sayfaların sürümleri: istemci kimliği → "sürüm|kayıt zamanı". Servis çalışanı durup yeniden başlasa da kaybolmasın
// diye ayrı bir önbellekte tutulur; bellekteki kopya yalnızca hız içindir.
const ISTEMCI = 'ksru1i';
const istemciler = new Map();
const istemciAnahtari = (id) => adres('__istemci/' + encodeURIComponent(id));
const ES_ZAMANLI = 6;
const DENEME = 3;
const SURE = 120000;

// Chrome/Edge (Chromium) CanvasKit'in kendi sürümünü (canvaskit/chromium/) kullanır; Safari ve diğerleri canvaskit/'in kendisini.
// Kurulumda yalnızca bu tarayıcının kullanacağı indirilir (iPhone'da gereksiz 3 MB inmez); öteki istenirse ağdan alınır.
const chromium = (() => {
  try {
    const m = self.navigator.userAgentData;
    return !!(m && m.brands && m.brands.some((b) => b.brand === 'Chromium'));
  } catch (_) {
    return false;
  }
})();
const kurulacak = (yol) => !yol.startsWith('canvaskit/') || yol.startsWith('canvaskit/chromium/') === chromium;

async function ozetTutar(yanit, ozet) {
  if (!self.crypto || !self.crypto.subtle) return true;
  const h = new Uint8Array(await self.crypto.subtle.digest('SHA-256', await yanit.arrayBuffer()));
  let s = '';
  for (let i = 0; i < h.length && s.length < ozet.length; i++) s += (h[i] < 16 ? '0' : '') + h[i].toString(16);
  return s === ozet;
}

async function zamanliGetir(u, kip) {
  const k = new AbortController();
  const z = setTimeout(() => k.abort(), SURE);
  try {
    const y = await fetch(u, { cache: kip, credentials: 'same-origin', signal: k.signal });
    if (!y.ok || y.type !== 'basic') return null;
    // Gövde burada tümüyle okunur (süre sınırı indirmeyi de kapsasın); yönlendirilmiş yanıt sayfa açılışında kullanılamadığı
    // için yanıt her durumda yeniden kurulur.
    const govde = await y.arrayBuffer();
    const baslik = new Headers();
    const tur = y.headers.get('content-type');
    if (tur) baslik.set('content-type', tur);
    return new Response(govde, { status: 200, headers: baslik });
  } finally {
    clearTimeout(z);
  }
}

// Önce düz adres (tarayıcı kendi kopyasını doğrulayarak kullanır); özet tutmazsa dağıtım ağı eski kopyayı veriyordur:
// özet ekli adresle, hiçbir ara önbelleğe takılmadan yeniden istenir.
async function agdanAl(yol, ozet) {
  for (const [u, kip] of [[adres(yol), 'no-cache'], [adres(yol) + '?v=' + ozet, 'no-store']]) {
    const y = await zamanliGetir(u, kip);
    if (y && (await ozetTutar(y.clone(), ozet))) return y;
  }
  return null;
}

async function birDosya(c, yol, ozet, kaynaklar) {
  const anahtar = adres(yol);
  const var_ = await c.match(anahtar, ESLE);
  if (var_ && (await ozetTutar(var_, ozet))) return; // yarıda kalmış kurulumdan
  for (const ad of kaynaklar) {
    // Kaynak önbellek kurulum sürerken silinmiş olabilir; açmak onu boş olarak yeniden yaratır.
    if (!(await caches.has(ad))) continue;
    const eski = await (await caches.open(ad)).match(anahtar, ESLE);
    if (eski && eski.ok && (await ozetTutar(eski.clone(), ozet))) {
      await c.put(anahtar, eski);
      return;
    }
  }
  for (let d = 0; d < DENEME; d++) {
    try {
      const y = await agdanAl(yol, ozet);
      if (y) {
        await c.put(anahtar, y);
        return;
      }
    } catch (_) {}
    await new Promise((coz) => setTimeout(coz, 1500 * (d + 1)));
  }
  throw new Error('indirilemedi: ' + yol);
}

async function kur() {
  const c = await caches.open(ONBELLEK);
  const kaynaklar = (await caches.keys()).filter((ad) => ad !== ONBELLEK && ad !== ISTEMCI && ad.startsWith('ksru'));
  const yollar = Object.keys(DOSYALAR).filter(kurulacak);
  let sira = 0;
  const isci = async () => {
    while (sira < yollar.length) {
      const yol = yollar[sira++];
      await birDosya(c, yol, DOSYALAR[yol], kaynaklar);
    }
  };
  await Promise.all(Array.from({ length: ES_ZAMANLI }, isci));
  // Son denetim: kurulum sürerken önbellek silinmiş olabilir (tarayıcı yer açarken ya da başka bir sürüm devreye girerken).
  for (const yol of yollar) {
    if (!(await c.match(adres(yol), ESLE))) throw new Error('eksik: ' + yol);
  }
}

async function istemciYaz(id, surum) {
  if (!id || typeof surum !== 'string' || !/^[0-9A-Za-z_-]{1,63}$/.test(surum)) return;
  istemciler.set(id, surum);
  await (await caches.open(ISTEMCI)).put(istemciAnahtari(id), new Response(surum + '|' + Date.now()));
}

async function istemciSurumu(id) {
  if (!id) return null;
  if (istemciler.has(id)) return istemciler.get(id);
  const y = await (await caches.open(ISTEMCI)).match(istemciAnahtari(id));
  const s = y ? (await y.text()).split('|')[0] : null;
  // Bilinmeyen istemci belleğe alınmaz: sayfa sürümünü az sonra bildirebilir.
  if (s) istemciler.set(id, s);
  return s;
}

// Kapanmış sayfaların kayıtları ve artık hiçbir açık sayfanın kullanmadığı ESKİ sürüm önbellekleri silinir. Daha yeni bir
// sürümün (o sırada kurulmakta olabilir) önbelleğine dokunulmaz: sürüm damgası tarih-saatle başladığı için sıralanabilir.
async function temizle() {
  const canli = new Set((await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).map((c) => c.id));
  const kayitlar = await caches.open(ISTEMCI);
  const kullanilan = new Set();
  for (const istek of await kayitlar.keys()) {
    const id = decodeURIComponent(new URL(istek.url).pathname.split('/').pop());
    const y = await kayitlar.match(istek);
    const [surum, zaman] = y ? (await y.text()).split('|') : [];
    // Yeni açılan sayfa bir an için listede görünmeyebilir: yarım dakikadan yeni kayıtlar silinmez.
    if (canli.has(id) || Date.now() - (+zaman || 0) < 30000) kullanilan.add(surum);
    else {
      await kayitlar.delete(istek);
      istemciler.delete(id);
    }
  }
  for (const ad of await caches.keys()) {
    const eskiSurum = ad.startsWith(ONEK) && ad < ONBELLEK && !kullanilan.has(ad.slice(ONEK.length));
    if (eskiSurum) await caches.delete(ad);
  }
}

self.addEventListener('install', (e) => {
  // Kurulum tam ve doğrulanmışsa beklemeden devreye girilir; açık sayfalar kendi sürümlerinin dosyalarını almayı sürdürür.
  e.waitUntil(HAZIR ? kur().then(() => self.skipWaiting()) : self.skipWaiting());
});

self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      if (HAZIR) {
        await temizle().catch(() => {});
        // Aynı adreste (emekci67.github.io) başka Flutter uygulamaları olabilir: Flutter'ın eski önbelleklerinden yalnızca
        // bu uygulamanın adresine (/ksru/) ait kayıtlar silinir.
        for (const ad of ['flutter-app-cache', 'flutter-temp-cache', 'flutter-app-manifest']) {
          if (!(await caches.has(ad))) continue;
          const c = await caches.open(ad);
          for (const istek of await c.keys()) {
            const yol = new URL(istek.url).pathname;
            if (yol.startsWith(KAPSAM)) await c.delete(istek);
          }
        }
      }
      await self.clients.claim();
    })()
  )
);

// Sayfa ile konuşma: 'surum' → bu çalışanın sürümü; { tur: 'sayfa', surum } → sayfa kendi sürümünü bildirir.
self.addEventListener('message', (e) => {
  const v = e.data;
  if (v === 'surum' && e.ports && e.ports[0]) e.ports[0].postMessage(SURUM);
  else if (HAZIR && v && v.tur === 'sayfa' && e.source && e.source.id) {
    e.waitUntil(
      istemciYaz(e.source.id, v.surum)
        .then(temizle)
        .catch(() => {})
    );
  }
});

self.addEventListener('fetch', (e) => {
  if (!HAZIR) return;
  const istek = e.request;
  if (istek.method !== 'GET' || istek.headers.has('range')) return;
  const u = new URL(istek.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(KAPSAM)) return;
  if (AGDAN.has(u.pathname.slice(KAPSAM.length))) return;
  e.respondWith(yanitla(e, u));
});

async function yanitla(olay, u) {
  const istek = olay.request;
  // Sayfa açılışı (navigate) ve ana sayfa tek kayıttır: /ksru/, /ksru/index.html, /ksru/?... hepsi aynı kopyayı kullanır.
  const sayfa = istek.mode === 'navigate';
  const anaSayfa = sayfa || u.pathname === KAPSAM + 'index.html';
  if (sayfa) {
    // Açılan sayfa bu sürümündür (sayfa ayrıca kendisi de bildirir; eski Safari'de bu kimlik bulunmaz).
    if (olay.resultingClientId) olay.waitUntil(istemciYaz(olay.resultingClientId, SURUM).catch(() => {}));
  } else {
    // Başka (eski) sürümle açılmış sayfa, o sürümün önbelleği durdukça dosyalarını oradan alır.
    const s = await istemciSurumu(olay.clientId).catch(() => null);
    if (s && s !== SURUM) {
      if (await caches.has(ONEK + s)) {
        const y = await (await caches.open(ONEK + s)).match(anaSayfa ? adres('') : u.origin + u.pathname, ESLE);
        if (y) return y;
      }
      // O sürümde yoksa bu sürümün dosyası VERİLMEZ (eski sayfaya yeni sürümün kodu karışmasın); sayfa "Güncelle" gösterir.
      // Listede olmayanlar (version.json…) aşağıda ağdan okunmayı sürdürür.
      if (anaSayfa || YOLLAR.has(u.pathname)) return Response.error();
    }
  }
  const yol = anaSayfa ? '' : YOLLAR.get(u.pathname);
  // Listede olmayanlar (version.json…) ağdan okunur.
  if (yol === undefined) return fetch(istek);
  const anahtar = adres(yol);
  const c = await caches.open(ONBELLEK);
  const kopya = await c.match(anahtar, ESLE);
  if (kopya) return kopya;
  // Önbellekte yok (tarayıcı yer açmış ya da bu tarayıcının kullanmadığı sanılan dosya): ağdan zaman sınırıyla alınır ve
  // yalnızca bu sürümün dosyasıysa (özeti tutuyorsa) verilir ve saklanır; başka sürümün dosyası sayfaya gitmez.
  const y = await agdanAl(yol, DOSYALAR[yol]).catch(() => null);
  if (!y) return sayfa ? cevrimdisiSayfa() : Response.error();
  olay.waitUntil(c.put(anahtar, y.clone()).catch(() => {}));
  return y;
}

function cevrimdisiSayfa() {
  const html =
    '<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="background:#0E1322;color:#E8EAF6;font:16px/1.5 -apple-system,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px;box-sizing:border-box">' +
    '<div><h2>İnternet bağlantısı yok</h2><p>KSRU Sınavı ilk açılışta internetten indirilir. Bağlanınca yeniden deneyin; sonraki açılışlarda internetsiz de çalışır.</p>' +
    '<button onclick="location.reload()" style="border:0;border-radius:14px;padding:12px 18px;font-size:16px;background:#8C9EFF;color:#0E1322">Yeniden dene</button></div></body></html>';
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
