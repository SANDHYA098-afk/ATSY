import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../colors';

// Shown when a list has nothing in it yet.
export default function EmptyState({ icon, text }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={40} color={colors.muted} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 32 },
  text: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
  },
});
