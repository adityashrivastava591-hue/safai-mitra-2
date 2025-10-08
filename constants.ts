
export const getAqiColor = (aqi: number): string => {
  if (aqi <= 50) return 'text-green-500 bg-green-500/10'; // Good
  if (aqi <= 100) return 'text-yellow-500 bg-yellow-500/10'; // Satisfactory
  if (aqi <= 200) return 'text-orange-500 bg-orange-500/10'; // Moderate
  if (aqi <= 300) return 'text-red-500 bg-red-500/10'; // Poor
  if (aqi <= 400) return 'text-purple-500 bg-purple-500/10'; // Very Poor
  return 'text-red-800 dark:text-red-700 bg-red-800/10'; // Severe
};

export const getAqiColorHex = (aqi: number): string => {
    if (aqi <= 50) return '#22c55e'; // Good - green-500
    if (aqi <= 100) return '#eab308'; // Satisfactory - yellow-500
    if (aqi <= 200) return '#f97316'; // Moderate - orange-500
    if (aqi <= 300) return '#ef4444'; // Poor - red-500
    if (aqi <= 400) return '#a855f7'; // Very Poor - purple-500
    return '#991b1b'; // Severe - red-800
};

export const PIE_CHART_COLORS = ['#3b82f6', '#ef4444', '#f97316', '#a855f7', '#22c55e'];
