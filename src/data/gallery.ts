import { INSTAGRAM_PROFILE_URL } from "@/data/instagram";

export interface GalleryItem {
  id: string;
  title: string;
  category: "ceviz" | "erik" | "bal" | "bahce" | "instagram";
  categoryLabel: string;
  image: string;
  description: string;
  instagramUrl?: string;
  likes?: number;
  comments?: number;
  date?: string;
}

export const STATIC_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-kelebek-ceviz",
    title: "Ayıklanmış Kelebek İç Ceviz & Taze Ceviz Hasadı",
    category: "ceviz",
    categoryLabel: "Kelebek İç Ceviz",
    image: "/images/ceviz_instagram_2025.jpg",
    description:
      "Pınarlık bahçelerimizden taze hasat edilmiş, el emeğiyle ayıklanan bembeyaz kelebek iç cevizlerimiz.",
    instagramUrl: "https://www.instagram.com/p/DN_Sq7qjAdA/",
  },
  {
    id: "g-kabuklu-ceviz",
    title: "Yeni Sezon Ceviz Hasadı & Ağaçlarımız",
    category: "ceviz",
    categoryLabel: "Ceviz Hasadı",
    image: "/images/ceviz_hasat_instagram_2026.jpg",
    description:
      "Yeni sezon ceviz hasadı hazırlıkları; ağaçlarımızdan özenle silkilip toplanan ince kabuklu cevizlerimiz.",
    instagramUrl: "https://www.instagram.com/p/DdQgDS1NPYL/",
  },
  {
    id: "g-ceviz-agaclari",
    title: "Pınarlık Ceviz Bahçemiz ve Ağaçlarımız",
    category: "ceviz",
    categoryLabel: "Ceviz Ağaçları",
    image: "/images/ceviz3_l.jpg",
    description:
      "Denizli Pınarlık'ta temiz dağ havası ve kaynak sularıyla beslenen ceviz ağaçlarımız.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-kuru-erik",
    title: "Güneşte Kurutulmuş Katkısız Doğal Erik",
    category: "erik",
    categoryLabel: "Kuru Erik",
    image: "/images/kuru_erik_dogal.jpg",
    description:
      "Hiçbir koruyucu madde olmadan, yalnızca yayla güneşi ve tertemiz dağ havasında kuruyan eriklerimiz.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-erik-sergi",
    title: "Güneşte Kurutma Sergimiz",
    category: "erik",
    categoryLabel: "Güneşte Kurutma",
    image: "/images/erik3_l.jpg",
    description:
      "Eriklerimizin doğal güneş altında geleneksel yöntemlerle kurumaya bırakıldığı sergilerimiz.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-taze-erik",
    title: "Erik Bahçemiz ve Dalından Taze Hasat",
    category: "erik",
    categoryLabel: "Erik Hasadı",
    image: "/images/erik2_l.jpg",
    description:
      "Tam olgunluğunda dalından özenle toplanan tatlı bahçe eriklerimiz.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-honeycomb",
    title: "Doğal Karakovan Ham Petek Balı",
    category: "bal",
    categoryLabel: "Ham Petek Balı",
    image: "/images/honeycomb_petek.jpg",
    description:
      "Yüksek yaylaların kekik ve çam ormanlarından sağılmış, arıların saf ördüğü şifalı ham petek balı.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-bal-kavanoz",
    title: "Yayla Çiçek ve Çam Balı (Doğal Ham Bal)",
    category: "bal",
    categoryLabel: "Doğal Ham Bal",
    image: "/images/honeycomb_petek.jpg",
    description:
      "Isıl işlem görmemiş, saf peteğinden süzülmüş doğal yayla balımız.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-sera",
    title: "Pınarlık Doğal Seramız ve Sebzelerimiz",
    category: "bahce",
    categoryLabel: "Doğal Sera",
    image: "/images/sera_l.jpg",
    description:
      "İlaçsız ve hormonsuz tarımla yetiştirdiğimiz mevsimlik taze köy sebzelerimiz.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-goji",
    title: "Bahçemizin Taze Meyveleri ve Goji Berry",
    category: "bahce",
    categoryLabel: "Bahçe Meyveleri",
    image: "/images/goji2_l.jpg",
    description:
      "Pınarlık bahçemizde doğanın ritmiyle yetişen zengin vitaminli meyvelerimiz.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
  {
    id: "g-tarhana-pekmez",
    title: "Geleneksel Ev Tarhanası & Doğal Üzüm Pekmezi",
    category: "bahce",
    categoryLabel: "Köy Kileri",
    image: "/images/tarhana_pekmez.jpg",
    description:
      "Köyümüzün kadınları tarafından bol köy yoğurdu ve taze sebzelerle yoğrulan ev tarhanası ve odun ateşinde pişirilen doğal pekmezimiz.",
    instagramUrl: INSTAGRAM_PROFILE_URL,
  },
];
