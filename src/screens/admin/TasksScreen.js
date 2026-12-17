import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import AppButton from '../../components/AppButton';
import Card from '../../components/Card';
import EmptyState from '../../components/EmptyState';
import Header from '../../components/Header';
import { shared } from '../../sharedStyles';
import { formatDate } from '../../utils';
import NewTask from './NewTask';
import TaskDetails from './TaskDetails';

export default function TasksScreen() {
  const { data } = useApp();
  const [adding, setAdding] = useState(false);
  const [openTask, setOpenTask] = useState(null);

  const studentCount = data.users.filter((u) => u.role === 'student').length;

  function renderTask({ item }) {
    const submissions = data.submissions.filter((s) => s.taskId === item.id);
    const toReview = submissions.filter((s) => s.status === 'submitted').length;
    return (
      <Card onPress={() => setOpenTask(item)}>
        <Text style={shared.title}>{item.title}</Text>
        <Text style={shared.muted}>Due {formatDate(item.dueDate)}</Text>
        <Text style={[shared.body, { marginTop: 8 }]}>
          {submissions.length} of {studentCount} submitted · {toReview} to review
        </Text>
      </Card>
    );
  }

  return (
    <View style={shared.screen}>
      <Header title="Tasks" />
      <FlatList
        data={data.tasks}
        keyExtractor={(task) => task.id}
        renderItem={renderTask}
        contentContainerStyle={shared.content}
        ListEmptyComponent={
          <EmptyState
            icon="clipboard-outline"
            text="No tasks yet. Create the first one."
          />
        }
      />
      <View style={shared.content}>
        <AppButton title="New task" onPress={() => setAdding(true)} />
      </View>

      {adding && <NewTask onClose={() => setAdding(false)} />}
      {openTask && (
        <TaskDetails task={openTask} onClose={() => setOpenTask(null)} />
      )}
    </View>
  );
}
