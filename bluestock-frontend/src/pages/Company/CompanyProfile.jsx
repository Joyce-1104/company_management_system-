import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export default function CompanyProfilePage() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Profile Saved!");
  };

  return (
    <div>
      <h1>Company Profile</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("companyName")} placeholder="Company Name" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
