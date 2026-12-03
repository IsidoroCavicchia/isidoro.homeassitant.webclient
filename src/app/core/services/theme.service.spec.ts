import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('defaults to the dark theme and toggles', () => {
    const theme = TestBed.inject(ThemeService);
    expect(theme.theme()).toBe('dark');

    theme.toggle();
    expect(theme.theme()).toBe('light');
    expect(theme.isDark()).toBe(false);
  });

  it('applies the theme to the document root', () => {
    const theme = TestBed.inject(ThemeService);
    theme.set('light');
    TestBed.tick();

    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(JSON.parse(localStorage.getItem('ha.theme') ?? 'null')).toBe('light');
  });
});
