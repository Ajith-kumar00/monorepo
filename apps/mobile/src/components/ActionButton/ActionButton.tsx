import React from 'react';
import type { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { Text, TouchableOpacity } from 'react-native';
import styles from './ActionButton.styles';

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  activeOpacity?: number;
};

export default function ActionButton({
  label,
  onPress,
  buttonStyle,
  labelStyle,
  activeOpacity,
}: ActionButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle]}
      onPress={onPress}
      activeOpacity={activeOpacity}
      accessibilityRole="button"
    >
      <Text style={[styles.label, labelStyle]}>{label}</Text>
    </TouchableOpacity>
  );
}
