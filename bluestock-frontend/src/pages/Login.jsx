/*export default function Login() {
  return <div>Login Page</div>;
}*/
import { emailSignin } from "../../firebase/authService";
import { firebaseSignin } from "../../api/authApi";

const Login = () => {
  const onSubmit = async (data) => {
    try {
      // Step 1: Firebase Login
      const user = await emailSignin(data.email, data.password);

      // Step 2: Get Firebase ID Token
      const idToken = await user.getIdToken();

      // Step 3: Send ID Token to backend
      const backendResponse = await firebaseSignin(idToken);

      // Step 4: Save JWT in localStorage
      localStorage.setItem("token", backendResponse.token);

      // Step 5: Redirect to dashboard
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      toast.error("Login failed!");
    }
  };

  return (
    <>
      {/* login form */}
    </>
  );
};

export default Login;
