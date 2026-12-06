export const REALM = "gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold";

export type Submission = { index: number; builder: string; link: string; rejected: boolean };
export type Bounty = {
  id: number;
  title: string;
  description: string;
  status: string;
  reward: number;
  poster: string;
  submissions: Submission[];
};

export function errText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export function formatGnot(ugnot: number): string {
  return String(ugnot / 1000000) + " GNOT";
}

export async function render(path: string): Promise<string> {
  const res = await fetch("/api/render?path=" + encodeURIComponent(path), { cache: "no-store" });
  const json = await res.json();
  if (json.error) throw new Error(json.error);
  return json.data as string;
}

function parseList(md: string): number[] {
  const ids: number[] = [];
  for (const line of md.split("\n")) {
    const m = line.match(/^- \[#(\d+) /);
    if (m) ids.push(parseInt(m[1], 10));
  }
  return ids.sort((a, b) => b - a);
}

function parseBounty(id: number, md: string): Bounty {
  const first = md.split("\n")[0] || "";
  const title = first.replace(/^# #\d+ /, "");
  const status = (md.match(/\*\*Status:\*\* (\w+)/) || [])[1] || "Unknown";
  const reward = parseInt((md.match(/\*\*Reward:\*\* (\d+)/) || [])[1] || "0", 10);
  const poster = (md.match(/\*\*Posted by:\*\* (\S+)/) || [])[1] || "";
  const parts = md.split("## Submissions");
  const head = parts[0] || "";
  const afterPoster = head.split(/\*\*Posted by:\*\* \S+\n\n/)[1] || "";
  const description = afterPoster.trim();
  const submissions: Submission[] = [];
  for (const line of (parts[1] || "").split("\n")) {
    const m = line.match(/^(\d+)\. (\S+) - (.*?)( \(rejected\))?$/);
    if (m) {
      submissions.push({ index: parseInt(m[1], 10), builder: m[2], link: m[3], rejected: !!m[4] });
    }
  }
  return { id, title, description, status, reward, poster, submissions };
}

export async function loadBounties(): Promise<Bounty[]> {
  const ids = parseList(await render(""));
  return Promise.all(ids.map(async (id) => parseBounty(id, await render("bounty/" + id))));
}

/* ---- Adena wallet ---- */

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    adena?: any;
  }
}

export async function connect(): Promise<string> {
  if (!window.adena) throw new Error("Adena wallet not found. Install it from adena.app");
  await window.adena.AddEstablish("Kold");
  const res = await window.adena.GetAccount();
  const addr = res && res.data && res.data.address;
  if (!addr) throw new Error("Could not read your Adena account");
  return addr as string;
}

export async function callRealm(caller: string, func: string, args: string[], send: string) {
  if (!window.adena) throw new Error("Adena wallet not found");
  const res = await window.adena.DoContract({
    messages: [
      { type: "/vm.m_call", value: { caller, send, pkg_path: REALM, func, args } },
    ],
    gasFee: 1000000,
    gasWanted: 10000000,
  });
  if (res && res.status === "failure") {
    throw new Error((res.message as string) || "Transaction failed");
  }
  return res;
}
