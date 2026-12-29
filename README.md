# Nada Hassan Couture — demo store

Elegant demo concept store for **Nada Hassan Couture** (`@nadahassancouture`) for Mazen to review before any outreach. Nobody has been contacted.

## What is included

- Arabic RTL by default, with an English toggle.
- Twelve catalogue looks using real photos harvested from the brand's Instagram on 2026-12-29.
- Categories, search, quick view and reservation bag.
- First-class fitting appointment booking for Sheikh Zayed and Zahraa El Maadi, with branch, date, time, occasion, optional look, Egyptian mobile and email validation, and an appointment confirmation number.
- Reservation checkout with contact details, all 27 Egyptian governorates and demo delivery fees, address fields, cash/InstaPay/Fawry/card-demo payment validation, summary and confirmation number.
- A 30% estimated deposit is due in the demo checkout; the estimated balance is shown for payment at fitting/collection.

## Important demo limitations

- The brand publishes no prices publicly. Every price and delivery fee in this demo is an estimate for presentation only and is labelled as such in the interface. The final price must be confirmed at the fitting.
- No public phone, WhatsApp or email was found for the brand. The demo therefore links only to the verified Instagram profile and does not invent contact details.
- Exact branch street addresses, opening hours, rental/purchase terms, deposit policy, shipping policy and alteration/returns policy were not publicly verified.
- Original harvested photos are kept in `public/img/p01.jpg`–`p13.jpg`. Compressed copies are also embedded in `app/images.js` as data URIs because the GitHub snapshot connector accepts UTF-8 text files only; this ensures the deployed Vercel site still displays the real photos if binary files are not carried by that push.

## Run locally

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build
npm start
```

See `BRAND-STUDY.md` for the live verification evidence and design rationale.
