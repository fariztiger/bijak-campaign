import { z } from "zod";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { newRef } from "@/server/ids";
import { ENQUIRY_TYPES } from "@/lib/enquiry";

export const dynamic = "force-dynamic";

const schema = z.object({
  type: z.enum(ENQUIRY_TYPES),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  role: z.string().trim().max(120).optional().or(z.literal("")),
  quantity: z.coerce.number().int().min(0).max(100000).optional(),
  message: z.string().trim().min(10).max(3000),
});

/**
 * Records the enquiry in the database. No outbound email/CRM integration is configured yet,
 * so the response reports `notified: false` and the UI says so honestly.
 */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "validation", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  const d = parsed.data;
  const ref = newRef("ENQ");
  try {
    await db.insert(enquiries).values({
      ref, type: d.type, name: d.name, email: d.email.toLowerCase(), phone: d.phone || null, organisation: d.organisation || null, role: d.role || null,
      message: d.message, details: d.quantity !== undefined ? { quantity: d.quantity } : null,
    });
    return Response.json({ ok: true, ref, status: "recorded", notified: false });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
