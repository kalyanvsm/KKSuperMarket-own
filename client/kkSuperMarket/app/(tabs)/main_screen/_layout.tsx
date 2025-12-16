import { Stack, Tabs, useRouter } from "expo-router";

export default function mainScreenLayout() {
  // return (
  //   <Tabs>
  //     <Tabs.Screen name="main_screen" options={{ title: "Categories", tabBarLabel: "Categories", headerShown: false}}/>
  //     <Tabs.Screen name="sub_category" options={{ title: " Sub Cats", tabBarLabel: " Sub Categories", headerShown: false}}/>
  //     <Tabs.Screen name="orders" options={{ title: "Orders", headerShown: false }}/>
  //   </Tabs>
  // );
  return <Stack screenOptions={{ headerShown: false }} />;
}
