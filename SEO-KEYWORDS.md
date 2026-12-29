# SEO Keyword Map

Researched via live web search (Dec 2026) against real listing portals (Squareyards, Housing.com,
RealEstateIndia, Nestoria) and local Navi Mumbai real-estate guides (ilovenavimumbai.com) — not
fabricated. No search-volume/difficulty numbers are stated below unless a source actually gave one
(none did; portals showed listing counts, not search volume) — keywords are ranked by evident
commercial/informational intent strength instead, as the brief requires.

Business: independent plot/land advisory, Navi Mumbai (nodes: Ulwe, Kharghar, Panvel, Taloja,
Dronagiri), document-first/no-pressure positioning, founder Rohit Kumawat. Audience: Indian
home-buyers/investors (domestic + NRI), general audience, not corporate/institutional.

## Primary keywords (commercial intent — map to Home)

| Keyword | Intent | Page |
|---|---|---|
| plots in Navi Mumbai | Commercial | `/` |
| land for sale Navi Mumbai | Commercial | `/` |
| NA plots Navi Mumbai | Commercial | `/` |
| residential plots Panvel | Commercial | `/` or `/services` |
| MahaRERA approved plots Navi Mumbai | Commercial (trust-qualified) | `/` |

Home's existing title ("Plots in Navi Mumbai — Honest Property Guidance") and H1 ("Own genuine,
dispute-free land in Navi Mumbai") already target this cluster well — no change recommended.

## Node-specific long-tail (map to `/why-navi-mumbai` + relevant `/properties/[slug]` pages)

| Keyword | Intent | Page |
|---|---|---|
| plots near Atal Setu Ulwe | Commercial | `/why-navi-mumbai`, Ulwe-area property pages |
| land near Navi Mumbai airport Panvel | Commercial | `/why-navi-mumbai` |
| Kharghar corporate park plots | Commercial | `/why-navi-mumbai` |
| plots near Kharghar metro | Commercial | `/why-navi-mumbai` |
| Taloja plotted township | Commercial | relevant property page(s) |
| Dronagiri leasehold plots | Commercial (and see risk note below — real buyer concern) | relevant property page(s) |
| gated community plots Khalapur Mumbai-Pune highway | Commercial | property pages near that corridor (Riyasat Montera/Royalcrest) |

`/why-navi-mumbai` already covers Atal Setu, NMIA, Metro and Kharghar Corporate Park — strong
existing match, no gap.

## Trust/verification long-tail (map to `/services` and `/about`)

| Keyword | Intent | Page |
|---|---|---|
| MahaRERA registered projects Navi Mumbai | Informational → Commercial | `/services` |
| documents to verify before buying a plot | Informational | `/services` (bullets already cover 7/12, title, NA, MahaRERA) |
| 7/12 extract verification plot | Informational | `/services`, candidate blog topic |
| NA permission meaning Navi Mumbai | Informational | candidate blog topic (not yet written) |
| independent plot advisor Navi Mumbai (not a broker) | Navigational/trust | `/about` |

`/services`' existing bullets ("Documents before site visits", "Plain-language honesty") already
target the document-verification intent directly — strong existing match.

## Question-style keywords (map to blog — currently unwritten; `/blog` exists but has zero posts)

Real buyer questions this search surfaced, each a legitimate, non-fabricated blog topic:

| Question | Intent | Suggested post |
|---|---|---|
| Is a 7/12 extract proof of ownership? | Informational | "7/12 Extract vs Title Deed: What Actually Proves Plot Ownership" |
| What documents should I check before paying token money for a plot? | Informational | "Plot Purchase Checklist: 8A Extract, Mutation (Ferfar), Encumbrance Certificate, and NA Permission" |
| What does NAINA/CIDCO approval actually mean for my plot? | Informational | "NAINA, CIDCO and ZCS — What These Approvals Do (and Don't) Cover" |
| Is leasehold land in Ulwe/Dronagiri risky? | Informational | "Leasehold vs Freehold Plots in Navi Mumbai: What Buyers Should Know" |
| Is Navi Mumbai land a safe investment right now? | Informational → Commercial | "Is Land Investment in Navi Mumbai Safe in 2026? A Document-First View" |

These map to `/blog` (currently empty per AUDIT.md LOW-1 — a genuine content gap, not a code
issue). Writing even 2-3 of these would meaningfully extend the site's informational-intent
coverage; I have not written them myself (out of scope — would be inventing content).

## What NOT to chase

- Generic high-competition terms ("buy land India", "real estate Mumbai") — too broad for a single
  independent advisor to realistically rank for; the node-specific + document-verification angle
  above is this brand's actual competitive opening, per its own positioning.
- Anything implying guaranteed returns/"best investment" framing — conflicts with the site's
  existing honest/no-pressure brand voice and the real legal nuance the search results surfaced
  (leasehold risk, NAINA approval gaps) — don't paper over that with marketing language.

---

# Off-page tasks (the user must do these themselves)

1. **Google Search Console** — verify ownership of the production domain (once the
   plotinnavimumbai.com alias is fixed — see AUDIT.md CRIT-2) and submit `/sitemap.xml`. Re-submit
   after any future domain change.
2. **Google Business Profile** — a real physical office address exists (`2nd Floor, Centre Point,
   S.No. 34-A, Kolkhe, Mumbai-Pune Highway, Phalaspe Phata, Panvel, Raigad 410221` — from
   `src/lib/seo.ts`). Claim/verify a GBP listing for this address under the business name; this is
   one of the highest-leverage local-SEO actions available for a single-location advisory and
   can't be done from code.
3. **Bing Webmaster Tools** — verify and submit the same sitemap (smaller effort, worth doing
   alongside GSC).
4. **Backlinks — realistic, non-spam options for this business type:**
   - MahaRERA's own public project pages often link to registered developers/agents — ensure any
     project this business represents lists the correct contact/advisor info there, if permitted.
   - Local Navi Mumbai/Panvel business directories and chamber-of-commerce-style listings.
   - Guest contributions or quoted commentary to local real-estate blogs/news (e.g. the
     `ilovenavimumbai.com`-style local guides surfaced in this research) — these already publish
     exactly this niche's content and may accept expert-sourced quotes or a profile link.
   - Local press coverage if the business participates in any community/site-visit event — small,
     genuine local-news mentions compound over time for this kind of hyper-local service.
   - Do NOT buy backlinks or use link-farms — explicitly avoided per this brief's instructions and
     generally harmful to a small local brand's long-term trust signals.
