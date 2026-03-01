"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Typography,
  CircularProgress,
  Chip,
  Divider,
  Paper,
} from "@mui/material";
import { useMatches } from "./features/matches/useMatches";
import { useMatchLiveUpdates } from "../hooks/useMatchLiveUpdates";

// Map statuses to colors
const statusColors: Record<string, "default" | "primary" | "success" | "warning" | "error" | "info"> = {
  NOT_STARTED: "info",
  FIRST_HALF: "success",
  HALF_TIME: "warning",
  SECOND_HALF: "success",
  FULL_TIME: "error",
};

export default function Home() {
  const router = useRouter();
  const { data: matches = [], isLoading } = useMatches();

  useMatchLiveUpdates();

  if (isLoading)
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box p={3}>
      <Typography variant="h5" fontWeight="bold" mb={8}  margin="auto">
        Live Match Center
      </Typography>

      <Paper sx={{ width: "100%", bgcolor: "#f5f5f5", borderRadius: 2 }}>
        {matches.length === 0 && (
          <Box p={3}>
            <Typography>No matches found.</Typography>
          </Box>
        )}

        {matches.map((match) => {
          const isLive = match.status === "FIRST_HALF" || match.status === "SECOND_HALF";

          return (
            <Box
              key={match.id}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              p={2}
              sx={{
                cursor: "pointer",
                bgcolor: isLive ? "#ffe5e5" : "#fff",
                "&:hover": { bgcolor: "#e0e0e0" },
              }}
              onClick={() => router.push(`/matches/${match.id}`)}
            >
              {/* Teams */}
              <Box display="flex" alignItems="center" width="30%">
                <Typography variant="body1" sx={{ mr: 1 }}>{match.homeTeam.shortName}</Typography>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>{match.homeScore} - {match.awayScore}</Typography>
                <Typography variant="body1" sx={{ ml: 1 }}>{match.awayTeam.shortName}</Typography>
              </Box>

              {/* Status */}
              <Box display="flex" alignItems="center" width="30%" justifyContent="center">
                <Chip
                  label={match.status.replace("_", " ")}
                  color={statusColors[match.status]}
                  size="small"
                  sx={{ mr: 1 }}
                />
                {match.status !== "NOT_STARTED" && (
                  <Typography variant="body2" color="textSecondary">
                    {match.minute}' min
                  </Typography>
                )}
              </Box>

              {/* Kickoff */}
              <Box width="30%" textAlign="right">
                <Typography variant="caption" color="textSecondary">
                  Kickoff: {new Date(match.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Paper>
    </Box>
  );
}