
import { z } from 'zod';

export const leadSchema = z.object({
  tipoDoc: z.enum(['DNI','CE']),
  documento: z.string().min(8, 'Mínimo 8 dígitos').max(12, 'Máximo 12 dígitos').regex(/^\d+$/, 'Solo números'),
  celular: z.string().length(9, '9 dígitos').regex(/^\d+$/, 'Solo números'),
  aceptaPriv: z.literal(true, { errorMap: () => ({ message: 'Requerido' }) }),
  aceptaCom: z.literal(true, { errorMap: () => ({ message: "Requerido" }) })
});
export type LeadFormData = z.infer<typeof leadSchema>;
