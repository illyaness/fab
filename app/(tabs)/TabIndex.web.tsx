import HostedExperience from '@/components/HostedExperience';
import { APP_URLS } from '@/constants/AppUrls';

export default function TabIndexWeb() {
  return (
    <HostedExperience
      url={APP_URLS.home}
      title="Albany Rural Cemetery"
      allowGeolocation
    />
  );
}
