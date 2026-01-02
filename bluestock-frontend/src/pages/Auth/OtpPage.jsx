import { useState } from "react";
import { signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import { toast } from "react-toastify";

export default function OtpPage() {
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  const sendOtp = async () => {
    try {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha", {
        size: "invisible",
      });

      const confirm = await signInWithPhoneNumber(
        auth,
        "+91" + mobile,
        window.recaptchaVerifier
      );

      setConfirmation(confirm);

      toast.success("OTP sent!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const verifyOtp = async () => {
    try {
      const result = await confirmation.confirm(code);
      const idToken = await result.user.getIdToken();

      // send to backend
      await axiosInstance.post("/auth/firebase-signin", { idToken });

      toast.success("Phone verified!");
    } catch (err) {
      toast.error("Invalid OTP");
    }
  };

  return (
    <div>
      <input value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile" />
      <button onClick={sendOtp}>Send OTP</button>

      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter OTP" />
      <button onClick={verifyOtp}>Verify OTP</button>

      <div id="recaptcha"></div>
    </div>
  );
}
