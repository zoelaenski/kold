"use client";

import { useCallback, useEffect, useState } from "react";
import Header from "@/components/Header";
import Waves from "@/components/Waves";
import { Bounty, callRealm, connect, errText, formatGnot, loadBounties } from "@/lib/kold";

const TABS = ["All", "Open", "Released", "Refunded"];

function short(addr: string) {
  return addr.length > 14 ? addr.slice(0, 8) + "..." + addr.slice(-5) : addr;
}

export default function Board() {
  const [account, setAccount] = useState("");
  const [bounties, setBounties] = useState<Bounty[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reward, setReward] = useState("1");
  const [links, setLinks] = useState<Record<number, string>>({});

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

  async function onConnect() {
    try {
      setAccount(await connect());
      setMessage("");
    } catch (e) {
      setMessage(errText(e));
    }
  }

  function postBounty() {
    const amount = Math.round(parseFloat(reward) * 1000000);
    if (!title.trim() || !(amount > 0)) {
      setMessage("Enter a title and a reward above 0.");
      return;
    }
    run("Posting bounty", async () => {
      await callRealm(account, "PostBounty", [title.trim(), description.trim()], amount + "ugnot");
      setTitle("");
      setDescription("");
      setShowForm(false);
    });
  }

  const shown = bounties.filter((b) => tab === "All" || b.status === tab);

  return (
    <div className="page">
      <Waves />
      <div className="wrap">
        <Header />
        <section className="sec">
          <div className="row">
            <h1 className="r">Bounty board</h1>
            <div className="row-r r2">
              {account ? (
                <span className="chip">{short(account)}</span>
              ) : (
                <button className="btn s" onClick={onConnect}>Connect wallet</button>
              )}
              <button className="btn p" disabled={!account || busy} onClick={() => setShowForm(!showForm)}>
                Post a bounty
              </button>
            </div>
          </div>

          {message && <p className="note">{message}</p>}

          {showForm && (
            <div className="glass form">
              <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <textarea placeholder="Describe the task" value={description} onChange={(e) => setDescription(e.target.value)} />
              <label className="mute">
                Reward (GNOT)
                <input value={reward} onChange={(e) => setReward(e.target.value)} />
              </label>
              <button className="btn p" disabled={busy} onClick={postBounty}>Lock reward and post</button>
            </div>
          )}

          <div className="tabs">
            {TABS.map((t) => (
              <button key={t} className={"tab" + (tab === t ? " on" : "")} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>

          {loading && <p className="mute">Loading from the chain...</p>}
          {!loading && shown.length === 0 && <p className="mute">No bounties here yet.</p>}

          <div className="g3">
            {shown.map((b) => {
              const isPoster = !!account && account === b.poster;
              const open = b.status === "Open";
              return (
                <article className="glass card sc" key={b.id}>
                  <div className="spread">
                    <span className="mute">#{b.id}</span>
                    <span className="chip">{b.status}</span>
                  </div>
                  <h3>{b.title}</h3>
                  {b.description && <p className="mute" style={{ margin: "0 0 12px" }}>{b.description}</p>}
                  <p className="reward" style={{ margin: "0 0 4px" }}>{formatGnot(b.reward)}</p>
                  <p className="mute" style={{ margin: "0 0 12px", fontSize: 14 }}>Posted by {short(b.poster)}</p>

                  {b.submissions.map((s) => (
                    <div className="sub" key={s.index}>
                      <span>
                        {short(s.builder)} -{" "}
                        {s.link.startsWith("http") ? (
                          <a href={s.link} target="_blank" rel="noreferrer">{s.link}</a>
                        ) : (
                          s.link
                        )}
                        {s.rejected ? " (rejected)" : ""}
                      </span>
                      {isPoster && open && !s.rejected && (
                        <span>
                          <button className="btn p" disabled={busy} onClick={() => run("Approving", () => callRealm(account, "Approve", [String(b.id), String(s.index)], ""))}>
                            Approve and pay
                          </button>
                          <button className="btn s" disabled={busy} onClick={() => run("Rejecting", () => callRealm(account, "RejectSubmission", [String(b.id), String(s.index)], ""))}>
                            Reject
                          </button>
                        </span>
                      )}
                    </div>
                  ))}

                  {open && account && !isPoster && (
                    <div className="subm">
                      <input placeholder="Link to your work" value={links[b.id] || ""} onChange={(e) => setLinks({ ...links, [b.id]: e.target.value })} />
                      <button className="btn p" disabled={busy || !(links[b.id] || "").trim()} onClick={() => run("Submitting work", () => callRealm(account, "SubmitWork", [String(b.id), (links[b.id] || "").trim()], ""))}>
                        Submit work
                      </button>
                    </div>
                  )}

                  {open && isPoster && (
                    <button className="btn s" disabled={busy} onClick={() => run("Cancelling", () => callRealm(account, "Cancel", [String(b.id)], ""))}>
                      Cancel and refund
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <footer className="foot">Kold. Built on Gno.land.</footer>
      </div>
    </div>
  );
}
