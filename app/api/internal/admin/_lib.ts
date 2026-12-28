import { NextResponse } from "next/server";

import { AdminAuthError, requireAdminBearer } from "@/lib/admin-session";

export async function withAdmin(
  request: Request,
  handler: () => Promise<unknown>,
) {
  try {
    await requireAdminBearer(request);
    const payload = await handler();
    return NextResponse.json(payload);
  } catch (error) {
    if (error instanceof AdminAuthError) {
      return NextResponse.json(
        { detail: error.message },
        { status: error.status },
      );
    }
    const message = error instanceof Error ? error.message : "Request failed";
    const status = message.includes("not found") ? 404 : 400;
    return NextResponse.json({ detail: message }, { status });
  }
}
