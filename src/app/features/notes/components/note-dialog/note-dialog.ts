import { Component, inject, signal } from '@angular/core';
import { FormField, form, maxLength, pattern, required } from '@angular/forms/signals';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { NotesService } from '../../../../core/services/notes.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { Note, NOTE_COLORS, NoteColor } from '../../../../shared/models/notes.model';

export interface NoteDialogData {
  readonly note?: Note;
}

export function openNoteDialog(dialogs: DialogService, note?: Note): void {
  dialogs.open(NoteDialog, {
    header: note ? 'Modifier la note' : 'Nouvelle note',
    width: '32rem',
    modal: true,
    dismissableMask: true,
    breakpoints: { '720px': '92vw' },
    data: { note } satisfies NoteDialogData,
  });
}

@Component({
  selector: 'app-note-dialog',
  imports: [FormField, Icon],
  templateUrl: './note-dialog.html',
  styleUrl: './note-dialog.scss',
})
export class NoteDialog {
  protected readonly dialogRef = inject(DynamicDialogRef);
  private readonly notes = inject(NotesService);
  private readonly toast = inject(ToastService);
  private readonly existing = inject<DynamicDialogConfig<NoteDialogData>>(DynamicDialogConfig).data?.note;

  protected readonly isEdit = this.existing !== undefined;
  protected readonly colors = NOTE_COLORS;
  protected readonly color = signal<NoteColor>(this.existing?.color ?? 'yellow');

  private readonly model = signal({ title: this.existing?.title ?? '', content: this.existing?.content ?? '' });

  protected readonly noteForm = form(this.model, (path) => {
    required(path.title, { message: 'Saisissez un titre.' });
    pattern(path.title, /\S/, { message: 'Saisissez un titre.' });
    maxLength(path.title, 60, { message: '60 caractères maximum.' });
    maxLength(path.content, 500, { message: '500 caractères maximum.' });
  });

  protected submit(event: Event): void {
    event.preventDefault();
    if (this.noteForm().invalid()) {
      this.noteForm().markAsTouched();
      return;
    }
    const { title, content } = this.model();
    const draft = { title: title.trim(), content: content.trim(), color: this.color() };
    if (this.existing) {
      this.notes.update(this.existing.id, draft);
      this.toast.show('Note modifiée');
    } else {
      this.notes.add(draft);
      this.toast.show('Note créée');
    }
    this.dialogRef.close(true);
  }
}
