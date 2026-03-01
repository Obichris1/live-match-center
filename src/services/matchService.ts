import { api } from "../lib/api";
import { Match } from "../types/match";

export const getAllMatches = async (): Promise<Match[]> => {
  const res = await api.get("/api/matches");
  return res.data.data.matches;
};

export const getLiveMatches = async (): Promise<Match[]> => {
  const res = await api.get("/api/matches/live");
  return res.data.data.matches;
};

export const getMatchDetails = async (id: string) => {
  const res = await api.get(`/api/matches/${id}`);
  return res.data.data;
};