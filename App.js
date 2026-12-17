import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider, useApp } from './src/AppContext';
import { colors } from './src/colors';
import AppButton from './src/components/AppButton';
import Card from './src/components/Card';
import ErrorText from './src/components/ErrorText';
import Tabs from './src/components/Tabs';
import LoginScreen from './src/screens/LoginScreen';
import AttendanceScreen from './src/screens/admin/AttendanceScreen';
import StudentsScreen from './src/screens/admin/StudentsScreen';
import AdminTasksScreen from './src/screens/admin/TasksScreen';
import DashboardScreen from './src/screens/student/DashboardScreen';
import HistoryScreen from './src/screens/student/HistoryScreen';
import StudentTasksScreen from './src/screens/student/TasksScreen';

const ADMIN_TABS = [
  { name: 'Attendance', icon: 'calendar', Screen: AttendanceScreen },
  { name: 'Tasks', icon: 'clipboard', Screen: AdminTasksScreen },
  { name: 'Students', icon: 'people', Screen: StudentsScreen },
];

const STUDENT_TABS = [
  { name: 'Dashboard', icon: 'home', Screen: DashboardScreen },
  { name: 'Attendance', icon: 'calendar', Screen: HistoryScreen },
  { name: 'Tasks', icon: 'clipboard', Screen: StudentTasksScreen },
];

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Main />
        <StatusBar style="light" />
      </AppProvider>
    </SafeAreaProvider>
  );
}

// Decides which screen to show.
function Main() {
  const { data, error, reload, user } = useApp();

  if (error) {
    return (
      <View style={styles.center}>
        <Card>
          <ErrorText message={error} />
          <AppButton title="Try again" onPress={reload} />
        </Card>
      </View>
    );
  }

  if (data === null) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.onPrimary} />
      </View>
    );
  }

  if (user === null) {
    return <LoginScreen />;
  }

  return <Tabs tabs={user.role === 'admin' ? ADMIN_TABS : STUDENT_TABS} />;
}

const styles = StyleSheet.create({
  center: {
    backgroundColor: colors.primary,
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
});
