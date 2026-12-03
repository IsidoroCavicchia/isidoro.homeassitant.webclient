import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CalendarService } from '../../../../core/services/calendar.service';
import { MailService } from '../../../../core/services/mail.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { WidgetCard } from '../../../../shared/components/widget-card/widget-card';

@Component({
  selector: 'app-mail-agenda-widget',
  imports: [Icon, RouterLink, WidgetCard],
  templateUrl: './mail-agenda-widget.html',
  styleUrl: './mail-agenda-widget.scss',
})
export class MailAgendaWidget {
  private readonly mailService = inject(MailService);

  protected readonly unreadCount = this.mailService.unreadCount;
  protected readonly latestMails = computed(() => this.mailService.mails().slice(0, 3));
  protected readonly events = inject(CalendarService).todayEvents;
}
