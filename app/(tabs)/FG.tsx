import { Platform } from 'react-native';

// Import platform-specific components
import GraveFinderWeb from './FG.web';
import GraveFinderNative from './FG.native';

export default function GraveFinder() {
  // Use platform-specific component
  return Platform.select({
    web: () => <GraveFinderWeb />,
    default: () => <GraveFinderNative />,
  })();
}