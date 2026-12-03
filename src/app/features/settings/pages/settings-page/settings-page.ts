import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { PreferencesService, UiPreferences } from '../../../../core/services/preferences.service';
import { ProfileService } from '../../../../core/services/profile.service';
import { ThemeName, ThemeService } from '../../../../core/services/theme.service';
import { Avatar } from '../../../../shared/components/avatar/avatar';
import { Icon } from '../../../../shared/components/icon/icon';
import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { IconName } from '../../../../shared/models/icon.model';

interface ThemeOption {
  readonly value: ThemeName;
  readonly label: string;
  readonly icon: IconName;
}

interface PreferenceOption {
  readonly key: keyof UiPreferences;
  readonly label: string;
  readonly description: string;
}

@Component({
  selector: 'app-settings-page',
  imports: [Avatar, FormsModule, Icon, PageHeader, ToggleSwitch],
  templateUrl: './settings-page.html',
  styleUrl: './settings-page.scss',
})
export class SettingsPage {
  protected readonly theme = inject(ThemeService);
  protected readonly profiles = inject(ProfileService);
  protected readonly preferences = inject(PreferencesService);

  protected readonly themes: readonly ThemeOption[] = [
    { value: 'dark', label: 'Sombre', icon: 'moon' },
    { value: 'light', label: 'Clair', icon: 'sun' },
  ];

  protected readonly options: readonly PreferenceOption[] = [
    { key: 'use24h', label: 'Heure au format 24 h', description: "Affichage de l'heure dans l'en-tête de l'accueil." },
    { key: 'showPanorama', label: 'Panorama', description: "Image décorative en haut de l'accueil." },
    { key: 'reduceMotion', label: 'Réduire les animations', description: 'Limite les transitions et animations.' },
  ];
}
