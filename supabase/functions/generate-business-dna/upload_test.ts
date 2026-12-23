import { uploadText } from "./upload.ts";
import { zipSync, strToU8 } from "npm:fflate@0.8.2";

for (const name of ["profile.pdf", "resume.docx"]) {
  Deno.test(`extracts text from ${name}`, async () => {
    const bytes = await Deno.readFile(new URL(`../../../e2e/fixtures/${name}`, import.meta.url));
    const text = await uploadText(new File([bytes], name));
    if (text !== "Founder of Voice Back Studio") throw Error("Unexpected document text");
  });
}

Deno.test("caps the uploaded text at 20,000 characters", async () => {
  const bytes = zipSync({
    "word/document.xml": strToU8(`<w:t xmlns:w="urn:test">${"я".repeat(20001)}</w:t>`),
  });
  const text = await uploadText(new File([new Uint8Array(bytes)], "resume.docx"));
  if (text.length !== 20000) throw Error("Unexpected text length");
});
