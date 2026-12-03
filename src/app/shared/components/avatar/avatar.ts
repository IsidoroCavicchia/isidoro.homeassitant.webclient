import { Component, input } from '@angular/core';
import { Profile } from '../../models/profile.model';

@Component({
  selector: 'app-avatar',
  template: `<span class="avatar" [attr.data-tone]="profile().tone" aria-hidden="true">{{ profile().initials }}</span>`,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }
    .avatar {
      display: grid;
      place-items: center;
      width: var(--avatar-size, 2.5rem);
      height: var(--avatar-size, 2.5rem);
      border-radius: 50%;
      border: 2px solid var(--hv-border);
      color: #fff;
      font-family: var(--hv-font-display);
      font-weight: 700;
      font-size: calc(var(--avatar-size, 2.5rem) * 0.42);
      background: var(--hv-avatar-cyan);
      user-select: none;
    }
    .avatar[data-tone='rose'] {
      background: var(--hv-avatar-rose);
    }
  `,
})
export class Avatar {
  readonly profile = input.required<Profile>();
}
