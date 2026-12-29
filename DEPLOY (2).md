# DEPLOY.md — what is live right now

**The live site is deployed by direct upload to Cloudflare Pages, not built from this repository.**
`site.config.js` in this repo still carries the old prices. Until someone updates it and redeploys,
**this file is the truth, not `site.config.js`.** Do not rebuild and deploy from the config before it matches.

## Prices live on the site (checked 29 Dec 2026, both languages)

| Package | English page | Arabic page |
|---|---|---|
| One page | 120 USD | ١٢٠ دولار |
| Full site | 500 USD | ٥٠٠ دولار |
| Online store | 450 USD | ٤٥٠ دولار |
| Complete platform | 1,200 USD | ١٢٠٠ دولار |
| Clinic booking system | 700 USD | ٧٠٠ دولار |
| Booking system | 700 USD | ٧٠٠ دولار |
| Follow-up desk | 700 USD | ٧٠٠ دولار |
| Invoice reader | 700 USD | ٧٠٠ دولار |
| Stock and orders | 700 USD | ٧٠٠ دولار |
| AI automation | from 1,500 USD | يبدأ من ١٥٠٠ دولار |
| Code review and a bug report | 150 USD | ١٥٠ دولار |
| Optional monthly care | 80 USD (500 EGP in Egypt) | ٨٠ دولار (٥٠٠ ج.م في مصر) |

Eleven packages, identical figures in both languages. The monthly care line sits inside the packages
intro paragraph.

Live pages: `/` (Arabic) and `/en/`.

## What to do to make the repo the truth again

1. Put these numbers into `site.config.js` (`brand`, `packages`, `packagesLead`).
2. Delete the stray upload accidents if they are present: `site.config (2).js`, `site.config (4).js`.
3. Rebuild and deploy, then delete this file.
