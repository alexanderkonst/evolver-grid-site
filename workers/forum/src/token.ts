/**
 * Signed voter token (docs/templates/forum.md, «Who votes»): a random 128-bit id and the time
 * it was issued, signed with HMAC-SHA256(FORUM_SIGNING_KEY, id|issuedAt). The browser keeps the
 * string in localStorage and sends it as the X-Forum-Voter header. Web Crypto only, so it runs
 * the same in a Worker and in Node tests.
 */
export interface VoterToken {
  id: string;
  issuedAt: number;
}

const enc = new TextEncoder();

const hex = (buf: ArrayBuffer | Uint8Array) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function hmac(key: string, message: string): Promise<string> {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(message)));
}

/** Constant-time string compare (lengths may leak, contents do not). */
export function safeEqual(a: string, b: string): boolean {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function randomId(bytes = 16): string {
  return hex(crypto.getRandomValues(new Uint8Array(bytes)));
}

export async function issueToken(signingKey: string, now: number): Promise<{ token: string; voter: VoterToken }> {
  const id = randomId(16);
  const sig = await hmac(signingKey, `${id}|${now}`);
  return { token: `${id}.${now}.${sig}`, voter: { id, issuedAt: now } };
}

/** The voter a token names, or null when it is missing, malformed or its signature is wrong. */
export async function verifyToken(signingKey: string, token: string | null | undefined): Promise<VoterToken | null> {
  if (!token) return null;
  const m = /^([0-9a-f]{32})\.(\d{1,16})\.([0-9a-f]{64})$/.exec(token.trim());
  if (!m) return null;
  const [, id, at, sig] = m;
  const want = await hmac(signingKey, `${id}|${at}`);
  return safeEqual(sig, want) ? { id, issuedAt: Number(at) } : null;
}

/** One-way hash of a client IP, so raw IPs never land in storage. */
export async function hashIp(signingKey: string, ip: string): Promise<string> {
  return (await hmac(signingKey, `ip|${ip}`)).slice(0, 32);
}
