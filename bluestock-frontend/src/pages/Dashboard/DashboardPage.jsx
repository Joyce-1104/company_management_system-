import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../api/axiosInstance";

export default function DashboardPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const res = await axiosInstance.get("/company/me");
      return res.data;
    },
  });

  if (isLoading) return <p>Loading dashboard...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard</h1>

      <h3>Welcome, {data?.company?.name || "User"}!</h3>

      <div style={{ marginTop: "20px" }}>
        <p><strong>Email:</strong> {data?.company?.email}</p>
        <p><strong>Company:</strong> {data?.company?.name}</p>
        <p><strong>Phone:</strong> {data?.company?.phone}</p>
      </div>
    </div>
  );
}
