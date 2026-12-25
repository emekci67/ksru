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
// 20261225-212001-69f75a4c ve __KSRU_DOSYALAR__ değerlerini araclar/web_hazirla.py yazar (dosya yolu → özet).
const SURUM = '20261225-212001-69f75a4c';
const ONEK = 'ksru1-';
const ONBELLEK = ONEK + SURUM;
const DOSYALAR = (() => {
  try {
    return JSON.parse("{\"\": \"6d0e7ce5811f9cf077edd13b7c1ff11e\", \"apple-touch-icon-precomposed.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"apple-touch-icon.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"assets/AssetManifest.bin\": \"7c7076bda0af0344ee0e7c1b7ff283dd\", \"assets/AssetManifest.bin.json\": \"b2c8358f95c7a57a069cfe7eed73bb15\", \"assets/assets/fonts/ksru_yedek/KSRUYedek-Bold.ttf\": \"8c42a58fc0df71885cd5e38d39d6f304\", \"assets/assets/fonts/ksru_yedek/KSRUYedek-Regular.ttf\": \"341f272231ac352f4438a958d7851a32\", \"assets/assets/fonts/Nunito-Bold.ttf\": \"1a025dfce6e6e03bbe31ba82277ec5ed\", \"assets/assets/fonts/Nunito-ExtraBold.ttf\": \"c5776505c7b3df3c3ca763477b795d6b\", \"assets/assets/fonts/Nunito-Regular.ttf\": \"9ecbdba35fa74f10a1a916c31649b802\", \"assets/assets/fonts/Nunito-SemiBold.ttf\": \"1506fc96971e84d1a4ca89f0d1157a88\", \"assets/assets/icerik/.gitkeep\": \"e3b0c44298fc1c149afbf4c8996fb924\", \"assets/assets/icerik/ANL_00.json\": \"769160d812f1493c24bd57f8cc1876d3\", \"assets/assets/icerik/ANL_01.json\": \"80e0e2fcf3df9ba4b0dbef6095e2143b\", \"assets/assets/icerik/ANL_02.json\": \"4987c7cc129cbeff48faf7dcebed356e\", \"assets/assets/icerik/ANL_03.json\": \"7bd4450f41b833c15d0f5d57773ac77f\", \"assets/assets/icerik/ANL_04.json\": \"60cb042186ad5b1aa43a702193fa8717\", \"assets/assets/icerik/ANL_05.json\": \"cacf224b10ded5804630cf0138cc8a7e\", \"assets/assets/icerik/ANL_06.json\": \"50c0dfd910059dab66d76c24a1602857\", \"assets/assets/icerik/ANL_07.json\": \"4de6fb87c48dd881f3134c5d15966616\", \"assets/assets/icerik/ANL_08.json\": \"6e93821c1458de133ed76d84ad962af6\", \"assets/assets/icerik/ANL_09.json\": \"eb6900b5db3e7e7b0e8baf20cbd3db3c\", \"assets/assets/icerik/ANL_10.json\": \"a4e4286604765363da2f0c88a297b56a\", \"assets/assets/icerik/ANL_11.json\": \"930dbe72d0018616b5023f8384ca7e65\", \"assets/assets/icerik/ANL_12.json\": \"9d9bf671c3978d7ee184fc9345721c7c\", \"assets/assets/icerik/ANL_13.json\": \"a918da34e7394cf665f24de278214d59\", \"assets/assets/icerik/ANL_14.json\": \"f2fdc1a7cb3e31a2481801de15a5b39b\", \"assets/assets/icerik/ANL_15.json\": \"d526818f146a27281b3aa008caf39feb\", \"assets/assets/icerik/ANL_16.json\": \"d547f268e8bc707cb8959defaf66c345\", \"assets/assets/icerik/CIK_2024_09.json\": \"442b4f24d4c9cf9a50d07a13693d373c\", \"assets/assets/icerik/CIK_2024_11.json\": \"4de604dd1094033505f3cea92a8116eb\", \"assets/assets/icerik/CIK_2025_01.json\": \"94ada3e831ffb5f43970b285d01ecbc0\", \"assets/assets/icerik/CIK_2025_04.json\": \"a67f74de2ff2398cfda6e90fb45c6095\", \"assets/assets/icerik/CIK_2025_06.json\": \"823c51f341f77a5fbe2d93db9fee2f7d\", \"assets/assets/icerik/CIK_2025_11.json\": \"806b30e4d0179c414ccd2ad280322aa1\", \"assets/assets/icerik/CIK_2026_06.json\": \"accdceef031bda53618682c34271caf3\", \"assets/assets/icerik/DIG_B09.json\": \"08171ecdec1d9e672ce98c458d73f502\", \"assets/assets/icerik/DIG_B10.json\": \"222e367ea9099e0ec2ce6a7952719aa4\", \"assets/assets/icerik/DIG_B11.json\": \"187bec339d28a460bb49762bd1cdb244\", \"assets/assets/icerik/DIG_B12.json\": \"3afc9f4d63c734530c4f17c59b114925\", \"assets/assets/icerik/DIG_B13.json\": \"de638e1970950225166c3793b365acd6\", \"assets/assets/icerik/DIG_B14.json\": \"bf39cd8ec314efa7fc56b6ef2130cfa0\", \"assets/assets/icerik/DIG_B15.json\": \"b120c640ab8fce02e4c47e92272e8ae4\", \"assets/assets/icerik/kaynaklar.json\": \"6ae850e42f88de14285dff2bd5b60fbf\", \"assets/assets/icerik/KSRU_D1.json\": \"1297f549a06050cd7fd9020365700526\", \"assets/assets/icerik/KSRU_D2.json\": \"7afa92d907c44116222bc52958c95041\", \"assets/assets/icerik/KSRU_D3.json\": \"ef1f53edc7e7f025a9c06960446b1ede\", \"assets/assets/icerik/manifest.json\": \"44c313ed6b876c070947fdbc20654bac\", \"assets/assets/icerik/MII_B16.json\": \"a8f36e5a3a5cf5571232ceb0da4a15aa\", \"assets/assets/icerik/MII_B17.json\": \"be810b518c55518f3fa2df986476449c\", \"assets/assets/icerik/MII_B18.json\": \"d0693a83ebdd51dffffd348b494c9969\", \"assets/assets/icerik/REH_00.json\": \"ea5ebfe52018e1f4c7024652ee423a8b\", \"assets/assets/icerik/REH_01.json\": \"ee5ecdfd196d49abed462e2e677a14fd\", \"assets/assets/icerik/REH_02.json\": \"1385d3d5434145106f4af9f029a590d3\", \"assets/assets/icerik/REH_03.json\": \"8c67a1f856b96e0ab4576ff221fad3e5\", \"assets/assets/icerik/REH_04.json\": \"66627c4bb04feb35c83cca84bddf90b2\", \"assets/assets/icerik/REH_05.json\": \"d7e596096becf3057d31fd296224d9f5\", \"assets/assets/icerik/REH_06.json\": \"5f8f5b894352d97747322464796363cd\", \"assets/assets/icerik/REH_07.json\": \"a05638ed632b4c1a058ba8bcdf538fc3\", \"assets/assets/icerik/REH_08.json\": \"e4335cd77226a0584e4a521866b19766\", \"assets/assets/icerik/REH_09.json\": \"eb71326035cf17e73c19daa0d7da4cc5\", \"assets/assets/icerik/TEO_B05.json\": \"e7afbd74e59c3ce2a72c1db7da37c067\", \"assets/assets/icerik/TEO_B06.json\": \"7e682db3e34d490004bc4d978c687ae0\", \"assets/assets/icerik/TEO_B07.json\": \"7ab20460f658d30ca660888112f3d160\", \"assets/assets/icerik/TEO_B08.json\": \"cd36bc93f0f597e4e78bdc3dd929919b\", \"assets/assets/icerik/UYG_B01.json\": \"d90619d19858a06b87fbbb2708e6c06e\", \"assets/assets/icerik/UYG_B02.json\": \"75ba35b990859332ea7a12c89ae94931\", \"assets/assets/icerik/UYG_B03.json\": \"31edb323e83e3afaf57dda01f4b9e502\", \"assets/assets/icerik/UYG_B04.json\": \"137e1e5935f6506741e83258df8c5d92\", \"assets/assets/lisans/apache_2.txt\": \"49bbe9114e49214df2ccc324cb3ac8d1\", \"assets/assets/lisans/dejavu.txt\": \"3f1a11bc99a21ddb62d0eb9f3ed2e1b5\", \"assets/assets/lisans/fluent_emoji_mit.txt\": \"9906940f61b1f0b533fa7d99baf55178\", \"assets/assets/lisans/nunito_ofl.txt\": \"656f26016ddc144bc5f77951bc9c3dd4\", \"assets/assets/simge/abacus.png\": \"85d0c6771052754de74aef75c4643dae\", \"assets/assets/simge/balance_scale.png\": \"eb15c97b92556bb2d3ced0c40a1110f8\", \"assets/assets/simge/bank.png\": \"40feb8e05d78842f4824b5e34dc25b16\", \"assets/assets/simge/bar_chart.png\": \"0d83833e992b128aa00b85220fc2f777\", \"assets/assets/simge/bookmark.png\": \"23e7f305882c70e9bc875a4bdb3bf456\", \"assets/assets/simge/books.png\": \"36f75eaa1e1a849fc950f43962b447c2\", \"assets/assets/simge/briefcase.png\": \"b1cee11c4212de4d401109251f79ee87\", \"assets/assets/simge/bullseye.png\": \"2b2a2d9eec76c5649b8207b050f9135c\", \"assets/assets/simge/card_index_dividers.png\": \"a995ccc3acb244234587675ffab838ab\", \"assets/assets/simge/chart_increasing.png\": \"dd5e6b29aa4067c5a4d9e15211949783\", \"assets/assets/simge/gear.png\": \"415296d4fadabc2e0f6593143ea63294\", \"assets/assets/simge/graduation_cap.png\": \"af7b4d07c067b9cdb4fa7b717c1c2bcb\", \"assets/assets/simge/high_voltage.png\": \"f8f9d3ed8a6f350f1e3f009fb8b3f3bc\", \"assets/assets/simge/joker.png\": \"f08837fd5257214390ed5a4dd59b6f8a\", \"assets/assets/simge/ksru_logo.png\": \"b99ce082b0eaec0d1203ecce06bc3073\", \"assets/assets/simge/light_bulb.png\": \"df7b09aa18301507e6fb8c279df66d9a\", \"assets/assets/simge/locked_with_key.png\": \"abbbf211bc22973bd6697e18d130b1e0\", \"assets/assets/simge/magnifying_glass_tilted_left.png\": \"e8fea91e4652a36486aa9392a67873c9\", \"assets/assets/simge/memo.png\": \"bddf602ea6a0988a77ef51187a3ac8b5\", \"assets/assets/simge/newspaper.png\": \"57d73f2f7135b8ec56815285af79e4f8\", \"assets/assets/simge/open_book.png\": \"c6b7de9724d8ca47f900238d8cb34c2a\", \"assets/assets/simge/party_popper.png\": \"70a8e2f9daf1646be9e773751b7f3b6b\", \"assets/assets/simge/puzzle_piece.png\": \"c0f47e02e87bd61118985d8ab7b5f40f\", \"assets/assets/simge/seedling.png\": \"b16c51b1b36c68b87bc05b92841d3cbd\", \"assets/assets/simge/speaker_high_volume.png\": \"fd343b44a0fd2de6019a24a061d7954b\", \"assets/assets/simge/stopwatch.png\": \"8dc8f855072855723fde9ef8d6ce5b25\", \"assets/assets/simge/trophy.png\": \"7c4a9805f354eb2aec35063a95a40433\", \"assets/assets/simge/umbrella.png\": \"40310c005cf390796e3558d7d2a07586\", \"assets/FontManifest.json\": \"ab4cbe555b28173df2e4658290f69e32\", \"assets/fonts/fallback/Roboto-Regular.ttf\": \"79e851404657dac2106b3d22ad256d47\", \"assets/fonts/MaterialIcons-Regular.otf\": \"6241a0261bae637d84100040e0771ddb\", \"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf\": \"9d8d1c5ec8089b5396386bd145d98f12\", \"assets/packages/material_ui/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/ink_sparkle.frag\": \"2dca5ab93d4ec29e963f996f3916320b\", \"assets/shaders/stretch_effect.frag\": \"ab412f07a5b9b50b67a885b24dbe1692\", \"canvaskit/canvaskit.js\": \"4719b51c8e2a4e2371c3b35286db039e\", \"canvaskit/canvaskit.wasm\": \"f3c2ff164f324217ebe1d84900110e42\", \"canvaskit/chromium/canvaskit.js\": \"b836e30a284ba783ffc91cc6adbedaa5\", \"canvaskit/chromium/canvaskit.wasm\": \"e269e717aad848981ed07db8573b4f79\", \"favicon.png\": \"2898396677d5d52fd91d66035224c6e6\", \"flutter.js\": \"d2e7708f08b4a5b2a1bcd9671d2ff96f\", \"flutter_bootstrap.js\": \"aa6ff0a9da8e1a4741a16f3c098171a1\", \"icons/apple-touch-icon-120.png\": \"cb3f3e8745200988de116cded6f43d88\", \"icons/apple-touch-icon-152.png\": \"70406e21aa781fd3e6c3e7ed00053350\", \"icons/apple-touch-icon-167.png\": \"ba49cde92b9a4e9ba60f362a25b350ba\", \"icons/apple-touch-icon-180.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"icons/apple-touch-icon.png\": \"283c755e80e6324a3b7c8c59fdb30315\", \"icons/Icon-192.png\": \"41468a8ece40f3e79df1ff19dc2fec01\", \"icons/Icon-512.png\": \"6c2ea5690485a33ea50cacbb38dc57fb\", \"icons/Icon-maskable-192.png\": \"06bfe6c0519700028b4d60f43dfca53f\", \"icons/Icon-maskable-512.png\": \"709cd300be60f467b0c99e28855849b2\", \"main.dart.js\": \"69f75a4cfdfaf693675d13bec7f1c40a\", \"manifest.json\": \"9691dd967a4108b3669aea46db1ed64b\"}");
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
