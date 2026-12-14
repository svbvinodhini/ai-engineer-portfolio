import { describe, expect, it } from "vitest";

import { contactSubmissionSchema } from "@/lib/contact-schema";

describe("contact submission validation", () => {
  it("accepts a complete, well-formed message", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "Taylor Lee",
      email: "taylor@example.com",
      message: "I would love to talk about a project opportunity.",
      trap: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects malformed or incomplete contact details", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "",
      email: "not-an-email",
      message: "Hi",
      trap: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects messages that exceed the input limit", () => {
    const result = contactSubmissionSchema.safeParse({
      name: "Taylor Lee",
      email: "taylor@example.com",
      message: "x".repeat(2001),
      trap: "",
    });

    expect(result.success).toBe(false);
  });
});