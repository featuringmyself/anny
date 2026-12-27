import "server-only";

import { MongoServerError, type Collection, type WithId } from "mongodb";

import { getDb } from "@/lib/mongodb";

/**
 * Sites run through the llms.txt generator.
 * Collection: `llms_txt_lookups`. One document per domain.
 */
export type LlmsTxtLookupDocument = {
  domain: string;
  origin?: string;
  lookupCount: number;
  lastStatus: "success" | "failed";
  lastSource?: "sitemap" | "homepage";
  lastUrlsFound?: number;
  lastPagesIncluded?: number;
  lastSectionCount?: number;
  lastHasExistingLlms?: boolean;
  lastError?: string;
  firstSeenAt: Date;
  lastSeenAt: Date;
};

export type LlmsTxtLookup = WithId<LlmsTxtLookupDocument>;

export type LlmsTxtLookupWrite =
  | {
      domain: string;
      origin: string;
      source: "sitemap" | "homepage";
      urlsFound: number;
      pagesIncluded: number;
      sectionCount: number;
      hasExistingLlms: boolean;
    }
  | { domain: string; origin: string; error: string };

const COLLECTION = "llms_txt_lookups";

let indexesRequested = false;

function ensureIndexes(collection: Collection<LlmsTxtLookupDocument>) {
  if (indexesRequested) return;
  indexesRequested = true;

  void collection
    .createIndexes([
      { key: { domain: 1 }, name: "domain_unique", unique: true },
    ])
    .catch((error) => {
      indexesRequested = false;
      console.error("[llms-txt-lookups] index creation failed", error);
    });
}

async function lookupsCollection({
  withIndexes = false,
}: { withIndexes?: boolean } = {}) {
  const db = await getDb();
  const collection = db.collection<LlmsTxtLookupDocument>(COLLECTION);
  if (withIndexes) ensureIndexes(collection);
  return collection;
}

export async function recordLlmsTxtLookup(write: LlmsTxtLookupWrite) {
  const collection = await lookupsCollection({ withIndexes: true });
  const now = new Date();
  const success = !("error" in write);

  const $set: Partial<LlmsTxtLookupDocument> = {
    origin: write.origin,
    lastSeenAt: now,
    lastStatus: success ? "success" : "failed",
  };

  if (success) {
    $set.lastSource = write.source;
    $set.lastUrlsFound = write.urlsFound;
    $set.lastPagesIncluded = write.pagesIncluded;
    $set.lastSectionCount = write.sectionCount;
    $set.lastHasExistingLlms = write.hasExistingLlms;
  } else {
    $set.lastError = write.error;
  }

  try {
    await collection.updateOne(
      { domain: write.domain },
      {
        $set,
        $inc: { lookupCount: 1 },
        $setOnInsert: {
          domain: write.domain,
          firstSeenAt: now,
        },
        ...(success ? { $unset: { lastError: "" } } : {}),
      },
      { upsert: true },
    );
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      await collection.updateOne(
        { domain: write.domain },
        { $set, $inc: { lookupCount: 1 } },
      );
      return;
    }

    throw error;
  }
}
