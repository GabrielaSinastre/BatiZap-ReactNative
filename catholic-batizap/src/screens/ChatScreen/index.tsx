import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from 'styled-components/native';

export function ChatsScreen() {
  const theme = useTheme();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.lg,
      }}
    >
      <Text
        style={{
          color: theme.colors.text,
        }}
      >
        Chats Screensdsdsds
      </Text>
    </View>
  );
}
