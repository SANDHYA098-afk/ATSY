import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useApp } from '../AppContext';
import { colors } from '../colors';
import AppButton from '../components/AppButton';
import AppInput from '../components/AppInput';
import ErrorText from '../components/ErrorText';

const ROLES = [
  { value: 'admin', label: 'Admin' },
  { value: 'student', label: 'Student' },
];

export default function LoginScreen() {
  const { login } = useApp();
  const [role, setRole] = useState('admin');
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function chooseRole(newRole) {
    setRole(newRole);
    setError('');
  }

  // When login works, App.js sees the new user and leaves this screen.
  async function handleLogin() {
    setError(await login(role, id, password));
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Makes room for the keyboard, so it does not cover the inputs. */}
      <KeyboardAvoidingView behavior="padding" style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Ionicons name="checkmark-done-circle" size={56} color={colors.accent} />
          <Text style={styles.title}>Attendance</Text>
          <Text style={styles.subtitle}>Log in to continue</Text>

          <View style={styles.form}>
            <View style={styles.roles}>
              {ROLES.map(({ value, label }) => {
                const selected = role === value;
                return (
                  <Pressable
                    key={value}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: selected }}
                    aria-checked={selected}
                    onPress={() => chooseRole(value)}
                    style={[styles.role, selected && styles.roleSelected]}
                  >
                    <Text
                      style={[styles.roleText, selected && styles.roleTextSelected]}
                    >
                      {label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <AppInput
              label={role === 'admin' ? 'Admin ID' : 'Student ID'}
              value={id}
              onChangeText={setId}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <AppInput
              label="Password"
              value={password}
              onChangeText={setPassword}
              onSubmitEditing={handleLogin}
              autoCapitalize="none"
              secureTextEntry
            />
            <ErrorText message={error} />
            <AppButton title="Log in" onPress={handleLogin} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.primary, flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  title: {
    color: colors.onPrimary,
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 12,
  },
  subtitle: {
    color: colors.onPrimaryMuted,
    fontSize: 16,
    marginBottom: 24,
    marginTop: 4,
  },
  form: {
    backgroundColor: colors.background,
    borderRadius: 18,
    padding: 20,
  },
  roles: {
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 20,
    padding: 4,
  },
  role: { alignItems: 'center', borderRadius: 9, flex: 1, padding: 11 },
  roleSelected: { backgroundColor: colors.primary },
  roleText: { color: colors.primary, fontSize: 15, fontWeight: '600' },
  roleTextSelected: { color: colors.onPrimary },
});
