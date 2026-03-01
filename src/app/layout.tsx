import type { Metadata } from "next";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "../theme";
import Providers from "./Provider";

export const metadata: Metadata = {
  title: "My App",
  description: "Next.js + MUI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers >
          {children}
        </Providers>
      </body>
    </html>
  );
}