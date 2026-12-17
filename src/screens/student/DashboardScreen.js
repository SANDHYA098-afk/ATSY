import { ScrollView, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import { colors } from '../../colors';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressRing from '../../components/ProgressRing';
import StatBox from '../../components/StatBox';
import { shared } from '../../sharedStyles';
import {
  findSubmission,
  formatDate,
  getAttendance,
  getTaskStatus,
} from '../../utils';

// goTo comes from Tabs.js and switches to another tab.
export default function DashboardScreen({ goTo }) {
  const { data, user } = useApp();
  const { present, absent, percent } = getAttendance(data.attendance, user.id);

  // Tasks this student still has to submit, soonest due date first.
  const toDo = data.tasks
    .filter((task) => !findSubmission(data.submissions, task.id, user.id))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <View style={shared.screen}>
      <Header title="Dashboard" />
      <ScrollView contentContainerStyle={shared.content}>
        <Text style={shared.heading}>My attendance</Text>
        <Card onPress={() => goTo('Attendance')}>
          <View style={shared.row}>
            <ProgressRing percent={percent} />
            <StatBox label="Present" value={present} color={colors.present} />
            <StatBox label="Absent" value={absent} color={colors.absent} />
          </View>
        </Card>

        <Text style={shared.heading}>Tasks to submit ({toDo.length})</Text>
        {toDo.length === 0 && (
          <Card>
            <Text style={shared.muted}>Nothing to submit right now.</Text>
          </Card>
        )}
        {toDo.map((task) => (
          <Card key={task.id} onPress={() => goTo('Tasks')}>
            <View style={shared.row}>
              <View style={shared.grow}>
                <Text style={shared.title}>{task.title}</Text>
                <Text style={shared.muted}>Due {formatDate(task.dueDate)}</Text>
              </View>
              <Badge status={getTaskStatus(task)} />
            </View>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
}
