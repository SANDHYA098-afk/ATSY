import { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../colors';

// The main button. It turns itself off while onPress is still working,
// so pressing twice does not save twice.
export default function AppButton({ title, onPress, disabled = false }) {
  const [busy, setBusy] = useState(false);

  async function handlePress() {
    setBusy(true);
    await onPress();
    setBusy(false);
  }

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || busy}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        (disabled || busy) && styles.disabled,
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 15,
  },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.4 },
  text: { color: colors.onPrimary, fontSize: 16, fontWeight: '600' },
});
