import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="add-meal" options={{ title: "Add a Meal" }} />
      <Stack.Screen name="history" options={{ title: "Meal History" }} />
    </Stack>
  );
}
