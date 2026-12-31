import type { StandardProjectData } from '../../../types/project';
import { projectsBySlug } from '..';

const project = projectsBySlug['asset-management'];
const { assetPath } = project;

const image = (number: number, alt: string) => ({
  src: `${assetPath}/pc-${number}.webp`,
  alt,
  width: 1920,
  height: 1120,
});

export default {
  cover: {
    src: `${assetPath}/project-cover.webp`,
    mobileSrc: `${assetPath}/project-cover_m.webp`,
    alt: '國際資產官方網站首頁與自有不動產銷售物件的手機畫面',
    width: 3840,
    height: 960,
  },
  hero: {
    title: project.title,
    year: '2026/08 – 2026/09',
    tags: project.tags,
    overview: '企業官網改版與服務體驗優化',
    challenge: '讓業務資訊更易懂，方便使用者查找物件',
    outcome: '完善業務資訊呈現與服務引導',
    showAction: true,
    actionHref: 'https://pse.is/a3qlls',
  },
  goalsAfterFirstSection: true,
  goals: {
    title: '設計目標',
    introduction: '以使用者的資訊需求為出發點，重新梳理網站內容與操作動線，將複雜的業務資訊轉化為易於理解的內容，並建立清楚的服務入口。',
    goals: [
      {
        number: '01',
        title: '簡化資訊查找',
        description: '重新規劃網站操作動線，讓使用者快速找到所需資訊。',
      },
      {
        number: '02',
        title: '降低資訊理解門檻',
        description: '以視覺化呈現與資訊層級調整，提升業務內容的可讀性。',
      },
      {
        number: '03',
        title: '強化品牌與服務體驗',
        description: '建立一致且具專業感的介面風格，並提供明確的服務引導。',
      },
    ],
    density: 'compact',
    gridVariant: 'compact',
    backgroundImage: `${assetPath}/goal-bg.webp`,
    backgroundColor: '#00417a',
    accentColor: '#e3decd',
    headingColor: '#e3decd',
    textColor: '#fff',
  },
  sections: [
    {
      title: '專案背景',
      introduction: [
        '國際資產主要提供都市更新、危老重建及不動產管理等服務。官網除了傳遞企業形象，也是使用者了解業務內容與尋求專業協助的重要管道。舊版官網以文字及表格呈現資訊為主，缺乏明確的內容層級與服務引導，使使用者不易快速掌握業務內容及查找所需資訊。',
        '本次改版重新檢視網站的資訊架構與瀏覽體驗，讓使用者能更直覺地了解企業服務，同時建立符合品牌定位的數位形象。',
      ],
      image: image(1, '舊版官網首頁與自有不動產銷售物件表格'),
    },
    {
      title: '重塑品牌形象，提升首頁資訊傳達效率',
      introduction: [
        '重新規劃首頁的視覺與內容配置，透過清楚的資訊層級呈現企業定位及主要業務，讓使用者在進入網站時即可掌握服務方向。',
      ],
      image: image(2, '改版後的桌機版與手機版首頁，提供不動產銷售及都更危老重建諮詢入口'),
    },
    {
      title: '建立動態資料載入機制，提升使用體驗與後續維運效率',
      introduction: [
        '舊版網站需另開 PDF 文件才能查看不動產物件資訊，中斷了瀏覽動線，也增加查找資訊的負擔。本次改版將物件整合至網頁中，透過卡片式設計重新梳理資訊層級，並導入 TXT 文字檔動態載入機制。維護人員只需更新文字檔，就能上架物件。',
      ],
      image: image(3, '自有不動產銷售物件卡片與對應的文字檔資料'),
    },
    {
      title: '簡化複雜的都更與危老資訊，引導使用者逐步理解',
      introduction: [
        '都市更新與危老重建涉及許多專業知識及執行流程，初次接觸的使用者往往難以掌握。重新規劃內容分類與閱讀動線後，使用者可以逐步了解服務方式及相關流程，並在有進一步需求時與專業人員取得聯繫。',
      ],
      image: image(4, '手機版的執行方式比較表、都更流程圖與常見問題'),
      details: [
        {
          title: '依需求建立資訊頁籤',
          description: '將執行方式、都更流程與常見問題劃分為三個獨立頁籤，讓使用者能依照自身需求快速切換並查找資訊。',
        },
        {
          title: '將複雜資訊視覺化',
          description: '運用比較表格、階段式流程圖及展開式問答呈現專業內容，減少閱讀大量文字的負擔，讓方案差異與執行流程更加一目瞭然。',
        },
      ],
    },
    {
      title: '專案成果',
      introduction: [
        '本次改版從品牌形象、資訊架構、使用體驗及前端技術著手，重新整合不動產銷售與都更危老重建的服務資訊，改善舊版以文字及表格為主的呈現方式，提升網站的專業形象、資訊易讀性及後續維護效率。',
      ],
      image: image(5, '改版後的官網首頁、不動產銷售與都更服務頁面總覽'),
      details: [
        {
          title: '品牌與視覺形象升級',
          description: '延續既有品牌識別，建立一致且具專業感的網站視覺風格。',
        },
        {
          title: '資訊架構與瀏覽體驗優化',
          description: '透過資訊分類、視覺化呈現及響應式網頁設計，降低資訊理解成本，改善跨裝置瀏覽體驗。',
        },
        {
          title: '提升資料更新與維護效率',
          description: '導入動態資料載入機制，將物件資料與網頁介面分離，簡化後續維護作業。',
        },
      ],
      density: 'results',
    },
  ],
} satisfies StandardProjectData;
