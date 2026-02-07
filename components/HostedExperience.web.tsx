import { ThemedView } from '@/components/ThemedView';

type HostedExperienceWebProps = {
  url: string;
  title?: string;
  allowGeolocation?: boolean;
};

export default function HostedExperienceWeb({
  url,
  title = 'Hosted Experience',
  allowGeolocation = false,
}: HostedExperienceWebProps) {
  return (
    <ThemedView style={{ flex: 1 }}>
      <iframe
        src={url}
        style={{ width: '100%', height: '100%', border: 0 }}
        title={title}
        allow={allowGeolocation ? 'geolocation' : undefined}
      />
    </ThemedView>
  );
}
