import { useState } from 'react';
import { Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import Badge from '../../components/Badge';
import Card from '../../components/Card';
import ErrorText from '../../components/ErrorText';
import PopupScreen from '../../components/PopupScreen';
import { shared } from '../../sharedStyles';
import { findSubmission, formatDate, getTaskStatus } from '../../utils';

// One task. The answer can be changed until the admin reviews it.
export default function SubmitTask({ task, onClose }) {
  const { data, user, submitTask } = useApp();
  const submission = findSubmission(data.submissions, task.id, user.id);
  const [content, setContent] = useState(submission?.content ?? '');
  const [error, setError] = useState('');

  async function handleSubmit() {
    const problem = await submitTask(task.id, content);
    setError(problem);
    if (problem === '') {
      onClose();
    }
  }

  return (
    <PopupScreen title={task.title} onClose={onClose}>
      <View style={[shared.row, shared.gap]}>
        <Text style={[shared.muted, shared.grow]}>
          Due {formatDate(task.dueDate)}
        </Text>
        <Badge status={getTaskStatus(task, submission)} />
      </View>
      {task.description !== '' && (
        <Text style={[shared.body, shared.gap]}>{task.description}</Text>
      )}

      {submission?.status === 'reviewed' ? (
        <>
          <Text style={shared.label}>Your answer</Text>
          <Card>
            <Text selectable style={shared.body}>
              {submission.content}
            </Text>
          </Card>
          <Text style={shared.muted}>
            This has been reviewed, so it can no longer be changed.
          </Text>
        </>
      ) : (
        <>
          <AppInput
            label="Your answer or a link"
            value={content}
            onChangeText={setContent}
            multiline
          />
          <ErrorText message={error} />
          <AppButton
            title={submission ? 'Update answer' : 'Submit'}
            onPress={handleSubmit}
          />
        </>
      )}
    </PopupScreen>
  );
}
