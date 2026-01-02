import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPhoneNumber,
} from "firebase/auth";
import { auth, setupRecaptcha } from "./firebaseConfig";

// Email Signin
export const emailSignin = async (email, password) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

// Email Signup (only if needed)
export const emailSignup = async (email, password) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  return result.user;
};

// Phone OTP
export const sendOTP = async (phoneNumber) => {
  const recaptcha = setupRecaptcha("recaptcha-container");
  return await signInWithPhoneNumber(auth, phoneNumber, recaptcha);
};
