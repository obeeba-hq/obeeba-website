import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  role: z.string().trim().max(100).optional(),
  message: z.string().trim().max(1000).optional(),
});

export const requestDemo = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    // Without a persistent backend, log the submission server-side so it
    // shows in server logs. The client-side form also opens a mailto as a
    // guaranteed fallback so no lead is lost.
    console.log("[obeeba] demo request", data);
    return { ok: true as const };
  });
