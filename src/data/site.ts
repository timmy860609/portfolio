export type NavigationItem = {
  label: string;
  to: string;
  hidden?: boolean;
};

export const resume = {
  label: '下載履歷',
  href: '/images/about/portfolio.pdf',
  download: 'portfolio.pdf',
};

export const projectsLink = { label: '精選案例', to: '/projects' };

const navigationItems: NavigationItem[] = [
  { label: '首頁', to: '/' },
  projectsLink,
  { label: '專欄分享', to: '/articles' },
  { label: '關於我', to: '/about' },
];

export const mainNavigation = navigationItems.filter(
  (item) => !item.hidden,
);
