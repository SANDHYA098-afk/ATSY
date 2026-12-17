import { Pressable, StyleSheet, View } from 'react-native';

import { colors } from '../colors';

// A white box. If onPress is given, the whole card can be tapped.
export default function Card({ onPress, children }) {
  if (!onPress) {
    return <View style={styles.card}>{children}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
    padding: 14,
  },
  pressed: { backgroundColor: colors.primaryLight },
});
