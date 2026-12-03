export type WeatherCondition = 'sunny' | 'partly-cloudy' | 'cloudy' | 'rain';

export const WEATHER_LABELS: Record<WeatherCondition, string> = {
  sunny: 'Ensoleillé',
  'partly-cloudy': 'Éclaircies',
  cloudy: 'Nuageux',
  rain: 'Pluie',
};

export interface WeatherForecastDay {
  readonly dayOffset: number;
  readonly condition: WeatherCondition;
  readonly min: number;
  readonly max: number;
}

export interface WeatherReport {
  readonly city: string;
  readonly temperature: number;
  readonly condition: WeatherCondition;
  readonly min: number;
  readonly max: number;
  readonly windKmh: number;
  readonly windDirection: string;
  readonly rainProbability: number;
  readonly forecast: readonly WeatherForecastDay[];
}
