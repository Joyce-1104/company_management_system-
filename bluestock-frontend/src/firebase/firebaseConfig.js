import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDYxUmSF-rBGbW7eNhJbyjrE7yH6DFVBl0",
  authDomain: "company-reg-verify--module.firebaseapp.com",
  projectId: "company-reg-verify--module",
  storageBucket: "company-reg-verify--module.firebasestorage.app",
  messagingSenderId: "260805061424",
  appId: "1:260805061424:web:6552f99525562e9305f6f5",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const setupRecaptcha = (elementId) => {
  return new RecaptchaVerifier(auth, elementId, {
    size: "invisible",
  });
};
