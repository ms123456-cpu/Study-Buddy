// Owner: Member 3
import { router } from 'expo-router';
import { Text } from 'react-native';
import Input from '@/components/Input';
import Button from '@/components/Button';
import Screen from '@/components/Screen';
import Dropdown from '@/components/Dropdown';

export default function Upload() {
  return (
    <Screen title="Share a Resource">
      <Text>Help your classmates by sharing useful study material.</Text>
      <Input label="Resource Title" placeholder="e.g. Process Synchronization"/>
      <Input label= "Instructor" placeholder="e.g. Miss Rabia Abid"/>
      <Dropdown label="Course" placeholder="Select course"/>
      <Dropdown label="Semester" placeholder="Select semester"/>
      <Dropdown label="Resource Type" placeholder="Select resource type"/>
      <Button title="Upload Resource" onPress={() => router.push('/upload-success')} />
    </Screen>
  );
}
