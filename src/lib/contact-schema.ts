import { z } from "zod";

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address.").max(255, "Email must be 255 characters or fewer."),
  message: z.string().trim().min(10, "Please write a little more in your message.").max(2000, "Message must be 2,000 characters or fewer."),
  trap: z.string().max(500).default(""),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;