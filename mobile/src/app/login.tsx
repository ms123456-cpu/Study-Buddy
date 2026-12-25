// Owner: Member 1
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function LogIn() {
  return (
    <Screen title="Welcome Back!">
      <Button title="Go to Home (test)" onPress={() => router.push('/home')} />
      <Button title="Forgot password" onPress={() => router.push('/forgot-password')} />
    </Screen>
  );
}
