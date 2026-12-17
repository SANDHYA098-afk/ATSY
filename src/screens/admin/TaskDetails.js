import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import { colors } from '../../colors';
import AppButton from '../../components/AppButton';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import ErrorText from '../../components/ErrorText';
import PopupScreen from '../../components/PopupScreen';
import { shared } from '../../sharedStyles';
import { findSubmission, formatDate, getTaskStatus } from '../../utils';

// One task, with every student's status and answer.
export default function TaskDetails({ task, onClose }) {
  const { data, reviewSubmission } = useApp();
  const [error, setError] = useState('');

  const students = data.users.filter((u) => u.role === 'student');

  async function handleReview(submissionId) {
    setError(await reviewSubmission(submissionId));
  }

  return (
    <PopupScreen title={task.title} onClose={onClose}>
      <Text style={shared.muted}>Due {formatDate(task.dueDate)}</Text>
      {task.description !== '' && (
        <Text style={[shared.body, { marginTop: 8 }]}>{task.description}</Text>
      )}

      <Text style={[shared.heading, { marginTop: 20 }]}>Students</Text>
      <ErrorText message={error} />
      {students.map((student) => {
        const submission = findSubmission(data.submissions, task.id, student.id);
        return (
          <Card key={student.id}>
            <View style={shared.row}>
              <View style={shared.grow}>
                <Text style={shared.title}>{student.name}</Text>
                <Text style={shared.muted}>{student.id}</Text>
              </View>
              <Badge status={getTaskStatus(task, submission)} />
            </View>

            {submission && (
              <View style={styles.answer}>
                <Text selectable style={shared.body}>
                  {submission.content}
                </Text>
                <Text style={[shared.muted, { marginTop: 6 }]}>
                  Submitted {formatDate(submission.submittedAt)}
                </Text>
              </View>
            )}
            {submission?.status === 'submitted' && (
              <AppButton
                title="Mark as reviewed"
                onPress={() => handleReview(submission.id)}
              />
            )}
          </Card>
        );
      })}
    </PopupScreen>
  );
}

const styles = StyleSheet.create({
  answer: {
    backgroundColor: colors.background,
    borderRadius: 10,
    marginVertical: 12,
    padding: 12,
  },
});
