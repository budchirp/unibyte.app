import z from 'zod'

const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must be at most 128 characters')

export const newUserSchema = z.object({
  email: z.string().min(1, 'Enter your email').email('Enter a valid email address'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: passwordSchema
})

export type NewUserValues = z.infer<typeof newUserSchema>

export const signUpSchema = newUserSchema.extend({
  accept_terms: z.literal(true, 'You must accept the Terms of Service and Privacy Policy'),
  captcha: z.string().min(1, 'Complete the captcha')
})

export type SignUpValues = z.infer<typeof signUpSchema>

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Enter your email').email('Enter a valid email address'),
  captcha: z.string().min(1, 'Complete the captcha')
})

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Confirm your password')
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  })

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password'),
    password: passwordSchema,
    confirmPassword: z.string().min(1, 'Confirm your new password')
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  })

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>

export const profileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(100),
  gender: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.enum(['male', 'female']).optional()
  ),
  public: z.boolean().optional(),
  dev: z.boolean().optional()
})

export type ProfileValues = z.infer<typeof profileSchema>
export type ProfileInputValues = z.input<typeof profileSchema>
