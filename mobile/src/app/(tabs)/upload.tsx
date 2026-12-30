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
      <Dropdown label="Semester" placeholder="Select semester" options={['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6', 'Semester 7', 'Semester 8']}/>
      <Dropdown label="Course" placeholder="Select course" options={['Data Structures', 'Object Oriented Programming', 'Database Management Systems', 'Software Engineering']}/>
      <Dropdown label="Resource Type" placeholder="Select resource type"  options={['Notes', 'Slides', 'Past Papers', 'Assignments', 'Projects']}/>

      <Button title="Upload Resource" onPress={() => router.push('/upload-success')} />
    </Screen>
  );
}
