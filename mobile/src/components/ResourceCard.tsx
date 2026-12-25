import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '@/constants/theme';
import { Resource } from '@/data/sample';

type Props = { resource: Resource; onPress?: () => void };

export default function ResourceCard({ resource, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Text style={styles.title}>{resource.title}</Text>
      <Text style={styles.meta}>
        {resource.course} · {resource.semester} Semester · {resource.type}
      </Text>
      <Text style={styles.footer}>
        {resource.uploader} · ▲ {resource.upvotes}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
  },
  title: { color: colors.maroon, fontWeight: '800', fontSize: 15 },
  meta: { color: colors.muted, fontSize: 12 },
  footer: { color: colors.text, fontSize: 12 },
});
