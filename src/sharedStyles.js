import { StyleSheet } from 'react-native';

import { colors } from './colors';

// Styles that many screens use.
export const shared = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 16 },
  row: { alignItems: 'center', flexDirection: 'row', gap: 10 },
  grow: { flex: 1 },
  gap: { marginBottom: 16 },
  heading: {
    color: colors.text,
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 8,
  },
  title: { color: colors.text, fontSize: 16, fontWeight: '600' },
  body: { color: colors.text, fontSize: 15, lineHeight: 22 },
  muted: { color: colors.muted, fontSize: 14 },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
});
