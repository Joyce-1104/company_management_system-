import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1A73E8", // Bluestock blue
    },
    secondary: {
      main: "#0A2A43",
    },
    background: {
      default: "#F4F7FE",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0A2A43",
      secondary: "#6E6E6E",
    },
  },

  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontSize: "2.2rem", fontWeight: 700 },
    h2: { fontSize: "1.8rem", fontWeight: 600 },
    h3: { fontSize: "1.5rem", fontWeight: 600 },
    body1: { fontSize: "1rem" },
    button: { textTransform: "none", fontWeight: 600 },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          padding: "10px 20px",
        },
      },
    },
  },
});

export default theme;
