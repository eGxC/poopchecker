import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { initDatabase } from '../lib/database';
import { runMigrations } from '../lib/migrations';
import { ErrorBoundary } from '../components/ErrorBoundary';
import '../global.css';

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const [initError, setInitError] = useState<Error | null>(null);

  useEffect(() => {
    const setupApp = async () => {
      try {
        // Run migrations first (only runs once per version upgrade)
        await runMigrations();

        // Initialize database
        await initDatabase();

        // Mark as ready
        setIsReady(true);
      } catch (error) {
        console.error('[App] Error during app setup:', error);
        setInitError(error instanceof Error ? error : new Error('Unknown initialization error'));
        setIsReady(true); // Still need to render something
      }
    };

    setupApp();
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#F43F5E" />
      </View>
    );
  }

  // Show initialization error screen if setup failed
  if (initError) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <Text style={{ fontSize: 48, marginBottom: 16 }}>⚠️</Text>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 8, textAlign: 'center' }}>
          Failed to Initialize App
        </Text>
        <Text style={{ fontSize: 14, color: '#666', marginBottom: 24, textAlign: 'center' }}>
          The app couldn't start properly. Please restart the app.
        </Text>
        {__DEV__ && (
          <Text style={{ fontSize: 12, color: '#ef4444', fontFamily: 'monospace' }}>
            {initError.message}
          </Text>
        )}
      </View>
    );
  }

  return (
    <ErrorBoundary>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ErrorBoundary>
  );
}
