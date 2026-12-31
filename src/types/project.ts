export type ProjectHeroData = {
  tags: string[];
  title: string;
  year: string;
  overview: string;
  challenge: string;
  outcome: string;
  showAction?: boolean;
  actionLabel?: string;
  actionHref?: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ProjectVideo = {
  src: string;
  mobileSrc?: string;
  title: string;
  width?: number;
  height?: number;
  poster?: string;
  autoplayOnView?: boolean;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
  scale?: number;
};

export type ProjectResultItem = {
  title: string;
  description: string;
};

export type ProjectPaginationItem = {
  title: string;
  tags: string[];
  href: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageScale?: number;
};

export type ProjectPaginationData = {
  previous: ProjectPaginationItem;
  next: ProjectPaginationItem;
};

export type ProjectGoalItem = {
  number: string;
  title: string;
  description: string;
};

export type ProjectContentSectionData = {
  title?: string;
  introduction: string[];
  image?: ProjectImage;
  video?: ProjectVideo;
  details?: ProjectResultItem[];
  detailMarkerColor?: string;
  conclusion?: string;
  gap?: number;
  density?: 'default' | 'compact' | 'results' | 'caption' | 'tight';
  imageFit?: 'natural' | 'cover';
  imageHeight?: number;
};

type CoverData = {
  src: string;
  mobileSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  loading?: 'eager' | 'lazy';
};

type GoalsData = {
  gridVariant?: 'default' | 'compact';
  title: string;
  introduction: string;
  goals: ProjectGoalItem[];
  challenges?: string[];
  conclusion?: string;
  conclusionPosition?: 'before' | 'after';
  density?: 'default' | 'compact';
  backgroundColor?: string;
  backgroundImage?: string;
  accentColor?: string;
  accentGradient?: string;
  headingColor?: string;
  textColor?: string;
};

export type StandardProjectData = {
  cover: CoverData;
  hero: ProjectHeroData;
  goals: GoalsData;
  sections: ProjectContentSectionData[];
  goalsAfterFirstSection?: boolean;
};
