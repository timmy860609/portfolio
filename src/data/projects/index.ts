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
    description: '以 IoT 設備串聯健身服務，整合場館預約、訓練內容與會員體驗，打造直覺的數位健身平台。',
    detailTitle: 'OSPACE｜智慧健身膠囊 App',
  },
  {
    slug: 'mobile-bank',
    paginationOrder: 4,
    featuredOrder: 1,
    title: '行動銀行 2.0 App',
    category: '數位金融',
    tags: ['UI/UX', '視覺設計'],
    description: '梳理行動銀的操作與架構，打造直覺的個人金融服務。',
  },
  {
    slug: 'open-account',
    paginationOrder: 2,
    title: '線上開戶平台',
    category: '數位金融',
    tags: ['UI/UX'],
    description:
      '整合開戶與帳戶升級服務，優化申請流程及身分驗證體驗。',
    detailTitle: '線上開戶平台｜在家開戶免煩惱',
  },
  {
    slug: 'vip-member-platform',
    paginationOrder: 5,
    title: 'VIP 會員平台',
    category: '會員服務',
    tags: ['UI/UX', '視覺設計'],
    description:
      '優化會員服務流程，提升權益查詢與專屬服務的使用體驗。',
    detailTitle: 'VIP 會員平台｜質感生活，為你所選',
  },
  {
    slug: 'asset-management',
    paginationOrder: 11,
    title: '國際資產官方網站',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發'],
    description: '重塑品牌視覺並導入響應式網頁設計，整合不動產銷售、都市更新與危老重建資訊，提升官網使用體驗。',
  },
  {
    slug: 'hiring',
    paginationOrder: 6,
    featuredOrder: 3,
    title: '2026 人才招募網',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發'],
    description: '彙整集團旗下各項招募計畫、正職與實習職缺，打造一站式人才招募平台。',
  },
  {
    slug: 'job-platform',
    paginationOrder: 7,
    title: '金控履歷平台',
    category: '會員服務',
    tags: ['UI/UX', '前端開發'],
    description:
      '改善職缺投遞過程的操作使用性，建立一致的跨裝置操作體驗。',
    detailTitle: '金控履歷平台｜求職一站搞定',
  },
  {
    slug: 'hr-official',
    paginationOrder: 8,
    useGalleryForPagination: true,
    title: '人力資源網',
    category: '品牌視覺',
    tags: ['UI/UX', '前端開發'],
    description: '提升集團人才招募體驗，建立一致的品牌形象與招募架構。',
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
  },
  {
    slug: 'iot-backend',
    paginationOrder: 10,
    featuredOrder: 4,
    title: '智慧閘道器後台管理系統',
    category: 'IoT 應用',
    tags: ['UI/UX'],
    description: '透過行動化介面，降低設備管理的場域限制，提升維護作業彈性。',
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
