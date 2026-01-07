import React from 'react';

export enum Tab {
  OVERVIEW = 'Overview',
  AD_SPEND = 'Ad Spend',
  AD_PERFORMANCE = 'Ad Performance',
  AUDIENCE = 'Audience Insights',
  PIXEL = 'Pixel Events',
  ROAS = 'ROAS & Revenue',
  ATTRIBUTION = 'Attribution',
  TOP_ADS = 'Top Ads',
  SETTINGS = 'Settings'
}

export type Theme = 'light' | 'dark';
export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';

export interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatCurrency: (value: number) => string;
}

export interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  isCurrency?: boolean;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ElementType;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'Active' | 'Paused' | 'Completed';
  budget: number;
  spend: number;
  revenue: number;
  roas: number;
  purchases: number;
  ctr: number;
  cpc: number;
  impressions: number;
}

export interface AdCreative {
  id: string;
  headline: string;
  primaryText: string;
  imageUrl: string;
  ctr: number;
  roas: number;
  cpc: number;
  purchases: number;
  aiInsight?: string;
  score?: number;
}

export interface ChartDataPoint {
  date: string;
  spend: number;
  revenue: number;
  roas: number;
  conversions: number;
}

export interface AudienceDemographic {
  label: string;
  value: number; 
  fill?: string;
}

export interface LocationData {
  region: string;
  spend: number;
  roas: number;
  purchases: number;
}

export interface PixelEvent {
  name: string;
  count: number;
  conversionRate: number;
  lastFired: string;
}

export interface AttributionModelData {
  campaign: string;
  lastClick: number;
  firstTouch: number;
  dataDriven: number;
}