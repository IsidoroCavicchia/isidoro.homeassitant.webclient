/** Identifiant du compte connecté (claim `sub`). */
export type ProfileId = string;

export interface Profile {
  readonly id: ProfileId;
  readonly name: string;
  readonly initials: string;
  readonly tone: 'cyan' | 'rose';
  /** Image en data URI, si le compte en possède une. */
  readonly image?: string;
}
