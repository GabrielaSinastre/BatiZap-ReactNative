export interface AppTheme {
  colors: {
    primary: string;
    secondary: string;

    background: string;
    surface: string;

    text: string;
    textSecondary: string;

    border: string;
    notification: string;
  };

  typography: {
    regular: string;
    medium: string;
    bold: string;
  };

  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
  };

  radius: {
    sm: number;
    md: number;
    lg: number;
    pill: number;
  };
}
