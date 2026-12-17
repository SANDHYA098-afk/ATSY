import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors } from '../colors';
import { shared } from '../sharedStyles';

// A text box with a label above it.
// ...props passes everything else (value, onChangeText...) to the TextInput.
export default function AppInput({ label, ...props }) {
  return (
    <View style={shared.gap}>
      <Text style={shared.label}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        style={[styles.input, props.multiline && styles.multiline]}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    color: colors.text,
    fontSize: 16,
    padding: 14,
  },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
});
