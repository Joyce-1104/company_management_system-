import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  MenuItem,
  Link as MuiLink,
} from "@mui/material";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/firebaseConfig";

import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToken } from "../../redux/authSlice";

export default function SignupPage() {
  const { register, handleSubmit, setValue } = useForm();
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (data) => {
    try {
      // Add phone number to form data
      data.mobile_no = `+${phone}`;

      // 1️⃣ Firebase Signup
      const userCred = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      );

      const idToken = await userCred.user.getIdToken();

      // 2️⃣ Backend Signup/Login (Get JWT)
      const res = await axiosInstance.post("/auth/firebase-signin", { idToken });

      dispatch(setToken(res.data.token));

      toast.success("Account created successfully!");

      // 3️⃣ Redirect after signup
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
      minHeight="100vh"
      sx={{ backgroundColor: "#f5f5f5" }}
    >
      <Paper sx={{ p: 4, width: 420, boxShadow: 3 }}>
        <Typography variant="h5" fontWeight="600" gutterBottom textAlign="center">
          Create Account
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label="Full Name"
            sx={{ mt: 2 }}
            {...register("full_name", { required: true })}
          />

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

          <TextField
            select
            fullWidth
            label="Gender"
            sx={{ mt: 2 }}
            defaultValue="o"
            {...register("gender", { required: true })}
          >
            <MenuItem value="m">Male</MenuItem>
            <MenuItem value="f">Female</MenuItem>
            <MenuItem value="o">Other</MenuItem>
          </TextField>

          <Box sx={{ mt: 2 }}>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              Mobile Number
            </Typography>

            <PhoneInput
              country={"in"}
              value={phone}
              onChange={(value) => {
                setPhone(value);
                setValue("mobile_no", `+${value}`);
              }}
              inputStyle={{ width: "100%" }}
            />
          </Box>

          <Button
            variant="contained"
            fullWidth
            type="submit"
            sx={{ mt: 3 }}
          >
            Sign Up
          </Button>
        </form>

        <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
          Already have an account?{" "}
          <MuiLink component={Link} to="/login" underline="hover">
            Login
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
}
