import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

interface AvatarProps {
  initials: string;
  size?: number;
  highlight?: boolean;
}

export function Avatar({ initials, size = 40, highlight = false }: AvatarProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: highlight ? colors.primary : colors.muted,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            fontSize: size * 0.35,
            color: highlight ? colors.primaryForeground : colors.mutedForeground,
          },
        ]}
      >
        {initials}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
  },
});
