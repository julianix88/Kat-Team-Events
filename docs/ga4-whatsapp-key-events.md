# GA4 — WhatsApp as a key event

Measurement ID (unchanged): `G-N1B37XLMF8`

After deploy of `feat/whatsapp-conversion-tracking`:

1. Open [Google Analytics](https://analytics.google.com/) → Admin → **Data display** → **Events**.
2. Confirm these events appear in the last 48 hours (use DebugView while testing):
   - `whatsapp_click`
   - `landing_whatsapp_click` (landing pages only)
3. Mark **`whatsapp_click`** as a **Key event** (formerly “conversion”):
   - Events → `whatsapp_click` → toggle **Mark as key event**.
4. Optionally mark **`landing_whatsapp_click`** as a separate key event to measure SEO landing performance.

Do not send message text or phone numbers in event parameters — the implementation only records the outbound click.