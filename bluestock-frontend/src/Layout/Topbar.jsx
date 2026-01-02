import { AppBar, Toolbar, Typography, Box } from "@mui/material";

export default function Topbar() {
  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "#ffffff", color: "#000" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Bluestock Company Portal
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
