import { AppTheme } from "../interfaces/theme";
import { darkColors, lightColors } from "./colors";

export const tokens = {
  typography: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
  },

  radius: {
    sm: 8,
    md: 12,
    lg: 20,
    pill: 999,
  },
} as const;

export const theme: Record<'light' | 'dark', AppTheme> = {
  light: {
    colors: lightColors,
    ...tokens,
  },
  dark: {
    colors: darkColors,
    ...tokens,
  },
};