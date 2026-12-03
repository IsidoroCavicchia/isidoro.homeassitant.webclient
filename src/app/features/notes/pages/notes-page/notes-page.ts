import { Component, computed, inject } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { NotesService } from '../../../../core/services/notes.service';
import { ToastService } from '../../../../core/services/toast.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { Note } from '../../../../shared/models/notes.model';
import { openNoteDialog } from '../../components/note-dialog/note-dialog';

@Component({
  selector: 'app-notes-page',
  imports: [Icon, PageHeader],
  templateUrl: './notes-page.html',
  styleUrl: './notes-page.scss',
})
export class NotesPage {
  private readonly notesService = inject(NotesService);
  private readonly dialogs = inject(DialogService);
  private readonly toast = inject(ToastService);

  protected readonly sortedNotes = computed(() =>
    [...this.notesService.notes()].sort((a, b) => Number(b.pinned) - Number(a.pinned)),
  );

  protected openEditor(note?: Note): void {
    openNoteDialog(this.dialogs, note);
  }

  protected togglePin(note: Note): void {
    this.notesService.togglePin(note.id);
  }

  protected remove(note: Note): void {
    const removed = this.notesService.remove(note.id);
    if (removed) {
      this.toast.show('Note supprimée', {
        actionLabel: 'Annuler',
        onAction: () => this.notesService.restore(removed),
      });
    }
  }
}
