import {create} from 'zustand';

export type MatchType = 'RANKED' | 'FRIENDLY' | 'SOLO';

type MatchState = {
  matchType: MatchType;
  leagueId?: number;
  roundTimeMs: number;
  p1Score: number;
  p2Score: number;
  setMatchType: (type: MatchType) => void;
  setLeague: (leagueId?: number) => void;
  resetScores: () => void;
  updateScore: (scores: {p1Score: number; p2Score: number}) => void;
};

export const useMatchStore = create<MatchState>(set => ({
  matchType: 'RANKED',
  leagueId: undefined,
  roundTimeMs: 15000,
  p1Score: 0,
  p2Score: 0,
  setMatchType: type => set({matchType: type}),
  setLeague: leagueId => set({leagueId}),
  resetScores: () => set({p1Score: 0, p2Score: 0}),
  updateScore: scores => set(scores),
}));
