import httpClient from '../api/httpClient';

export const startLevel = async (levelId: number) => {
  const response = await httpClient.post(`/solo/levels/${levelId}/start`);
  return response.data;
};

export const submitSoloAnswer = async (
  runId: string,
  roundId: string,
  playerId: number,
  answerTimeMs: number,
) => {
  const response = await httpClient.post(
    `/solo/runs/${runId}/rounds/${roundId}/answer`,
    {
      playerId,
      answerTimeMs,
    },
  );
  return response.data;
};

export const finishSoloRun = async (runId: string) => {
  const response = await httpClient.post(`/solo/runs/${runId}/finish`);
  return response.data;
};
