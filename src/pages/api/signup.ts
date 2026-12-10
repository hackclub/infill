import type { APIRoute } from "astro";
import { AIRTABLE_API_KEY } from "astro:env/server";

// Server-rendered: everything else on the site stays static.
export const prerender = false;

// Airtable "Infill - YSWS" base → "Signups" table
const BASE_ID = "app02QrcW3fM6yhtI";
const TABLE_ID = "tbloyk5h7YYdeRpjz";

// Deliberately strict: no quotes, backslashes or spaces, so the value is always safe
// to drop into the Airtable formula below.
const EMAIL_RE = /^[a-z0-9.!#$%&*+\/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const apiKey = AIRTABLE_API_KEY;
  if (!apiKey) {
    console.error("signup: AIRTABLE_API_KEY is not set");
    return json({ ok: false, error: "Signups aren't available right now." }, 500);
  }

  let email = "";
  let source = "";
  let honeypot = "";
  try {
    const data = await request.json();
    email = String(data?.email ?? "").trim().toLowerCase();
    // source comes from the URL (?source=), so anyone can set it: keep it to a short slug
    source =
      String(data?.source ?? "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_.-]/g, "")
        .slice(0, 50) || "website";
    honeypot = String(data?.company ?? "");
  } catch {
    return json({ ok: false, error: "Bad request." }, 400);
  }

  // bots fill in the hidden "company" field; pretend it worked and drop it
  if (honeypot) return json({ ok: true });

  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return json({ ok: false, error: "That doesn't look like an email address." }, 400);
  }

  // Behind a reverse proxy the socket address is the proxy's, so prefer the
  // forwarded client IP. Only stored for spam review, never trusted for anything.
  const ip =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    (() => {
      try {
        return clientAddress;
      } catch {
        return "";
      }
    })();

  const headers = {
    authorization: `Bearer ${apiKey}`,
    "content-type": "application/json",
  };
  const tableUrl = `https://api.airtable.com/v0/${BASE_ID}/${TABLE_ID}`;

  try {
    // Skip duplicates: someone signing up twice just gets a success.
    const formula = `LOWER({email}) = '${email}'`;
    const existing = await fetch(
      `${tableUrl}?maxRecords=1&fields%5B%5D=email&filterByFormula=${encodeURIComponent(formula)}`,
      { headers },
    );
    if (existing.ok) {
      const { records } = (await existing.json()) as { records: unknown[] };
      if (records.length > 0) return json({ ok: true });
    }

    const res = await fetch(tableUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        records: [{ fields: { email, source, "ip address": ip } }],
      }),
    });
    if (!res.ok) {
      console.error("signup: Airtable error", res.status, await res.text());
      return json({ ok: false, error: "Something went wrong. Try again?" }, 502);
    }
  } catch (err) {
    console.error("signup: request failed", err);
    return json({ ok: false, error: "Something went wrong. Try again?" }, 502);
  }

  return json({ ok: true });
};
