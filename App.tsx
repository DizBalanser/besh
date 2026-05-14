import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { UserProvider, useUser } from './src/contexts/UserContext';
import { DataProvider } from './src/contexts/DataContext';
import AppNavigator from './src/navigation/AppNavigator';
import OnboardingScreen from './src/screens/OnboardingScreen';

function AppContent() {
  const { isDark } = useTheme();
  const { user } = useUser();

  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {user.hasOnboarded ? <AppNavigator /> : <OnboardingScreen />}
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
