import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppLayout({ children }) {
  return (
    <Box display="flex" height="100vh">
      <Sidebar />

      <Box flexGrow={1} display="flex" flexDirection="column">
        <Topbar />

        <Box p={3} sx={{ overflowY: "auto" }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
