import crypto from "crypto";

// Google's Indexing API: says "this job page is new" or "this job is gone"
// instead of waiting for Google to come by. Only allowed for JobPosting pages.
// https://developers.google.com/search/apis/indexing-api/v3/using-api

/** Per day and project, new and removed pages together. */
export const DAILY_LIMIT = 200;

type ServiceAccount = { client_email: string; private_key: string };

/** The service account's JSON key, pasted whole into GOOGLE_INDEXING_KEY. null when not set up. */
export function indexingAccount(): ServiceAccount | null {
  const raw = process.env.GOOGLE_INDEXING_KEY?.trim();
  if (!raw) return null;
  try {
    const key = JSON.parse(raw) as Partial<ServiceAccount>;
    if (key.client_email && key.private_key) return { client_email: key.client_email, private_key: key.private_key };
  } catch {
    // Reported below without the value: it is a secret.
  }
  throw new Error("GOOGLE_INDEXING_KEY is not the service account's JSON key");
}

export async function accessToken(account: ServiceAccount): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const encode = (part: object) => Buffer.from(JSON.stringify(part)).toString("base64url");
  const claims = {
    iss: account.client_email,
    scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode(claims)}`;
  const signature = crypto.sign("RSA-SHA256", Buffer.from(unsigned), account.private_key).toString("base64url");
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${signature}` }),
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await res.json().catch(() => ({}))) as { access_token?: string; error_description?: string };
  if (!res.ok || !body.access_token) throw new Error(`Google sign-in failed (${res.status}): ${body.error_description ?? "no details"}`);
  return body.access_token;
}

/** One notice. Throws with Google's own words, which name the missing step in the setup. */
export async function notify(token: string, url: string, type: "URL_UPDATED" | "URL_DELETED"): Promise<void> {
  const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({ url, type }),
    signal: AbortSignal.timeout(10_000),
  });
  if (res.ok) return;
  const body = (await res.json().catch(() => ({}))) as { error?: { message?: string } };
  throw new Error(`Google answered ${res.status}: ${body.error?.message ?? "no details"}`);
}
