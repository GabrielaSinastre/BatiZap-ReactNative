import React from 'react';
import { useColorScheme } from 'react-native';
import { ThemeProvider } from 'styled-components/native';
import { NavigationContainer } from '@react-navigation/native';

import { TabNavigator } from './src/navigation';
import { createNavigationTheme, theme } from './src/theme';


export default function App() {
  const scheme = useColorScheme(); // 'dark' | 'light' | null
  const mode = scheme === 'dark' ? 'dark' : 'light';

  return (
    <ThemeProvider theme={theme[mode]}>
      <NavigationContainer
        theme={createNavigationTheme(theme[mode], mode === 'dark')}
      >
        <TabNavigator />
      </NavigationContainer>
    </ThemeProvider>
  );
}
