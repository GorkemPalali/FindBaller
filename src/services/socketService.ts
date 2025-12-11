import {io, Socket} from 'socket.io-client';
import {getEnv} from '../config/env';
import {useAuthStore} from '../state/useAuthStore';

let socket: Socket | null = null;

export const connectSocket = () => {
  const token = useAuthStore.getState().user?.id;
  socket = io(getEnv().WS_URL, {
    auth: {token},
  });
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;
};
