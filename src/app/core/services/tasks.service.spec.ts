import { TestBed } from '@angular/core/testing';
import { ProfileService } from './profile.service';
import { TasksService } from './tasks.service';

describe('TasksService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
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
    const profile = TestBed.inject(ProfileService);
    const tasks = TestBed.inject(TasksService);

    profile.select('isidoro');
    const isidoroTitles = tasks.tasks().map((task) => task.title);
    profile.select('alyssa');

    expect(tasks.tasks().map((task) => task.title)).not.toEqual(isidoroTitles);
  });

  it('counts remaining tasks', () => {
    const tasks = TestBed.inject(TasksService);
    const remaining = tasks.remaining();

    tasks.add('À faire');

    expect(tasks.remaining()).toBe(remaining + 1);
  });
});
