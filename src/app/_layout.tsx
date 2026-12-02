import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
export default function RootLayout() {
  return <>
    <StatusBar style="dark" />
    <Stack screenOptions={{headerStyle:{backgroundColor:"#F5F8F1"},headerTintColor:"#286B45",contentStyle:{backgroundColor:"#F5F8F1"}}}>
      <Stack.Screen name="index" options={{title:"FoodPrint",headerShown:false}} />
      <Stack.Screen name="add-meal" options={{title:"Add a Meal"}} />
      <Stack.Screen name="history" options={{title:"Meal History"}} />
    </Stack>
  </>;
}
