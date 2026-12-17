import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Ders Programı' }} />
      <Stack.Screen name="ders/[id]" options={{ title: 'Ders Detayı' }} />
    </Stack>
  );
}