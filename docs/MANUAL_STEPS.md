# Manual Steps (erxes 3.0 Admin Configuration)

Because `erxes (3.0)` is currently **NOT SET** for the АОДЭ account, the following tasks cannot be completed in storefront code and must be configured inside the erxes 3.0 admin panel once the instance is provisioned:

## [1.2] Payment setup (QPay)
- **Admin path:** `Settings → Payments → QPay`
- **Steps:**
  1. Enter AODE's QPay merchant credentials (`merchant_id`, `username`, `password`, `invoice_code` — live Zochil reference uses `Z_AODE` / `Z_AODE_INVOICE` and settlement account `5003685676` / АОДЭ).
  2. Configure callback webhook URL for automatic 100% payment confirmation.
  3. Set storefront environment variables in Vercel (`ERXES_API_URL`, `ERXES_APP_TOKEN`) — never commit secrets to Git.

## [1.3] eBarimt setup
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- **Steps:**
  1. Connect АОДЭ ХХК PosAPI endpoint, TIN / register number, district code (БГД 20-р хороо), and branch code.
  2. Enable both Organization (B2B / НӨАТ) and Individual receipt issuance modes.
  3. Verify VAT classification codes for spare parts, tires, and lubricants.

## [1.4] Delivery zones & order statuses (erxes backend sync)
- Storefront delivery zones, free-delivery thresholds (UB West ≥ 200,000₮, UB East ≥ 500,000₮, 09:00–16:00, AODE Center pickup, countryside cargo), and order status lifecycle are implemented in [`src/lib/order-config.ts`](../src/lib/order-config.ts).
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses` — mirror the same 4 delivery zones and 7 status transitions in erxes once provisioned.

## [1.5] Live test order from cart to QPay & eBarimt receipt
- Storefront cart → delivery zone calculation → B2B/Individual РД → order receipt generation is verified in the storefront UI.
- Once `[1.2]` (QPay) and `[1.3]` (eBarimt / PosAPI) are configured in erxes 3.0, run a 100₮–1,000₮ live test order through QPay and confirm the PosAPI eBarimt lottery/QR receipt is issued and synced to the order record.
