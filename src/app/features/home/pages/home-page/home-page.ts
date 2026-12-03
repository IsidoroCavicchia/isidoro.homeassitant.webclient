import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Slider, SliderChangeEvent } from 'primeng/slider';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { HomeService } from '../../../../core/services/home.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { Device } from '../../../../shared/models/home.model';
import { IconName } from '../../../../shared/models/icon.model';

const MIN_TEMP = 16;
const MAX_TEMP = 26;

@Component({
  selector: 'app-home-page',
  imports: [DecimalPipe, FormsModule, Icon, PageHeader, Slider, ToggleSwitch],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {
  protected readonly home = inject(HomeService);

  protected readonly selectedRoom = signal<string>('all');
  protected readonly visibleRooms = computed(() => {
    const rooms = this.home.rooms();
    const selected = this.selectedRoom();
    return selected === 'all' ? rooms : rooms.filter((room) => room.id === selected);
  });

  protected readonly minTemp = MIN_TEMP;
  protected readonly maxTemp = MAX_TEMP;

  protected iconFor(device: Device): IconName {
    return device.kind === 'light' ? 'bulb' : device.kind === 'thermostat' ? 'thermometer' : 'plug';
  }

  protected stateLabel(device: Device): string {
    if (!device.on) {
      return 'Éteint';
    }
    switch (device.kind) {
      case 'light':
        return `Allumé · ${device.value} %`;
      case 'thermostat':
        return `Chauffe · ${device.value} °C`;
      case 'plug':
        return `Actif · ${device.value} W`;
    }
  }

  protected setBrightness(roomId: string, device: Device, event: SliderChangeEvent): void {
    this.home.setValue(roomId, device.id, event.value ?? device.value);
  }

  protected stepTemperature(roomId: string, device: Device, delta: number): void {
    const next = Math.min(MAX_TEMP, Math.max(MIN_TEMP, device.value + delta));
    this.home.setValue(roomId, device.id, next);
  }
}
