import { StyleSheet, Text } from 'react-native';

import { colors } from '../colors';

// Shows nothing when the message is ''.
export default function ErrorText({ message }) {
  if (message === '') {
    return null;
  }
  return (
    <Text accessibilityRole="alert" style={styles.text}>
      {message}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { color: colors.error, fontSize: 14, marginBottom: 12 },
});
