import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { radius, space } from '@hg/design-tokens';
import { useTheme } from '../../theme';
import { Button, Label } from './controls';

type OverlayProps = {
  open: boolean; title: string; children: ReactNode; onClose: () => void;
  placement: 'sheet' | 'dialog';
};

export function Overlay({open, title, children, onClose, placement}: OverlayProps) {
  const { palette, layout } = useTheme();
  const sheet = placement === 'sheet';
  return <Modal transparent visible={open} animationType="fade" onRequestClose={onClose}>
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex:1}}>
      <SafeAreaView style={{flex:1, backgroundColor:'rgba(0,0,0,0.54)',
        justifyContent:sheet ? 'flex-end' : 'center', paddingHorizontal:sheet ? 0 : space.lg}}>
        <Pressable accessible={false} onPress={onClose} style={{position:'absolute', inset:0}}/>
        <View accessibilityViewIsModal onAccessibilityEscape={onClose} style={{
          alignSelf:'center', width:'100%', maxWidth:sheet ? layout.maxContent : 480,
          maxHeight:'92%', backgroundColor:palette.surface, borderRadius:radius.card,
        }}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:space.lg, gap:space.lg}}>
            <Label accessibilityRole="header" variant="title">{title}</Label>
            {children}
            <Button variant="secondary" label="बंद करें" onPress={onClose}/>
          </ScrollView>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  </Modal>;
}
