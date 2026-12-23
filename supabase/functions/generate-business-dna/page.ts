import { get } from "node:https";
import ipaddr from "npm:ipaddr.js@2.2.0";
import { convert } from "npm:html-to-text@9.0.5";
import { sourceUrl } from "../_shared/businessDna.ts";

// Connect to the checked address directly, retaining the hostname for TLS and HTTP.
// Revalidate each redirect and bound the entire download before parsing HTML.
export async function pageText(value: string) {
  const signal = AbortSignal.timeout(10000);
  for (let i = 0; i <= 3; i++) {
    const url = sourceUrl(value);
    if (!url) break;
    const addresses = await Deno.resolveDns(url.hostname, "A", { signal });
    const address = addresses.find((ip) => ipaddr.parse(ip).range() === "unicast");
    if (!address) break;
    const response = await new Promise<import("node:http").IncomingMessage>((resolve, reject) => {
      get(
        {
          hostname: address,
          servername: url.hostname,
          agent: false,
          signal,
          headers: { Host: url.hostname, "Accept-Encoding": "identity" },
          path: url.pathname + url.search,
        },
        resolve,
      ).on("error", reject);
    });
    const status = response.statusCode ?? 0;
    if (status >= 300 && status < 400 && response.headers.location) {
      response.destroy();
      value = new URL(response.headers.location, url).href;
      continue;
    }
    if (status !== 200 || !/^text\/(html|plain)\b/i.test(response.headers["content-type"] ?? "")) {
      response.destroy();
      break;
    }
    const decoder = new TextDecoder();
    let html = "",
      size = 0;
    for await (const part of response) {
      size += part.length;
      if (size > 1500000) throw Error("Page too large");
      html += decoder.decode(part, { stream: true });
    }
    const text = convert(html + decoder.decode(), { wordwrap: false })
      .trim()
      .slice(0, 20000);
    if (text) return text;
    break;
  }
  throw Error("Page unavailable");
}
