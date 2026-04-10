import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

import { Colors } from '@/constants/Colors';
import { WEB_BASE_PATH } from '@/constants/WebBasePath';

/**
 * Root HTML for static web export. Ensures manifest and icons are present in prerendered HTML
 * (expo-router/head alone is not serialized into the exported files).
 */
export default function Html({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <meta name="theme-color" content={Colors.light.tint} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Grave Finder" />
        <link rel="manifest" href={`${WEB_BASE_PATH}/manifest.json`} />
        <link rel="apple-touch-icon" href={`${WEB_BASE_PATH}/icon-192.png`} sizes="192x192" />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
