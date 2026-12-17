// The app's colours in one place, so every screen matches.
export const colors = {
  primary: '#243b6b',
  primaryLight: '#e6ebf6',
  accent: '#f2a93b',
  background: '#f4f5f8',
  card: '#ffffff',
  text: '#172033',
  muted: '#586174',
  border: '#d3d8e2',
  onPrimary: '#ffffff',
  onPrimaryMuted: '#c9d3ea',
  error: '#b3261e',
  present: '#1b7a46',
  absent: '#b3261e',
};

// Background and text colour for each task status and attendance mark.
export const statusColors = {
  Pending: { background: '#fdf0d8', text: '#7a4b00' },
  Overdue: { background: '#fbe4e2', text: '#97201a' },
  Submitted: { background: '#e6ebf6', text: '#243b6b' },
  Reviewed: { background: '#dff3e7', text: '#14613a' },
  Present: { background: '#dff3e7', text: '#14613a' },
  Absent: { background: '#fbe4e2', text: '#97201a' },
};
