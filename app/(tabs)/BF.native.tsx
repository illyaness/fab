import HostedExperience from '@/components/HostedExperience';
import { APP_URLS } from '@/constants/AppUrls';

export default function BurialFinderNative() {
  return (
    <HostedExperience
      url={APP_URLS.burials}
      allowGeolocation
    />
  );
}
