import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import { colors } from '../../colors';
import AppButton from '../../components/AppButton';
import Card from '../../components/Card';
import EmptyState from '../../components/EmptyState';
import Header from '../../components/Header';
import { shared } from '../../sharedStyles';
import { getAttendance } from '../../utils';
import NewStudent from './NewStudent';

export default function StudentsScreen() {
  const { data } = useApp();
  const [adding, setAdding] = useState(false);

  const students = data.users.filter((u) => u.role === 'student');

  function renderStudent({ item }) {
    const { present, absent, percent } = getAttendance(data.attendance, item.id);
    return (
      <Card>
        <View style={shared.row}>
          <View style={shared.grow}>
            <Text style={shared.title}>{item.name}</Text>
            <Text style={shared.muted}>
              {item.id} · {present} present, {absent} absent
            </Text>
          </View>
          <Text style={styles.percent}>
            {percent === null ? '-' : `${percent}%`}
          </Text>
        </View>
      </Card>
    );
  }

  return (
    <View style={shared.screen}>
      <Header title="Students" />
      <FlatList
        data={students}
        keyExtractor={(student) => student.id}
        renderItem={renderStudent}
        contentContainerStyle={shared.content}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            text="No students yet. Add the first one."
          />
        }
      />
      <View style={shared.content}>
        <AppButton title="Add student" onPress={() => setAdding(true)} />
      </View>

      {adding && <NewStudent onClose={() => setAdding(false)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  percent: { color: colors.primary, fontSize: 20, fontWeight: 'bold' },
});
