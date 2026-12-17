// Shares the app's data with every screen, so we don't have to pass it
// down through props one component at a time.
import { createContext, useContext, useEffect, useState } from 'react';

import { checkLogin, loadData, saveData } from './storage';
import { getToday } from './utils';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(null); // null until loading finishes
  const [error, setError] = useState('');

  async function load() {
    setError('');
    try {
      setData(await loadData());
    } catch (e) {
      setError('Could not load saved data.');
    }
  }

  // The empty [] means this runs once, when the app starts.
  useEffect(() => {
    load();
  }, []);

  // Find the full details of the logged-in user from the saved ID.
  const user = data?.users.find((u) => u.id === data.loggedInId) ?? null;

  // Saves one part of the data on the phone, then updates the screens.
  // Every action below returns an error message, or '' if it worked.
  async function save(key, value) {
    try {
      await saveData(key, value);
    } catch (e) {
      return 'Could not save. Please try again.';
    }
    setData((current) => ({ ...current, [key]: value }));
    return '';
  }

  async function login(role, id, password) {
    if (!id.trim() || !password) {
      return 'Enter your ID and password.';
    }
    try {
      const match = await checkLogin(role, id.trim(), password);
      if (!match) {
        return 'Wrong ID or password.';
      }
      // We save only the ID, never the password.
      return await save('loggedInId', match.id);
    } catch (e) {
      return 'Could not log in. Please try again.';
    }
  }

  async function logout() {
    return save('loggedInId', null);
  }

  // marks looks like { S001: 'present', S002: 'absent' }
  async function saveAttendance(date, marks) {
    return save('attendance', { ...data.attendance, [date]: marks });
  }

  async function addStudent(name, id, password) {
    const newId = id.trim().toUpperCase();
    if (!name.trim() || !newId || !password) {
      return 'Fill in the name, ID and password.';
    }
    if (!/^[A-Z0-9]+$/.test(newId)) {
      return 'The ID can only have letters and numbers.';
    }
    if (data.users.some((u) => u.id.toUpperCase() === newId)) {
      return 'That ID is already used.';
    }
    const student = { id: newId, name: name.trim(), role: 'student', password };
    return save('users', [...data.users, student]);
  }

  async function addTask(title, description, dueDate) {
    if (!title.trim()) {
      return 'Enter a title.';
    }
    const task = {
      id: String(Date.now()), // the current time, so each ID is different
      title: title.trim(),
      description: description.trim(),
      dueDate,
      createdAt: getToday(),
    };
    return save('tasks', [task, ...data.tasks]);
  }

  // Adds the student's answer, or replaces it if they already submitted one.
  async function submitTask(taskId, content) {
    if (!content.trim()) {
      return 'Enter your answer or a link.';
    }
    const old = data.submissions.find(
      (s) => s.taskId === taskId && s.studentId === user.id
    );
    if (old?.status === 'reviewed') {
      return 'This task is already reviewed.';
    }
    const submission = {
      id: old?.id ?? String(Date.now()),
      taskId,
      studentId: user.id,
      content: content.trim(),
      submittedAt: getToday(),
      status: 'submitted',
    };
    const others = data.submissions.filter((s) => s.id !== submission.id);
    return save('submissions', [...others, submission]);
  }

  async function reviewSubmission(submissionId) {
    return save(
      'submissions',
      data.submissions.map((s) =>
        s.id === submissionId ? { ...s, status: 'reviewed' } : s
      )
    );
  }

  const value = {
    data,
    error,
    reload: load,
    user,
    login,
    logout,
    saveAttendance,
    addStudent,
    addTask,
    submitTask,
    reviewSubmission,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Screens call useApp() to get the shared data.
export function useApp() {
  return useContext(AppContext);
}
