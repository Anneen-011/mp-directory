import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MPSchema, type MPFormData } from "../schemas/MPSchema";

export default function MPList() {
  const [members, setMembers] = useState<MPFormData[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<MPFormData>({
    resolver: zodResolver(MPSchema),
  });

  const onSubmit = (data: MPFormData) => {
    if (editIndex !== null) {
      const updated = [...members];
      updated[editIndex] = data;
      setMembers(updated);
      setEditIndex(null);
    } else {
      setMembers([...members, data]);
    }
    reset();
  };

  const onEdit = (index: number) => {
    reset(members[index]);
    setEditIndex(index);
  };

  const onDelete = (index: number) => {
    setMembers(members.filter((_, i) => i !== index));
    if (editIndex === index) setEditIndex(null);
  };

  const fieldClass = "border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-400 focus:outline-none h-12";

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 transform hover:scale-[1.01] transition duration-300">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{editIndex !== null ? "แก้ไขสมาชิก" : "เพิ่มสมาชิกใหม่"}</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Prefix */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">คำนำหน้า</label>
            <select {...register("prefix", { required: "กรุณาเลือกคำนำหน้า" })} className={fieldClass}>
              <option value="">-- เลือกคำนำหน้า --</option>
              <option value="นาย">นาย</option>
              <option value="นาง">นาง</option>
              <option value="นางสาว">นางสาว</option>
            </select>
            {errors.prefix && <p className="text-red-500 text-sm mt-1">{errors.prefix.message}</p>}
          </div>

          {/* First Name */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">ชื่อ</label>
            <input {...register("firstName")} placeholder="ชื่อ" className={fieldClass} />
            {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
          </div>

          {/* Last Name */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">นามสกุล</label>
            <input {...register("lastName")} placeholder="นามสกุล" className={fieldClass} />
            {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
          </div>

          {/* Party */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">พรรคการเมือง</label>
            <input {...register("party")} placeholder="พรรคการเมือง" className={fieldClass} />
            {errors.party && <p className="text-red-500 text-sm mt-1">{errors.party.message}</p>}
          </div>

          {/* Minister Position */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">ตำแหน่งรัฐมนตรี</label>
            <input {...register("ministerPosition")} placeholder="ตำแหน่งรัฐมนตรี" className={fieldClass} />
          </div>

          {/* Ministry */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">กระทรวง</label>
            <input {...register("ministry")} placeholder="กระทรวง" className={fieldClass} />
          </div>

          {/* Work History */}
          <div className="col-span-1 md:col-span-2 flex flex-col gap-2">
            <label className="font-semibold">ประวัติการทำงาน</label>
            <textarea
              {...register("workHistory")}
              placeholder="ประวัติการทำงาน"
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-400 focus:outline-none min-h-[120px] resize-none"
            />
          </div>

          {/* Achievements */}
          <div className="col-span-1 md:col-span-2 flex flex-col gap-2">
            <label className="font-semibold">ผลงานที่ผ่านมา</label>
            <textarea
              {...register("achievements")}
              placeholder="ผลงานที่ผ่านมา"
              className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-400 focus:outline-none min-h-[120px] resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="col-span-1 md:col-span-2 text-center mt-4">
            <button type="submit"
                    className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform">
              {editIndex !== null ? "บันทึกการแก้ไข" : "เพิ่มสมาชิก"}
            </button>
          </div>
        </form>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((m, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-xl p-6 hover:scale-[1.02] transition-transform flex flex-col justify-between h-full">
            <div className="space-y-1">
              <p className="font-bold text-xl">{m.prefix} {m.firstName} {m.lastName}</p>
              <p className="text-gray-600">{m.party} {m.ministerPosition && `| ${m.ministerPosition}`} {m.ministry && `| ${m.ministry}`}</p>
              {m.workHistory && <p className="text-gray-500 text-sm leading-relaxed max-h-32 overflow-auto">ประวัติ: {m.workHistory}</p>}
              {m.achievements && <p className="text-gray-500 text-sm leading-relaxed max-h-32 overflow-auto">ผลงาน: {m.achievements}</p>}
            </div>
            <div className="flex space-x-2 mt-4">
              <button onClick={() => onEdit(idx)}
                      className="flex-1 bg-yellow-400 text-white rounded-lg py-2 font-semibold hover:bg-yellow-500 transition">แก้ไข</button>
              <button onClick={() => onDelete(idx)}
                      className="flex-1 bg-red-500 text-white rounded-lg py-2 font-semibold hover:bg-red-600 transition">ลบ</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
