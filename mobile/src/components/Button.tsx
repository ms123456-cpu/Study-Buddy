import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/constants/theme';

type Props = {
  title: string;
  onPress?: () => void;
  secondary?: boolean;
  disabled?: boolean;
};

export default function Button({ title, onPress, secondary, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, secondary && styles.secondary, disabled && styles.disabled]}>
      <Text style={[styles.text, secondary && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.maroon, borderRadius: 14, padding: 14, alignItems: 'center' },
  secondary: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.maroon },
  disabled: { opacity: 0.4 },
  text: { color: colors.cream, fontWeight: '700', fontSize: 15 },
  secondaryText: { color: colors.maroon },
});
