// Owner: Member 2
import { router } from 'expo-router';
import Screen from '@/components/Screen';
import ResourceCard from '@/components/ResourceCard';
import { resources } from '@/data/sample';

export default function CourseDetails() {
  return (
    <Screen title="Course Details">
      {resources.map((item) => (
        <ResourceCard key={item.id} resource={item} onPress={() => router.push(`/resource/${item.id}`)} />
      ))}
    </Screen>
  );
}
