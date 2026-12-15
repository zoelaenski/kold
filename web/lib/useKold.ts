"use client";

import { useCallback, useEffect, useState } from "react";
import { Bounty, connect, errText, loadBounties } from "@/lib/kold";

export function short(addr: string) {
  return addr.length > 14 ? addr.slice(0, 8) + "..." + addr.slice(-5) : addr;
}

export function useKold() {
  const [account, setAccount] = useState("");
  const [bounties, setBounties] = useState<Bounty[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setBounties(await loadBounties());
    } catch (e) {
      setMessage(errText(e));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function onConnect() {
    try {
      setAccount(await connect());
      setMessage("");
    } catch (e) {
      setMessage(errText(e));
    }
  }

  async function run(label: string, fn: () => Promise<unknown>) {
    setBusy(true);
    setMessage(label + "...");
    try {
      await fn();
      setMessage(label + " done.");
      await refresh();
    } catch (e) {
      setMessage(errText(e));
    }
    setBusy(false);
  }

  return { account, bounties, loading, message, setMessage, busy, onConnect, run };
}
