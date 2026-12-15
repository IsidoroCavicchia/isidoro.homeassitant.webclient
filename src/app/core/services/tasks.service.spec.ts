import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ProfileService } from './profile.service';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  const currentId = signal('user-a');

  beforeEach(() => {
    localStorage.clear();
    currentId.set('user-a');
    TestBed.configureTestingModule({
      providers: [{ provide: ProfileService, useValue: { currentId } }],
    });
  });

  it('adds and toggles a task for the current profile', () => {
    const tasks = TestBed.inject(TasksService);
    const before = tasks.tasks().length;

    tasks.add('Nouvelle tâche');
    expect(tasks.tasks().length).toBe(before + 1);

    const created = tasks.tasks().at(-1)!;
    tasks.toggle(created.id);
    expect(tasks.tasks().at(-1)!.done).toBe(true);
  });

  it('keeps tasks separate per profile', () => {
    const tasks = TestBed.inject(TasksService);

    tasks.add('Pour A');
    currentId.set('user-b');

    expect(tasks.tasks()).toEqual([]);
    currentId.set('user-a');
    expect(tasks.tasks().map((task) => task.title)).toEqual(['Pour A']);
  });

  it('counts remaining tasks', () => {
    const tasks = TestBed.inject(TasksService);
    const remaining = tasks.remaining();

    tasks.add('À faire');

    expect(tasks.remaining()).toBe(remaining + 1);
  });
});
