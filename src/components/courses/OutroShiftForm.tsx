import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface OutroShiftFormProps {
  courseSlug: string;
  shiftText: string;
  onSubmit(rating: number, words: string): Promise<void> | void;
}

export function OutroShiftForm({ courseSlug, shiftText, onSubmit }: OutroShiftFormProps) {
  const { t } = useTranslation("common", { keyPrefix: "courses.outro" });
  const wordsId = useId();
  const [rating, setRating] = useState<number>();
  const [words, setWords] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const submitting = status === "submitting";

  if (status === "done") return <p role="status">{t("done")}</p>;

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rating || submitting) return;
    setStatus("submitting");
    try {
      await onSubmit(rating, words);
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form name={courseSlug} onSubmit={save} className="space-y-4">
      <p>{shiftText}</p>
      <fieldset disabled={submitting} className="min-w-0 space-y-2">
        <legend className="font-medium">{t("title")}</legend>
        <p className="text-sm text-muted-foreground">{t("hint")}</p>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map(value => (
            <Button
              key={value}
              type="button"
              aria-label={String(value)}
              aria-pressed={rating === value}
              variant={rating === value ? "default" : "outline"}
              size="icon"
              className="h-[44px] w-[44px] shrink-0"
              onClick={() => setRating(value)}
            >
              {value}
            </Button>
          ))}
        </div>
      </fieldset>
      <div className="space-y-2">
        <label htmlFor={wordsId}>{t("words")}</label>
        <Textarea id={wordsId} disabled={submitting} value={words} onChange={e => setWords(e.target.value)} />
      </div>
      {status === "error" && <p role="alert">{t("error")}</p>}
      <Button type="submit" disabled={!rating || submitting}>
        {submitting ? "…" : t("submit")}
      </Button>
    </form>
  );
}
