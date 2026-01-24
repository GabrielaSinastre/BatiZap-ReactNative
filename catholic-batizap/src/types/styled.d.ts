import 'styled-components/native';
import { AppTheme } from '../interfaces/theme';

declare module 'styled-components/native' {
  export interface DefaultTheme extends AppTheme {}
}
