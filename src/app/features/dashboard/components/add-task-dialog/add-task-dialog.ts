import { Component, inject, signal } from '@angular/core';
import { FormField, form, maxLength, pattern, required } from '@angular/forms/signals';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TasksService } from '../../../../core/services/tasks.service';
import { ToastService } from '../../../../core/services/toast.service';

export function openAddTaskDialog(dialogs: DialogService): void {
  dialogs.open(AddTaskDialog, {
    header: 'Nouvelle tâche',
    width: '28rem',
    modal: true,
    dismissableMask: true,
    breakpoints: { '720px': '92vw' },
  });
}

@Component({
  selector: 'app-add-task-dialog',
  imports: [FormField],
  template: `
    <form class="hv-dialog-form" (submit)="submit($event)" novalidate>
      <label class="hv-field">
        Intitulé
        <input
          class="hv-input"
          type="text"
          autocomplete="off"
          placeholder="Ex. : Appeler le plombier"
          autofocus
          [formField]="taskForm.title"
        />
      </label>
      @if (taskForm.title().touched() && taskForm.title().invalid()) {
        <p class="hv-error" role="alert">{{ taskForm.title().errors()[0]?.message }}</p>
      }
      <div class="hv-dialog-actions">
        <button type="button" class="hv-btn hv-btn--ghost" (click)="dialogRef.close()">Annuler</button>
        <button type="submit" class="hv-btn">Ajouter</button>
      </div>
    </form>
  `,
})
export class AddTaskDialog {
  protected readonly dialogRef = inject(DynamicDialogRef);
  private readonly tasks = inject(TasksService);
  private readonly toast = inject(ToastService);

  private readonly model = signal({ title: '' });

  protected readonly taskForm = form(this.model, (path) => {
    required(path.title, { message: 'Saisissez un intitulé.' });
    pattern(path.title, /\S/, { message: 'Saisissez un intitulé.' });
    maxLength(path.title, 80, { message: '80 caractères maximum.' });
  });

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.taskForm().invalid()) {
      this.taskForm.title().markAsTouched();
      return;
    }
    this.tasks.add(this.model().title.trim());
    this.toast.show('Tâche ajoutée');
    this.dialogRef.close(true);
  }
}
