import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { Radius, Typography } from '../../constants/theme';

type ButtonVariant = 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive';
type ButtonSize = 'sm' | 'default' | 'lg' | 'icon';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export function Button({
  children,
  onPress,
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  style,
  textStyle,
  fullWidth = false,
}: ButtonProps) {
  const { colors } = useTheme();

  const getVariantStyles = (): { bg: string; text: string; border?: string } => {
    switch (variant) {
      case 'default':
        return { bg: colors.primary, text: colors.primaryForeground };
      case 'secondary':
        return { bg: colors.secondary, text: colors.secondaryForeground };
      case 'outline':
        return { bg: 'transparent', text: colors.foreground, border: colors.border };
      case 'ghost':
        return { bg: 'transparent', text: colors.foreground };
      case 'destructive':
        return { bg: colors.destructive, text: '#FFFFFF' };
      default:
        return { bg: colors.primary, text: colors.primaryForeground };
    }
  };

  const getSizeStyles = (): { height: number; paddingH: number; fontSize: number } => {
    switch (size) {
      case 'sm':
        return { height: 36, paddingH: 12, fontSize: Typography.size.sm };
      case 'lg':
        return { height: 52, paddingH: 24, fontSize: Typography.size.lg };
      case 'icon':
        return { height: 44, paddingH: 0, fontSize: Typography.size.base };
      default:
        return { height: 44, paddingH: 16, fontSize: Typography.size.base };
    }
  };

  const variantStyle = getVariantStyles();
  const sizeStyle = getSizeStyles();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: variantStyle.bg,
          height: sizeStyle.height,
          paddingHorizontal: sizeStyle.paddingH,
          borderColor: variantStyle.border || 'transparent',
          borderWidth: variantStyle.border ? 1 : 0,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
        fullWidth && { width: '100%' as any },
        size === 'icon' && { width: sizeStyle.height },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={variantStyle.text} />
      ) : typeof children === 'string' ? (
        <Text
          style={[
            styles.text,
            { color: variantStyle.text, fontSize: sizeStyle.fontSize },
            textStyle,
          ]}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
    gap: 8,
  },
  text: {
    fontWeight: '600',
  },
});
