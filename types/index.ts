export interface PlayerStat {
  label: string;
  value: string | number;
  icon: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface MatchHighlight {
  match: string;
  opponent: string;
  date: string;
  moments: HighlightMoment[];
}

export interface HighlightMoment {
  minute: number;
  type: 'goal' | 'assist' | 'dribble' | 'chance';
  description: string;
  videoUrl?: string;
}

export interface PerformanceStat {
  label: string;
  value: number;
  icon: string;
  trend?: 'up' | 'down';
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: 'match' | 'training' | 'stadium';
}
