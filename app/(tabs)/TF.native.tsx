import HostedExperience from '@/components/HostedExperience';
import { APP_URLS } from '@/constants/AppUrls';

export default function TourFinderNative() {
  return (
    <HostedExperience
      url={APP_URLS.tours}
      allowGeolocation
    />
  );
}
