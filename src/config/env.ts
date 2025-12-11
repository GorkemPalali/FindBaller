type Env = {
  API_URL: string;
  WS_URL: string;
};

const defaultEnv: Env = {
  API_URL: 'http://localhost:3000',
  WS_URL: 'ws://localhost:3001/ws/game',
};

export const getEnv = (): Env => {
  return defaultEnv;
};
