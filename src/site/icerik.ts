// SİTENİN TÜM İÇERİĞİ BU DOSYADADIR. Değiştirip kaydettiğinizde (commit) site birkaç dakika içinde güncellenir.
// Kurallar: tırnak ve virgülleri silmeyin. Başlıklarda *kelime* = vurgulu yazı, yeni satır = alt satır.
export const ICERIK = {
  // ───── GÖRSELLER. Dosyayı public/assets/ içine koyun, yolunu buraya yazın. Boş ("") bırakılan görsel gösterilmez.
  // projectsHeader: "Projelerimiz" sayfasının başlık yazısının arkasına konacak görsel (müşteriden bekleniyor).
  images: {
    logo: "assets/logo.webp",
    hero: "assets/arka-plan-adalet.jpg",
    calculators: "assets/arka-plan-adalet.jpg",
    contact: "assets/arka-plan-iletisim.jpg",
    projectsHeader: "",
  },

  // ───── İLETİŞİM BİLGİLERİ. whatsapp: başında 90 ile, boşluksuz.
  contact: {
    phone: "0 551 590 73 40",
    whatsapp: "905515907340",
    email: "av.metinkazan@gmail.com",
    address: "30 Ağustos Mah. Hikmet Özer Cd. No: 28/2, 06794 Etimesgut / ANKARA",
    hours: "Pazartesi - Cuma · 09:00 - 17:00",
    maps: "https://maps.google.com/?cid=11434754827322580804",
  },

  // ───── DIŞ BAĞLANTILAR
  links: {
    facebook: "https://www.facebook.com/100054327588549",
    fikir: "https://fikircografyasi.com/yazarlar/metin-kazan",
    dibace: "https://www.dibace.net/author/metin-kazan-yazdi/",
  },

  // ───── HESAPLAMA ARAÇLARI. on: true = açık, false = kapalı. Satır sırası, sitedeki sıradır.
  calcs: [
    { id: "infaz", on: true },
    { id: "kidem", on: true },
    { id: "arabuluculuk", on: true },
    { id: "kira", on: true },
    { id: "faiz", on: true },
    { id: "vekalet", on: true },
    { id: "harc", on: true },
    { id: "tapu", on: true },
    { id: "miras", on: true },
    { id: "iscilik", on: true },
  ],

  // ───── EKİP. photo boşsa adın baş harfleri gösterilir.
  team: [
    {
      id: "metin-kazan",
      name: "Av. Arb. Metin Kazan",
      title: "Kurucu Avukat · Arabulucu · Yazar",
      photo: "",
      bio: `1972'de Almanya'da doğdu. 1995'te İstanbul Üniversitesi Hukuk Fakültesi'nden mezun oldu; Anadolu Üniversitesi Sosyoloji ve Felsefe bölümlerini de bitirdi.

1996'da avukatlık stajını tamamladı, 1997'de Tokat Zile'de hâkim adaylığına başladı. 2000 yılında Ağrı Patnos'ta Cumhuriyet savcısı; Zile ve Ünye'de Hazine avukatı; Maliye Bakanlığı Muhakemat Genel Müdürlüğünde Müşavir Hazine avukatı olarak görev yaptı. 2012-2014 yıllarında Kuluncak ve Hekimhan'da Cumhuriyet savcılığı, 2014-2017 yıllarında Yargıtay 14. ve 15. Ceza Dairelerinde tetkik hâkimliği yaptı.

2017'den bu yana avukat ve arabulucu olarak çalışıyor. Hazine Davaları, Bir Anlam Arayışı, Hakikati Bulma Çabası, Toplumsal Sorunları Çözebilmek, Ortak Paydada Buluşma ve Birlikte Yaşama Kültürü kitaplarının yazarıdır; Fikir Coğrafyası ve dibace.net'te deneme yazıları yayımlamaktadır.`,
    },
  ],

  // ───── PROJELERİMİZ. Kitaplar ve ileride eklenecek alt başlıklar (ör. Plaketler). style: "book" = kitap kapağı, "card" = geniş kart.
  projects: [
    {
      id: "kitaplarimiz",
      title: "Kitaplarımız",
      desc: "",
      style: "book",
      items: [
        {
          id: "gayrimenkul-hukukundan-dogan-hazine-davalari",
          title: "Hazine Davaları",
          info: "Maliye Bakanlığı SGB Yayını · 2012",
          desc: "Taşınmaz hukukundan doğan Hazine davalarını ele alan mesleki çalışma.",
          link: "",
          image: "assets/kitap-hazine-davalari.webp",
        },
        {
          id: "bir-anlam-arayisi",
          title: "Bir Anlam Arayışı",
          info: "Gülnar Yayınları",
          desc: "Anlam arayışı üzerine denemeler.",
          link: "https://www.kitapyurdu.com/yazar/metin-kazan/225761.html",
          image: "assets/kitap-bir-anlam-arayisi.webp",
        },
        {
          id: "hakikati-bulma-cabasi",
          title: "Hakikati Bulma Çabası",
          info: "Armoni Yayıncılık · 166 sayfa",
          desc: "Hayatın anlamı ve hakikat arayışı üzerine denemeler.",
          link: "https://www.dr.com.tr/kitap/hakikati-bulma-cabasi/edebiyat/deneme-yazin/urunno=0002169763001",
          image: "assets/kitap-hakikati-bulma-cabasi.webp",
        },
        {
          id: "toplumsal-sorunlari-cozebilmek",
          title: "Toplumsal Sorunların Çözümü",
          info: "S.S International Publishing · 2024 · 221 sayfa",
          desc: "Toplumsal sorunların kaynakları ve çözüm yolları üzerine.",
          link: "https://www.dr.com.tr/kitap/toplumsal-sorunlari-cozebilmek/basvuru/is-ekonomi-hukuk/yonetim-is-gelistirme-kalite/urunno=0002113008001",
          image: "assets/kitap-toplumsal-sorunlarin-cozumu.webp",
        },
        {
          id: "ortak-paydada-bulusmak",
          title: "Ortak Paydada Buluşma",
          info: "Armoni Yayıncılık · 2023 · 184 sayfa",
          desc: "Toplumsal barış, ortak akıl ve tarihten alınacak dersler üzerine.",
          link: "https://www.kitapyurdu.com/kitap/ortak-paydada-bulusmak/665908.html",
          image: "assets/kitap-ortak-paydada-bulusma.webp",
        },
        {
          id: "toplumsal-sorunlarin-cozumu",
          title: "Toplumsal Sorunların Çözümü",
          info: "Armoni Yayıncılık",
          desc: "Toplumsal sorunların çözümüne dair yazılar.",
          link: "https://www.bkmkitap.com/metin-kazan-kitaplalri",
          image: "assets/kitap-toplumsal-sorunlarin-cozumu-armoni.webp",
        },
      ],
    },
  ],

  // ───── OFİS GALERİSİ. caption: fotoğrafın altındaki yazı (boş olabilir).
  gallery: [
    { id: "ofis-1", image: "assets/ofis-1.webp", caption: "" },
    { id: "ofis-2", image: "assets/ofis-2.webp", caption: "" },
    { id: "ofis-3", image: "assets/ofis-3.webp", caption: "" },
  ],

  // ───── ÇALIŞMA İLKELERİ
  principles: [
    { id: "duzenli-bilgilendirme", t: "Düzenli bilgilendirme", d: "Dosyanızdaki her gelişmeyi zamanında ve anlaşılır biçimde paylaşırız." },
    { id: "once-uzlasma", t: "Önce uzlaşma", d: "Uygun dosyalarda arabuluculukla daha hızlı ve masrafsız çözüm ararız." },
    { id: "gizlilik", t: "Gizlilik", d: "Paylaştığınız tüm bilgiler avukatlık sır saklama yükümlülüğü kapsamındadır." },
    { id: "yazili-ucret", t: "Yazılı ücret sözleşmesi", d: "Ücret, işin başında yazılı olarak ve açıkça belirlenir." },
  ],

  // ───── SIK SORULAN SORULAR
  faq: [
    {
      id: "ilk-gorusme",
      q: "İlk görüşme nasıl yapılıyor?",
      a: "WhatsApp veya telefonla randevu oluşturduktan sonra Etimesgut'taki ofisimizde yüz yüze görüşürüz. Görüşmeye dosyanızla ilgili belgeleri getirmeniz süreci hızlandırır.",
    },
    {
      id: "avukatlik-ucreti",
      q: "Avukatlık ücreti nasıl belirleniyor?",
      a: "Ücret, işin kapsamına göre ve Avukatlık Asgari Ücret Tarifesi gözetilerek işin başında yazılı sözleşmeyle belirlenir.",
    },
    {
      id: "dosya-takibi",
      q: "Dosyamın durumunu nasıl takip ederim?",
      a: "Dosyanızdaki her önemli gelişmeyi size düzenli olarak bildiririz. Sorularınız için WhatsApp hattımızdan da ulaşabilirsiniz.",
    },
    {
      id: "arabuluculuk-nedir",
      q: "Arabuluculuk nedir, hangi dosyalarda zorunlu?",
      a: "Arabuluculuk, tarafların tarafsız bir arabulucu eşliğinde uyuşmazlığı mahkemeye gitmeden çözmesidir. İşçi-işveren, ticari, tüketici, kira, kat mülkiyeti, komşuluk ve ortaklığın giderilmesi uyuşmazlıklarında dava açmadan önce zorunludur.",
    },
    {
      id: "hesaplama-kesin-mi",
      q: "Sitedeki hesaplama araçlarının sonucu kesin mi?",
      a: "Hayır. İnfaz, kıdem-ihbar ve arabuluculuk ücreti araçları genel kurallara göre tahmin üretir. Kesin sonuç için dosyanızın avukat tarafından incelenmesi gerekir.",
    },
  ],

  // ───── MAKALELER. Paragraflar arasında boş satır; "## " ile başlayan satır ara başlıktır.
  articles: [
    {
      id: "zorunlu-arabuluculuk-hangi-davalarda",
      title: "Dava şartı arabuluculuk hangi uyuşmazlıklarda zorunlu?",
      category: "Arabuluculuk",
      date: "2026-12-10",
      image: "",
      summary: "Bazı uyuşmazlıklarda dava açmadan önce arabulucuya başvurmak kanuni bir zorunluluktur. Hangi dosyaların bu kapsamda olduğunu ve sürecin nasıl işlediğini özetledik.",
      body: `Dava şartı arabuluculuk, belirli uyuşmazlıklarda mahkemeye gitmeden önce tarafların arabulucu huzurunda bir araya gelmesini zorunlu kılar. Arabulucuya başvurulmadan açılan dava, usulden reddedilir.

## Hangi uyuşmazlıklar kapsamda?

İşçi ile işveren arasındaki alacak ve tazminat talepleri ile işe iade istemleri; konusu para olan ticari alacak ve tazminat talepleri; tüketici hakem heyeti sınırını aşan tüketici uyuşmazlıkları; kira ilişkisi, kat mülkiyeti ve komşu hakkından doğan uyuşmazlıklar ile ortaklığın giderilmesi talepleri dava şartı arabuluculuk kapsamındadır.

## Süreç nasıl işler?

Başvuru, adliyedeki arabuluculuk bürosuna yapılır ve büro tarafından bir arabulucu görevlendirilir. Görüşmeler kanunda öngörülen süreler içinde tamamlanır. Taraflar anlaşırsa düzenlenen anlaşma belgesi, kanunda sayılan şartlarla ilam niteliğinde belge hükmündedir. Anlaşma sağlanamazsa düzenlenen son tutanakla dava açılabilir.

## Neden önemli?

Arabuluculuk; daha hızlı, daha az masraflı ve gizli bir çözüm yoludur. Görüşmelere hazırlıklı gitmek ve hak kaybına uğramamak için sürecin başından itibaren hukuki destek almanız yararlı olur.`,
    },
    {
      id: "kira-artisinda-yasal-sinir",
      title: "Kira artışında yasal sınır nasıl belirlenir?",
      category: "Kira ve Gayrimenkul",
      date: "2026-12-10",
      image: "",
      summary: "Konut ve çatılı iş yeri kiralarında yenilenen dönemde yapılabilecek artışın üst sınırı, TÜFE'nin on iki aylık ortalamasıdır. Beş yılı aşan sözleşmelerde ise farklı bir kural uygulanır.",
      body: `Türk Borçlar Kanunu'nun 344. maddesine göre konut ve çatılı iş yeri kiralarında, yenilenen kira dönemlerinde uygulanacak artış, bir önceki kira yılında TÜFE'nin on iki aylık ortalamasına göre değişim oranını geçemez. Konut kiraları için uygulanan yüzde 25 sınırı 1 Temmuz 2024 itibarıyla sona ermiştir.

## Beş yılı dolduran sözleşmeler

Beş yıldan uzun süreli veya beş yıldan sonra yenilenen kira sözleşmelerinde yeni kira bedeli; TÜFE'nin on iki aylık ortalaması, kiralananın durumu ve emsal kira bedelleri gözetilerek hakkaniyete uygun biçimde hâkim tarafından belirlenir.

## Uyuşmazlık çıkarsa

Kira bedelinin tespiti ve kira ilişkisinden doğan diğer uyuşmazlıklarda dava açmadan önce arabulucuya başvurmak zorunludur. Sitemizdeki kira artışı hesaplama aracıyla güncel orana göre yeni kira bedelini tahmini olarak hesaplayabilirsiniz.`,
    },
    {
      id: "kidem-tazminatina-kimler-hak-kazanir",
      title: "Kıdem tazminatına kimler hak kazanır?",
      category: "İş Hukuku",
      date: "2026-12-10",
      image: "",
      summary: "Kıdem tazminatı için aynı işverene bağlı en az bir yıl çalışma ve kanunda sayılan sona erme sebeplerinden birinin bulunması gerekir.",
      body: `Kıdem tazminatı, aynı işverene bağlı olarak en az bir yıl çalışmış işçinin iş sözleşmesi kanunda sayılan sebeplerden biriyle sona erdiğinde ödenir. Her tam çalışma yılı için otuz günlük giydirilmiş brüt ücret esas alınır; ücretin yasal tavanı aşan kısmı hesaba katılmaz.

## Hangi hâllerde ödenir?

İşverenin haklı bir neden olmaksızın sözleşmeyi feshetmesi, işçinin haklı nedenle feshi, emeklilik veya yaş dışında diğer şartları tamamlama, muvazzaf askerlik, kadın işçinin evlendiği tarihten itibaren bir yıl içinde ayrılması ve işçinin ölümü bu hâller arasındadır.

## Dikkat edilmesi gerekenler

Kıdem tazminatından yalnızca damga vergisi kesilir. Talepler belirli zamanaşımı sürelerine tabidir ve dava açmadan önce arabulucuya başvurmak zorunludur. Sitemizdeki kıdem ve ihbar tazminatı aracıyla tahmini tutarı hesaplayabilirsiniz.`,
    },
  ],

  // ───── HİZMETLER
  services: [
    {
      id: "ceza",
      no: "01",
      title: "Ceza Hukuku",
      short: "Soruşturmadan infaza kadar her aşamada müdafilik.",
      items: [
        {
          t: "Soruşturma aşamasında müdafilik",
          d: "İfade ve sorgu sırasında yanınızda bulunur, delillerin usule uygun toplanmasını ve haklarınızın korunmasını takip ederiz.",
        },
        { t: "Kovuşturma ve duruşma takibi", d: "Savunmanın hazırlanması, duruşmalara katılım, tanık ve bilirkişi süreçlerinin planlı biçimde yürütülmesi." },
        { t: "Tutukluluk ve adli kontrol itirazları", d: "Tutuklama, adli kontrol ve el koyma kararlarına karşı itiraz yollarını süresi içinde işletiriz." },
        { t: "Katılan (mağdur) vekilliği", d: "Suçtan zarar gören tarafın şikâyet, katılma ve tazminat süreçlerinde temsili." },
        { t: "İstinaf ve temyiz", d: "Mahkeme kararlarına karşı gerekçeli kanun yolu başvurusu ve dosyanın üst mahkemede takibi." },
      ],
    },
    {
      id: "infaz",
      no: "02",
      title: "İnfaz Hukuku",
      short: "Hükümden sonra tahliyeye kadar haklarınızın takibi.",
      items: [
        { t: "Müddetname kontrolü", d: "Cezanın infaz süresi, mahsup ve indirimlerin müddetnamede doğru hesaplanıp hesaplanmadığının incelenmesi." },
        {
          t: "Koşullu salıverilme ve denetimli serbestlik",
          d: "Tahliye ve denetimli serbestlik tarihlerinin takibi, gerekli başvuruların zamanında yapılması.",
        },
        { t: "Açık cezaevine ayrılma ve izinler", d: "Açık kuruma ayrılma, izin ve nakil talepleriyle disiplin cezalarına itiraz." },
        { t: "Erteleme ve hapsin infazının ertelenmesi", d: "Sağlık, hamilelik ve benzeri hâllerde infazın ertelenmesi başvuruları." },
      ],
    },
    {
      id: "aile",
      no: "03",
      title: "Aile Hukuku",
      short: "Aile ilişkilerinden doğan uyuşmazlıklarda dengeli çözüm.",
      items: [
        { t: "Anlaşmalı boşanma", d: "Protokolün tarafların haklarını koruyacak şekilde hazırlanması ve tek celsede sonuçlanacak sürecin planlanması." },
        { t: "Çekişmeli boşanma", d: "Kusur, delil ve tanık stratejisinin kurulması; dava boyunca tedbir taleplerinin takibi." },
        { t: "Velayet ve kişisel ilişki", d: "Çocuğun üstün yararı esas alınarak velayet, kişisel ilişki tesisi ve değişiklik davaları." },
        { t: "Nafaka ve mal rejimi", d: "Tedbir, iştirak ve yoksulluk nafakası ile edinilmiş mallara katılma alacağı talepleri." },
        { t: "6284 sayılı Kanun kapsamında koruma", d: "Aile içi şiddete karşı koruyucu ve önleyici tedbir kararlarının alınması." },
      ],
    },
    {
      id: "miras",
      no: "04",
      title: "Miras Hukuku",
      short: "Terekenin mirasçılara doğru ve adil şekilde geçişi.",
      items: [
        { t: "Mirasçılık belgesi", d: "Veraset ilamının alınması ve mirasçıların paylarının tespiti." },
        { t: "Mirasın reddi", d: "Borçlu terekede, yasal süre içinde reddin usulüne uygun yapılması." },
        { t: "Tenkis ve muris muvazaası", d: "Saklı payı zedeleyen tasarruflara ve mirastan mal kaçırma amaçlı işlemlere karşı davalar." },
        { t: "Vasiyetname hazırlanması ve iptali", d: "Vasiyetnamenin şekil şartlarına uygun düzenlenmesi veya geçersiz vasiyetnamenin iptali." },
        {
          t: "Ortaklığın giderilmesi (izale-i şuyu)",
          d: "Paylı veya elbirliği mülkiyetindeki taşınmazların aynen taksimi ya da satış yoluyla paylaştırılması.",
        },
      ],
    },
    {
      id: "gayrimenkul",
      no: "05",
      title: "Gayrimenkul ve Kira Hukuku",
      short: "Taşınmaz ve kira ilişkilerinde güvenli işlem.",
      items: [
        { t: "Tapu iptal ve tescil", d: "Hukuka aykırı oluşmuş tapu kayıtlarının düzeltilmesi için açılan davalar." },
        { t: "Kira tespiti ve tahliye", d: "Kira bedelinin güncellenmesi, tahliye taahhüdü ve ihtiyaç nedeniyle tahliye süreçleri." },
        { t: "Kat mülkiyeti uyuşmazlıkları", d: "Yönetim, aidat, ortak alan kullanımı ve kat malikleri arasındaki anlaşmazlıklar." },
        { t: "Kat karşılığı inşaat sözleşmeleri", d: "Müteahhit ile arsa sahibi arasındaki sözleşmenin hazırlanması ve uyuşmazlıkların takibi." },
        { t: "Alım satım danışmanlığı", d: "Satış öncesi tapu ve takyidat incelemesi, sözleşmelerin hazırlanması ve kontrolü." },
      ],
    },
    {
      id: "is",
      no: "06",
      title: "İş ve Sosyal Güvenlik Hukuku",
      short: "İşçi ve işveren ilişkilerinde haklarınızın takibi.",
      items: [
        { t: "Kıdem ve ihbar tazminatı", d: "İş sözleşmesinin sona ermesi hâlinde doğan tazminat alacaklarının hesaplanması ve talebi." },
        { t: "İşe iade", d: "Geçersiz feshe karşı, zorunlu arabuluculuk aşamasından başlayarak işe iade süreci." },
        { t: "Ücret ve fazla mesai alacakları", d: "Ödenmeyen ücret, fazla çalışma, yıllık izin ve genel tatil alacaklarının takibi." },
        { t: "İş kazası ve meslek hastalığı", d: "İş kazasından doğan maddi ve manevi tazminat ile SGK rücu süreçleri." },
        { t: "Hizmet tespiti ve SGK işlemleri", d: "Sigortasız geçen çalışmaların tespiti, emeklilik ve kurum işlemlerine itiraz." },
      ],
    },
    {
      id: "arabuluculuk",
      no: "07",
      title: "Arabuluculuk",
      short: "Uyuşmazlıkları mahkemeye gitmeden, hızlı ve gizli çözüm.",
      items: [
        {
          t: "İş uyuşmazlıklarında zorunlu arabuluculuk",
          d: "İşçilik alacakları ve işe iade davalarından önce dava şartı olan arabuluculuk sürecinin yürütülmesi.",
        },
        { t: "Ticari uyuşmazlıklar", d: "Konusu para olan ticari alacak ve tazminat taleplerinde dava öncesi zorunlu arabuluculuk." },
        { t: "Tüketici uyuşmazlıkları", d: "Tüketici hakem heyeti sınırını aşan uyuşmazlıklarda dava şartı arabuluculuk." },
        { t: "Kira, komşuluk ve kat mülkiyeti", d: "Kira ilişkisi, kat mülkiyeti ve komşu hakkından doğan uyuşmazlıklarda arabuluculuk." },
        { t: "Ortaklığın giderilmesi", d: "Paydaşlar arasında taşınmazın paylaşımına ilişkin uzlaşma görüşmeleri." },
        { t: "İhtiyari arabuluculuk", d: "Aile, miras ve diğer özel hukuk uyuşmazlıklarında tarafların isteğiyle yürütülen gizli müzakere." },
      ],
    },
    {
      id: "icra",
      no: "08",
      title: "İcra ve İflas Hukuku",
      short: "Alacağın tahsili ve borçlunun korunması.",
      items: [
        { t: "İlamlı ve ilamsız takip", d: "Alacağınıza uygun takip yolunun seçilmesi ve dosyanın sonuna kadar yürütülmesi." },
        { t: "Kambiyo senetlerine dayalı takip", d: "Çek, senet ve poliçeye dayalı hızlı takip ile borca ve imzaya itiraz süreçleri." },
        { t: "İtirazın iptali ve kaldırılması", d: "Borçlunun takibe itirazı hâlinde takibin devamını sağlayan davalar." },
        { t: "Haciz ve satış işlemleri", d: "Mal varlığı araştırması, haciz uygulaması ve satış aşamalarının takibi." },
        { t: "Menfi tespit ve istirdat", d: "Borçlu olmadığınız bir takibe karşı veya haksız ödenen tutarın geri alınması için davalar." },
      ],
    },
    {
      id: "idare",
      no: "09",
      title: "İdare ve Vergi Hukuku",
      short: "İdarenin işlem ve eylemlerine karşı hukuki yollar.",
      items: [
        { t: "İptal davaları", d: "Hukuka aykırı idari işlemlerin iptali için dava süresi gözetilerek başvuru." },
        { t: "Tam yargı davası", d: "İdarenin işlem veya eylemi nedeniyle uğranılan zararın tazmini talebi." },
        { t: "Memur disiplin ve göreve iade", d: "Disiplin cezaları, memurluktan çıkarma ve göreve iade süreçleri." },
        { t: "İmar ve kamulaştırma", d: "İmar uygulamaları, yıkım kararları ve kamulaştırma bedeline ilişkin uyuşmazlıklar." },
        { t: "Vergi cezalarına itiraz", d: "Vergi ve ceza ihbarnamelerine karşı uzlaşma ve dava süreçleri." },
      ],
    },
    {
      id: "ticaret",
      no: "10",
      title: "Ticaret ve Borçlar Hukuku",
      short: "Şirketler ve kişiler için sözleşme ve alacak güvencesi.",
      items: [
        { t: "Şirket kuruluşu ve danışmanlık", d: "Şirket türünün seçimi, esas sözleşme, ortaklık ve genel kurul işlemleri." },
        { t: "Sözleşmelerin hazırlanması", d: "Satış, hizmet, bayilik ve kira sözleşmelerinin riskleri gözetilerek hazırlanması ve incelenmesi." },
        { t: "Alacak ve tazminat davaları", d: "Sözleşmeden ve haksız fiilden doğan alacak ile maddi-manevi tazminat talepleri." },
        { t: "Trafik kazası tazminatları", d: "Değer kaybı, araç hasarı, yaralanma ve destekten yoksun kalma tazminatlarının takibi." },
        { t: "Tüketici hakları", d: "Ayıplı mal ve hizmet, abonelik ve banka işlemlerinden doğan tüketici uyuşmazlıkları." },
      ],
    },
  ],

  // ───── SAYFA METİNLERİ, UYARILAR VE YASAL METİNLER
  // calcDisclaimer: hesaplama uyarısı · footerDisclaimer: sayfa altı uyarısı · kvkkCheck / rizaCheck: form kutucukları.
  texts: {
    heroLabel: "Avukatlık · Arabuluculuk · Etimesgut / Ankara",
    heroTitle: "Hukuk Onurlu Bir Duruştur",
    heroLede: "Av. Arb. Metin Kazan liderliğinde; dava takibi, zorunlu ve ihtiyari arabuluculuk ile sürecin hukuki adımlarında yanınızdayız.",
    teamLabel: "Ekibimiz",
    teamTitle: "",
    contactTitle: "Randevu talep edin",
    contactLede: "Formu doldurun, talebiniz hazır bir mesaj olarak WhatsApp'ta açılsın. Dilerseniz bizi arayabilir veya ofisimize yol tarifi alabilirsiniz.",
    aboutTitle: "Hukukta *Güven* Esastır",
    aboutLede: "Yükselen Hukuk & Arabuluculuk, Av. Arb. Metin Kazan tarafından Ankara Etimesgut'ta kurulmuştur. Bireylere ve şirketlere dava takibi, arabuluculuk ve hukuki danışmanlık hizmeti verir; her dosyada müvekkilini sürecin hukuki aşamalarında bilgilendirmeyi esas alır.",
    aboutVision: "Uyuşmazlıkları mümkün olan en iyi şekilde, hukuka ve hakkaniyete uygun biçimde çözen güvenilir bir hukuk bürosu olmak.",
    aboutMission: "Dava ve arabuluculuk süreçlerini planlı, şeffaf ve ulaşılabilir biçimde yürütmek; müvekkilimizi hukuki adımlarda bilgilendirmek.",
    aboutFounder: "Av. Arb. Metin Kazan",
    aboutFounderSub: "Avukat ve arabulucu · Ankara",
    principlesTitle: "Çalışma ilkelerimiz",
    galleryTitle: "Ofisimiz",
    faqTitle: "Merak edilenler",
    teamPageTitle: "Deneyim, *güven* ve özen.",
    teamPageLede: "Yargı ve kamu hukuku tecrübesini avukatlık ve arabuluculukla birleştiren ekibimiz, dosyanızı ilk görüşmeden sonuca kadar yakından takip eder.",
    articlesTitle: "Hukuku *anlaşılır* kılmak için.",
    articlesLede: "Sık karşılaşılan hukuki konuları kısa ve sade yazılarla anlatıyoruz. Yazılar genel bilgilendirme amaçlıdır; somut durumunuz için bize danışın.",
    projectsTitle: "Hukukun ötesinde *kalemle* üretmek.",
    projectsLede: "Av. Metin Kazan; hukuk, felsefe ve toplum üzerine kitaplar yazıyor, Fikir Coğrafyası ve dibace.net'te on beş günde bir yayımlanan deneme yazılarıyla okurlarıyla buluşuyor.",
    writesTitle: "Her on beş günde bir yeni deneme",
    contactPageTitle: "Randevu Talep Edin",
    contactPageLede: "Formu doldurduğunuzda talebiniz hazır bir mesaj olarak WhatsApp'ta açılır. Dilerseniz doğrudan arayabilir veya ofisimize yol tarifi alabilirsiniz.",
    kvkkCheck: "*KVKK Aydınlatma Metni*'ni okudum.",
    rizaCheck: "*Açık Rıza Metni* kapsamında kişisel verilerimin işlenmesine ve aktarılmasına açık rıza veriyorum.",
    calcDisclaimer: "Bu hesaplama aracı yalnızca genel bilgilendirme amaçlıdır; sonuçlar tahminidir, kesin bilgi değildir ve herhangi bir bağlayıcı niteliği yoktur. Somut durumunuz için mutlaka bir avukata danışınız.",
    footerDisclaimer: "Bu sitedeki içerikler ve hesaplama araçları genel bilgilendirme amaçlıdır; hukuki görüş veya reklam niteliği taşımaz ve herhangi bir bağlayıcı niteliği yoktur. Somut durumunuz için avukatınıza danışınız.",
    cookieTitle: "Çerez bildirimi",
    cookieText: "Sitemizde yalnızca sitenin çalışması için zorunlu olan çerezler ve benzeri teknolojiler (çerez tercihiniz ve gezinme sırasında sayfa konumunuz) kullanılır; reklam veya analiz çerezi kullanılmaz. Tercihlerinizi dilediğiniz zaman sayfanın altındaki “Çerez tercihleri” bağlantısından değiştirebilirsiniz.",
    cookiePolicyTitle: "Çerez Politikası",
    cookiePolicy: `Bu politika, Yükselen Hukuk & Arabuluculuk internet sitesinde (ipekyolumedia.github.io/yukselen-hukuk) kullanılan çerezler ve benzeri teknolojiler hakkında sizi bilgilendirmek amacıyla hazırlanmıştır.

## Çerez nedir?

Çerezler ve benzeri teknolojiler (ör. tarayıcının yerel depolama alanı), bir internet sitesini ziyaret ettiğinizde cihazınıza kaydedilen küçük veri dosyalarıdır.

## Sitemizde kullanılan çerezler

Zorunlu çerezler ve yerel depolama: Çerez tercihiniz tarayıcınızın yerel depolama alanında, sayfa konumunuz (geri döndüğünüzde kaldığınız yerden devam edebilmeniz için) oturum depolama alanında tutulur. Oturum kaydı sekmeyi kapattığınızda silinir. Bu kayıtlar yalnızca cihazınızda durur, bize gönderilmez; sitenin çalışması için gereklidir ve kapatılamaz.

Analitik ve pazarlama çerezleri: Sitemizde şu anda ziyaretçi analizi, reklam veya pazarlama amaçlı çerez kullanılmamaktadır. İleride kullanılması hâlinde yalnızca onay vermeniz durumunda etkinleştirilir.

## Altyapı hizmet sağlayıcıları

Sitenin sayfaları, içerikleri ve görselleri GitHub, Inc. (ABD) tarafından sağlanan GitHub Pages hizmetinde barındırılmaktadır. Bu sağlayıcı, siteyi size ulaştırmak ve güvenliğini sağlamak amacıyla IP adresi, tarayıcı bilgisi ve erişim zamanı gibi teknik verileri işleyebilir. Sağlayıcının sunucuları yurt dışında bulunabilir. Site yazı tipleri sitenin kendi sunucusundan yüklenir; bu amaçla üçüncü bir tarafa istek gönderilmez.

## Harici bağlantılar

WhatsApp, Google Haritalar, Facebook, Fikir Coğrafyası, dibace.net ve kitap satış siteleri gibi bağlantılara tıkladığınızda ilgili sitelerin kendi çerez ve gizlilik politikaları geçerli olur.

## Tercihlerinizi yönetme

Tercihlerinizi sayfanın altındaki “Çerez tercihleri” bağlantısından dilediğiniz zaman değiştirebilir, tarayıcı ayarlarınızdan çerezleri ve yerel depolamayı silebilirsiniz.

## İletişim

Sorularınız için av.metinkazan@gmail.com adresine yazabilirsiniz.`,
    kvkkTitle: "KVKK Aydınlatma Metni",
    kvkkText: `6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla Av. Metin Kazan (Yükselen Hukuk & Arabuluculuk, 30 Ağustos Mah. Hikmet Özer Cd. No: 28/2, 06794 Etimesgut / Ankara) tarafından aşağıda açıklanan kapsamda işlenmektedir.

## İşlenen kişisel veriler

Randevu formunu doldurduğunuzda: ad soyad, telefon numarası, görüşmek istediğiniz konu, tercih ettiğiniz tarih ve saat, görüşme şekli ve yazdığınız not. Form bilgileri sitemizde kaydedilmez. “Randevu talebini gönder” düğmesine bastığınızda bilgiler WhatsApp bağlantısına (wa.me) eklenerek WhatsApp'ta hazır bir mesaj olarak açılır; mesaj, siz WhatsApp'ta gönderdiğinizde bize ulaşır. Hesaplama araçlarına yazdığınız bilgiler yalnızca tarayıcınızda işlenir; sonucu WhatsApp ile göndermeyi seçerseniz hesap özeti aynı yolla iletilir. Telefon, WhatsApp veya e-posta ile bize ulaştığınızda ise iletişim bilgileriniz ve paylaştığınız içerik işlenir.

Siteyi ziyaret ettiğinizde barındırma hizmeti sağlayıcısının sunucu kayıtlarında IP adresi, tarayıcı bilgisi ve erişim zamanı gibi teknik veriler işlenebilir.

## İşleme amaçları

Randevu ve iletişim taleplerinizi yanıtlamak, hukuki danışmanlık ve avukatlık hizmetini planlamak ve sunmak, mevzuattan doğan yükümlülükleri yerine getirmek, sitenin güvenliğini ve çalışmasını sağlamak.

## Hukuki sebepler

Kişisel verileriniz KVKK m.5/2 kapsamında; bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (c), hukuki yükümlülüğün yerine getirilmesi (ç), bir hakkın tesisi, kullanılması veya korunması (e) ve meşru menfaatimiz için zorunlu olması (f) hukuki sebeplerine; yurt dışına aktarım bakımından KVKK m.9'a dayanılarak işlenir. Kanunda öngörülen diğer şartların bulunmadığı hâllerde açık rızanıza başvurulur.

## Aktarım ve altyapı hizmet sağlayıcıları

Sitenin sayfaları, içerikleri ve görselleri GitHub, Inc. (ABD) tarafından sağlanan GitHub Pages hizmetinde barındırılmaktadır. Randevu formu ve WhatsApp bağlantıları kullanıldığında mesajlarınız WhatsApp (Meta Platforms) üzerinden iletilir. Konum bağlantısına tıkladığınızda Google Haritalar (Google LLC) açılır. Bu sağlayıcıların sunucuları yurt dışında bulunabilir; bu nedenle verileriniz KVKK m.9 çerçevesinde yurt dışına aktarılabilir. Kişisel verileriniz ayrıca kanunen yetkili kamu kurum ve kuruluşlarıyla, talep hâlinde ve mevzuatın izin verdiği ölçüde paylaşılabilir.

## Saklama süresi

Kişisel verileriniz, işleme amacının gerektirdiği süre ve avukatlık mevzuatı başta olmak üzere ilgili mevzuatta öngörülen süreler boyunca saklanır; sürenin sonunda silinir, yok edilir veya anonim hâle getirilir.

## Haklarınız

KVKK m.11 uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işleme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, KVKK m.7 çerçevesinde silinmesini veya yok edilmesini isteme, bu işlemlerin aktarıldığı kişilere bildirilmesini isteme, otomatik sistemlerle analiz sonucu aleyhinize bir sonuç çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.

Taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ'e uygun olarak av.metinkazan@gmail.com adresine e-posta ile veya yukarıdaki adrese yazılı olarak iletebilirsiniz.`,
    rizaTitle: "Açık Rıza Metni",
    rizaText: `KVKK Aydınlatma Metni'ni okudum ve anladım.

Randevu ve iletişim talebim kapsamında paylaştığım ad soyad, telefon numarası, görüşme konusu, tercih ettiğim tarih ve saat, görüşme şekli ve not bilgilerimin; talebimin yanıtlanması ve hukuki hizmetin planlanması amacıyla Av. Metin Kazan (Yükselen Hukuk & Arabuluculuk) tarafından işlenmesine ve bu amaçla sunucuları yurt dışında bulunan WhatsApp (Meta Platforms) hizmet sağlayıcısına aktarılmasına açık rıza veriyorum.

Açık rızamı dilediğim zaman av.metinkazan@gmail.com adresine bildirerek geri alabileceğimi biliyorum. Rızanın geri alınması, geri alma tarihinden önceki işlemleri etkilemez.`,
  },

  // ───── TARAYICI BAŞLIĞI VE ARAMA MOTORU AÇIKLAMASI (sayfa bazında)
  seo: {
    "/": {
      title: "Yükselen Hukuk & Arabuluculuk",
      description: "Av. Arb. Metin Kazan · Etimesgut / Ankara. Ceza, infaz, aile, miras, iş, arabuluculuk, icra, idare ve ticaret hukuku; WhatsApp'tan randevu, infaz, kıdem-ihbar ve arabuluculuk ücreti hesaplama.",
    },
    "/hakkimizda": {
      title: "Hakkımızda | Yükselen Hukuk & Arabuluculuk",
      description: "Yükselen Hukuk & Arabuluculuk (Av. Metin Kazan, Etimesgut): vizyonumuz, misyonumuz, çalışma ilkelerimiz ve sık sorulan sorular.",
    },
    "/ekibimiz": {
      title: "Ekibimiz | Yükselen Hukuk & Arabuluculuk",
      description: "Yükselen Hukuk & Arabuluculuk ekibi: Av. Arb. Metin Kazan ve büromuzun avukatları.",
    },
    "/makaleler": {
      title: "Makalelerimiz | Yükselen Hukuk & Arabuluculuk",
      description: "Arabuluculuk, kira, iş ve ceza hukuku başta olmak üzere hukuki konularda bilgilendirici makaleler.",
    },
    "/projelerimiz": {
      title: "Projelerimiz | Yükselen Hukuk & Arabuluculuk",
      description: "Av. Metin Kazan'ın kitapları ve Fikir Coğrafyası, dibace.net'te yayımlanan deneme yazıları.",
    },
    "/iletisim": {
      title: "İletişim ve Randevu | Yükselen Hukuk & Arabuluculuk",
      description: "Yükselen Hukuk & Arabuluculuk iletişim bilgileri, yol tarifi ve WhatsApp üzerinden randevu talebi. Hikmet Özer Cd. No: 28/2, Etimesgut / Ankara.",
    },
    "/kvkk-aydinlatma-metni": { title: "KVKK Aydınlatma Metni | Yükselen Hukuk & Arabuluculuk", description: "" },
    "/acik-riza-metni": { title: "Açık Rıza Metni | Yükselen Hukuk & Arabuluculuk", description: "" },
    "/cerez-politikasi": { title: "Çerez Politikası | Yükselen Hukuk & Arabuluculuk", description: "" },
  },
};
