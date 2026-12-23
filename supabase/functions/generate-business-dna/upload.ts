import { getDocumentProxy } from "npm:unpdf@1.4.0";
import { unzipSync } from "npm:fflate@0.8.2";
import { SaxesParser } from "npm:saxes@6.0.0";
import { validUpload } from "../_shared/businessDna.ts";

export async function uploadText(file: File) {
  if (!validUpload(file)) throw Error("Invalid upload");
  const bytes = new Uint8Array(await file.arrayBuffer());
  let text = "";
  if (/\.pdf$/i.test(file.name)) {
    const pdf = await getDocumentProxy(bytes, { isEvalSupported: false });
    try {
      for (let i = 1; i <= pdf.numPages && text.length < 20000; i++) {
        const page = await pdf.getPage(i);
        const { items } = await page.getTextContent();
        text += items.map((item) => ("str" in item ? item.str : "")).join(" ") + "\n";
        page.cleanup();
      }
    } finally {
      await pdf.destroy();
    }
  } else {
    const path = "word/document.xml";
    const xml = unzipSync(bytes, { filter: (f) => f.name === path && f.originalSize <= 10_000_000 })[path];
    if (!xml) throw Error("Missing document");
    const parser = new SaxesParser({ xmlns: true });
    let inText = false;
    parser.on("opentag", (tag) => {
      inText = tag.local === "t";
    });
    parser.on("text", (value) => {
      if (inText && text.length < 20000) text += value;
    });
    parser.on("closetag", (tag) => {
      inText = false;
      if (tag.local === "p" && text.length < 20000) text += "\n";
    });
    parser.write(new TextDecoder().decode(xml)).close();
  }
  return text
    .replaceAll("\0", "")
    .trim()
    .slice(0, 20000)
    .replace(/[\uD800-\uDBFF]$/, "");
}
