import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Grupo de tabs */}
      <Stack.Screen name="(tabs)" />
      {/* Grupo auth */}
      <Stack.Screen name="auth" />
    </Stack>
  );
}
