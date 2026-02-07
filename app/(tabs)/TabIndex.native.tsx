import HostedExperience from '@/components/HostedExperience';
import { APP_URLS } from '@/constants/AppUrls';

export default function TabIndexNative() {
  return (
    <HostedExperience
      url={APP_URLS.home}
      allowGeolocation
    />
  );
}
