import { Campaign, AdCreative, ChartDataPoint, Tab, AudienceDemographic, LocationData, PixelEvent, AttributionModelData } from './types';
import { 
  LayoutDashboard, 
  DollarSign, 
  BarChart2, 
  Users, 
  Activity, 
  TrendingUp, 
  GitMerge, 
  Star, 
  Settings 
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: Tab.OVERVIEW, icon: LayoutDashboard, label: 'Overview' },
  { id: Tab.AD_SPEND, icon: DollarSign, label: 'Ad Spend' },
  { id: Tab.AD_PERFORMANCE, icon: BarChart2, label: 'Ad Performance' },
  { id: Tab.AUDIENCE, icon: Users, label: 'Audience Insights' },
  { id: Tab.PIXEL, icon: Activity, label: 'Pixel Events' },
  { id: Tab.ROAS, icon: TrendingUp, label: 'ROAS & Revenue' },
  { id: Tab.ATTRIBUTION, icon: GitMerge, label: 'Attribution' },
  { id: Tab.TOP_ADS, icon: Star, label: 'Top Ads' },
  { id: Tab.SETTINGS, icon: Settings, label: 'Settings' },
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: '1', name: 'US_Prospecting_Broad_Q3', status: 'Active', budget: 500, spend: 12540, revenue: 45320, roas: 3.61, purchases: 420, ctr: 1.2, cpc: 0.85, impressions: 150000 },
  { id: '2', name: 'US_Retargeting_DPA_7D', status: 'Active', budget: 150, spend: 4200, revenue: 28100, roas: 6.69, purchases: 310, ctr: 2.4, cpc: 1.10, impressions: 45000 },
  { id: '3', name: 'EU_Lookalike_1%', status: 'Paused', budget: 300, spend: 8500, revenue: 12400, roas: 1.45, purchases: 95, ctr: 0.8, cpc: 1.45, impressions: 90000 },
  { id: '4', name: 'US_Advantage+_Shopping', status: 'Active', budget: 1000, spend: 25000, revenue: 82000, roas: 3.28, purchases: 850, ctr: 1.5, cpc: 0.95, impressions: 320000 },
  { id: '5', name: 'UK_Prospecting_Interests', status: 'Completed', budget: 200, spend: 2000, revenue: 3500, roas: 1.75, purchases: 35, ctr: 0.9, cpc: 1.20, impressions: 22000 },
];

export const MOCK_ADS: AdCreative[] = [
  { id: '101', headline: 'Summer Sale - 50% Off', primaryText: 'Get your summer essentials before they are gone.', imageUrl: 'https://picsum.photos/400/400?random=1', ctr: 2.1, roas: 4.5, cpc: 0.75, purchases: 120, aiInsight: 'High urgency in headline combined with lifestyle imagery drove 40% higher CTR.', score: 92 },
  { id: '102', headline: 'Best Sellers Back in Stock', primaryText: 'The wait is over. Shop the collection now.', imageUrl: 'https://picsum.photos/400/400?random=2', ctr: 1.8, roas: 3.2, cpc: 0.90, purchases: 85, aiInsight: 'Retargeting intent is strong, but creative fatigue is setting in. Refresh image.', score: 78 },
  { id: '103', headline: 'Free Shipping on Orders Over $50', primaryText: 'Limited time offer. Don\'t miss out.', imageUrl: 'https://picsum.photos/400/400?random=3', ctr: 0.9, roas: 1.5, cpc: 1.50, purchases: 20, aiInsight: 'Offer is compelling but text overlay on image is too dense, reducing reach.', score: 45 },
  { id: '104', headline: 'New Arrivals are Here', primaryText: 'Discover the latest trends for the season.', imageUrl: 'https://picsum.photos/400/400?random=4', ctr: 1.5, roas: 2.8, cpc: 1.10, purchases: 60, aiInsight: 'Strong engagement from 18-24 demographic. Scale budget.', score: 85 },
];

export const CHART_DATA: ChartDataPoint[] = [
  { date: 'Mon', spend: 1200, revenue: 3600, roas: 3.0, conversions: 45 },
  { date: 'Tue', spend: 1400, revenue: 4900, roas: 3.5, conversions: 58 },
  { date: 'Wed', spend: 1100, revenue: 2200, roas: 2.0, conversions: 28 },
  { date: 'Thu', spend: 1600, revenue: 6400, roas: 4.0, conversions: 72 },
  { date: 'Fri', spend: 2000, revenue: 7000, roas: 3.5, conversions: 80 },
  { date: 'Sat', spend: 2400, revenue: 9600, roas: 4.0, conversions: 110 },
  { date: 'Sun', spend: 2200, revenue: 8140, roas: 3.7, conversions: 95 },
];

// Mock Audience Data
export const MOCK_GENDER_DATA: AudienceDemographic[] = [
  { label: 'Female', value: 65, fill: '#9333EA' }, // Purple
  { label: 'Male', value: 30, fill: '#3B82F6' },   // Blue
  { label: 'Unknown', value: 5, fill: '#E5E7EB' }, // Gray
];

export const MOCK_AGE_DATA: AudienceDemographic[] = [
  { label: '18-24', value: 15, fill: '#C084FC' },
  { label: '25-34', value: 45, fill: '#9333EA' },
  { label: '35-44', value: 25, fill: '#7E22CE' },
  { label: '45-54', value: 10, fill: '#6B21A8' },
  { label: '55+', value: 5, fill: '#581C87' },
];

export const MOCK_LOCATION_DATA: LocationData[] = [
  { region: 'California, US', spend: 15000, roas: 3.8, purchases: 450 },
  { region: 'New York, US', spend: 12500, roas: 3.5, purchases: 380 },
  { region: 'Texas, US', spend: 8000, roas: 2.9, purchases: 210 },
  { region: 'Florida, US', spend: 7500, roas: 3.1, purchases: 205 },
  { region: 'London, UK', spend: 5000, roas: 4.1, purchases: 180 },
];

// Mock Pixel Data
export const MOCK_FUNNEL_DATA: PixelEvent[] = [
  { name: 'View Content', count: 12500, conversionRate: 100, lastFired: '2 mins ago' },
  { name: 'Add to Cart', count: 4200, conversionRate: 33.6, lastFired: '5 mins ago' },
  { name: 'Initiate Checkout', count: 2800, conversionRate: 66.6, lastFired: '8 mins ago' },
  { name: 'Purchase', count: 950, conversionRate: 33.9, lastFired: '12 mins ago' },
];

// Mock Attribution Data
export const MOCK_ATTRIBUTION_DATA: AttributionModelData[] = [
  { campaign: 'Prospecting', lastClick: 120, firstTouch: 150, dataDriven: 135 },
  { campaign: 'Retargeting', lastClick: 200, firstTouch: 80, dataDriven: 180 },
  { campaign: 'Advantage+', lastClick: 350, firstTouch: 300, dataDriven: 330 },
];
