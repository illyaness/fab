import { StyleSheet } from 'react-native';
import { useEffect } from 'react';
import * as Location from 'expo-location';
import { WebView } from 'react-native-webview';
import { ThemedView } from '@/components/ThemedView';

type HostedExperienceNativeProps = {
  url: string;
  title?: string;
  allowGeolocation?: boolean;
};

export default function HostedExperienceNative({
  url,
  title: _title,
  allowGeolocation = false,
}: HostedExperienceNativeProps) {
  useEffect(() => {
    if (!allowGeolocation) {
      return;
    }

    void Location.requestForegroundPermissionsAsync();
  }, [allowGeolocation]);

  return (
    <ThemedView style={styles.container}>
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        javaScriptEnabled
        domStorageEnabled
        geolocationEnabled={allowGeolocation}
        startInLoadingState
        setSupportMultipleWindows={false}
        allowsInlineMediaPlayback
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  webview: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
