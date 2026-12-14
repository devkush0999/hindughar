import { SessionLifecycle } from './src/account/session';
import { useEffect } from 'react';
import { AppState } from 'react-native';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { createAppStore, publicApi } from '@hg/api-client';
import { transport } from './src/events/client';
import { ThemeContext, useAppTheme } from './theme';
import { AppNavigator } from './src/navigation/AppNavigator';

const store = createAppStore(transport);

export default function App() {
  const theme = useAppTheme();
  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => {
      const {onFocus, onFocusLost} = publicApi.internalActions;
      store.dispatch(state === 'active' ? onFocus() : onFocusLost());
    });
    return () => subscription.remove();
  }, []);

  return <Provider store={store}>
    <SessionLifecycle />
    <GestureHandlerRootView style={{flex:1}}>
      <SafeAreaProvider>
        <ThemeContext.Provider value={theme}>
          <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
          <AppNavigator />
        </ThemeContext.Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  </Provider>;
}
