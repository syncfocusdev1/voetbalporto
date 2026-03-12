import { TimelineEvent, PerformanceStat, MatchHighlight } from '@/types';

export const PLAYER_INFO = {
  name: 'Kevin van Beek',
  position: 'LW / ST',
  age: 19,
  preferredFoot: 'Right',
  club: 'VV Sparta Nijkerk',
  playingStyle: 'Direct attacking winger',
  strengths: ['Pace', 'Dribbling', 'Finishing'],
};

export const PERFORMANCE_STATS: PerformanceStat[] = [
  { label: 'Matches Played', value: 24, icon: 'calendar', trend: 'up' },
  { label: 'Goals', value: 12, icon: 'target', trend: 'up' },
  { label: 'Assists', value: 8, icon: 'zap', trend: 'up' },
  { label: 'Key Chances', value: 15, icon: 'activity' },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2015-2020',
    title: 'Youth Development',
    description: 'Started football journey in youth academy',
  },
  {
    year: '2021',
    title: 'First Senior Matches',
    description: 'Debut in senior football',
  },
  {
    year: '2023-Present',
    title: 'VV Sparta Nijkerk',
    description: 'Left Winger / Striker - Current Season',
  },
  {
    year: 'Future',
    title: 'Career Goals',
    description: 'Professional football at highest level',
  },
];

export const MATCH_HIGHLIGHTS: MatchHighlight[] = [
  {
    match: 'Sparta Nijkerk vs Opponent A',
    opponent: 'Opponent A',
    date: '2024-03-15',
    moments: [
      { minute: 18, type: 'goal', description: 'Solo run and finish' },
      { minute: 42, type: 'dribble', description: 'Key dribble past 3 defenders' },
      { minute: 77, type: 'assist', description: 'Through ball assist' },
    ],
  },
  {
    match: 'Sparta Nijkerk vs Opponent B',
    opponent: 'Opponent B',
    date: '2024-03-22',
    moments: [
      { minute: 25, type: 'goal', description: 'Header from corner' },
      { minute: 68, type: 'chance', description: 'Created scoring opportunity' },
    ],
  },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'instagram.com/kevinvanbeek033', icon: 'instagram' },
  { name: 'TikTok', url: '#', icon: 'music' },
  { name: 'YouTube', url: '#', icon: 'youtube' },
];
