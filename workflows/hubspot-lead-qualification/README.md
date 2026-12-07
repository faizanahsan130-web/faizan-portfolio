# Inbound Lead Qualification & CRM Sync

An n8n workflow that captures inbound leads from a website form or WhatsApp, classifies each one with an AI agent, and syncs qualified leads into HubSpot. Anything the AI is unsure about goes to a human first — it never syncs as a qualified deal.

## How it works

1. **Capture** — a lead arrives through the webhook (website form or WhatsApp) or the Manual Trigger (for testing).
2. **Normalize** — the lead is shaped into one standard format: source, name, email, phone, message.
3. **Classify** — an AI agent (Google Gemini) reads the message and returns strict JSON: category (`sales` / `service` / `irrelevant`), a 0–100 confidence score, the contact details, a one-line summary and a suggested reply. It never invents an email address.
4. **Route** — confidence below 80, or category `irrelevant` / `unsure`, goes to human review. The lead is still saved as a HubSpot contact (when it has an email) and marked `needs_review`.
5. **Sync** — a qualified lead becomes a HubSpot contact (upsert by email) plus a deal in the `qualifiedtobuy` stage, and the webhook gets a success reply.

## Before / after

- **Before:** every inquiry waited for a manual reply. Leads from the website, email and WhatsApp sat in different places, and some were never answered.
- **After:** every lead is classified in seconds. Qualified leads land in HubSpot as a contact + deal, ready for follow-up. Unsure leads wait for a human instead of being filed wrong.

## Files

- `hubspot-workflow-n8n.json` — the full workflow, ready to import into n8n.
- `README.md` — this file.

## Setup

1. In n8n: **Workflows → Import from File**, choose `hubspot-workflow-n8n.json`.
2. On both HubSpot nodes, connect your **HubSpot OAuth2** credential (the one from your HubSpot developer app).
3. On the **Google Gemini Chat Model** node, connect your **Google Gemini (PaLM)** credential. The model is `gemini-1.5-flash` — change it if you prefer another Gemini model. To use OpenAI instead, replace this node with an OpenAI chat model node and connect your OpenAI credential.
4. **Deal link:** open the **HubSpot — Create Deal** node and add an Association to the contact (Contact ID from **HubSpot — Save Contact**), so the deal shows on the contact record.
5. **Deal stage:** the deal is created in stage `qualifiedtobuy` on the `default` pipeline. Change both to match your HubSpot pipeline.
6. Activate the workflow and copy the **Webhook URL** into your website form and WhatsApp flow.

## Test it

1. Click **Execute workflow** on the **Manual Trigger** — a sample lead (Ayesha Khan, dental clinic, website + online booking) is pinned to it.
2. Check the **Set — Result Summary** node: `status` should be `synced`, with a `contactId` and a `dealId`.
3. Open HubSpot and confirm the contact and the deal exist.
4. Then send a real test: POST a lead to the webhook URL and confirm the same result. Try one unclear message too — it should land in the review branch (`needs_review`) instead of creating a deal.

## Notes and limits

- This template was built from a real workflow design and checked for valid JSON and consistent node connections, but it has **not** been run end-to-end in a live n8n yet — run the test above before showing it to a client.
- If a node shows an error on import (for example a type version your n8n does not have), note the node name and fix or remove that node — the rest of the flow still works.
- A HubSpot follow-up task is not created by this workflow. If you want one, add a HubSpot workflow inside HubSpot that creates a task whenever a deal enters the `qualifiedtobuy` stage.
- The classifier is an AI agent, not a fixed rule list — the same pattern works for other CRMs by swapping the HubSpot nodes.

Built by Faizan Ahsan — AI Automation Specialist.
Portfolio: https://faizanahsan.is-a.dev/
