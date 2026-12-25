import "server-only";

const DEFAULT_API_URL = "https://api.dodoxhq.com";

function apiBaseUrl(): string {
  const raw =
    process.env.DODOX_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    DEFAULT_API_URL;
  return raw.replace(/\/+$/, "");
}

export class AdminAuthError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "AdminAuthError";
    this.status = status;
  }
}

/**
 * Verify the caller is the elevated Google super admin.
 * Marketing has no staff login of its own; the product API is the authority.
 */
export async function requireAdminBearer(request: Request): Promise<string> {
  const header = request.headers.get("authorization") ?? "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();
  if (!token) {
    throw new AdminAuthError(401, "Not authenticated");
  }

  const response = await fetch(`${apiBaseUrl()}/admin/session`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (response.status === 401) {
    throw new AdminAuthError(401, "Not authenticated");
  }
  if (!response.ok) {
    throw new AdminAuthError(404, "Not found");
  }
  return token;
}
