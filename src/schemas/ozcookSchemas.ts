import { z } from 'zod';

export const kaloriHedefSchema = z.object({
  kaloriHedefi: z.coerce
    .number()
    .min(1000, 'Günlük kalori hedefi en az 1000 kcal olmalıdır')
    .max(5000, 'Günlük kalori hedefi en fazla 5000 kcal olabilir'),
  mod: z.enum(['Genel', 'OzFit', 'OzHealth', 'KYK Yurt']),
});

export const aiPlanFormSchema = z.object({
  mod: z.enum(['Genel', 'OzFit', 'OzHealth', 'KYK Yurt']),
  kaloriHedefi: z.coerce.number().min(1000).max(5000),
  not: z.string().trim().max(240, 'Not en fazla 240 karakter olabilir').optional().default(''),
});

export const malzemeEkleSchema = z.object({
  malzeme: z
    .string()
    .trim()
    .min(2, 'Malzeme adı en az 2 karakter olmalıdır')
    .max(40, 'Malzeme adı en fazla 40 karakter olabilir'),
});

export type KaloriHedefFormValues = z.infer<typeof kaloriHedefSchema>;
export type AiPlanFormValues = z.infer<typeof aiPlanFormSchema>;
export type MalzemeEkleFormValues = z.infer<typeof malzemeEkleSchema>;
