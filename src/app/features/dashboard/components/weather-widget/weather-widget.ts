import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject, OnInit } from '@angular/core';
import { WeatherForecastService } from '../../../../core/services/weatherforecast.service';
import { ClockService } from '../../../../core/services/clock.service';
import { addDays } from '../../../../core/utils/date';
import { WEATHER_MOCK } from '../../../../mock-data/weather.mock';
import { Icon } from '../../../../shared/components/icon/icon';
import { WeatherIcon } from '../../../../shared/components/weather-icon/weather-icon';
import { WEATHER_LABELS } from '../../../../shared/models/weather.model';

@Component({
  selector: 'app-weather-widget',
  imports: [DatePipe, Icon, NgOptimizedImage, WeatherIcon],
  templateUrl: './weather-widget.html',
  styleUrl: './weather-widget.scss',
})
export class WeatherWidget implements OnInit {
  private readonly weatherService = inject(WeatherForecastService);
  private readonly today = inject(ClockService).today;

  protected readonly weather = WEATHER_MOCK;
  protected readonly labels = WEATHER_LABELS;

  protected readonly forecast = computed(() =>
    this.weather.forecast.map((day) => ({ ...day, date: addDays(this.today(), day.dayOffset) })),
  );
  ngOnInit(): void {
    this.weatherService.getWeatherForecast().subscribe((forecast) => {
      console.log(forecast);
    });
  }
}
