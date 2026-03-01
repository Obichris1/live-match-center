"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getSocket } from "../lib/socket";

export const useMatchLiveUpdates = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = getSocket();

    socket.on("connect", () => {
      console.log("✅ connected:", socket.id);

      // 🔥 subscribe to all matches currently in cache
      const cache: any = queryClient.getQueryData(["matches"]);
      

      const matches = cache || [];
      console.log(matches);
      

      matches.forEach((match: any) => {
        console.log(match);
        
        socket.emit("subscribe_match", { matchId: match.id });
      });
    });

   socket.on("score_update", (update) => {
  console.log("⚽ score_update", update);

  queryClient.setQueryData(["matches"], (old: any[] = []) => {
    return old.map((match) =>
      match.id === update.matchId
        ? {
            ...match,
            homeScore: update.homeScore,
            awayScore: update.awayScore,
          }
        : match
    );
  });
});

socket.on("status_change", (update) => {
  console.log("⏱ status_change", update);

  queryClient.setQueryData(["matches"], (old: any[] = []) => {
    return old.map((match) =>
      match.id === update.matchId
        ? { ...match, status: update.status, minute: update.minute }
        : match
    );
  });
});
    return () => {
      socket.off("score_update");
      socket.off("status_change");
    };
  }, [queryClient]);
};