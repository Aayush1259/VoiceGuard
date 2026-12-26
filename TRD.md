# VoiceGuard: technical design

Updated December 26, 2026. The goals are in [PRD.md](PRD.md).

## What is built

One web page made with React and Vite. It has no server, no account, no database and no connection to a bank, so nothing a visitor does leaves the browser.

```text
src/data/personas.js   the five made-up people and their warning signs
src/data/signals.js    each warning sign, its points and its reason in plain words
src/logic/risk.js      adds the points and picks one of three results
src/store/             where each story is now
src/components/        the two phones and the pages
```

## How a payment is judged

Each warning sign adds points. Under 30 points the payment is sent. From 30 it is held. From 60 it goes to the bank.

| Person | Points | Result |
|---|---|---|
| Grace | 0 | Sent |
| Sarah | 35 | Held |
| Eleanor | 43 | Held |
| Marcus | 50 | Held |
| David | 80 | Bank review |

`src/logic/risk.test.js` checks every row.

## Decisions and why

| Decision | Why | What it costs |
|---|---|---|
| Points and rules, not a trained model | There is no scam data to learn from, and every result can be explained | The points are a guess |
| Bank review from 60 points cannot be skipped by the member | In an account takeover the person pressing buttons may be the thief | A real member may have to wait |
| Sound and microphone parts are acted out | They could not be tested in a hackathon | The demo cannot show that they would work |
| Only this site's own scripts may run | Text or code from elsewhere cannot run on the page | New outside scripts must be allowed by name |
| No server, Redis or webhooks | Nothing needs them | |

## If it became a real product

These are ideas, not built parts: a webhook from the bank when a payment starts, a signed record of each decision, and recipient names checked by the bank. Sound would be checked on the phone and never stored. A voice is personal data, so a lawyer must read the plan first.

## Security

The demo has no secrets and no user data. If you find a problem, open an issue on [GitHub](https://github.com/Aayush1259/VoiceGuard/issues). Please do not contact Sound Credit Union about it.

## Run the checks

```bash
npm test
npm run build
```
