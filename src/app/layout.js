"use client";

import "./globals.css";
import {
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  ThemeProvider,
  createTheme,
  IconButton,
  Tooltip,
} from "@mui/material";
import Link from "next/link";
import { Inter } from "next/font/google";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useState, useMemo } from "react";
import AutoGraphIcon from '@mui/icons-material/AutoGraph';

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  const [mode, setMode] = useState("dark"); // Default to dark mode

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: '#4FC3F7', // Light Blue 400
          },
          secondary: {
            main: '#FFB74D', // Amber 300
          },
          background: {
            default: mode === 'dark' ? '#121212' : '#f5f5f5',
            paper: mode === 'dark' ? '#1d1d1d' : '#ffffff',
          },
        },
        typography: {
          fontFamily: inter.style.fontFamily,
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 999, // Pill-shaped buttons
              },
            },
          },
        },
      }),
    [mode]
  );

  const toggleColorMode = () => {
    setMode((prevMode) => (prevMode === "dark" ? "light" : "dark"));
  };

  return (
    <html lang="en">
      <head>
        <title>Mutual Fund Explorer</title>
        <meta name="description" content="Mutual Fund Explorer with SIP Calculator" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <AppBar position="sticky" color="default" elevation={1}>
            <Toolbar>
              <AutoGraphIcon sx={{ mr: 2, color: theme.palette.primary.main }} />
              <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                Mutual Fund Explorer
              </Typography>
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <Button color="inherit" component={Link} href="/">
                  Home
                </Button>
                <Button color="inherit" component={Link} href="/funds">
                  Funds
                </Button>
                <Tooltip title={mode === "dark" ? "Light Mode" : "Dark Mode"}>
                  <IconButton onClick={toggleColorMode} color="inherit">
                    {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
                  </IconButton>
                </Tooltip>
              </Box>
            </Toolbar>
          </AppBar>
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}