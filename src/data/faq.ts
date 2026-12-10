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
  }
];
