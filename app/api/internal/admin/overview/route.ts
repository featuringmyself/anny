import { marketingOverview } from "@/lib/admin-ops";

import { withAdmin } from "../_lib";

export async function GET(request: Request) {
  return withAdmin(request, () => marketingOverview());
}
