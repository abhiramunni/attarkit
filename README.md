# AttarKit — Blend, Dilute & Keep Your Scents Honest

One warm apothecary ledger for attar and perfume: balance a blend by drops, turn a strength percentage into exact millilitres, track every bottle on the shelf, and know when a maceration is ready to wear.

**Live:** https://abhiramunni.github.io/attarkit/

## What it does
- **Blend bench** — pick top, heart and base notes, step the drops, and watch the scent pyramid change shape. A plain-words verdict tells you if the blend is balanced, too bright, too heavy or missing its middle. Scale the recipe to any millilitres of oil, save blends, copy the recipe.
- **Dilution** — bottle size plus strength (Cologne 3%, EDT 8%, EDP 15%, Parfum 22%, Extrait 30%, or your own) split into fragrance oil and carrier, in ml and drops.
- **Wear maths** — at about 0.1 ml a spray, how many days a bottle lasts at your sprays-per-day.
- **The shelf** — every bottle with family, kind, ml left, price paid, cost per ml, age since opening, and a use-first warning past 30 months open. Family filters, add/remove, copyable summary, remove-samples that keeps your own bottles.
- **Maceration** — mixed-on date plus lead family (citrus 7, floral 14, woody 28, oud 42 days) gives a ready date, days of quiet left and a rested percentage.
- **Layering pairs and six plain-words guides** — attar vs spray, what EDT means, why scents turn, pulse points, testing, cost per wear.

## The maths
- Layer share = layer drops / total drops. Balanced guide: top 15–35%, heart 38–55%, base 20–40%.
- Scaled ml = layer share x target ml. Twenty drops make about 1 ml.
- Oil ml = bottle ml x strength / 100; carrier is the rest.
- Days a bottle lasts = bottle ml / (sprays a day x 0.1 ml).
- Cost per ml = price paid / bottle size.

Worked example: 6 drops bergamot, 10 rose, 8 oud is 24 drops at 25/42/33 — balanced, and 1.2 ml of oil. A 30 ml EDP at 15% needs 4.5 ml oil and 25.5 ml carrier. A 50 ml bottle at 4 sprays a day lasts 125 days.

## Tech
One self-contained `index.html` (plus two photos), no backend, no signup. State lives in `localStorage` (`attarkit_v1`) on your device only. Cinematic drop intro with tap-to-skip (quick on return visits) and a 3-step coach. Warm editorial palette — ivory paper, espresso ink, bronze, amber and terracotta — with Fraunces + Inter, Ken Burns photography, and an apothecary-rail layout.

## QA
49/49 headless jsdom assertions (`qa-test.js`), `node --check` clean, zero uncaught JS errors, no pictographic emoji. Seed totals, blend shares, dilution, wear days and maceration figures hand-verified.

## Licence
MIT — see `LICENSE`.
