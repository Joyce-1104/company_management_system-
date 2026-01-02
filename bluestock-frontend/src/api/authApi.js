import api from "./axiosInstance";

export const firebaseSignin = async (idToken) => {
  const response = await api.post("/auth/firebase-signin", {
    idToken,
  });
  return response.data;
};
