import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MPSchema, type MPFormData } from "./schemas/MPSchema";

export default function MPList() {
  const [members, setMembers] = useState<MPFormData[]>([]);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<MPFormData>({
    resolver: zodResolver(MPSchema),
  });

  const onSubmit = (data: MPFormData) => {
    setMembers([...members, data]);
    reset();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-center mb-6">ทำเนียบ ส.ส.</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded shadow space-y-4">
        <select {...register("prefix")} className="border p-2 rounded w-full">
          <option value="">-- เลือกคำนำหน้า --</option>
          <option value="นาย">นาย</option>
          <option value="นาง">นาง</option>
          <option value="นางสาว">นางสาว</option>
        </select>
        {errors.prefix && <p className="text-red-500">{errors.prefix.message}</p>}

        <input {...register("firstName")} placeholder="ชื่อ" className="border p-2 rounded w-full" />
        {errors.firstName && <p className="text-red-500">{errors.firstName.message}</p>}

        <input {...register("lastName")} placeholder="นามสกุล" className="border p-2 rounded w-full" />
        {errors.lastName && <p className="text-red-500">{errors.lastName.message}</p>}

        <input {...register("party")} placeholder="พรรคการเมือง" className="border p-2 rounded w-full" />
        {errors.party && <p className="text-red-500">{errors.party.message}</p>}

        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">เพิ่ม</button>
      </form>

      <ul className="mt-6 space-y-2">
        {members.map((m, idx) => (
          <li key={idx} className="bg-white p-4 rounded shadow">
            {m.prefix} {m.firstName} {m.lastName} | พรรค: {m.party}
          </li>
        ))}
      </ul>
    </div>
  );
}
