import { useState } from 'react';

import { useApp } from '../../AppContext';
import AppButton from '../../components/AppButton';
import AppInput from '../../components/AppInput';
import ErrorText from '../../components/ErrorText';
import PopupScreen from '../../components/PopupScreen';

export default function NewStudent({ onClose }) {
  const { addStudent } = useApp();
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleAdd() {
    const problem = await addStudent(name, id, password);
    setError(problem);
    if (problem === '') {
      onClose();
    }
  }

  return (
    <PopupScreen title="New student" onClose={onClose}>
      <AppInput label="Name" value={name} onChangeText={setName} />
      <AppInput
        label="Student ID"
        placeholder="For example S004"
        value={id}
        onChangeText={setId}
        autoCapitalize="characters"
        autoCorrect={false}
      />
      {/* Not hidden, so the admin can tell the student what it is. */}
      <AppInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <ErrorText message={error} />
      <AppButton title="Save student" onPress={handleAdd} />
    </PopupScreen>
  );
}
