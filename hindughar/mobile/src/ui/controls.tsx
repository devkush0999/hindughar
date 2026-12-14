import { useState, type ReactNode } from 'react';
import {
  ActivityIndicator, Pressable, Text, TextInput, View,
  type TextInputProps, type TextProps,
} from 'react-native';
import { elevation, radius, space, touchTarget, type TextRole } from '@hg/design-tokens';
import { useTheme } from '../../theme';

type LabelProps = TextProps & {
  variant?: TextRole;
  tone?: 'ink' | 'muted' | 'primary' | 'cancelled';
  language?: 'hi' | 'en';
};

export function Label({variant = 'body', tone = 'ink', language = 'hi', style, ...props}: LabelProps) {
  const { text, palette } = useTheme();
  return <Text {...props} style={[text(variant, language), {color: palette[tone]}, style]} />;
}

export function Card({children}: {children: ReactNode}) {
  const { palette } = useTheme();
  return <View style={{
    backgroundColor: palette.surface, padding: space.lg, gap: space.md, borderRadius: radius.card,
    borderWidth: 1, borderColor: palette.outline, shadowColor: palette.shadow,
    shadowOffset: {width: elevation.x, height: elevation.y}, shadowRadius: elevation.blur,
    shadowOpacity: elevation.opacity, elevation: elevation.android,
  }}>{children}</View>;
}

type ActionProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
  selected?: boolean;
};

export function Button({label, onPress, disabled = false, loading = false, selected, variant = 'primary'}: ActionProps) {
  const { palette } = useTheme();
  const blocked = disabled || loading;
  const solid = variant === 'primary';
  const color = solid ? palette.onPrimary : palette.primary;
  return <Pressable accessibilityRole="button" accessibilityLabel={label}
    accessibilityState={{disabled: blocked, busy: loading, selected: selected ?? false}}
    disabled={blocked} onPress={onPress} style={({pressed}) => ({
      minHeight: touchTarget, padding: space.md, gap: space.sm, alignItems: 'center',
      justifyContent: 'center', flexDirection: 'row', borderWidth: 1,
      borderColor: palette.primary, borderRadius: radius.control,
      backgroundColor: solid ? palette.primary : palette.surface,
      opacity: blocked ? 0.65 : pressed ? 0.85 : 1,
    })}>
    {loading && <ActivityIndicator color={color} />}
    <Label variant="action" style={{color, flexShrink: 1, textAlign: 'center'}}>{label}</Label>
  </Pressable>;
}

type FieldProps = Omit<TextInputProps, 'style'> & { label: string; error?: string; hint?: string };

export function TextField({label, error, hint, onFocus, onBlur, ...input}: FieldProps) {
  const { palette, text } = useTheme();
  const [focused, focus] = useState(false);
  return <View style={{gap: space.xs}}>
    <Label variant="action">{label}</Label>
    <TextInput {...input} accessibilityLabel={label} accessibilityHint={error || hint || ''}
      placeholderTextColor={palette.muted} selectionColor={palette.primary}
      onFocus={e => {focus(true); onFocus?.(e);}} onBlur={e => {focus(false); onBlur?.(e);}}
      style={{...text('body'), minHeight: touchTarget, padding: space.md, color: palette.ink,
        borderWidth: 2, borderRadius: radius.control, backgroundColor: palette.surface,
        borderColor: error ? palette.cancelled : focused ? palette.focus : palette.muted}}/>
    {error ? <Label accessibilityRole="alert" tone="cancelled">{error}</Label> :
      hint ? <Label variant="caption" tone="muted">{hint}</Label> : null}
  </View>;
}

export function Loader({label}: {label: string}) {
  const { palette } = useTheme();
  return <View accessible accessibilityLabel={label} accessibilityState={{busy:true}} style={{gap:space.sm}}>
    <ActivityIndicator color={palette.primary}/>
    <Label style={{textAlign:'center'}}>{label}</Label>
  </View>;
}

export function Feedback({message, action, error = false}: {
  message: string; action?: ActionProps; error?: boolean;
}) {
  return <Card>
    <Label accessibilityLiveRegion="polite" tone={error ? 'cancelled' : 'muted'}>{message}</Label>
    {action && <Button {...action}/>}
  </Card>;
}
