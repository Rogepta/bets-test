declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production' | 'test';
      API_BASE_URL?: string;
      IMAGE_BASE_URL?: string;
    }
  }
}

export {};
