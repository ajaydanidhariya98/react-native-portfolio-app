import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/layout';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'filled' | 'outline';
  accent?: string;
  style?: ViewStyle;
};

function PrimaryButton({
  label,
  onPress,
  variant = 'filled',
  accent = colors.green,
  style,
}: PrimaryButtonProps) {
  const isFilled = variant === 'filled';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        isFilled
          ? { backgroundColor: accent, borderColor: accent }
          : { backgroundColor: colors.panelRaised, borderColor: colors.border },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.label, isFilled ? styles.darkLabel : styles.lightLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.76,
    transform: [{ scale: 0.99 }],
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
  },
  darkLabel: {
    color: colors.black,
  },
  lightLabel: {
    color: colors.text,
  },
});

export default PrimaryButton;
