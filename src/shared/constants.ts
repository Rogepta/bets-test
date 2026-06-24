export const routes = {
  home: '/'
} as const;

export const env = {
  nodeEnv: process.env.NODE_ENV,
  apiBaseUrl: process.env.API_BASE_URL || '',
  imageBaseUrl: process.env.IMAGE_BASE_URL || ''
} as const;
