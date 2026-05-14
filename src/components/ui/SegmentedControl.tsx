import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { Radius, Shadow } from '../../constants/theme';

interface SegmentedControlProps {
  segments: string[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function SegmentedControl({
  segments,
  activeIndex,
  onSelect,
}: SegmentedControlProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.muted }]}>
      {segments.map((label, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={label}
            style={[
              styles.segment,
              isActive && [
                styles.activeSegment,
                { backgroundColor: colors.card },
                Shadow.sm,
              ],
            ]}
            onPress={() => onSelect(index)}
          >
            <Text
              style={[
                styles.label,
                {
                  color: isActive ? colors.foreground : colors.mutedForeground,
                  fontWeight: isActive ? '600' : '500',
                },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: Radius.lg,
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: Radius.md,
  },
  activeSegment: {},
  label: {
    fontSize: 14,
  },
});
