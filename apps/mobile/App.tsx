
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
import FullScreenLayoutContext from './src/layout/FullScreenLayoutContext';
import BookingPersistence from './src/services/BookingPersistence';
import { ShellBridgeProvider } from './src/shell/ShellBridge';
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
       <BookingPersistence />
      <SafeAreaProvider>
        <StatusBar
          barStyle={isDarkMode ? 'dark-content' : 'dark-content'}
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
  const [fullScreen, setFullScreen] = React.useState(true);
  const contentInsets = fullScreen
    ? undefined
    : {
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      };

  return (
    <View style={[styles.container, contentInsets]}>
      <FullScreenLayoutContext.Provider value={{ fullScreen, setFullScreen }}>
        <AppNavigator />
      </FullScreenLayoutContext.Provider>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
