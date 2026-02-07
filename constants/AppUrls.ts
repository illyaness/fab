const configuredBaseUrl = process.env.EXPO_PUBLIC_PWA_URL || 'https://lasarsojackson.github.io/fab/';

const buildUrl = (params?: Record<string, string>) => {
  const url = new URL(configuredBaseUrl);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  return url.toString();
};

export const APP_URLS = {
  home: buildUrl(),
  burials: buildUrl({ view: 'burials' }),
  tours: buildUrl({ view: 'tours' }),
} as const;
