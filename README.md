# VoiceGuard

A click-through demo of an idea for stopping scam payments: pause a risky transfer, make both
people check it, and show who is really being paid before any money moves.

**Try it:** [aayush1259.github.io/VoiceGuard](https://aayush1259.github.io/VoiceGuard/)

I took part in HuskyHacks 2026 with a team, and I built this prototype.

> **Student prototype from HuskyHacks 2026.** It is not a Sound Credit Union product and is not
> endorsed by them. All people, accounts and payments are made up. The legal notes are design
> goals, not a compliance review.

## The problem

In many payment scams, the real account holder makes the transfer, because someone on the phone
is telling them what to do. Passwords, codes and Face ID all pass, since it really is them.
VoiceGuard looks at that moment, between pressing Send and the money leaving.

## What the demo shows

1. **Hold:** the transfer is paused before any money leaves.
2. **Three spoken words:** the sender is asked to say three words, to break the pressure of the call.
3. **Sound check:** the idea of using a high-pitched tone to show that the phone is really in the room.
4. **Who is being paid:** the real name behind the account is shown, and the sender can cancel or approve.

The recipient can check later, so both people do not need to be online together. Someone who
cannot speak can tap words instead.

There are five made-up members in the demo, each with a different situation. Pick one and press Send.

## What is real and what is acted out

| Part | In this demo |
| --- | --- |
| Screens and steps | Work in the browser |
| Risk check | Real, but simple. Points in `src/logic/risk.js` decide whether a transfer is sent, held or passed to the bank, and the reasons are shown. The warning signs of each member are set by hand, and the points are a guess, not learned from real scams |
| Spoken words | Acted out. The microphone is never used, and the three words are always the same |
| High-pitched tone and distance check | Acted out. No sound is played or measured |
| Face ID, notifications, signed receipts | Pictures and text only |
| Bank connection | None. No money moves and nothing is sent to a server |

It has not been tested with real people, real payments or real scams, so it makes no claim about
how many scams it would stop.

## Run it locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/Aayush1259/VoiceGuard.git
cd VoiceGuard
npm install
npm run dev        # http://localhost:5173
npm run build      # finished site in dist/
npm test           # risk points and every story
```

Built with React, Vite, Tailwind CSS and Zustand.

## Design documents

These describe the full idea, including parts that are not built:
[product](PRD.md) · [technical](TRD.md) · [architecture](ARCHITECTURE.md) · [security](SECURITY.md)

## Licence

See [LICENSE](LICENSE). "Sound Credit Union" belongs to its owner and is used only to describe
the hackathon challenge.
