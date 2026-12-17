import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../colors';
import { shared } from '../sharedStyles';

// A number with a label under it. Put several in a row.
export default function StatBox({ label, value, color = colors.text }) {
  return (
    <View style={styles.box}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={shared.muted}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', flex: 1 },
  value: { fontSize: 24, fontWeight: 'bold' },
});
