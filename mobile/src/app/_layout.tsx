import { Stack } from 'expo-router';
import { colors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerTintColor: colors.maroon, headerStyle: { backgroundColor: colors.cream }, headerTitle: '' }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
