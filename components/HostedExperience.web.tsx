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
  const allow = allowGeolocation ? 'geolocation; fullscreen' : 'fullscreen';

  return (
    <ThemedView style={{ flex: 1, minHeight: 0, minWidth: 0 }}>
      <iframe
        src={url}
        style={{
          width: '100%',
          height: '100%',
          border: 0,
          display: 'block',
          touchAction: 'auto',
        }}
        title={title}
        allow={allow}
      />
    </ThemedView>
  );
}
