import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().min(2, 'Ingresa tu nombre completo').max(100),
  email: z.string().email('Ingresa un correo electrónico válido'),
  subject: z.string().min(3, 'Cuéntanos brevemente el motivo').max(150),
  message: z
    .string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .max(2000),
})

export type ContactFormValues = z.infer<typeof contactSchema>
