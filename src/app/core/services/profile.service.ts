import { computed, effect, Service, signal } from '@angular/core';
import { PROFILES_MOCK } from '../../mock-data/profiles.mock';
import { isProfileId, Profile, ProfileId } from '../../shared/models/profile.model';
import { readStorage, writeStorage } from '../utils/storage';

const STORAGE_KEY = 'ha.profile';

/** Simulation d'interface : aucun contrôle d'accès réel n'est effectué. */
@Service()
export class ProfileService {
  readonly profiles: readonly Profile[] = PROFILES_MOCK;

  private readonly _currentId = signal<ProfileId>(readStorage(STORAGE_KEY, 'isidoro', isProfileId));

  readonly currentId = this._currentId.asReadonly();
  readonly current = computed(
    () => this.profiles.find((profile) => profile.id === this._currentId()) ?? this.profiles[0],
  );

  constructor() {
    effect(() => writeStorage(STORAGE_KEY, this._currentId()));
  }

  select(id: ProfileId): void {
    this._currentId.set(id);
  }
}
