import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../colors';
import { addDays, formatDate } from '../utils';

// Changes a date by a day or a week at a time.
// minDate and maxDate are optional limits.
export default function DateStepper({ date, onChange, minDate, maxDate, disabled }) {
  function renderButton(label, icon, days) {
    const newDate = addDays(date, days);
    const tooEarly = minDate !== undefined && newDate < minDate;
    const tooLate = maxDate !== undefined && newDate > maxDate;
    const off = disabled || tooEarly || tooLate;
    return (
      <Pressable
        accessibilityLabel={label}
        accessibilityRole="button"
        disabled={off}
        onPress={() => onChange(newDate)}
        style={[styles.button, off && styles.off]}
      >
        <Ionicons name={icon} size={20} color={colors.primary} />
      </Pressable>
    );
  }

  return (
    <View style={styles.container}>
      {renderButton('Back one week', 'play-back', -7)}
      {renderButton('Previous day', 'chevron-back', -1)}
      <Text style={styles.date}>{formatDate(date)}</Text>
      {renderButton('Next day', 'chevron-forward', 1)}
      {renderButton('Forward one week', 'play-forward', 7)}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 4,
  },
  button: { padding: 11 },
  off: { opacity: 0.25 },
  date: {
    color: colors.text,
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
});
