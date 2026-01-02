import api from "./axiosInstance";

export const createCompany = async (data) => {
  return await api.post("/company", data);
};

export const getCompany = async () => {
  return await api.get("/company/me");
};

export const updateCompany = async (data) => {
  return await api.put("/company", data);
};

export const uploadCompanyLogo = async (file) => {
  const formData = new FormData();
  formData.append("logo", file);

  return await api.post("/company/upload-logo", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const uploadCompanyBanner = async (file) => {
  const formData = new FormData();
  formData.append("banner", file);

  return await api.post("/company/upload-banner", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};
