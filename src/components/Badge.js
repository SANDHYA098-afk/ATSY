import { StyleSheet, Text } from 'react-native';

import { statusColors } from '../colors';

// A small coloured label, for example "Pending" or "Present".
export default function Badge({ status }) {
  const { background, text } = statusColors[status];
  return (
    <Text style={[styles.badge, { backgroundColor: background, color: text }]}>
      {status}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 10,
    fontSize: 13,
    fontWeight: '600',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
