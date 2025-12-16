import { AuthProvider } from "@/context/auth";
import { Stack, Tabs } from "expo-router";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Octicons from '@expo/vector-icons/Octicons';
export default function RootLayout() {
  return (
    <AuthProvider>
      <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: '#c7288d', tabBarInactiveTintColor: 'gray', }}>
        <Tabs.Screen name="main_screen" options={{ headerShown: false, title: 'Categories', tabBarLabelStyle: { color: 'black' }, tabBarIcon: ({ focused, color }) => (<MaterialIcons name="category" size={focused ? 30 : 24} color={color} />), }} />
        <Tabs.Screen name="orders" options={{ headerShown: false, title: 'Orders', tabBarLabelStyle: { color: 'black' }, tabBarIcon: ({ focused, color }) => (<Octicons name="list-ordered" size={focused ? 30 : 24} color={color} />), }} />
      </Tabs>
    </AuthProvider>
  );
}
