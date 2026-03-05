import { Redirect } from 'expo-router';

export default function Index() {
  // Keep root tab entry as a single redirect so deep links always land on
  // the shared TabIndex route instead of duplicating startup logic here.
  return <Redirect href="/(tabs)/TabIndex" />;
}