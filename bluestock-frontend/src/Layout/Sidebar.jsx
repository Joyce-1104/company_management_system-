import { Box, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <Box width="240px" bgcolor="#ffffff" boxShadow="2px 0px 8px rgba(0,0,0,0.05)">
      <List>
        <ListItemButton component={Link} to="/">
          <ListItemIcon><DashboardIcon /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton component={Link} to="/company-profile">
          <ListItemIcon><BusinessIcon /></ListItemIcon>
          <ListItemText primary="Company Profile" />
        </ListItemButton>
      </List>
    </Box>
  );
}
