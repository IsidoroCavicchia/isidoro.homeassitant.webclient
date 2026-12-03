import { WeatherReport } from '../shared/models/weather.model';

export const WEATHER_MOCK: WeatherReport = {
  city: 'Bruxelles',
  temperature: 7,
  condition: 'sunny',
  min: 2,
  max: 8,
  windKmh: 12,
  windDirection: 'NE',
  rainProbability: 0,
  forecast: [
    { dayOffset: 1, condition: 'sunny', min: 2, max: 8 },
    { dayOffset: 2, condition: 'partly-cloudy', min: 3, max: 9 },
    { dayOffset: 3, condition: 'cloudy', min: 4, max: 10 },
  ],
};
