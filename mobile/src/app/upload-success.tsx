// Owner: Member 3
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function UploadSuccess() {
  return (
    <Screen title="Resource Uploaded!">
      <Button title="Back to Home" onPress={() => router.push('/home')} />
    </Screen>
  );
}
