import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ThemeContext, useAppTheme } from './theme';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  const theme = useAppTheme();
  return <GestureHandlerRootView style={{flex:1}}>
    <SafeAreaProvider>
      <ThemeContext.Provider value={theme}>
        <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
        <AppNavigator />
      </ThemeContext.Provider>
    </SafeAreaProvider>
  </GestureHandlerRootView>;
}
