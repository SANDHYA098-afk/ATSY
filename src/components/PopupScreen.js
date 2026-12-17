import Ionicons from '@expo/vector-icons/Ionicons';
import {
  KeyboardAvoidingView,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { colors } from '../colors';
import { shared } from '../sharedStyles';

// A full screen that slides up over the tabs, used for forms and details.
// Android's back button calls onRequestClose.
export default function PopupScreen({ title, onClose, children }) {
  return (
    <Modal animationType="slide" onRequestClose={onClose}>
      {/* A Modal is a separate window, so it needs its own provider. */}
      <SafeAreaProvider>
        <SafeAreaView style={styles.safe}>
          <View style={styles.header}>
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              onPress={onClose}
              style={styles.close}
            >
              <Ionicons name="close" size={26} color={colors.onPrimary} />
            </Pressable>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
          </View>
          {/* Makes room for the keyboard, so it does not cover the inputs. */}
          <KeyboardAvoidingView behavior="padding" style={styles.body}>
            <ScrollView
              contentContainerStyle={shared.content}
              keyboardShouldPersistTaps="handled"
            >
              {children}
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: colors.primary, flex: 1 },
  header: { alignItems: 'center', flexDirection: 'row', padding: 8 },
  close: { padding: 10 },
  title: {
    color: colors.onPrimary,
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  body: { backgroundColor: colors.background, flex: 1 },
});
