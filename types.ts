
export enum View {
  Dashboard = 'Dashboard',
  SourceAttribution = 'Source Attribution',
  InterventionEffectiveness = 'Intervention Effectiveness',
  Recommendations = 'AI Recommendations',
}

export interface DashboardData {
  regionalAqi: number;
  trend: 'improving' | 'stable' | 'worsening';
  dominantSource: string;
  communityReports: number;
}

export interface SourceData {
  name: string;
  value: number;
}

export interface InterventionDataPoint {
  day: string;
  pm25: number;
}

export interface ForecastDataPoint {
    hour: string;
    predictedAqi: number;
}

export interface ForecastAndRecommendation {
    forecast: ForecastDataPoint[];
    recommendation: string;
}
