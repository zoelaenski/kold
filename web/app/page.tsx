import Link from "next/link";
import Header from "@/components/Header";
import Waves from "@/components/Waves";

const STEPS = [
  { t: "1. Lock", d: "A poster describes the task and locks the reward in escrow on-chain." },
  { t: "2. Submit", d: "Builders submit a link to their finished work." },
  { t: "3. Release", d: "The poster approves and the reward is paid out instantly." },
];

const WHY = [
  { t: "For posters", d: "Your reward never leaves escrow until you approve. Cancel before approval for a full refund." },
  { t: "For builders", d: "The reward is locked before you start, so you know it is real." },
];

export default function Landing() {
  return (
    <div className="page">
      <Waves />
      <Header />
      <div className="wrap">
        <section className="hero">
          <span className="chip r">Escrow on Gno.land</span>
          <h1 className="h1 r">
            Bounties that stay <span className="ice">kold</span> until the work is done.
          </h1>
          <div className="hg">
            <div className="r2">
              <p className="lead">
                Lock the reward on-chain. Builders submit their work. Approve it and the payment releases in the same transaction.
              </p>
              <Link className="btn p" href="/poster">I am posting a bounty</Link>{" "}<Link className="btn s" href="/builder">I am a builder</Link>{" "}
              <a className="btn s" href="https://github.com/zoelaenski/kold" target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
            <div className="glass demo r3">
              <div className="spread">
                <span className="mute">Bounty #1</span>
                <span className="chip">Released</span>
              </div>
              <h3>My first bounty</h3>
              <p className="mute" style={{ margin: "0 0 20px" }}>Reward locked: 1 GNOT</p>
              <div className="chips">
                <span className="chip ch">Open</span>
                <span className="chip ch" style={{ animationDelay: "1.2s" }}>Work submitted</span>
                <span className="chip ch" style={{ animationDelay: "2.4s" }}>Paid</span>
              </div>
            </div>
          </div>
        </section>

        <section id="how" className="sec">
          <h2 className="sc">How Kold works</h2>
          <div className="g3">
            {STEPS.map((s) => (
              <div className="glass tile sc" key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="why" className="sec">
          <h2 className="sc">Why Kold</h2>
          <div className="g2">
            {WHY.map((s) => (
              <div className="glass tile sc" key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="foot">Kold. Built on Gno.land.</footer>
      </div>
    </div>
  );
}
