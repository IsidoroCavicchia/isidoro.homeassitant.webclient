import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

// Les jetons PrimeNG pointent vers nos variables CSS (--hv-*) : le thème clair/sombre est piloté par _theme.scss.
const scheme = {
  primary: {
    color: 'var(--hv-accent-strong)',
    contrastColor: 'var(--hv-on-accent)',
    hoverColor: 'var(--hv-accent-strong)',
    activeColor: 'var(--hv-accent-strong)',
  },
  highlight: {
    background: 'var(--hv-accent-soft)',
    focusBackground: 'var(--hv-accent-soft)',
    color: 'var(--hv-text)',
    focusColor: 'var(--hv-text)',
  },
  mask: { background: 'var(--hv-scrim)', color: 'var(--hv-text)' },
  text: {
    color: 'var(--hv-text)',
    hoverColor: 'var(--hv-text)',
    mutedColor: 'var(--hv-text-muted)',
    hoverMutedColor: 'var(--hv-text)',
  },
  content: {
    background: 'var(--hv-surface-solid)',
    hoverBackground: 'var(--hv-surface-raised-solid)',
    borderColor: 'var(--hv-border)',
    color: 'var(--hv-text)',
    hoverColor: 'var(--hv-text)',
  },
  overlay: {
    modal: { background: 'var(--hv-surface-solid)', borderColor: 'var(--hv-border)', color: 'var(--hv-text)' },
    popover: { background: 'var(--hv-surface-solid)', borderColor: 'var(--hv-border)', color: 'var(--hv-text)' },
  },
};

const toastScheme = {
  secondary: {
    background: 'var(--hv-surface-solid)',
    borderColor: 'var(--hv-border)',
    color: 'var(--hv-text)',
    detailColor: 'var(--hv-text)',
    shadow: 'var(--hv-shadow)',
    closeButton: {
      hoverBackground: 'var(--hv-surface-raised)',
      focusRing: { color: 'var(--hv-focus)', shadow: 'none' },
    },
  },
};

export const HomePreset = definePreset(Aura, {
  semantic: {
    primary: {
      50: '{blue.50}',
      100: '{blue.100}',
      200: '{blue.200}',
      300: '{blue.300}',
      400: '{blue.400}',
      500: '{blue.500}',
      600: '{blue.600}',
      700: '{blue.700}',
      800: '{blue.800}',
      900: '{blue.900}',
      950: '{blue.950}',
    },
    colorScheme: { light: scheme, dark: scheme },
  },
  components: {
    dialog: { root: { borderRadius: '24px' } },
    popover: { root: { borderRadius: '18px' } },
    slider: {
      handle: {
        background: 'var(--hv-accent-strong)',
        hoverBackground: 'var(--hv-accent-strong)',
        content: { background: 'var(--hv-on-accent)', hoverBackground: 'var(--hv-on-accent)' },
      },
    },
    toast: { colorScheme: { light: toastScheme, dark: toastScheme } },
  },
});
