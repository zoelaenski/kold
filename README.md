# KOLD

**Kold keeps every bounty safe until the work is approved.**

Kold is a trustless bounty board on Gno.land. Anyone can post a task and lock the reward on-chain. Builders submit their work, and the poster approves it to release the payment. If the work is not approved, the poster cancels and the locked reward returns to them.

The name is short for "Keep Locked" / "Keep on Hold": the funds stay cold until the work is done.

## How it works

1. **Post:** a poster creates a bounty and sends the reward with the call. The reward is locked inside the Kold realm.
2. **Submit:** builders submit a link to their finished work.
3. **Approve:** the poster approves one submission and the reward is paid to that builder in the same transaction.
4. **Reject / cancel:** the poster can reject a submission, or cancel the bounty and get the locked reward back.

Every bounty renders as a live page in gnoweb.

## What is in this repo

- `escrow/` is a reusable Gno **package** (`gno.land/p/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/escrow`). It is a small state machine (Open, Assigned, Released, Refunded) that enforces who can do what. It never moves coins itself, so any other Gno project can import it to add safe payments.
- `board/` is the **realm** (`gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold`). It imports the escrow package, holds the bounties, sends the coins, and renders the pages.

## Live deployment (Gno.land Onyx testnet)

- Chain ID: `onyx-1`
- RPC: `https://rpc.onyx.testnets.gno.land:443`
- Package: `gno.land/p/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/escrow`
- Realm: `gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold`

## Try it

Read the board:

    gnokey query vm/qrender -data "gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold:" -remote https://rpc.onyx.testnets.gno.land:443

Post a bounty (locks 1 GNOT):

    gnokey maketx call -pkgpath gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold -func PostBounty -args "Title" -args "Description" -send 1000000ugnot -gas-fee 1000000ugnot -gas-wanted 10000000 -broadcast -chainid onyx-1 -remote https://rpc.onyx.testnets.gno.land:443 YOUR_KEY

Submit work as a builder:

    gnokey maketx call -pkgpath gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold -func SubmitWork -args "1" -args "https://link-to-your-work" -gas-fee 1000000ugnot -gas-wanted 10000000 -broadcast -chainid onyx-1 -remote https://rpc.onyx.testnets.gno.land:443 BUILDER_KEY

Approve a submission and release the reward (poster only):

    gnokey maketx call -pkgpath gno.land/r/g142gm6rv8aeajxmhdl9tmyujgz9algcxphhy7q0/kold -func Approve -args "1" -args "0" -gas-fee 1000000ugnot -gas-wanted 10000000 -broadcast -chainid onyx-1 -remote https://rpc.onyx.testnets.gno.land:443 YOUR_KEY

Other calls: `RejectSubmission(id, index)` and `Cancel(id)`, both poster only.

## Run the tests

    cd escrow
    gno test ./... -v

The tests cover the happy path, poster-only permissions, no payout before approval, no double payout, and refunds.

## Roadmap

- Separate dashboards for posters and builders
- Community quests with points and GRC721 badges, built on the same escrow package

Built for the Gnome Tavern hackathon on Gno.land.

## Front end (Next.js)

The `web/` folder is a Next.js app with a Frost Glass design. It reads bounties from the chain and signs transactions with the Adena wallet.

- `/` is the landing page
- `/app` is the bounty board: connect a wallet, post a bounty, submit work, approve or reject a submission, or cancel and refund

Run it locally:

    cd web
    npm install
    npm run dev

Then open http://localhost:3000. Install the Adena wallet, switch it to the Onyx testnet (RPC `https://rpc.onyx.testnets.gno.land`, chain ID `onyx-1`), and fund it from https://faucet.gno.land.

Reads go through the realm's `Render` function over the node's RPC. Writes (`PostBounty`, `SubmitWork`, `Approve`, `RejectSubmission`, `Cancel`) are signed by Adena.
