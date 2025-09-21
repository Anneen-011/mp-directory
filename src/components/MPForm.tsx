import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MPSchema, type MPFormData } from "../schemas/MPSchema";

export default function MPForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MPFormData>({
    resolver: zodResolver(MPSchema),
  });

  const onSubmit = (data: MPFormData) => {
    console.log("ส่งข้อมูล:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <select {...register("prefix")}>
        <option value="">-- เลือกคำนำหน้า --</option>
        <option value="นาย">นาย</option>
        <option value="นาง">นาง</option>
        <option value="นางสาว">นางสาว</option>
      </select>
      {errors.prefix && <p>{errors.prefix.message}</p>}

      <input {...register("firstName")} placeholder="ชื่อ" />
      {errors.firstName && <p>{errors.firstName.message}</p>}

      <input {...register("lastName")} placeholder="นามสกุล" />
      {errors.lastName && <p>{errors.lastName.message}</p>}

      <input {...register("party")} placeholder="พรรคการเมือง" />
      {errors.party && <p>{errors.party.message}</p>}

      <button type="submit">บันทึก</button>
    </form>
  );
}
