import { listAuditOrders, updateAuditOrderStatus } from "@/lib/admin-ops";

import { withAdmin } from "../_lib";

export async function GET(request: Request) {
  return withAdmin(request, async () => ({ items: await listAuditOrders() }));
}

export async function PATCH(request: Request) {
  return withAdmin(request, async () => {
    const body = (await request.json()) as { id?: string; status?: string };
    return updateAuditOrderStatus(body.id ?? "", body.status);
  });
}
