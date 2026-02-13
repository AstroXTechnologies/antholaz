"use client";
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#C5A059', light: '#E2C285', dark: '#8E6D2E' }, // Architectural Gold
    secondary: { main: '#121B28' }, // Deep Navy
    background: { default: '#050505', paper: '#0A0A0A' },
    text: { primary: '#FFFFFF', secondary: '#A0A0A0' },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h5: { letterSpacing: '0.1em', fontWeight: 300 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          padding: '14px 32px',
          fontSize: '0.8rem',
          letterSpacing: '0.2em',
        },
      },
    },
  },
});