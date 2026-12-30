import { FAQItem } from "@/types";
import { SITE_CONTACT } from "@/data/site";

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Pınarlık doğal gıda ürünlerini nasıl sipariş edebilirim?",
    answer: `Tüm ürünlerimizde güncel sezon tazeliği ve toptan/perakende miktar durumuna göre en doğru fiyatı sunabilmek için siparişlerimizi telefonla almaktayız. ${SITE_CONTACT.phoneDisplay} numaralı telefonumuzdan bizi doğrudan arayabilir veya WhatsApp üzerinden mesaj atarak siparişinizi kolayca oluşturabilirsiniz.`,
    category: "siparis"
  },
  {
    id: "faq-2",
    question: "Cevizlerinizin cinsi nedir? Kabuk ve iç kalitesi nasıldır?",
    answer: "Tüm cevizlerimiz Denizli Pınarlık'taki kendi bahçelerimizde yetiştirdiğimiz %100 yerli Chetner (Chandler) cinsi cevizlerdir. İnce kabuklu yapısı sayesinde elle dahi çok kolay kırılır (easy-open). İçi bembeyaz, dolgun ve tatlı aromalıdır. İthal veya beklemiş ceviz kesinlikle satılmamaktadır.",
    category: "urunler"
  },
  {
    id: "faq-3",
    question: "Ayıklanmış kelebek iç ceviz ile kabuklu ceviz arasında ne fark vardır?",
    answer: "Kabuklu cevizlerimiz hasat edilip kurutulmuş tam cevizdir. Kelebek iç cevizimiz ise kendi kabuklu cevizlerimizin el emeğiyle kırılarak bütünlüğünü koruyacak şekilde ayıklanmış, tüketime hazır halidir. Zaman kaybetmeden doğrudan tüketmek isteyenler için kelebek iç ceviz büyük kolaylık sağlar.",
    category: "urunler"
  },
  {
    id: "faq-4",
    question: "Kuru erikleriniz nasıl kurutuluyor, katkı maddesi veya şeker ilavesi var mı?",
    answer: "Hayır, kuru eriklerimizde hiçbir kimyasal koruyucu madde ve şeker ilavesi yapılmamaktadır. Eriklerimiz tam olgunluğunda dalından toplanıp doğrudan Ege güneşi ve temiz yayla havası altında doğal yöntemlerle kurutulur. Koyu doğal rengi ve hafif mayhoş aroması buradan gelir.",
    category: "kalite"
  },
  {
    id: "faq-5",
    question: "Ürünlerinizde kimyasal koruyucu, ilaç veya katkı maddesi bulunuyor mu?",
    answer: "Pınarlık Doğal Gıda Ürünleri olarak doğallığı ilkemiz edindik. Ürünlerimizin hiçbirinde kimyasal koruyucu, yapay renklendirici, aroma verici veya beyazlatıcı kullanılmaz. Ağaçtan sofraya en saf haliyle ulaştırılır.",
    category: "kalite"
  },
  {
    id: "faq-6",
    question: "Kargo gönderimleriniz nasıl yapılıyor, Türkiye geneline gönderim var mı?",
    answer: "Evet, anlaşmalı kargo firmalarımız ile Türkiye'nin 81 iline kapıya teslim güvenli gönderim yapmaktayız. Ürünlerimiz kırılma ve bozulmaya karşı özel koruyucu ambalaj ve kolilerde hazırlanır.",
    category: "teslimat"
  },
  {
    id: "faq-7",
    question: "Toptan ceviz ve kuru meyve alımı yapabiliyor muyuz?",
    answer: `Evet! Restoranlar, kafeler, pastaneler, marketler ve toplu alım yapmak isteyen müşterilerimiz için toptan çuvallı ve kolili satışımız mevcuttur. Toptan fiyat teklifi almak için ${SITE_CONTACT.phoneDisplay} numarasından bizimle iletişime geçebilirsiniz.`,
    category: "siparis"
  },
  {
    id: "faq-8",
    question: "Instagram sayfanızdaki güncel hasat ve paylaşımları nasıl takip edebilirim?",
    answer: "Instagram'da @pinarlik_dogal_gida_urunleri sayfamızı takip ederek bahçemizdeki günlük çalışmalarımızı, hasat süreçlerimizi ve yeni çıkan mevsimlik ürünlerimizi anlık olarak izleyebilirsiniz.",
    category: "urunler"
  },
  {
    id: "faq-9",
    question: "Kabuklu ceviz ve ayıklanmış iç ceviz evde nasıl saklanmalıdır?",
    answer: "Kabuklu cevizlerinizi kısa ve orta vadede doğrudan güneş almayan serin, kuru ve havadar bir dolap ya da kilerde (bez veya file torbada, nemden uzak) saklayabilirsiniz; bir aydan uzun muhafaza için hava almayan kapta buzdolabında veya derin dondurucuda tutmanız önerilir. Ayıklanmış kelebek iç cevizleri ise hava almayan cam kavanoz ya da kilitli dondurucu poşetinde, soğan ve sarımsak gibi keskin kokulu gıdalardan uzak tutarak buzdolabında veya derin dondurucuda saklayınız. İç ceviz, yüksek doğal yağ (omega-3) ve düşük su oranı sayesinde derin dondurucuda taş gibi sertleşip donmaz; yemeden veya tariflerde kullanmadan birkaç dakika önce çıkararak (hatta doğrudan tariflere ekleyerek) ilk günkü tazeliğiyle tüketebilirsiniz. Nemlenip küflenmemesi için sık sık çıkarıp tekrar dondurmamaya özen gösterin.",
    category: "kalite"
  },
  {
    id: "faq-10",
    question: "İç ceviz neden serin yerde veya dondurucuda saklanır? Oda sıcaklığında beklerse ne olur?",
    answer: "Ceviz, diğer kuruyemişlerden farklı olarak yüksek miktarda çoklu doymamış yağ ve bitkisel omega-3 (ALA) içerir. Uzun süre ısı, ışık ve oksijene maruz kaldığında bu yağlar oksitlenerek acılaşmaya ve bayat kokuya yol açar. Ayrıca cevizleri tüketene kadar doğramadan veya öğütmeden bütün (kelebek) halde saklamak, tazeliğini ve besin değerini çok daha uzun süre korur.",
    category: "kalite"
  },
  {
    id: "faq-11",
    question: "Yeni sezon ceviz hasadı ne zaman yapılır? Kuru erik ve ham bal nasıl saklanır?",
    answer: "Denizli Tavas Pınarlık bahçelerimizde Chetner (Chandler) cinsi ceviz hasadı Eylül - Ekim döneminde yapılır ve doğal gölgede havadar sergilerde kurutulur. Güneşte kurutulmuş katkısız kuru erikleri serin ve rutubetsiz ortamda bez torbada veya cam kavanozda (uzun süreli muhafazada buzdolabında hava almayan kapta); doğal ham balı ise doğrudan güneş almayan oda sıcaklığındaki kuru dolapta saklayabilirsiniz. Ham balın zamanla kristalleşmesi tamamen doğal olduğunun göstergesidir.",
    category: "urunler"
  }
];
