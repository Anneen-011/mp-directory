import { z } from "zod";

const prefixes = ["นาย", "นาง", "นางสาว"] as const;

export const MPSchema = z.object({
  prefix: z.enum(prefixes),
  firstName: z.string().trim().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().trim().min(1, "กรุณากรอกนามสกุล"),
  photo: z.any().optional(),
  workHistory: z.string().trim().optional(),
  achievements: z.string().trim().optional(),
  ministerPosition: z.string().trim().optional(),
  ministry: z.string().trim().optional(),
  party: z.string().trim().min(1, "กรุณากรอกพรรคการเมือง"),
});

export type MPFormData = z.infer<typeof MPSchema>;
