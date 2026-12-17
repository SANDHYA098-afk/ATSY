import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../colors';

// Shows one screen at a time, with buttons at the bottom to switch.
// Each tab looks like { name: 'Tasks', icon: 'clipboard', Screen: TasksScreen }.
export default function Tabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].name);
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Other tabs are hidden, not removed, so unsaved changes are kept. */}
      {tabs.map(({ name, Screen }) => (
        <View key={name} style={name === active ? styles.screen : styles.hidden}>
          <Screen goTo={setActive} />
        </View>
      ))}

      <View style={[styles.bar, { paddingBottom: insets.bottom + 6 }]}>
        {tabs.map(({ name, icon }) => {
          const selected = name === active;
          const color = selected ? colors.primary : colors.muted;
          return (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              aria-selected={selected}
              onPress={() => setActive(name)}
              style={styles.tab}
            >
              <View style={[styles.icon, selected && styles.iconSelected]}>
                <Ionicons
                  name={selected ? icon : `${icon}-outline`}
                  size={22}
                  color={color}
                />
              </View>
              <Text style={[styles.label, { color }]}>{name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.background, flex: 1 },
  screen: { flex: 1 },
  hidden: { display: 'none' },
  bar: {
    backgroundColor: colors.card,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    flexDirection: 'row',
    paddingTop: 8,
  },
  tab: { alignItems: 'center', flex: 1 },
  icon: { borderRadius: 16, paddingHorizontal: 18, paddingVertical: 4 },
  iconSelected: { backgroundColor: colors.primaryLight },
  label: { fontSize: 12, fontWeight: '600', marginTop: 2 },
});
