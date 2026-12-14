import { createContext, useContext } from "react";
import { useColorScheme, useWindowDimensions } from 'react-native';
import { useFonts } from 'expo-font';
import { DMSans_500Medium } from '@expo-google-fonts/dm-sans/500Medium';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { NotoSansDevanagari_500Medium } from '@expo-google-fonts/noto-sans-devanagari/500Medium';
import { NotoSansDevanagari_700Bold } from '@expo-google-fonts/noto-sans-devanagari/700Bold';
import { themes, typography, layout, type TextRole } from '@hg/design-tokens';

const fonts = {
  hi500: NotoSansDevanagari_500Medium, hi700: NotoSansDevanagari_700Bold,
  en500: DMSans_500Medium, en700: DMSans_700Bold,
};

export function useAppTheme() {
  const mode = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [ready] = useFonts(fonts);
  const { width } = useWindowDimensions();
  function text(role: TextRole, language: 'hi' | 'en' = 'hi') {
    const { fontSize, lineHeight, weight } = typography[role];
    const family = ready ? { fontFamily: language + weight } : { fontWeight: weight };
    return { fontSize, lineHeight, ...family };
  }
  return { mode, palette: themes[mode], layout: layout(width), text };
}

export const ThemeContext = createContext<ReturnType<typeof useAppTheme> | null>(null);

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('Missing ThemeContext provider');
  return theme;
}
