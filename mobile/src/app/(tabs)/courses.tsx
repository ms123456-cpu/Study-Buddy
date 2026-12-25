// Owner: Member 2
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';

export default function Courses() {
  return (
    <Screen title="Explore Courses">
      <Button title="Data Structures" onPress={() => router.push('/course/CS201')} />
    </Screen>
  );
}
