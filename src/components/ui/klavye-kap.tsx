/**
 * Klavye açılınca içeriği yukarı alan kap (iOS + Android).
 *
 * Android'de ekran kenardan kenara çizildiği için pencere kendiliğinden küçülmez; kutu klavyenin
 * altında kalıyordu (16 Ara 2026, emülatörde ölçüldü). Orada boşluk YALNIZ klavye açıkken verilir:
 * hep açık bırakılırsa klavye kapandıktan sonra altta gezinme çubuğu kadar boşluk kalıyor.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, type StyleProp, type ViewStyle } from 'react-native';

const ANDROID = Platform.OS === 'android';

export function KlavyeKap({ style, acik = true, children }: { style?: StyleProp<ViewStyle>; acik?: boolean; children?: ReactNode }) {
  const [klavye, setKlavye] = useState(false);
  useEffect(() => {
    if (!ANDROID) return;
    const a = Keyboard.addListener('keyboardDidShow', () => setKlavye(true));
    const b = Keyboard.addListener('keyboardDidHide', () => setKlavye(false));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);
  return (
    <KeyboardAvoidingView style={style} behavior="padding" enabled={acik && (!ANDROID || klavye)}>
      {children}
    </KeyboardAvoidingView>
  );
}
