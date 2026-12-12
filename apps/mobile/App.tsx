
import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';

import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Provider } from 'react-redux';
import { store } from '@monorepo/state';

import AppNavigator from './src/navigation/AppNavigator';
import BookingPersistence from './src/services/BookingPersistence';
import { ShellBridgeProvider } from './src/shell/ShellBridge';
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
       <BookingPersistence />
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        />
        <ShellBridgeProvider>
          <AppContent />
        </ShellBridgeProvider>
      </SafeAreaProvider>
    </Provider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <AppNavigator />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
