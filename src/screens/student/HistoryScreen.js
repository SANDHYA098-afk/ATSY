import { FlatList, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import EmptyState from '../../components/EmptyState';
import Header from '../../components/Header';
import { shared } from '../../sharedStyles';
import { formatDate } from '../../utils';

// The student's own attendance, newest date first.
export default function HistoryScreen() {
  const { data, user } = useApp();

  const dates = Object.keys(data.attendance)
    .filter((date) => data.attendance[date][user.id]) // only days with a mark
    .sort()
    .reverse();

  function renderDate({ item: date }) {
    const mark = data.attendance[date][user.id];
    return (
      <Card>
        <View style={shared.row}>
          <Text style={[shared.title, shared.grow]}>{formatDate(date)}</Text>
          <Badge status={mark === 'present' ? 'Present' : 'Absent'} />
        </View>
      </Card>
    );
  }

  return (
    <View style={shared.screen}>
      <Header title="Attendance" />
      <FlatList
        data={dates}
        keyExtractor={(date) => date}
        renderItem={renderDate}
        contentContainerStyle={shared.content}
        ListEmptyComponent={
          <EmptyState icon="calendar-outline" text="No attendance marked yet." />
        }
      />
    </View>
  );
}
