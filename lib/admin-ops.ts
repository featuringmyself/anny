import "server-only";

import { ObjectId } from "mongodb";

import type { AiCrawlabilityLookupDocument } from "@/lib/ai-crawlability-lookups";
import type { AiReadinessLookupDocument } from "@/lib/ai-readiness-lookups";
import { auditOrdersCollection, type AuditOrderStatus } from "@/lib/audit-orders";
import type { DomainRatingLookupDocument } from "@/lib/domain-rating-lookups";
import type { LlmsTxtLookupDocument } from "@/lib/llms-txt-lookups";
import { getDb } from "@/lib/mongodb";
import { salesLeadsCollection, type SalesLeadDocument } from "@/lib/sales-leads";
import { signupsCollection, type SignupDocument } from "@/lib/signups";

const LIST_LIMIT = 100;

type QueueStatus = "new" | "contacted" | "closed";

function isQueueStatus(value: unknown): value is QueueStatus {
  return value === "new" || value === "contacted" || value === "closed";
}

function serializeDates<T extends Record<string, unknown>>(doc: T): T {
  const out: Record<string, unknown> = { ...doc };
  for (const [key, value] of Object.entries(out)) {
    if (value instanceof Date) {
      out[key] = value.toISOString();
    }
  }
  return out as T;
}

export async function marketingOverview() {
  const db = await getDb();
  const [
    signupsNew,
    leadsNew,
    auditPaid,
    readinessLookups,
    crawlLookups,
    ratingLookups,
    llmsLookups,
    reports,
  ] = await Promise.all([
    db.collection("signups").countDocuments({ status: "new" }),
    db.collection("sales_leads").countDocuments({ status: "new" }),
    db.collection("audit_orders").countDocuments({
      status: { $in: ["paid", "in_progress"] },
    }),
    db.collection("ai_readiness_lookups").countDocuments(),
    db.collection("ai_crawlability_lookups").countDocuments(),
    db.collection("domain_rating_lookups").countDocuments(),
    db.collection("llms_txt_lookups").countDocuments(),
    db.collection("ai_readiness_reports").countDocuments(),
  ]);
  return {
    signups_new: signupsNew,
    leads_new: leadsNew,
    audit_orders_open: auditPaid,
    readiness_lookups: readinessLookups,
    crawlability_lookups: crawlLookups,
    domain_rating_lookups: ratingLookups,
    llms_txt_lookups: llmsLookups,
    readiness_reports: reports,
  };
}

export async function listSignups() {
  const collection = await signupsCollection();
  const rows = await collection
    .find({})
    .sort({ createdAt: -1 })
    .limit(LIST_LIMIT)
    .toArray();
  return rows.map((row) =>
    serializeDates({
      id: row._id.toHexString(),
      email: row.email,
      company: row.company,
      plan: row.plan ?? null,
      status: row.status,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
    }),
  );
}

export async function updateSignupStatus(id: string, status: unknown) {
  if (!ObjectId.isValid(id) || !isQueueStatus(status)) {
    throw new Error("Invalid signup update");
  }
  const collection = await signupsCollection();
  const result = await collection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { status, updatedAt: new Date() } satisfies Partial<SignupDocument> },
    { returnDocument: "after" },
  );
  if (!result) throw new Error("Signup not found");
  return { id, status: result.status };
}

export async function listSalesLeads() {
  const collection = await salesLeadsCollection();
  const rows = await collection
    .find({})
    .sort({ createdAt: -1 })
    .limit(LIST_LIMIT)
    .toArray();
  return rows.map((row) =>
    serializeDates({
      id: row._id.toHexString(),
      name: row.name,
      email: row.email,
      company: row.company,
      website: row.website ?? null,
      message: row.message ?? null,
      source: row.source,
      status: row.status,
      createdAt: row.createdAt,
    }),
  );
}

export async function updateSalesLeadStatus(id: string, status: unknown) {
  if (!ObjectId.isValid(id) || !isQueueStatus(status)) {
    throw new Error("Invalid lead update");
  }
  const collection = await salesLeadsCollection();
  const result = await collection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { status } satisfies Partial<SalesLeadDocument> },
    { returnDocument: "after" },
  );
  if (!result) throw new Error("Lead not found");
  return { id, status: result.status };
}

