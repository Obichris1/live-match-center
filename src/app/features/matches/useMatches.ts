import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Match } from "@/src/types/match";
import { getAllMatches } from "@/src/services/matchService";



export const useMatches = () => {
  return useQuery<Match[], Error>({
    queryKey: ["matches"],      // <-- query key goes here
    queryFn: getAllMatches,
    // staleTime: 1000 * 60,       // 1 min cache
    refetchOnWindowFocus: false,
  });
};