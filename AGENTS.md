# Rosepetal website product decisions

- The live site is hosted on the Hostinger VPS. Follow `docs/hostinger-deployment.md`; the Firebase release steps below only update the old Firebase copy.


- The CRM Website checkbox controls public catalog visibility. Accept published items with blank optional descriptions, care, fabric, delivery, photos, and a zero price. Use the photo pending placeholder and Price on request when appropriate, and rely on the POS checkout approval and server quote for payment. The customer website uses the CRM domain directly.

- On 2026-10-27, the owner clarified that a POS-published variant with available stock is saleable stock. When the POS enables published-product checkout, do not block its cart or Buy now action solely for missing garment measurements or colour text; continue to display honest detail notices. A Razorpay charge still requires the server's live courier quote from measured packing dimensions. This supersedes the earlier editorial readiness gate for shopping actions.

- On 2026-10-27, the owner clarified that the Prebook purchase action appears only when POS marks a published product **Prebook only**. For an unapproved piece it opens a variant-specific request; once the POS approves that in-stock piece for payment and a live delivery quote is available, the same action opens ordinary secure checkout. Other products show their normal cart/buy actions without a Prebook button. Retain server approval, stock, quote and payment gates.

- On 2026-10-27, live prepaid checkout is gated by POS-approved variant IDs and a controlled one-run acceptance path while general payment/booking switches remain off. Unapproved pieces stay enquiry-only; the site accepts the POS `approval_required` quote status and never creates a payable session from it. Do not invent product, packing, recipient or price facts for launch.

- On 2026-10-26, the owner required one product entry in POS, with matching
  categories, actual/sale prices, descriptions, fabric, care, delivery, variants
  and photos on the website. Fetch published POS catalog data; do not introduce
  a second manually maintained website product record. Accept bounded nonempty
  custom POS categories as well as the common category names.
- Display entered published product text in product details and quick view even
  when readiness checks keep a piece enquiry-only. Retain readiness notices,
  exact payment-test restrictions and server payment/shipping gates. Never
  invent garment or packed measurements or expose private POS fields.
- Preserve uncommitted work. Use Harsha
  <reddyharshavardhan145@gmail.com> for commits. The authorized website push remote
  is `maniraj`, currently on `main`; do not push to the unrelated `origin` remote.
- Before any Firebase Hosting release, fetch and reconcile `maniraj/main`, then
  use `node scripts/deploy-hosting.mjs` (or `npm run deploy:hosting`) from a clean,
  synced `main` checkout. This command
  runs release checks and verifies that the custom domain and default Hosting
  domain serve the generated pages. Never deploy an old local export or an
  unrelated repository. A separate account with Firebase deploy access can
  still overwrite the site; repository checks cannot prevent that.
- On 2026-10-26, this catalog change was deployed to Firebase Hosting from
  `a1dc270`, before the matching POS UI/API release. The live website reads the
  main POS product category, prices and text through the catalog. Checkout and
  Shiprocket booking remain disabled. See `docs/deployment-2026-10-26.md`.
