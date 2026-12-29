import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { ComponentProps } from 'react';
import { colors } from '@/constants/theme';

const icon = (name: ComponentProps<typeof Ionicons>['name']) =>
  function TabIcon({ color, size }: { color: any; size: number }) {
    return <Ionicons name={name} color={color} size={size} />;
  };

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.maroon, tabBarInactiveTintColor: colors.muted }}>
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: icon('home-outline') }} />
      <Tabs.Screen name="courses" options={{ title: 'Courses', tabBarIcon: icon('book-outline') }} />
      <Tabs.Screen name="upload" options={{ title: 'Upload', tabBarIcon: icon('add-circle') }} />
      <Tabs.Screen name="chatbot" options={{ title: 'ChatBot', tabBarIcon: icon('chatbubble-ellipses-outline')}}/>
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person-outline') }} />
    </Tabs>
  );
}
