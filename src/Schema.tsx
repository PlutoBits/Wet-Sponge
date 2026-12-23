import * as z from "zod";

export const UsernameSchema = z.object({
  Username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(20, "Username must be at most 20 characters.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain Small letters, numbers, and underscores.",
    ),
});
export const DisplayNameSchema = z.object({
  DisplayName: z
    .string()
    .min(3, "Display name must be at least 3 characters.")
    .max(20, "Username must be at most 20 characters.")
    .regex(
      /^[a-zA-Z0-9_ ]+$/,
      "Display name can only contain letters, numbers, and underscores.",
    ),
});
export const EmailSchema = z.object({
  Email: z.email(),
  Password: z.string().min(1, "Enter your current password."),
});
export const PasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Password must contain at least one number."),
  NewPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Password must contain at least one number."),
  NewPasswordRetry: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Password must contain at least one number."),
});
export const DeleteUserSchema = z.object({
  CurrentPassword: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[0-9]/, "Password must contain at least one number."),
  Username: z
    .string()
    .min(3, "Username must be at least 3 characters.")
    .max(20, "Username must be at most 20 characters.")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain Small letters, numbers, and underscores.",
    ),
});
