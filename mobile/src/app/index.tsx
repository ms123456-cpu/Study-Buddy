// Owner: Member 1
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function Welcome() {
  return (
    <Screen title="Study Buddy">
      <Button title="Sign Up" onPress={() => router.push('/signup')} />
      <Button title="Log In" onPress={() => router.push('/login')} />
    </Screen>
  );
}
