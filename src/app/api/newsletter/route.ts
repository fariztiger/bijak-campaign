import { z } from "zod";
import { db } from "@/db";
import { subscribers } from "@/db/schema";

export const dynamic = "force-dynamic";
const schema = z.object({ email: z.string().trim().email().max(200), lang: z.enum(["en", "ms"]).default("en") });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ ok: false, error: "invalid_email" }, { status: 400 });
  try {
    await db.insert(subscribers).values({ email: parsed.data.email.toLowerCase(), lang: parsed.data.lang }).onConflictDoNothing();
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}
