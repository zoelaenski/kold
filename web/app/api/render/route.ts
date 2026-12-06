import { NextRequest, NextResponse } from "next/server";

const RPC = "https://rpc.onyx.testnets.gno.land:443";
const REALM = "gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold";


export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path") ?? "";
  const data = Buffer.from(REALM + ":" + path).toString("base64");
  try {
    const res = await fetch(RPC, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "abci_query",
        params: { path: "vm/qrender", data },
      }),
      cache: "no-store",
    });
    const json = await res.json();
    const r = json && json.result && json.result.response;
    const base = r && (r.ResponseBase || r);
    if (!base || base.Error) {
      return NextResponse.json({ error: "The chain query failed" }, { status: 502 });
    }
    const text = Buffer.from(base.Data || "", "base64").toString("utf-8");
    return NextResponse.json({ data: text });
  } catch {
    return NextResponse.json({ error: "Could not reach the testnet RPC" }, { status: 502 });
  }
}
