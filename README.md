# Attendance Management System

A mobile app for marking student attendance and tracking the tasks students
submit. It has separate admin and student views, works offline, and is built
with React Native and Expo.

## Screenshots

| Login | Admin attendance | Admin students | Admin review |
|---|---|---|---|
| ![Login](docs/screenshots/login.png) | ![Admin attendance](docs/screenshots/admin-attendance.png) | ![Admin students](docs/screenshots/admin-students.png) | ![Admin review](docs/screenshots/admin-review.png) |

| Student dashboard | Attendance history | Student tasks | Submit a task |
|---|---|---|---|
| ![Student dashboard](docs/screenshots/student-dashboard.png) | ![Attendance history](docs/screenshots/student-history.png) | ![Student tasks](docs/screenshots/student-tasks.png) | ![Submit a task](docs/screenshots/submit-task.png) |

## Features

### Admin

- **Attendance:** mark each student present or absent for today or any past
  date, change saved marks, and see totals for present, absent and not marked
- **Tasks:** create tasks with a title, description and due date
- **Reviews:** see every student's status for a task, read their answers and
  mark them as reviewed
- **Students:** add students and see each one's attendance percentage

### Student

- **Dashboard:** attendance percentage, present and absent counts, and tasks
  still to submit
- **Attendance:** personal history, newest date first
- **Tasks:** submit a text answer or link, and edit it until it is reviewed

### Both

- Login by role, with clear messages for missing or wrong details
- Stays logged in after the app restarts
- Data is saved on the phone, so no internet connection is needed

## How it works

- **Attendance percentage** = present ÷ (present + absent). Unmarked days are
  not counted.
- **Task status** is one of:

| Status | Meaning |
|---|---|
| Pending | Not submitted yet |
| Overdue | Not submitted, and the due date has passed |
| Submitted | Waiting for the admin to review |
| Reviewed | Reviewed by the admin, and can no longer be edited |

## Tech stack

- React Native with Expo SDK 58, in JavaScript
- React Context for shared data
- AsyncStorage for saving data on the phone
- React Native SVG for the attendance ring

## Getting started

You need [Node.js](https://nodejs.org) and the Expo Go app on an Android phone.

```
npm install
npx expo start
```

Scan the QR code with Expo Go, with the phone and computer on the same Wi-Fi.
Or press `w` to open the app in a browser.

### Demo accounts

| Role | ID | Password |
|---|---|---|
| Admin | `admin` | `admin123` |
| Student | `S001`, `S002` or `S003` | `student123` |

## Build an APK

This uses Expo's cloud build service and needs a free Expo account.

```
npx eas-cli login
npx eas-cli build --platform android --profile preview
```

## Project structure

```
App.js                 Chooses the login, admin or student screens
src/
  AppContext.js        Shared data and every action
  storage.js           Reads and writes saved data
  utils.js             Dates, attendance percentage and task status
  colors.js            App colours
  sharedStyles.js      Styles used by many screens
  components/          Reusable buttons, inputs, cards and tabs
  screens/             Login, admin and student screens
```

## Limitations

- Data stays on one phone. To try both roles, log out and switch accounts on
  the same phone. Sharing data between phones would need a backend.
- Passwords are stored as plain text because this is a demo. A real app would
  check hashed passwords on a server.

