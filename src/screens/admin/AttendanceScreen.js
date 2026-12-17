import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import { colors } from '../../colors';
import AppButton from '../../components/AppButton';
import Card from '../../components/Card';
import DateStepper from '../../components/DateStepper';
import EmptyState from '../../components/EmptyState';
import ErrorText from '../../components/ErrorText';
import Header from '../../components/Header';
import StatBox from '../../components/StatBox';
import { shared } from '../../sharedStyles';
import { getToday } from '../../utils';

export default function AttendanceScreen() {
  const { data, saveAttendance } = useApp();
  const [date, setDate] = useState(getToday());
  // The marks on screen, like { S001: 'present' }. Not saved until Save is pressed.
  const [marks, setMarks] = useState(data.attendance[date] ?? {});
  const [changed, setChanged] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const students = data.users.filter((u) => u.role === 'student');
  const present = students.filter((s) => marks[s.id] === 'present').length;
  const absent = students.filter((s) => marks[s.id] === 'absent').length;
  const notMarked = students.length - present - absent;

  // Shows the saved marks for a date. Also used to undo unsaved changes.
  function openDate(newDate) {
    setDate(newDate);
    setMarks(data.attendance[newDate] ?? {});
    setChanged(false);
    setMessage('');
    setError('');
  }

  function mark(studentId, status) {
    const newMarks = { ...marks };
    if (marks[studentId] === status) {
      delete newMarks[studentId]; // tapping the same mark again clears it
    } else {
      newMarks[studentId] = status;
    }
    setMarks(newMarks);
    setChanged(true);
    setMessage('');
  }

  async function handleSave() {
    setSaving(true);
    const problem = await saveAttendance(date, marks);
    setSaving(false);
    setError(problem);
    if (problem === '') {
      setChanged(false);
      setMessage('Attendance saved.');
    }
  }

  function renderStudent({ item }) {
    return (
      <Card>
        <View style={shared.row}>
          <View style={shared.grow}>
            <Text style={shared.title}>{item.name}</Text>
            <Text style={shared.muted}>{item.id}</Text>
          </View>
          <MarkButton
            label="Present"
            color={colors.present}
            selected={marks[item.id] === 'present'}
            disabled={saving}
            onPress={() => mark(item.id, 'present')}
          />
          <MarkButton
            label="Absent"
            color={colors.absent}
            selected={marks[item.id] === 'absent'}
            disabled={saving}
            onPress={() => mark(item.id, 'absent')}
          />
        </View>
      </Card>
    );
  }

  return (
    <View style={shared.screen}>
      <Header title="Attendance" />

      <View style={styles.top}>
        <DateStepper
          date={date}
          onChange={openDate}
          maxDate={getToday()}
          disabled={changed || saving}
        />
        <View style={styles.totals}>
          <StatBox label="Present" value={present} color={colors.present} />
          <StatBox label="Absent" value={absent} color={colors.absent} />
          <StatBox label="Not marked" value={notMarked} />
        </View>
      </View>

      <FlatList
        data={students}
        keyExtractor={(student) => student.id}
        renderItem={renderStudent}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            text="No students yet. Add them in the Students tab."
          />
        }
      />

      <View style={styles.footer}>
        <ErrorText message={error} />
        {message !== '' && <Text style={styles.message}>{message}</Text>}
        {changed && (
          <View style={shared.row}>
            <Text style={[shared.muted, shared.grow]}>
              Save or undo to change the date.
            </Text>
            <Pressable
              accessibilityRole="button"
              disabled={saving}
              onPress={() => openDate(date)}
              style={styles.undo}
            >
              <Text style={styles.undoText}>Undo</Text>
            </Pressable>
          </View>
        )}
        <AppButton
          title="Save attendance"
          onPress={handleSave}
          disabled={!changed}
        />
      </View>
    </View>
  );
}

// One Present or Absent button. It fills with colour when selected.
function MarkButton({ label, color, selected, disabled, onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      aria-pressed={selected}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.mark,
        selected && { backgroundColor: color, borderColor: color },
      ]}
    >
      <Text style={[styles.markText, selected && styles.markTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  top: { padding: 16, paddingBottom: 0 },
  totals: { flexDirection: 'row', marginTop: 14 },
  list: { padding: 16, paddingBottom: 4 },
  mark: {
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 12,
  },
  markText: { color: colors.text, fontSize: 14, fontWeight: '600' },
  markTextSelected: { color: colors.onPrimary },
  footer: { padding: 16, paddingTop: 4 },
  message: {
    color: colors.present,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  undo: { padding: 12 },
  undoText: { color: colors.primary, fontWeight: 'bold' },
});
