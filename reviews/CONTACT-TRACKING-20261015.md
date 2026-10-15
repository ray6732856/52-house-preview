# Contact tracking — 2026-10-15

GA4 destination: G-5RDDX1PXST. Production pages / and /oranges/ only.

| Event | Meaning |
|---|---|
| line_click | Open official LINE inquiry entry; not a sent message |
| phone_click | Click business telephone; not a completed call |
| directions_click | Open Google Maps; not an in-store visit |

Parameters: contact_method, page_type, cta_location, product_id. Gift CTAs distinguish happiness_wood_box and fulfillment_paper_box; no assumed selected size for the paper box. No contact details or message content are sent in custom parameters. Default link behavior is preserved.

Google Ads conversion events are NOT configured. Need Frank's conversion action label (AW-18507949343/label) or authorized GA4 key-event import configuration. Do not invent labels or count these intent signals as completed inquiries. Actual LINE messages require a separately authorized integration with messaging data and attribution.

Local browser checks: each of 14 restaurant and 5 gift-page contact links emits one event; preview hosts emit none. Back up: before-contact-tracking-20261015. Implementation commit: 7299abd.
