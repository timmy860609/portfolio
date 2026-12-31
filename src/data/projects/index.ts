import galleries from '../../generated/galleries.json';

export const projectCategories = [
  '全部',
  '數位金融',
  'IoT 應用',
  '品牌視覺',
  '會員服務',
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

type ProjectEntry = {
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, '全部'>;
  additionalCategories?: Exclude<ProjectCategory, '全部'>[];
  tags: string[];
  paginationOrder?: number;
  featuredOrder?: number;
  featuredTitle?: string;
  useGalleryForPagination?: boolean;
  description: string;
  detailTitle?: string;
  showInGallery?: boolean;
};

const entries: ProjectEntry[] = [
  {
    slug: 'smart-fitness',
    paginationOrder: 1,
    featuredOrder: 2,
    title: '智慧健身膠囊 App',
    category: 'IoT 應用',
    tags: ['UI/UX'],
    description: '以智慧設備串聯健身服務，整合場館預約、訓練內容與會員體驗，打造直覺便利的運動平台。',
    detailTitle: 'OSPACE｜智慧健身膠囊 App',
  },
  {
    slug: 'mobile-bank',
    paginationOrder: 4,
    featuredOrder: 1,
    title: '行動銀行2.0 App',
    category: '數位金融',
    tags: ['UI/UX', '視覺設計'],
    description: '重新梳理行動金融服務與資訊架構，讓日常查詢、轉帳與理財操作更加清楚流暢。',
    detailTitle: '行動銀行 2.0',
  },
  {
    slug: 'open-account',
    paginationOrder: 2,
    title: '線上開戶平台',
    category: '數位金融',
    tags: ['UI/UX'],
    description:
      '重新梳理線上開戶、預約開戶與帳戶升級流程，以清楚分流及一致的驗證架構降低金融申請負擔。',
    detailTitle: '線上開戶平台｜在家開戶免煩惱',
  },
  {
    slug: 'vip-member-platform',
    paginationOrder: 5,
    title: 'VIP 會員平台',
    category: '會員服務',
    tags: ['UI/UX', '視覺設計'],
    description:
      '新規劃會員服務流程與資訊架構，提供更直覺的權益查詢、活動管理與專屬服務體驗。',
    detailTitle: 'VIP 會員平台｜質感生活，為你所選',
  },
  {
    slug: 'asset-management',
    paginationOrder: 11,
    title: '國際資產官方網站',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發'],
    description: '改版國際資產官網，整合不動產銷售、都市更新與危老重建資訊，讓使用者更容易查找物件與諮詢服務。',
  },
  {
    slug: 'hiring',
    paginationOrder: 6,
    featuredOrder: 3,
    title: '2026 人才招募網',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發'],
    description: '整合職缺資訊與品牌溝通，以一致的數位體驗協助人才快速理解職涯機會。',
  },
  {
    slug: 'job-platform',
    paginationOrder: 7,
    title: '履歷平台',
    category: '會員服務',
    tags: ['UI/UX', '前端開發'],
    description:
      '重新整理職缺資訊、履歷建立與投遞流程，建立可跨裝置使用且能持續擴充的集團履歷平台。',
    detailTitle: '金控履歷平台｜求職一站搞定',
  },
  {
    slug: 'hr-official',
    paginationOrder: 8,
    useGalleryForPagination: true,
    title: '人力資源網',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發'],
    description: '提升集團人才招募體驗，整合多項招募計畫，建立一致的品牌形象與資訊架構。',
    detailTitle: '人力資源網｜加入我們，一起強大',
  },
  {
    slug: 'life-platform',
    paginationOrder: 9,
    featuredOrder: 5,
    title: '保足感平台',
    category: '品牌視覺',
    tags: ['UI/UX', '視覺設計'],
    description: '以故事化與情境式內容將保險觀念融入生活情境，打造兼具品牌溝通與使用體驗的數位行銷網站。',
    detailTitle: '人壽保足感平台',
  },
  {
    slug: 'iot-backend',
    paginationOrder: 10,
    featuredOrder: 4,
    title: '智慧閘道器後台系統',
    category: 'IoT 應用',
    tags: ['UI/UX'],
    description: '建立集中化管理平台，整合設備資訊、系統設定與監控功能，提升設備維護效率。',
    detailTitle: '智慧閘道器後台管理系統',
  },
  {
    slug: 'insurance-marketing',
    paginationOrder: 3,
    title: '行銷網頁合輯',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發', '視覺設計'],
    description: '精選多項行銷活動網站，透過品牌視覺、互動設計與響應式體驗，提升品牌曝光與活動轉換成效。',
  },
];

export const projects = entries.map((entry) => {
  const { slug } = entry;
  if (!/^[a-z]+(?:-[a-z]+)*$/.test(slug)) throw new Error(`Invalid project slug: ${slug}`);
  const gallery = galleries[slug as keyof typeof galleries];
  if (!gallery) throw new Error(`Missing gallery.webp for ${slug}`);
  const assetPath = `/images/projects/${slug}`;
  return {
    ...entry,
    assetPath,
    videoPath: `/videos/${slug}`,
    image: `${assetPath}/gallery.webp`,
    imageSmall: gallery.imageSmall,
    imageWidth: gallery.width,
    imageHeight: gallery.height,
  };
});

export type Project = (typeof projects)[number];

export const projectsBySlug = Object.fromEntries(
  projects.map((project) => [project.slug, project]),
) as Record<string, Project>;
