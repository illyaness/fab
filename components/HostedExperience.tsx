import { Platform } from 'react-native';
import HostedExperienceNative from '@/components/HostedExperience.native';
import HostedExperienceWeb from '@/components/HostedExperience.web';

export type HostedExperienceProps = {
  url: string;
  title?: string;
  allowGeolocation?: boolean;
};

export default function HostedExperience(props: HostedExperienceProps) {
  if (Platform.OS === 'web') {
    return <HostedExperienceWeb {...props} />;
  }

  return <HostedExperienceNative {...props} />;
}
