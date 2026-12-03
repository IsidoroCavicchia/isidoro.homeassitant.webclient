import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PopoverModule } from 'primeng/popover';
import { CalendarService } from '../../../../core/services/calendar.service';
import { ClockService } from '../../../../core/services/clock.service';
import { MailService } from '../../../../core/services/mail.service';
import { PreferencesService } from '../../../../core/services/preferences.service';
import { ProfileService } from '../../../../core/services/profile.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { ProfileSwitcher } from '../../../../shared/components/profile-switcher/profile-switcher';

@Component({
  selector: 'app-dashboard-header',
  imports: [DatePipe, Icon, NgOptimizedImage, PopoverModule, ProfileSwitcher, RouterLink],
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.scss',
})
export class DashboardHeader {
  protected readonly profile = inject(ProfileService).current;
  protected readonly prefs = inject(PreferencesService).prefs;
  protected readonly now = inject(ClockService).now;
  protected readonly unreadMails = inject(MailService).unreadCount;
  private readonly todayEvents = inject(CalendarService).todayEvents;

  protected readonly timeFormat = computed(() => (this.prefs().use24h ? 'HH:mm' : 'h:mm a'));

  protected readonly nextEvent = computed(() => {
    const now = this.now();
    const current = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    return this.todayEvents().find((event) => event.end > current);
  });

  protected readonly notificationCount = computed(() => this.unreadMails() + (this.nextEvent() ? 1 : 0));
}
