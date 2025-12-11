import httpClient from '../api/httpClient';
import {connectSocket, getSocket} from './socketService';

export const queueRanked = (leagueId: number) => {
  const socket = getSocket() ?? connectSocket();
  socket.emit('QUEUE_RANKED', {leagueId});
};

export const leaveQueue = () => {
  const socket = getSocket();
  socket?.emit('LEAVE_QUEUE');
};

export const fetchLeagues = async () => {
  const response = await httpClient.get('/leagues');
  return response.data;
};
