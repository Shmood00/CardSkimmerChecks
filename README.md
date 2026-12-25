# Card skimmer list

A plain-text list of web addresses and code linked to the December 2026 card-skimming attacks (QuickFetch, PartyLine and PaperCut). An iPhone Shortcut reads `skimmer-list.txt` each time it checks a page.

## Before you use it

- A match is a strong warning. No match does not prove a page is safe.
- The list names attacker addresses only, not the stores that were attacked.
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

In `skimmer-list.txt`, separate code pieces with a plain `|`.

## Adding entries

1. Only add entries from a published security report, and name the report in the commit message.
2. Don't add shared services such as `workers.dev` or `amazonaws.com`. Add the exact subdomain instead.
3. Change the `updated` date.

## Sources

Compiled from public research, including [Sansec](https://sansec.io/research/quickfetch-supply-chain-attacks), Guardio Labs, Report URI, Reflectiz and [The Hacker News](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html).

## Mistakes

If something is listed in error, open an issue with the entry and the reason.
