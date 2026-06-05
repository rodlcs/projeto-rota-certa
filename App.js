import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainNavigator from './src/navigation/MainNavigator';
import { AppProvider, useAppContext } from './src/context/AppContext';
import { darkTheme, lightTheme, toNavigationTheme } from './src/theme/palette';

function AppContent() {
  const { darkMode } = useAppContext();
  const colors = darkMode ? darkTheme : lightTheme;

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={toNavigationTheme(colors, darkMode)}>
        <StatusBar style={darkMode ? 'light' : 'dark'} />
        <MainNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
