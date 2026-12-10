export interface CevizIQScreenItem {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const CEVIZIQ_SCREENS: CevizIQScreenItem[] = [
  {
    id: "bahce-ozet",
    tabLabel: "Bahçe Özeti",
    badge: "1. Ekran • Günlük Kontrol Merkezi",
    title: "Bahçe Ana Ekranı & Öncelikli Bakım Akışı",
    subtitle:
      "Güneşte yüksek okunabilirlik sunan Açık Ceviz Yeşili arayüzüyle yaklaşan sulama ve gübreleme görevlerini, parsel bazlı verim tahminlerini ve bahçe sensör özetlerini tek ekranda görün.",
    image: "/images/ceviziq/gui-bahce-ozet.png",
    alt: "CevizIQ Bahçe Ana Ekranı",
    highlights: [
      "Yaklaşan sulama ve mikro besin görevleri canlı geri sayımla en üstte listelenir",
      "Tek dokunuşla Günlük ve Haftalık Bahçe Özeti pencereleri açılır",
      "Kuzey ve Güney parsellerin ağaç yaşı ve tahmini kg verimi karşılaştırılır",
      "İnternetsiz ortamda bile tüm bahçe kayıtları telefonunuzda güvenle saklanır",
    ],
  },
  {
    id: "kamera-tac-sayim",
    tabLabel: "Yapay Zeka Taç Sayımı",
    badge: "2. Ekran • Yapay Zeka Verim Tahmini",
    title: "4 Yönlü Kamera ile Yapay Zeka Ceviz Sayımı & Verim Hesabı",
    subtitle:
      "Telefon kameranızı ağacın Kuzey, Doğu, Güney ve Batı yönlerine doğrultun. Cihaz içi yapay zeka yapraklar arasındaki cevizleri otomatik sayar ve ağaç başına tahmini hasat ağırlığını hesaplar.",
    image: "/images/ceviziq/gui-kamera-tac-sayim.png",
    alt: "CevizIQ 4 Yönlü Yapay Zeka Ağaç Ceviz Sayımı Ekranı",
    highlights: [
      "Canlı vizörde sağlıklı yeşil cevizler ve kabuk çatlama evreleri renkli kutularla işaretlenir",
      "Kuzey, Doğu, Güney ve Batı kadranları birleştirilerek yaprak kapanma katsayısıyla çarpılır",
      "Ağaç başına toplam ceviz adedi, tahmini kg verimi ve ortalama meyve çapı (mm) çıkarılır",
      "Kamera görüntüleri telefonunuzda işlenir; yalnızca seçtiğiniz kayıtlar buluta yedeklenir",
    ],
  },
  {
    id: "kamera-yer-tarayici",
    tabLabel: "Hasat Yer Tarayıcı",
    badge: "3. Ekran • Hasat Sonrası Tarama",
    title: "Hasat Sonrası Yer Cevizi Bulucu",
    subtitle:
      "Ağaç silkeleme sonrası kuru yapraklar, toprak ve çim arasına gizlenen dökülmüş cevizleri yüksek kontrastlı sarı ve neon yeşil kutularla anında tespit edin; hasatta tek ceviz bile yerde kalmasın.",
    image: "/images/ceviziq/gui-kamera-yer-tarayici.png",
    alt: "CevizIQ Hasat Sonrası Yer Cevizi Bulucu Ekranı",
    highlights: [
      "Temiz kabuklu dökülen cevizleri neon yeşil çerçeve ile toprak üzerinde öne çıkarır",
      "Henüz yeşil kabuğunda kalan veya yaprak altındaki cevizleri parlak sarı kutuyla ayırır",
      "Oturum boyunca toplanan ceviz adedini canlı sayaçla takip etmenizi sağlar",
      "Güneş ışığı ve gölgeli bahçe zemini koşullarında hızlı saha taraması sunar",
    ],
  },
  {
    id: "bakim-takvimi",
    tabLabel: "Yıllık Bakım Planı",
    badge: "4. Ekran • 12 Aylık Zirai Takvim",
    title: "Yıllık Ceviz Bakım Takvimi & Görsel Rehberler",
    subtitle:
      "Budamadan derin damla sulamaya, Çinko-Bor takviyesinden kış soğuklama (<7°C) takibine kadar tüm yılı parselinizin ağaç yaşına ve 14 günlük hava durumuna göre otomatik planlar.",
    image: "/images/ceviziq/gui-bakim-takvimi.png",
    alt: "CevizIQ Chandler Yıllık Bakım Planı Ekranı",
    highlights: [
      "En yakın veya gecikmiş görev her zaman listenin en üstünde görünür",
      "Seçili parselin ağaç yaşına göre (ör. 7 yaş için 90–110 L/ağaç) dozaj önerisi sunar",
      "Canlı hava durumu uygunsa 'UYGUN', yağış veya rüzgar varsa 'BEKLET' uyarısı verir",
      "Budama, beyaz badana ve gübreleme adımları için resimli Chandler bakım rehberi içerir",
    ],
  },
  {
    id: "sensor-hava",
    tabLabel: "Sensörler & Hava",
    badge: "5. Ekran • Akıllı Sensörler & Hava Takibi",
    title: "Akıllı Bahçe Sensörleri & 14 Günlük Zirai Hava",
    subtitle:
      "30 cm kök bölgesi toprak nemi, hava sıcaklığı, güneş şiddeti ve don riskini tek bakışta okuyun. Anlık sensör ölçümleri günün beklenen hedefleriyle yan yana karşılaştırılır.",
    image: "/images/ceviziq/gui-sensor-hava.png",
    alt: "CevizIQ Akıllı Bahçe Sensörleri ve Hava Takibi Ekranı",
    highlights: [
      "Yeşil (İyi), Turuncu (İzle) ve Kırmızı (Tehlike) renk kodlarıyla anında durum özeti",
      "Her sensör kartında anlık ölçüm ile o tarih için ideal hedef aralığı yan yana gösterir",
      "14 günlük zirai hava tahminiyle ilkbahar geç donlarına ve yaz sıcak stresine karşı uyarır",
      "İnternet bağlantısı geldiğinde kayıtları otomatik yedekler ve eski geçici dosyaları 14 gün sonra temizler",
    ],
  },
  {
    id: "pazaryeri-topluluk",
    tabLabel: "Pazaryeri & Topluluk",
    badge: "6. Ekran • Üreticiden Satıcıya Ticaret & Üretici Ağı",
    title: "Doğrudan Üreticiden Satıcıya Ceviz Pazaryeri & Üretici Topluluğu",
    subtitle:
      "Hasadınızı kalibre, iç dolgunluk oranı, nem yüzdesi ve yapay zeka destekli verim bilgileriyle toptan alıcılara sunun; bölgesel piyasa nabzını ve üretici salonlarını anlık takip edin.",
    image: "/images/ceviziq/gui-pazaryeri-topluluk.png",
    alt: "CevizIQ Üreticiden Satıcıya Ceviz Pazaryeri ve Üretici Topluluğu Ekranı",
    highlights: [
      "Bölgesel Piyasa Nabzı ile kabuklu ve kelebek iç ceviz arz-fiyat aralıklarını izleyin",
      "Kalibre (34+ mm), nem (%7,5) ve kurutma yöntemi etiketli şeffaf mahsul ilanları oluşturun",
      "Üreticiler için Satıcı Salonu, toptancılar için ayrı Alıcı Salonu ve Güven Rozetleri",
      "Paylaşılabilir Ağaç Verim Kartları ile diğer yetiştiricilerle budama ve verim kıyaslayın",
    ],
  },
];

export type CevizIQIconKey =
  | "camera"
  | "search"
  | "calendar"
  | "radio"
  | "wifiOff"
  | "store"
  | "sprout"
  | "smartphone"
  | "cpu"
  | "lock"
  | "sparkles";

export interface CevizIQFeatureItem {
  iconKey: CevizIQIconKey;
  color: string;
  bg: string;
  title: string;
  description: string;
}

export interface CevizIQWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface CevizIQPersonaItem {
  iconKey: CevizIQIconKey;
  tag: string;
  color: string;
  bg: string;
  title: string;
  description: string;
}

export interface CevizIQFaqItem {
  q: string;
  a: string;
}

export interface CevizIQHeroKpi {
  label: string;
  sub: string;
}

export interface CevizIQTrustItem {
  iconKey: CevizIQIconKey;
  title: string;
  desc: string;
}

export const CEVIZIQ_HERO_KPIS: CevizIQHeroKpi[] = [
  { label: "4 Yönlü Yapay Zeka", sub: "Taç & Yer Tarama" },
  { label: "%100 Çevrimdışı", sub: "İnternetsiz Kullanım & Yedek" },
  { label: "12 Aylık Takvim", sub: "Yaşa & Havaya Uyumlu" },
  { label: "Akıllı Sensör Desteği", sub: "Nem, Güneş & Don İzleme" },
  { label: "Her Seviyeye Rehber", sub: "Başlangıçtan Uzmana Adım Adım" },
];

export const CEVIZIQ_FEATURES: CevizIQFeatureItem[] = [
  {
    iconKey: "camera",
    color: "#2d6a4f",
    bg: "#e6f0e0",
    title: "Yapay Zeka Taç Sayımı & Verim Tahmini",
    description:
      "Telefon kameranızı ağacın Kuzey, Doğu, Güney ve Batı yönlerine tutun. Yapay zeka yapraklar arasındaki cevizleri telefonunuzda sayar, yaprak kapanma payını hesaplayarak ağaç başına toplam adet ve tahmini kg verimini çıkarır.",
  },
  {
    iconKey: "search",
    color: "#8c5a32",
    bg: "#fbf3ea",
    title: "Hasat Sonrası Yer Cevizi Tarayıcı",
    description:
      "Ağaç silkeleme sonrası kuru yaprak, çim ve toprak arasında gizlenen cevizleri ekran üzerinde parlak çerçevelerle işaretler. Temiz kabuklu ve yeşil kabuğunda kalan cevizleri ayrı ayrı tespit eder.",
  },
  {
    iconKey: "calendar",
    color: "#1b4332",
    bg: "#d8f3dc",
    title: "12 Aylık Ceviz Bakım Takvimi & Rehber",
    description:
      "Budama, derin damla sulama (30–90 cm), NPK, Çinko (Zn) ve Bor (B) beslemesi, bakteriyel yanıklık önleme, kabuk çatlama takibi ve kış soğuklama (<7°C) saatlerini parselinizin yaşına göre planlar.",
  },
  {
    iconKey: "radio",
    color: "#0288d1",
    bg: "#e0f2fe",
    title: "Akıllı Bahçe Sensörleri & 14 Günlük Hava",
    description:
      "30 cm kök bölgesi toprak nemi, toprak/hava sıcaklığı, güneş şiddeti ve don uyarılarını anlık hedeflerle yan yana gösterir. 14 günlük zirai hava tahminiyle görev zamanlamasını otomatik uyarlar.",
  },
  {
    iconKey: "wifiOff",
    color: "#b45309",
    bg: "#fef3c7",
    title: "%100 Çevrimdışı Saha Kullanımı",
    description:
      "Şebekenin çekmediği dağ ve yayla bahçelerinde internet olmadan da kesintisiz çalışır. Bağlantı geldiğinde kayıtlarınız otomatik olarak yedeklenir; eski geçici dosyalar 14 gün sonra telefon hafızasından otomatik temizlenir.",
  },
  {
    iconKey: "store",
    color: "#3e6b30",
    bg: "#e6f0e0",
    title: "Üreticiden Satıcıya Ceviz Pazaryeri & Üretici Topluluğu",
    description:
      "Kalibre, iç dolgunluk ve nem değerleriyle doğrudan toptancıya mahsul ilanı açın. Üreticilere özel Satıcı Salonu, alıcılara özel Alıcı Salonu ve paylaşılabilir Ağaç Verim Kartları ile güvenle ticaret yapın.",
  },
];

export const CEVIZIQ_WORKFLOW_STEPS: CevizIQWorkflowStep[] = [
  {
    step: "01",
    title: "Bahçe & Parsel Kurulumu",
    description:
      "Parsellerinizi, ceviz çeşidinizi (Chandler, Howard, Fernor vb.), dikim yılını ve toprak tipinizi girin; uygulama bakım takvimini ağacınızın yaşına göre otomatik ayarlasın.",
  },
  {
    step: "02",
    title: "Günlük Bakım & Sensör Takibi",
    description:
      "En yakın sulama, gübreleme veya budama görevini ana ekranda görün. Canlı hava durumuna göre 'UYGUN' ya da 'BEKLET' tavsiyesi ve görsel Chandler bakım rehberiyle hatasız uygulayın.",
  },
  {
    step: "03",
    title: "Yapay Zeka ile Tarama & Hasat",
    description:
      "Yazın 4 yönlü taç sayımıyla tahmini rekoltenizi ölçün, sonbahar silkelemesinde Yer Tarayıcıyı açarak toprak ve yaprak altında kalan tek bir cevizi bile bırakmayın.",
  },
  {
    step: "04",
    title: "Otomatik Yedekleme & Üreticiden Satıcıya Ticaret",
    description:
      "Bahçede aldığınız tüm kayıtlar internet bağlantısı geldiğinde otomatik olarak güvenle yedeklenir. Hazır hasadınızı yapay zeka destekli kalibre ve nem bilgileriyle doğrudan alıcılara sunun.",
  },
];

export const CEVIZIQ_GROWER_POINTS: string[] = [
  "Parsel bazlı ağaç sayısı, çeşit ve tahmini rekolte kaydı",
  "4 yönlü taç sayımı ve hasat sonrası yer cevizi tarayıcı",
  "Satıcılar Salonunda diğer üreticilerle bakım ve verim paylaşımı",
  "Kalibre, nem ve kırım test fotoğraflarıyla toptan ilan açma",
];

export const CEVIZIQ_WHOLESALER_POINTS: string[] = [
  "Chandler, Howard ve diğer çeşitlerde bölgesel tonaj ve fiyat aralığı",
  "Alım talebi oluşturma ve 'Nasıl Çalışırız' şeffaflık profili",
  "Kabuklu ve kelebek iç ceviz lotlarında kırım ve nem kontrolü",
  "Alıcılar Salonunda lojistik ve piyasa değerlendirmeleri",
];

export const CEVIZIQ_TRUST_ITEMS: CevizIQTrustItem[] = [
  {
    iconKey: "smartphone",
    title: "Android & iOS Uyumlu",
    desc: "Hem Android hem iPhone telefonlarda hızlı, sade ve akıcı kullanım sunar.",
  },
  {
    iconKey: "cpu",
    title: "Telefon Üzerinde Hızlı Sayım",
    desc: "Kamera görüntüleri doğrudan telefonunuzda işlenir; internet harcamadan anlık ceviz sayımı yapar.",
  },
  {
    iconKey: "lock",
    title: "14 Günlük Akıllı Hafıza Temizliği",
    desc: "Yedeklenen eski tarama dosyaları 14 gün sonra telefon hafızasından otomatik olarak temizlenir.",
  },
  {
    iconKey: "sparkles",
    title: "Tam Veri Kontrolü & Gizlilik",
    desc: "Bahçe fotoğraflarınız ve verileriniz yalnızca sizin izninizle paylaşılır; dilediğiniz zaman dışa aktarabilir veya silebilirsiniz.",
  },
];

export const CEVIZIQ_USER_PERSONAS: CevizIQPersonaItem[] = [
  {
    iconKey: "sprout",
    tag: "Başlangıç",
    color: "#2d6a4f",
    bg: "#e6f0e0",
    title: "Yeni Başlayan Üreticiler",
    description:
      "İlk kez ceviz bahçesi kuranlar için sulama, budama ve gübreleme adımlarını resimli rehberlerle kolayca gösterir.",
  },
  {
    iconKey: "calendar",
    tag: "Orta Seviye",
    color: "#1b4332",
    bg: "#d8f3dc",
    title: "Gelişen & Orta Ölçekli Yetiştiriciler",
    description:
      "Mevcut bahçesinde verimi artırmak isteyen üreticiler için hava durumuna uyumlu bakım planı ve yapay zeka ile rekolte takibi sunar.",
  },
  {
    iconKey: "store",
    tag: "Uzman & Toptancı",
    color: "#8c5a32",
    bg: "#fbf3ea",
    title: "Uzman Üreticiler & Toptancılar",
    description:
      "Çok parselli profesyonel bahçeler ve toptan alıcılar için parsel verim kıyaslaması, sensör takibi ve üreticiden satıcıya doğrudan ticaret imkanı sağlar.",
  },
];

export const CEVIZIQ_WHO_IS_IT_FOR_FAQ = {
  question: "CevizIQ kimler için uygundur?",
  answer:
    "CevizIQ her seviyeden ceviz üreticisi ve toptancı için tasarlanmıştır: Yeni başlayan üreticilere resimli bakım rehberleriyle adım adım yol gösterir; orta ölçekli yetiştiricilere hava durumuna uyumlu bakım planı ve yapay zeka verim takibi sunar; uzman üreticiler ve toptancılar için çok parselli yönetim, akıllı sensör takibi ve üreticiden satıcıya doğrudan ticaret imkanı sağlar.",
} as const;

export const CEVIZIQ_FAQ: CevizIQFaqItem[] = [
  {
    q: "CevizIQ internet olmayan ceviz bahçelerinde çalışır mı?",
    a: "Evet. CevizIQ internet çekmeyen bahçeler düşünülerek tasarlanmıştır. Kamera ile yapay zeka ceviz sayımı tamamen telefonunuzda çalışır; ağaç taramaları, bakım kayıtları ve sensör notları cihazınıza kaydedilir ve internet bağlantısı bulunduğunda otomatik olarak yedeklenir.",
  },
  {
    q: "Kamera görüntüleri buluta yükleniyor mu, gizliliğim nasıl korunuyor?",
    a: "Yapay zeka ceviz sayımı ve yer tarama işlemleri doğrudan telefonunuzda gerçekleştirilir. Fotoğraflar veya ağaç verim kartları yalnızca siz açıkça yedek almak ya da topluluk ve pazaryeri bölümünde paylaşmak istediğinizde aktarılır. Ayrıca uygulama içinden dilediğiniz zaman verilerinizi dışa aktarabilir veya hesabınızı silebilirsiniz.",
  },
  {
    q: "Hangi ceviz çeşitleri ve bahçe ölçekleri için uygundur?",
    a: "Başta Chandler olmak üzere Howard, Hartley, Tulare, Fernor ve Serr gibi çeşitler için parsel bazlı ağaç yaşı ve verim takibi yapılabilir. Hem birkaç dönümlük aile bahçeleri hem de çok parselli ticari ceviz işletmeleri için uygundur.",
  },
  {
    q: "Akıllı bahçe sensörleri olmadan da uygulamayı kullanabilir miyim?",
    a: "Elbette. Toprak nemi ve hava istasyonu sensörleri isteğe bağlıdır. Sensörünüz olmasa bile konumunuza göre canlı zirai hava durumu ve 14 günlük yağış/don tahmini sayesinde sulama ve ilaçlama önerileri otomatik çalışmaya devam eder.",
  },
];
