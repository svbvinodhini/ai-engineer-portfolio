import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { contactSubmissionSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSubmissionSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: saved, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ name: data.name, email: data.email, message: data.message })
      .select("id")
      .single();

    if (error || !saved) {
      return {
        ok: false as const,
        notificationSent: false,
        message: "Your message could not be saved right now. Please try again.",
      };
    }

    if (data.trap) {
      return { ok: true as const, notificationSent: false };
    }

    const notification = await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `portfolio-contact-${saved.id}`,
      },
    );

    return { ok: true as const, notificationSent: notification.sent };
  });