import { z } from 'zod';

export const registerSchema = z.object({
  email: z.email('Adresse e-mail invalide'),
  password: z
    .string()
    .min(8, 'Au moins 8 caractères')
    .regex(/[A-Z]/, 'Au moins une majuscule')
    .regex(/[0-9]/, 'Au moins un chiffre'),
});

export type RegisterModel = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email('Adresse e-mail invalide'),
  password: z
    .string()
});

export type LoginModel = z.infer<typeof loginSchema>;

export interface UserDto {
  id: number;
  email: string;
}

export interface UserTokenDto {
  accessToken: string;
  user: UserDto;
}
