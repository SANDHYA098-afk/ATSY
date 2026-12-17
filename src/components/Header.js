import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '../AppContext';
import { colors } from '../colors';
import { shared } from '../sharedStyles';

// The top of every main screen: a title, who is logged in, and Log out.
export default function Header({ title }) {
  const { user, logout } = useApp();
  const insets = useSafeAreaInsets(); // space taken by the phone's status bar
  const [error, setError] = useState('');

  async function handleLogout() {
    setError(await logout());
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top + 16 }]}>
      <View style={shared.row}>
        <View style={shared.grow}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.name}>
            {user.name} · {user.id}
          </Text>
        </View>
        <Pressable
          accessibilityLabel="Log out"
          accessibilityRole="button"
          onPress={handleLogout}
          style={styles.logout}
        >
          <Ionicons name="log-out-outline" size={24} color={colors.onPrimary} />
        </Pressable>
      </View>
      {error !== '' && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  title: { color: colors.onPrimary, fontSize: 24, fontWeight: 'bold' },
  name: { color: colors.onPrimaryMuted, fontSize: 14, marginTop: 2 },
  logout: { padding: 12 },
  error: { color: colors.onPrimary, marginTop: 8 },
});
