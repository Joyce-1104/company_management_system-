import { useForm } from "react-hook-form";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Link as MuiLink,
} from "@mui/material";
<MuiLink component={Link} to="/signup" underline="hover">
  Sign up
</MuiLink>

import { Link, useNavigate } from "react-router-dom";
import useMediaQuery from "@mui/material/useMediaQuery";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";

import axiosInstance from "../../api/axiosInstance";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/authSlice.js";
import { toast } from "react-toastify";

export default function LoginPage() {
  const isMobile = useMediaQuery("(max-width:600px)");
  const { register, handleSubmit } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // 1️⃣ Firebase Login
      const userCred = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const idToken = await userCred.user.getIdToken();

      // 2️⃣ Backend Login (Exchange Firebase token → JWT)
      const res = await axiosInstance.post("/auth/firebase-signin", { idToken });

      dispatch(setToken(res.data.token)); // Save JWT into Redux

      toast.success("Logged in successfully!");

      // 3️⃣ Redirect to Dashboard
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{ backgroundColor: "#f5f5f5", p: 2 }}
    >
      <Paper
        sx={{
          p: 4,
          width: isMobile ? "90%" : 380,
          boxShadow: 3,
          borderRadius: 2,
        }}
      >
        <Typography variant="h5" fontWeight={600} gutterBottom textAlign="center">
          Login
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            sx={{ mt: 2 }}
            {...register("email", { required: true })}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            sx={{ mt: 2 }}
            {...register("password", { required: true })}
          />

          <Button
            variant="contained"
            fullWidth
            type="submit"
            sx={{ mt: 3, py: 1.2 }}
          >
            Login
          </Button>
        </form>

        <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
          Don&apos;t have an account?{" "}
          <MuiLink component={Link} to="/signup" underline="hover">
            Sign up
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
}
