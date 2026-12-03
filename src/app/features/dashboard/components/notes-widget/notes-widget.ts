import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DialogService } from 'primeng/dynamicdialog';
import { NotesService } from '../../../../core/services/notes.service';
import { TasksService } from '../../../../core/services/tasks.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { WidgetCard } from '../../../../shared/components/widget-card/widget-card';
import { openAddTaskDialog } from '../add-task-dialog/add-task-dialog';

type TaskFilter = 'all' | 'todo';

@Component({
  selector: 'app-notes-widget',
  imports: [Icon, RouterLink, WidgetCard],
  templateUrl: './notes-widget.html',
  styleUrl: './notes-widget.scss',
})
export class NotesWidget {
  protected readonly tasksService = inject(TasksService);
  protected readonly pinned = inject(NotesService).pinned;
  private readonly dialogs = inject(DialogService);

  protected readonly filter = signal<TaskFilter>('all');
  protected readonly visibleTasks = computed(() => {
    const tasks = this.tasksService.tasks();
    return this.filter() === 'todo' ? tasks.filter((task) => !task.done) : tasks;
  });

  protected openAddTask(): void {
    openAddTaskDialog(this.dialogs);
  }
}
