import { useState } from 'react';
import { Text, View } from 'react-native';

import { useApp } from '../../AppContext';
import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import DateStepper from '../../components/DateStepper';
import ErrorText from '../../components/ErrorText';
import PopupScreen from '../../components/PopupScreen';
import { shared } from '../../sharedStyles';
import { addDays, getToday } from '../../utils';

export default function NewTask({ onClose }) {
  const { addTask } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(addDays(getToday(), 7));
  const [error, setError] = useState('');

  async function handleCreate() {
    const problem = await addTask(title, description, dueDate);
    setError(problem);
    if (problem === '') {
      onClose();
    }
  }

  return (
    <PopupScreen title="New task" onClose={onClose}>
      <AppInput label="Title" value={title} onChangeText={setTitle} />
      <AppInput
        label="Description (optional)"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      <Text style={shared.label}>Due date</Text>
      <View style={shared.gap}>
        <DateStepper date={dueDate} onChange={setDueDate} minDate={getToday()} />
      </View>
      <ErrorText message={error} />
      <AppButton title="Create task" onPress={handleCreate} />
    </PopupScreen>
  );
}
