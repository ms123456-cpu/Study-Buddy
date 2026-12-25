// Owner: Member 2
import { router } from 'expo-router';
import Button from '@/components/Button';
import Screen from '@/components/Screen';
import ResourceCard from '@/components/ResourceCard';
import { resources } from '@/data/sample';

export default function Home() {
  return (
    <Screen title="Study Resources">
      {resources.map((item) => (
        <ResourceCard key={item.id} resource={item} onPress={() => router.push(`/resource/${item.id}`)} />
      ))}
      <Button title="Search" onPress={() => router.push('/search')} />
    </Screen>
  );
}
