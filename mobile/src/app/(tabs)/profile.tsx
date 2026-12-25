// Owner: Member 1
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function Profile() {
  return (
    <Screen title="Profile">
      <Button title="Edit Profile" onPress={() => router.push('/edit-profile')} />
      <Button title="My Uploads" onPress={() => router.push('/my-uploads')} />
      <Button title="Saved Resources" onPress={() => router.push('/saved')} />
      <Button title="Notifications" onPress={() => router.push('/notifications')} />
    </Screen>
  );
}
