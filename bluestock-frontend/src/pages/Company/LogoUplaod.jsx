import { useMutation } from "@tanstack/react-query";
import axiosInstance from "../../api/axiosInstance";
import { toast } from "react-toastify";

export default function LogoUpload() {
  const uploadMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axiosInstance.post("/company/upload-logo", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      return res.data;
    },
    onSuccess: () => toast.success("Logo uploaded successfully!")
  });

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) uploadMutation.mutate(file);
  };

  return (
    <div>
      <h3>Upload Company Logo</h3>
      <input type="file" accept="image/*" onChange={handleUpload} />
    </div>
  );
}
