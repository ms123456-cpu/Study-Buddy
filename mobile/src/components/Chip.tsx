import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/constants/theme';

type Props = { label: string; selected?: boolean; onPress?: () => void };

export default function Chip({ label, selected, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selected]}>
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  selected: { backgroundColor: colors.maroon, borderColor: colors.maroon },
  text: { color: colors.maroon, fontWeight: '700' },
  selectedText: { color: colors.cream },
});
