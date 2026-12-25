// Owner: Member 3
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function Upload() {
  return (
    <Screen title="Share a Resource">
      <Button title="Upload (test)" onPress={() => router.push('/upload-success')} />
    </Screen>
  );
}
