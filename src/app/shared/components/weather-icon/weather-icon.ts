import { Component, input } from '@angular/core';
import { WeatherCondition } from '../../models/weather.model';

/** Icônes météo colorées, pilotées par les tokens (--hv-sun) et la couleur du texte courante. */
@Component({
  selector: 'app-weather-icon',
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      @if (condition() === 'sunny' || condition() === 'partly-cloudy') {
        <g [attr.transform]="condition() === 'sunny' ? 'translate(0 0)' : 'translate(-8 -6) scale(0.8)'">
          <circle cx="34" cy="30" r="12" class="sun" />
          <g class="rays">
            <path d="M34 8v6M34 46v6M12 30h6M50 30h6M18.500 14.500l4 4M45.500 41.500l4 4M49.500 14.500l-4 4M22.500 41.500l-4 4" />
          </g>
        </g>
      }
      @if (condition() !== 'sunny') {
        <path
          class="cloud"
          d="M20 52a10 10 0 0 1-1.500-19.900A14 14 0 0 1 46 35a9 9 0 0 1 0 17z"
        />
      }
      @if (condition() === 'rain') {
        <path class="drops" d="M24 56l-2 5M34 56l-2 5M44 56l-2 5" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: var(--icon-size, 3rem);
      height: var(--icon-size, 3rem);
    }
    svg {
      width: 100%;
      height: 100%;
    }
    .sun {
      fill: var(--hv-sun);
    }
    .rays {
      fill: none;
      stroke: var(--hv-sun);
      stroke-width: 3.5;
      stroke-linecap: round;
    }
    .cloud {
      fill: var(--hv-cloud);
      filter: drop-shadow(0 2px 3px rgba(10, 30, 90, 0.25));
    }
    .drops {
      stroke: var(--hv-rain);
      stroke-width: 3;
      stroke-linecap: round;
    }
  `,
})
export class WeatherIcon {
  readonly condition = input.required<WeatherCondition>();
}
