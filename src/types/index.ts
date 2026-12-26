export interface NavLinkItem {
  label: string;
  to: string;
  isCta?: boolean;
}

export interface FeatureItem {
  icon?: string;
  number?: string;
  title: string;
  description: string;
}

export interface CardItem {
  image?: string;
  imageAlt?: string;
  imageStyle?: React.CSSProperties;
  icon?: string;
  tag?: string;
  title: string;
  description: string;
}

export interface StatItem {
  count: number;
  suffix: string;
  label: string;
}

export interface DonationOptionItem {
  icon: string;
  title: string;
  description: string;
  ctaLabel: string;
}

export interface DarshanScheduleRow {
  days: string;
  periodTitle: string;
  times: {
    icon: string;
    iconColor: string;
    label?: string;
    value: string;
  }[];
}

export type EventCategory = 'festival' | 'kirtan';

export interface FestivalEvent {
  id: string;
  title: string;
  /** Start date in YYYY-MM-DD format (local Atlantic Time calendar date). */
  date: string;
  /** Optional end date in YYYY-MM-DD format for multi-day festivals. */
  endDate?: string;
  category: EventCategory;
  description: string;
  tentative?: boolean;
  note?: string;
  highlight?: boolean;
}

export interface EkadashiDay {
  id: string;
  name: string;
  alternateName?: string;
  date: string; // YYYY-MM-DD
  month: string; // Lunar month (Masa)
  paksha: 'Shukla (Waxing)' | 'Krishna (Waning)';
  meaning: string;
  summary: string;
  storyTitle: string;
  story: string[];
  puranaSource: string;
  spiritualSignificance: string;
  observanceTips: string[];
}
