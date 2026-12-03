import { computed, inject, Service } from '@angular/core';
import { CALENDAR_MOCK } from '../../mock-data/calendar.mock';
import { CalendarEvent } from '../../shared/models/calendar.model';
import { addDays, addMinutesToTime, toDateKey } from '../utils/date';
import { ClockService } from './clock.service';
import { ProfileService } from './profile.service';

@Service()
export class CalendarService {
  private readonly clock = inject(ClockService);
  private readonly profile = inject(ProfileService);

  readonly eventsByDate = computed(() => {
    const today = this.clock.today();
    const grouped = new Map<string, CalendarEvent[]>();
    for (const template of CALENDAR_MOCK[this.profile.currentId()]) {
      const dateKey = toDateKey(addDays(today, template.dayOffset));
      const event: CalendarEvent = {
        id: template.id,
        title: template.title,
        dateKey,
        start: template.start,
        end: addMinutesToTime(template.start, template.durationMin),
        durationMin: template.durationMin,
        type: template.type,
        location: template.location,
      };
      grouped.set(dateKey, [...(grouped.get(dateKey) ?? []), event]);
    }
    for (const events of grouped.values()) {
      events.sort((a, b) => a.start.localeCompare(b.start));
    }
    return grouped;
  });

  readonly todayEvents = computed(() => this.eventsByDate().get(this.clock.todayKey()) ?? []);
}
