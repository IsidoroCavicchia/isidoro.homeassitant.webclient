import { computed, Service, signal } from '@angular/core';
import { ROOMS_MOCK } from '../../mock-data/home.mock';
import { Device, Room } from '../../shared/models/home.model';

/** Données communes à tous les profils ; l'état des appareils est simulé en mémoire. */
@Service()
export class HomeService {
  private readonly _rooms = signal<readonly Room[]>(ROOMS_MOCK);

  readonly rooms = this._rooms.asReadonly();

  private readonly devices = computed(() => this._rooms().flatMap((room) => room.devices));

  readonly lightsOn = computed(() => this.devices().filter((d) => d.kind === 'light' && d.on).length);
  readonly lightsTotal = computed(() => this.devices().filter((d) => d.kind === 'light').length);
  readonly powerWatts = computed(() =>
    this.devices()
      .filter((d) => d.kind === 'plug' && d.on)
      .reduce((total, d) => total + d.value, 0),
  );
  readonly averageTemperature = computed(() => {
    const heaters = this.devices().filter((d) => d.kind === 'thermostat' && d.on);
    return heaters.length ? heaters.reduce((sum, d) => sum + d.value, 0) / heaters.length : null;
  });

  toggle(roomId: string, deviceId: string): void {
    this.patch(roomId, deviceId, (device) => ({ ...device, on: !device.on }));
  }

  setValue(roomId: string, deviceId: string, value: number): void {
    this.patch(roomId, deviceId, (device) => ({ ...device, value }));
  }

  private patch(roomId: string, deviceId: string, change: (device: Device) => Device): void {
    this._rooms.update((rooms) =>
      rooms.map((room) =>
        room.id === roomId
          ? { ...room, devices: room.devices.map((d) => (d.id === deviceId ? change(d) : d)) }
          : room,
      ),
    );
  }
}