export async function listAuditOrders() {
  const collection = await auditOrdersCollection();
  const rows = await collection
    .find({})
    .sort({ createdAt: -1 })
    .limit(LIST_LIMIT)
    .toArray();
  return rows.map((row) =>
    serializeDates({
      id: row._id.toHexString(),
      paymentId: row.paymentId,
      email: row.email,
      customerName: row.customerName ?? null,
      company: row.company ?? null,
      website: row.website ?? null,
      market: row.market,
      currency: row.currency,
      totalAmount: row.totalAmount,
      status: row.status,
      invoiceUrl: row.invoiceUrl ?? null,
      createdAt: row.createdAt,
      paidAt: row.paidAt,
    }),
  );
}

export async function updateAuditOrderStatus(id: string, status: unknown) {
  if (
    !ObjectId.isValid(id) ||
    (status !== "in_progress" && status !== "delivered")
  ) {
    throw new Error("Invalid audit order update");
  }
  const collection = await auditOrdersCollection();
  const next = status as Extract<AuditOrderStatus, "in_progress" | "delivered">;
  const result = await collection.findOneAndUpdate(
    { _id: new ObjectId(id), status: { $in: ["paid", "in_progress", "delivered"] } },
    { $set: { status: next, updatedAt: new Date() } },
    { returnDocument: "after" },
  );
  if (!result) throw new Error("Audit order not found");
  return { id, status: result.status };
}

export async function listToolActivity() {
  const db = await getDb();
  const [readiness, crawl, rating, llms, reports] = await Promise.all([
    db
      .collection<AiReadinessLookupDocument>("ai_readiness_lookups")
      .find({})
      .sort({ lastSeenAt: -1 })
      .limit(LIST_LIMIT)
      .toArray(),
    db
      .collection<AiCrawlabilityLookupDocument>("ai_crawlability_lookups")
      .find({})
      .sort({ lastSeenAt: -1 })
      .limit(LIST_LIMIT)
      .toArray(),
    db
      .collection<DomainRatingLookupDocument>("domain_rating_lookups")
      .find({})
      .sort({ lastSeenAt: -1 })
      .limit(LIST_LIMIT)
      .toArray(),
    db
      .collection<LlmsTxtLookupDocument>("llms_txt_lookups")
      .find({})
      .sort({ lastSeenAt: -1 })
      .limit(LIST_LIMIT)
      .toArray(),
    db
      .collection("ai_readiness_reports")
      .find(
        {},
        {
          projection: {
            accessToken: 0,
            scan: 0,
            scanPartial: 0,
          },
        },
      )
      .sort({ createdAt: -1 })
      .limit(LIST_LIMIT)
      .toArray(),
  ]);

  return {
    readiness_lookups: readiness.map((row) =>
      serializeDates({
        id: row._id.toHexString(),
        domain: row.domain,
        lastStatus: row.lastStatus,
        lastScore: row.lastScore ?? null,
        lookupCount: row.lookupCount,
        lastSeenAt: row.lastSeenAt,
      }),
    ),
    crawlability_lookups: crawl.map((row) =>
      serializeDates({
        id: row._id.toHexString(),
        domain: row.domain,
        lastStatus: row.lastStatus,
        lastScore: row.lastScore ?? null,
        lookupCount: row.lookupCount,
        lastSeenAt: row.lastSeenAt,
      }),
    ),
    domain_rating_lookups: rating.map((row) =>
      serializeDates({
        id: row._id.toHexString(),
        domain: row.domain,
        lastStatus: row.lastStatus,
        lastDomainRating: row.lastDomainRating ?? null,
        lookupCount: row.lookupCount,
        lastSeenAt: row.lastSeenAt,
      }),
    ),
    llms_txt_lookups: llms.map((row) =>
      serializeDates({
        id: row._id.toHexString(),
        domain: row.domain,
        lastStatus: row.lastStatus,
        lastPagesIncluded: row.lastPagesIncluded ?? null,
        lookupCount: row.lookupCount,
        lastSeenAt: row.lastSeenAt,
      }),
    ),
    readiness_reports: reports.map((row) =>
      serializeDates({
        id: String(row.id ?? row._id),
        domain: row.domain ?? null,
        email: row.email ?? null,
        status: row.status ?? null,
        scanStatus: row.scanStatus ?? null,
        createdAt: row.createdAt ?? null,
      }),
    ),
  };
}
