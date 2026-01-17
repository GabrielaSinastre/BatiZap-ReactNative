import { Theme } from '@react-navigation/native';
import { AppTheme } from '../interfaces/theme';

export function createNavigationTheme(
  appTheme: AppTheme,
  isDark: boolean
): Theme {
  return {
    dark: isDark,

    colors: {
      primary: appTheme.colors.primary,
      background: appTheme.colors.background,
      card: appTheme.colors.surface,
      text: appTheme.colors.text,
      border: appTheme.colors.border,
      notification: appTheme.colors.notification,
    },

    fonts: {
      regular: {
        fontFamily: appTheme.typography.regular,
        fontWeight: '400',
      },
      medium: {
        fontFamily: appTheme.typography.medium,
        fontWeight: '500',
      },
      bold: {
        fontFamily: appTheme.typography.bold,
        fontWeight: '700',
      },
      heavy: {
        fontFamily: appTheme.typography.bold,
        fontWeight: '800',
      },
    },
  };
}
