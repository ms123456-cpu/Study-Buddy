// Owner: Member 1
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function SignUp() {
  return (
    <Screen title="Create Your Account">
      <Button title="Go to Home (test)" onPress={() => router.push('/home')} />
      <Button title="Log In" onPress={() => router.push('/login')} />
    </Screen>
  );
}
