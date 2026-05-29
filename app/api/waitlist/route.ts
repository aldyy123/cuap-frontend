import { NextRequest, NextResponse } from "next/server";

// TODO(BackendEngineer): Replace this stub with a real backend call.
// Expected backend endpoint: POST /api/waitlist { email: string }
// Requested via CUA-39 — coordinate with BackendEngineer to implement persistence.
//
// Current behaviour: writes to an in-memory store (resets on server restart).
// Acceptable for the launch waitlist as long as the dev server stays up.
// Replace with a real database write before production.

const waitlistStore = new Set<string>();

export async function POST(req: NextRequest) {
  let body: { email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid request body" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ message: "Email tidak valid." }, { status: 422 });
  }

  if (waitlistStore.has(email)) {
    // Idempotent — not an error, just acknowledge
    return NextResponse.json({ message: "Sudah terdaftar." }, { status: 200 });
  }

  waitlistStore.add(email);

  // Log so the entry survives in server output even if not persisted elsewhere
  console.log(`[waitlist] new signup: ${email} (total: ${waitlistStore.size})`);

  return NextResponse.json({ message: "Berhasil terdaftar!" }, { status: 201 });
}
