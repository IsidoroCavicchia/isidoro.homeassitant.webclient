import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { WeatherForecastService } from '../../../../core/services/weatherforecast.service';
import { ClockService } from '../../../../core/services/clock.service';
import { addDays } from '../../../../core/utils/date';
import { WEATHER_MOCK } from '../../../../mock-data/weather.mock';
import { Icon } from '../../../../shared/components/icon/icon';
import { WeatherIcon } from '../../../../shared/components/weather-icon/weather-icon';
import { WEATHER_LABELS, WeatherReport } from '../../../../shared/models/weather.model';

@Component({
  selector: 'app-weather-widget',
  imports: [DatePipe, Icon, NgOptimizedImage, WeatherIcon],
  templateUrl: './weather-widget.html',
  styleUrl: './weather-widget.scss',
})
export class WeatherWidget implements OnInit {
  private readonly weatherService = inject(WeatherForecastService);
  private readonly today = inject(ClockService).today;

  // Ordre renvoyé par l'API : actuelle, [max, min] aujourd'hui, [max, min] demain, [max, min] après-demain.
  private readonly temperatures = signal<readonly number[]>([]);

  protected readonly labels = WEATHER_LABELS;

  protected readonly weather = computed<WeatherReport>(() => {
    const [current, todayMax, todayMin] = this.temperatures();
    if (current === undefined) {
      return WEATHER_MOCK;
    }
    return { ...WEATHER_MOCK, temperature: current, max: todayMax, min: todayMin };
  });

  protected readonly forecast = computed(() => {
    const temps = this.temperatures();
    return WEATHER_MOCK.forecast.slice(0, 2).map((day, i) => ({
      ...day,
      max: temps[3 + i * 2] ?? day.max,
      min: temps[4 + i * 2] ?? day.min,
      date: addDays(this.today(), day.dayOffset),
    }));
  });

  ngOnInit(): void {
    this.weatherService
      .getWeatherForecast()
      .subscribe((forecast) => this.temperatures.set(forecast.map((f) => f.temperatureC)));
  }
}
