import { IconName } from './icon.model';

export type DeviceKind = 'light' | 'thermostat' | 'plug';

export interface Device {
  readonly id: string;
  readonly name: string;
  readonly kind: DeviceKind;
  readonly on: boolean;
  /** Luminosité (%) pour une lumière, consigne (°C) pour un thermostat, puissance (W) pour une prise. */
  readonly value: number;
}

export interface Room {
  readonly id: string;
  readonly name: string;
  readonly icon: IconName;
  readonly devices: readonly Device[];
}
