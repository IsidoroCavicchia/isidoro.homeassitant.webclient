import { InjectionToken } from '@angular/core';

export interface AuthConfig {
  readonly authority: string;
  readonly clientId: string;
  readonly redirectUri: string;
  readonly postLogoutRedirectUri: string;
  readonly scope: string;
  readonly apiUrl: string;
  readonly renewBeforeExpirySeconds: number;
}

export const AUTH_CONFIG = new InjectionToken<AuthConfig>('AUTH_CONFIG');

export const authConfig: AuthConfig = {
  authority: 'https://isidorosecureapi-production.up.railway.app',
  clientId: 'isidoro-spa',
  redirectUri: 'https://isidorohomeassitantwebclient.vercel.app/callback',
  postLogoutRedirectUri: 'https://isidorohomeassitantwebclient.vercel.app/',
  scope: 'openid profile api email username image',
  apiUrl: 'https://isidorosecureapi-production.up.railway.app',
  renewBeforeExpirySeconds: 60,
};
