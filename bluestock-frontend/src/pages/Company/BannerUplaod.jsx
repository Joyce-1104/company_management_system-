import { useMutation } from "@tanstack/react-query";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";

export default function BannerUpload() {
  const bannerMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axiosInstance.post("/company/upload-banner", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      return res.data;
    },
    onSuccess: () => toast.success("Banner uploaded successfully!")
  });

  return (
    <div>
      <h3>Upload Company Banner</h3>
      <input type="file" accept="image/*" onChange={(e) => bannerMutation.mutate(e.target.files[0])} />
    </div>
  );
}
