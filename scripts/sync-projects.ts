/**
 * Adds the built-in projects (src/config/Projects.tsx) that MongoDB is missing
 * and refreshes the ones it already has, matched by exact title.
 *
 * Non-destructive: nothing is deleted, and projects that are not in
 * src/config are left exactly as they are. Dry run by default.
 *
 * Why: once /admin has touched projects, MongoDB is authoritative and the
 * public site ignores src/config, so new config projects never appear.
 *
 *   npm run sync:projects            # preview only
 *   npm run sync:projects -- --apply # write to MongoDB
 *
 * Needs MONGODB_URI (read from .env.local).
 */
import { syncConfigProjects } from "@/lib/content";
import mongoose from "mongoose";

const apply = process.argv.includes("--apply");

async function main() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is not set. Put it in .env.local. Aborting.");
    process.exit(1);
  }

  const result = await syncConfigProjects({ dryRun: !apply });
  console.log(apply ? "APPLIED" : "DRY RUN (nothing written, use --apply)");
  console.log(`\nCreate (${result.created.length}):`);
  result.created.forEach((t) => console.log(`  + ${t}`));
  console.log(`\nUpdate (${result.updated.length}):`);
  result.updated.forEach((u) =>
    console.log(`  ~ ${u.title}  [${u.fields.join(", ")}]`),
  );
  console.log(`\nAlready current (${result.unchanged.length}):`);
  result.unchanged.forEach((t) => console.log(`  = ${t}`));
  console.log(
    `\nNot in src/config, left untouched (${result.untouched.length}):`,
  );
  result.untouched.forEach((t) => console.log(`  ? ${t}`));
  if (!apply) console.log("\nRe-run with --apply to write these changes.");
}

main()
  .catch((err) => {
    console.error("Sync failed:", err);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
