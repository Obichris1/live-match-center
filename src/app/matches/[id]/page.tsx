"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Grid,
  Chip,
  Paper,
  Button,
} from "@mui/material";
import { ArrowLeft } from "lucide-react";
import { useMatchDetail } from "../../features/useMatchDetail";
import { useMatchLiveUpdates } from "@/src/hooks/useMatchLiveUpdates";
import { MatchChat } from "../../components/matchChat";

const eventColors: Record<string, "success" | "warning" | "error" | "info"> = {
  GOAL: "success",
  YELLOW_CARD: "warning",
  RED_CARD: "error",
  SUBSTITUTION: "info",
  FOUL: "error",
  SHOT: "info",
};

export default function MatchDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const {
    data: match,
    isLoading,
    isError,
  } = useMatchDetail(id as string);

  useMatchLiveUpdates();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !match) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography variant="h5" gutterBottom>
          ⚽ Match not found
        </Typography>

        <Typography color="text.secondary" mb={3}>
          This match may not exist or has been removed.
        </Typography>

        <Button variant="contained" onClick={() => router.push("/")}>
          Go back home
        </Button>
      </Box>
    );
  }

  return (
    <Box p={6}>
      <Button
        variant="outlined"
        startIcon={<ArrowLeft />}
        onClick={() => router.back()}
        sx={{ mb: 3 }}
      >
        Back
      </Button>

      <Box
        display="flex"
        flexDirection={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        mb={3}
      >
        <Typography variant="h5" fontWeight="bold">
          {match.homeTeam.name} {match.homeScore} - {match.awayScore}{" "}
          {match.awayTeam.name}
        </Typography>

        <Typography variant="subtitle1" color="text.secondary">
          {match.status.replace("_", " ")} — {match.minute}' | Kickoff:{" "}
          {new Date(match.startTime).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Timeline */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Match Timeline
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Box sx={{ maxHeight: 350, overflowY: "auto" }}>
                {match.events.length === 0 && (
                  <Typography color="text.secondary">
                    No events yet.
                  </Typography>
                )}

                {match.events.map((event :any) => (
                  <Box
                    key={event.id}
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={1}
                    p={1}
                    sx={{ bgcolor: "#f7f7f7", borderRadius: 1 }}
                  >
                    <Box>
                      <Typography variant="body2">
                        {event.minute}' — {event.player}{" "}
                        {event.assistPlayer
                          ? `(Assist: ${event.assistPlayer})`
                          : ""}{" "}
                        (
                        {event.team === "home"
                          ? match.homeTeam.shortName
                          : match.awayTeam.shortName}
                        )
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        {event.description}
                      </Typography>
                    </Box>

                    <Chip
                      label={event.type.replace("_", " ")}
                      color={eventColors[event.type?.toUpperCase()] || "default"}
                      size="small"
                      variant="filled"
                    />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Statistics */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Match Statistics
              </Typography>
              <Divider sx={{ mb: 2 }} />

              <Paper sx={{ p: 3 }}>
                <StatRow
                  label="Possession"
                  home={Math.ceil(match.statistics.possession.home)}
                  away={Math.ceil(match.statistics.possession.away)}
                  unit="%"
                />
                <StatRow label="Shots" home={match.statistics.shots.home} away={match.statistics.shots.away} />
                <StatRow label="Shots on Target" home={match.statistics.shotsOnTarget.home} away={match.statistics.shotsOnTarget.away} />
                <StatRow label="Corners" home={match.statistics.corners.home} away={match.statistics.corners.away} />
                <StatRow label="Fouls" home={match.statistics.fouls.home} away={match.statistics.fouls.away} />
                <StatRow label="Yellow Cards" home={match.statistics.yellowCards.home} away={match.statistics.yellowCards.away} />
                <StatRow label="Red Cards" home={match.statistics.redCards.home} away={match.statistics.redCards.away} />
              </Paper>
            </CardContent>
          </Card>
        </Grid>

        {/* Chat */}
        <Grid size={12}>
          <MatchChat matchId={match.id} />
        </Grid>
      </Grid>
    </Box>
  );
}

const StatRow = ({
  label,
  home,
  away,
  unit,
}: {
  label: string;
  home: number;
  away: number;
  unit?: string;
}) => (
  <Grid
    container
    alignItems="center"
    justifyContent="space-between"
    sx={{ mb: 1.5, px: 1 }}
  >
    <Grid size={4}>
      <Typography fontWeight={600}>
        {home}{unit || ""}
      </Typography>
    </Grid>

    <Grid size={4}>
      <Typography textAlign="center" color="text.secondary" fontWeight={500}>
        {label}
      </Typography>
    </Grid>

    <Grid size={4}>
      <Typography textAlign="right" fontWeight={600}>
        {away}{unit || ""}
      </Typography>
    </Grid>
  </Grid>
);