import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name too short'),
  email: z.string().trim().email('Invalid email address'),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => !value || /^\d{10,}$/.test(value.replace(/[\s()-]/g, '')),
      'Enter at least 10 digits',
    )
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please provide more detail')
    .max(1000, 'Message must be under 1,000 characters'),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
