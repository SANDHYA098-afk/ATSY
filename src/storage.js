// All reading and writing of saved data happens in this file.
// To move to a real backend later, replace the functions exported here.
import AsyncStorage from '@react-native-async-storage/async-storage';

// Demo only: a real app would never store plain text passwords on the phone.
const DEMO_USERS = [
  { id: 'admin', name: 'Admin', role: 'admin', password: 'admin123' },
  { id: 'S001', name: 'Student One', role: 'student', password: 'student123' },
  { id: 'S002', name: 'Student Two', role: 'student', password: 'student123' },
  { id: 'S003', name: 'Student Three', role: 'student', password: 'student123' },
];

// AsyncStorage can only save text, so we convert to and from JSON.
async function read(key, emptyValue) {
  const text = await AsyncStorage.getItem(key);
  return text === null ? emptyValue : JSON.parse(text);
}

// The keys are: users, attendance, tasks, submissions and loggedInId.
export async function saveData(key, value) {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

// Loads everything the app needs when it starts.
export async function loadData() {
  let users = await read('users', null);

  // No saved users means this is the first launch, so add the demo accounts.
  if (users === null) {
    users = DEMO_USERS;
    await saveData('users', users);
  }

  return {
    users,
    attendance: await read('attendance', {}),
    tasks: await read('tasks', []),
    submissions: await read('submissions', []),
    loggedInId: await read('loggedInId', null),
  };
}

// Returns the matching user, or undefined if the details are wrong.
// In a real app the server would do this check.
export async function checkLogin(role, id, password) {
  const users = await read('users', []);
  return users.find(
    (u) =>
      u.role === role &&
      u.id.toLowerCase() === id.toLowerCase() && // so "s001" also works
      u.password === password
  );
}
