# Black Friday Finder — 32 real deals, checked 28 Nov 2026

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/DullVentura/make-fun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/DullVentura/make-fun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday / Cyber Monday deal finder with **32 real deals, checked on 28 Nov 2026** —
every price read at the store or in a deals source naming the store. Each deal shows the
product, store, sale price, usual price, discount, a link to the store, when the price was
checked, and an honest verdict (NEW LOW / STRONG DEAL / GOOD DEAL / ROUTINE SALE).

Search and filters (category, store, minimum discount) work, deals sort by biggest
discount or biggest saving, and one product — AirPods Pro 3 — is compared across four
stores. Static files only, no framework, no network requests. See the
[Black Friday deal finder bounty on make.fun](https://make.fun/bounty/black-friday-deal-finder-01).

## Run it

```sh
node serve.ts   # http://localhost:8080
```

## How deals were checked

See `research-deals-verified.md` in the entry folder (not shipped): each deal lists its
source (The Shortcut, TechSpot, CNN Underscored, Business Insider, and others) and the
check date. Store links open the store's own search for the exact product.
