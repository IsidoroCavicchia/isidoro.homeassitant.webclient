import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { CalendarService } from '../../../../core/services/calendar.service';
import { ClockService } from '../../../../core/services/clock.service';
import { buildMonthGrid, toDateKey } from '../../../../core/utils/date';
import { Icon } from '../../../../shared/components/icon/icon';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { EVENT_TYPE_LABELS } from '../../../../shared/models/calendar.model';

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] as const;

@Component({
  selector: 'app-calendar-page',
  imports: [DatePipe, Icon, PageHeader],
  templateUrl: './calendar-page.html',
  styleUrl: './calendar-page.scss',
})
export class CalendarPage {
  private readonly clock = inject(ClockService);
  private readonly calendar = inject(CalendarService);

  protected readonly weekdays = WEEKDAYS;
  protected readonly typeLabels = EVENT_TYPE_LABELS;
  protected readonly todayKey = this.clock.todayKey;

  protected readonly viewDate = signal(this.clock.today());
  protected readonly selectedKey = signal(this.clock.todayKey());

  protected readonly cells = computed(() => {
    const month = this.viewDate().getMonth();
    const events = this.calendar.eventsByDate();
    return buildMonthGrid(this.viewDate()).map((date) => {
      const key = toDateKey(date);
      return { date, key, inMonth: date.getMonth() === month, events: events.get(key) ?? [] };
    });
  });

  protected readonly selectedDate = computed(() => {
    const [year, month, day] = this.selectedKey().split('-').map(Number);
    return new Date(year, month - 1, day);
  });
  protected readonly selectedEvents = computed(() => this.calendar.eventsByDate().get(this.selectedKey()) ?? []);

  protected shiftMonth(delta: number): void {
    const current = this.viewDate();
    this.viewDate.set(new Date(current.getFullYear(), current.getMonth() + delta, 1));
  }

  protected goToToday(): void {
    this.viewDate.set(this.clock.today());
    this.selectedKey.set(this.clock.todayKey());
  }

  protected select(key: string, date: Date): void {
    this.selectedKey.set(key);
    if (date.getMonth() !== this.viewDate().getMonth()) {
      this.viewDate.set(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  }
}
