export interface WalnutIQScreenItem {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const WALNUTIQ_SCREENS: WalnutIQScreenItem[] = [
  {
    id: "bahce-ozet",
    tabLabel: "Bahçe Özeti",
    badge: "1. Ekran • Günlük Kontrol Merkezi",
    title: "Bahçe Ana Ekranı & Öncelikli Bakım Akışı",
    subtitle:
      "Güneşte yüksek okunabilirlik sunan Açık Ceviz Yeşili arayüzüyle yaklaşan sulama ve gübreleme görevlerini, parsel bazlı verim tahminlerini ve Tuya sensör özetlerini tek ekranda görün.",
    image: "/images/walnutiq/gui-bahce-ozet.png",
    alt: "WalnutIQ Bahçe Ana Ekranı Türkçe Mobil Arayüzü",
    highlights: [
      "Yaklaşan sulama ve mikro besin görevleri canlı geri sayımla en üstte listelenir",
      "Tek dokunuşla Günlük ve Haftalık Bahçe Özeti pencereleri açılır",
      "Kuzey ve Güney parsellerin ağaç yaşı ve tahmini kg verimi karşılaştırılır",
      "İnternetsiz ortamda bile tüm bahçe kayıtları yerel SQLite veritabanında güvenle saklanır",
    ],
  },
  {
    id: "kamera-tac-sayim",
    tabLabel: "Kamera YZ Taç Sayımı",
    badge: "2. Ekran • Yapay Zeka Verim Tahmini",
    title: "4 Yönlü Kamera YZ Ceviz Sayımı & Verim Hesabı",
    subtitle:
      "Telefon kameranızı ağacın Kuzey, Doğu, Güney ve Batı yönlerine doğrultun. Cihaz içi yapay zeka yapraklar arasındaki cevizleri otomatik sayar ve ağaç başına tahmini hasat ağırlığını hesaplar.",
    image: "/images/walnutiq/gui-kamera-tac-sayim.png",
    alt: "WalnutIQ Kamera YZ 4 Yönlü Ağaç Ceviz Sayımı Türkçe Arayüzü",
    highlights: [
      "Canlı vizörde sağlıklı yeşil cevizler ve kabuk çatlama evreleri renkli kutularla işaretlenir",
      "Kuzey, Doğu, Güney ve Batı kadranları birleştirilerek yaprak kapanma katsayısıyla çarpılır",
      "Ağaç başına toplam ceviz adedi, tahmini kg verimi ve ortalama meyve çapı (mm) çıkarılır",
      "Kamera kareleri cihaz üzerinde işlenir; yalnızca seçtiğiniz kayıtlar buluta yedeklenir",
    ],
  },
  {
    id: "kamera-yer-tarayici",
    tabLabel: "Hasat Yer Tarayıcı",
    badge: "3. Ekran • Hasat Sonrası Tarama",
    title: "Hasat Sonrası Yer Cevizi Bulucu (AR Görünüm)",
    subtitle:
      "Ağaç silkeleme sonrası kuru yapraklar, toprak ve çim arasına gizlenen dökülmüş cevizleri yüksek kontrastlı sarı ve neon yeşil kutularla anında tespit edin; hasatta tek ceviz bile yerde kalmasın.",
    image: "/images/walnutiq/gui-kamera-yer-tarayici.png",
    alt: "WalnutIQ Hasat Sonrası Yer Cevizi Bulucu Türkçe Arayüzü",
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
    image: "/images/walnutiq/gui-bakim-takvimi.png",
    alt: "WalnutIQ Chandler Yıllık Bakım Planı Türkçe Arayüzü",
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
    badge: "5. Ekran • Tuya IoT & Çevrimdışı Senkron",
    title: "Tuya Akıllı Bahçe Sensörleri & 14 Günlük Zirai Hava",
    subtitle:
      "30 cm kök bölgesi toprak nemi, hava sıcaklığı, UV indeksi ve don riskini tek bakışta okuyun. Anlık sensör ölçümleri günün beklenen hedefleriyle yan yana karşılaştırılır.",
    image: "/images/walnutiq/gui-sensor-hava.png",
    alt: "WalnutIQ Tuya Akıllı Bahçe Sensörleri ve Hava Takibi Türkçe Arayüzü",
    highlights: [
      "Yeşil (İyi), Turuncu (İzle) ve Kırmızı (Tehlike) renk kodlarıyla anında durum özeti",
      "Her sensör kartında anlık ölçüm ile o tarih için ideal hedef aralığı yan yana gösterir",
      "14 günlük zirai hava tahminiyle ilkbahar geç donlarına ve yaz sıcak stresine karşı uyarır",
      "Bağlantı geldiğinde otomatik bulut senkronizasyonu ve 14 günlük önbellek temizliği yapar",
    ],
  },
  {
    id: "pazaryeri-topluluk",
    tabLabel: "Pazaryeri & Topluluk",
    badge: "6. Ekran • B2B Ticaret & Üretici Ağı",
    title: "Doğrudan B2B Ceviz Pazaryeri & Üretici Topluluğu",
    subtitle:
      "Hasadınızı kalibre, iç dolgunluk oranı, nem yüzdesi ve YZ doğrulamalı verim bilgileriyle toptan alıcılara sunun; bölgesel piyasa nabzını ve üretici salonlarını anlık takip edin.",
    image: "/images/walnutiq/gui-pazaryeri-topluluk.png",
    alt: "WalnutIQ B2B Ceviz Pazaryeri ve Üretici Topluluğu Türkçe Arayüzü",
    highlights: [
      "Bölgesel Piyasa Nabzı ile kabuklu ve kelebek iç ceviz arz-fiyat aralıklarını izleyin",
      "Kalibre (34+ mm), nem (%7,5) ve kurutma yöntemi etiketli şeffaf mahsul ilanları oluşturun",
      "Üreticiler için Satıcı Salonu, toptancılar için ayrı Alıcı Salonu ve Güven Rozetleri",
      "Paylaşılabilir Ağaç Verim Kartları ile diğer yetiştiricilerle budama ve verim kıyaslayın",
    ],
  },
];
