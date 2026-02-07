import HostedExperience from '@/components/HostedExperience';
import { APP_URLS } from '@/constants/AppUrls';

export default function BurialFinderWeb() {
  return (
    <HostedExperience
      url={APP_URLS.burials}
      title="Burial Finder"
      allowGeolocation
    />
  );
}
