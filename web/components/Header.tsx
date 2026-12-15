"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="hd">
      <div className="hd-in">
        <Link href="/" className="logo" onClick={close}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2" aria-hidden="true">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          KOLD
        </Link>
        <div className="hd-right">
          <Link className="btn p dl" href="/poster">Launch app</Link>
          <button className="mn-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <i /><i /><i />
          </button>
          {open && (
            <div className="glass pn">
              <Link href="/#how" onClick={close}>How it works</Link>
              <Link href="/#why" onClick={close}>Why Kold</Link>
              <Link href="/poster" onClick={close}>For posters</Link>
              <Link href="/builder" onClick={close}>For builders</Link>
              <Link href="/app" onClick={close}>Board</Link>
              <a href="https://github.com/zoelaenski/kold" target="_blank" rel="noreferrer">GitHub</a>
              <Link className="ml" href="/poster" onClick={close} style={{ color: "#7DD3FC" }}>Launch app</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
