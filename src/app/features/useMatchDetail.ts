import { useQuery } from "@tanstack/react-query";
import { getMatchDetails } from "@/src/services/matchService";

export const useMatchDetail = (id?: string) => {
  return useQuery({
    queryKey: ["match", id],

    queryFn: () => {
      if (!id) throw new Error("No match id");
      return getMatchDetails(id);
    },

    enabled: !!id,           //  don't run without id
    retry: false,            //  don't retry forever if not found
    refetchInterval: 10000,  // polling only when valid
    staleTime: 5000,         // optional smooth caching
  });
};