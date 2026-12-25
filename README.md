# Card skimmer list

A plain-text list of web addresses and code linked to card-skimming attacks seen in 2026, including QuickFetch, PartyLine and PaperCut. Two iPhone tools read `skimmer-list.txt`: a Shortcut and the Skimmer Guard script (`skimmer-guard.user.js`).

## Before you use it

- A match is a strong warning. No match does not prove a page is safe.
- `domain`, `ip`, `path` and `code` lines trigger **STOP**. `watch` lines are less certain and only trigger **CAUTION**.
- The list is meant to name attacker addresses only. If a store that was attacked appears by mistake, please report it.
- Don't open any address on the list.

## Format

One entry per line. Lines starting with `#` are notes.

| Line | Meaning |
|---|---|
| `updated 2026-12-24` | Date of the last change |
| `domain bad-example.com` | Attacker domain, including its subdomains |
| `ip 192.0.2.1` | Attacker server |
| `path cdn.example.com/gh/account/` | Attacker account on a shared host |
| `code Name: piece one \| piece two` | Skimmer code. Every piece must appear in the same file |
| `watch maybe-bad.example` | Less certain address. Shows a caution without locking the page |

In `skimmer-list.txt`, separate code pieces with a plain `|`.

## Adding entries

1. Only add entries from a published security report, and name the report in the commit message.
2. Don't add shared services such as `workers.dev` or `amazonaws.com`. Add the exact subdomain instead.
3. Change the `updated` date.

## Sources

- Sansec: [QuickFetch](https://sansec.io/research/quickfetch-supply-chain-attacks), [RenCommerce](https://sansec.io/research/rencommerce-webrtc-skimmer), [Convertr](https://sansec.io/research/convertr-plausible-supply-chain-attack), [deepveindrilling](https://sansec.io/research/magento-cms-block-loader-deepveindrilling), [Shopify apps](https://sansec.io/research/shopify-app-supply-chain-attack), [Stripe API](https://sansec.io/research/stripe-api-skimmer-infrastructure), [GorgonAgora](https://sansec.io/research/gorgonagora-fake-storefront-skimming-network), [SVG skimmer](https://sansec.io/research/svg-onload-magecart-skimmer), [WebRTC skimmer](https://sansec.io/research/webrtc-skimmer), [PrestaShop retailer](https://sansec.io/research/global-retailer-prestashop-hacked)
- [Guardio Labs](https://guard.io/labs/partyline---the-card-skimming-crew-behind-papercut-on-300-payment-pages), Report URI, Reflectiz and [The Hacker News](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html)
- [Confiant](https://blog.confiant.com/p/skimming-on-the-blockchain-a-magecart), [ThreatMon](https://threatmon.io/contractskim-a-blockchain-based-magecart-skimmer-campaign-and-cpp-analysis/), [Silent Push](https://www.silentpush.com/blog/magecart/) and [CloudSEK](https://www.cloudsek.com/blog/woocommerce-payment-skimmer-card-data-theft-checkout-backdoor)
- [ThreatFox by abuse.ch](https://threatfox.abuse.ch/browse/malware/js.magecart/)
- [Maltrail Trails](https://github.com/stamparm/trails), MIT-licensed version only. See `THIRD-PARTY-NOTICES.md`.

## Mistakes

If something is listed in error, open an issue with the entry and the reason.
