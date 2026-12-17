import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import EmptyState from '../../components/EmptyState';
import Header from '../../components/Header';
import { shared } from '../../sharedStyles';
import { findSubmission, formatDate, getTaskStatus } from '../../utils';
import SubmitTask from './SubmitTask';

export default function TasksScreen() {
  const { data, user } = useApp();
  const [openTask, setOpenTask] = useState(null);

  function renderTask({ item }) {
    const submission = findSubmission(data.submissions, item.id, user.id);
    return (
      <Card onPress={() => setOpenTask(item)}>
        <View style={shared.row}>
          <View style={shared.grow}>
            <Text style={shared.title}>{item.title}</Text>
            <Text style={shared.muted}>Due {formatDate(item.dueDate)}</Text>
          </View>
          <Badge status={getTaskStatus(item, submission)} />
        </View>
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
          <EmptyState icon="clipboard-outline" text="No tasks yet." />
        }
      />

      {openTask && (
        <SubmitTask task={openTask} onClose={() => setOpenTask(null)} />
      )}
    </View>
  );
}
