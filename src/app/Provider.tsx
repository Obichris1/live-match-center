"use client";

import * as React from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "../theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";


type Props = {
  children: React.ReactNode;
};

export default function Providers({ children }: Props) {

  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
    </QueryClientProvider>
  );
}