import { z } from "zod";

export const SERVICES = [
  "Content Strategy",
  "Video Editing",
  "Content Preparation",
  "Content Publishing",
  "Complete Content Management",
] as const;

const optionalText = (max: number) =>
  z.string().trim().max(max, { message: `Please keep this under ${max} characters` });

export const bookingSchema = z.object({
  fullName: z.string().trim().min(2, { message: "Please enter your full name" }).max(100, { message: "Name must be under 100 characters" }),
  brandName: z.string().trim().min(1, { message: "Please enter your brand or business name" }).max(120, { message: "Must be under 120 characters" }),
  email: z.string().trim().max(255, { message: "Email must be under 255 characters" }).email({ message: "Please enter a valid email address" }),
  instagram: optionalText(60).regex(/^@?[A-Za-z0-9._]*$/, { message: "Use letters, numbers, dots or underscores only" }),
  service: z.enum(SERVICES, { message: "Please select a service" }),
  description: z.string().trim().min(20, { message: "Please describe your project in at least 20 characters" }).max(2000, { message: "Please keep this under 2000 characters" }),
  profileLink: optionalText(300).refine((v) => v === "" || /^https?:\/\/\S+\.\S+/.test(v), { message: "Please enter a full link starting with https://" }),
  additional: optionalText(1000),
  website: z.string().max(0).optional(), // honeypot, must stay empty
});

export type BookingInput = z.input<typeof bookingSchema>;
