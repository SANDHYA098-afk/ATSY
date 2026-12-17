// Small helper functions for dates, attendance and task status.
// Dates are saved as text like '2026-03-09', using the phone's local date.

export function toDateText(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // January is 0
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getToday() {
  return toDateText(new Date());
}

function toDate(dateText) {
  const [year, month, day] = dateText.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// addDays('2026-03-01', -1) gives '2026-02-28'.
export function addDays(dateText, days) {
  const date = toDate(dateText);
  date.setDate(date.getDate() + days);
  return toDateText(date);
}

// Turns '2026-03-09' into something easier to read, like 'Mon, 9 Mar 2026'.
export function formatDate(dateText) {
  return toDate(dateText).toLocaleDateString('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Counts one student's marks. Days without a mark are not counted.
export function getAttendance(attendance, studentId) {
  const marks = Object.values(attendance).map((day) => day[studentId]);
  const present = marks.filter((mark) => mark === 'present').length;
  const absent = marks.filter((mark) => mark === 'absent').length;
  const total = present + absent;
  // null means there is nothing to work out a percentage from.
  const percent = total === 0 ? null : Math.round((present / total) * 100);
  return { present, absent, percent };
}

export function findSubmission(submissions, taskId, studentId) {
  return submissions.find(
    (s) => s.taskId === taskId && s.studentId === studentId
  );
}

// submission is undefined when the student has not submitted anything.
export function getTaskStatus(task, submission) {
  if (submission) {
    return submission.status === 'reviewed' ? 'Reviewed' : 'Submitted';
  }
  // Dates like '2026-03-09' can be compared as text.
  return task.dueDate < getToday() ? 'Overdue' : 'Pending';
}
