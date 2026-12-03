export type ProfileId = 'isidoro' | 'alyssa';

export interface Profile {
  readonly id: ProfileId;
  readonly name: string;
  readonly initials: string;
  readonly tone: 'cyan' | 'rose';
}

export const PROFILE_IDS: readonly ProfileId[] = ['isidoro', 'alyssa'];

export function isProfileId(value: unknown): value is ProfileId {
  return value === 'isidoro' || value === 'alyssa';
}
