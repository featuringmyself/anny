import { writeFileSync } from "node:fs";

import {
  collectSitemapGitDates,
  ensureFullGitHistory,
  SITEMAP_GIT_DATES_PATH,
} from "../lib/sitemap-git.mjs";

ensureFullGitHistory();
const dates = collectSitemapGitDates();
writeFileSync(SITEMAP_GIT_DATES_PATH, `${JSON.stringify(dates, null, 2)}\n`);
if (!Object.keys(dates).length) {
  console.warn(
    "No git history found for sitemap lastmod; pages will fall back to SITE_DATE_MODIFIED.",
  );
} else {
  console.log(
    `Wrote ${Object.keys(dates).length} sitemap lastmod dates to lib/sitemap-git-dates.json`,
  );
}
