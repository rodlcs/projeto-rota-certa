export const lightTheme = {
  primary: '#0F766E',
  secondary: '#14B8A6',
  accent: '#F59E0B',
  background: '#F4F7FB',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#0F172A',
  textMuted: '#475569',
  border: '#D9E2EC',
  success: '#16A34A',
  danger: '#DC2626',
  shadow: '#0F172A',
};

export const darkTheme = {
  primary: '#14B8A6',
  secondary: '#2DD4BF',
  accent: '#FBBF24',
  background: '#020617',
  surface: '#0F172A',
  card: '#111827',
  text: '#E2E8F0',
  textMuted: '#94A3B8',
  border: '#1E293B',
  success: '#22C55E',
  danger: '#F87171',
  shadow: '#000000',
};

export function toNavigationTheme(colors, dark) {
  return {
    dark,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
    fonts: {
      regular: {
        fontFamily: 'System',
        fontWeight: '400',
      },
      medium: {
        fontFamily: 'System',
        fontWeight: '500',
      },
      bold: {
        fontFamily: 'System',
        fontWeight: '700',
      },
      heavy: {
        fontFamily: 'System',
        fontWeight: '800',
      },
    },
  };
}
