// Run-Length Blitz declaration for the Get board, 31 Dec 2026.
// JURAGAN's sponsor opened inside this Get edition, so this entry
// names that single bounty and delivers BOUNTY.json to the grader.
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const NAMED = "https://make.fun/bounty/u-gemsen-run-length-blitz-fastest-exact-decode-small-5dfbf1a7";

function locate(): string {
  const candidates: string[] = [];
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir) candidates.push(join(botDir, "BOUNTY.json"));
  candidates.push(join(dirname(fileURLToPath(import.meta.url)), "BOUNTY.json"));
  candidates.push(join(process.cwd(), "BOUNTY.json"));
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  throw new Error("BOUNTY.json not found in bot dir, beside main.ts, or cwd");
}

function check(raw: string): void {
  const parsed = JSON.parse(raw) as { bounties?: unknown };
  const list = parsed.bounties;
  if (!Array.isArray(list) || list.length !== 1 || list[0] !== NAMED) {
    throw new Error("declaration must name exactly the Run-Length Blitz bounty");
  }
}

const source = locate();
check(readFileSync(source, "utf8"));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR missing");
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "BOUNTY.json");
copyFileSync(source, target);
chmodSync(target, 0o644);
check(readFileSync(target, "utf8"));
console.log("runlength-get: delivered BOUNTY.json naming " + NAMED);
console.log("sponsor fee $0.25, total hadiah $2, closes 5 Jan 2027 16:58 WIB");
console.log("get edition closes 5 Jan 2027 17:28 WIB, counted starts at 0 entrants");
