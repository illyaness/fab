import HostedExperience from '@/components/HostedExperience';
import { APP_URLS } from '@/constants/AppUrls';

export default function TourFinderWeb() {
  return (
    <HostedExperience
      url={APP_URLS.tours}
      title="Tour Finder"
      allowGeolocation
    />
  );
}
