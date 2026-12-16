import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GetWeatherForecastResponse } from './models/weatherforecast.model';

@Service()
export class WeatherForecastService {
  private readonly http = inject(HttpClient);
  private readonly url = `${environment.apiUrl}/WeatherForecast`;

  getWeatherForecast() {
    return this.http.get<GetWeatherForecastResponse[]>(this.url);
  }
}
