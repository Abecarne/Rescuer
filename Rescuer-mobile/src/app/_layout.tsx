import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: '#3B82F6' },
              headerTintColor: '#fff',
              headerTitleStyle: { fontWeight: 'bold' },
            }}
          >
            <Stack.Screen
              name="index"
              options={{
                title: 'Rescuer',
                headerShown: true,
              }}
            />
            <Stack.Screen
              name="report/lost"
              options={{
                title: 'Signaler un animal perdu',
                headerStyle: { backgroundColor: '#EF4444' },
              }}
            />
            <Stack.Screen
              name="report/found"
              options={{
                title: 'Signaler un animal trouvé',
                headerStyle: { backgroundColor: '#22C55E' },
              }}
            />
            <Stack.Screen
              name="animal/[id]"
              options={{
                title: 'Détails',
              }}
            />
          </Stack>
          <StatusBar style="light" />
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
