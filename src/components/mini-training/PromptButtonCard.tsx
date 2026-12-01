import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Copy, Mic, MicOff, Pencil, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

/**
 * PromptButtonCard (issue #392, spec: 01-ai-as-a-mirror.md «The Ask AI button»).
 *
 * A card with a ready prompt. The person presses Send; one tap. The prompt is editable
 * (Edit, or the microphone to say it their own way) and can be copied into any outside AI.
 * The card knows nothing about profiles or the AI: the page hands it the filled prompt,
 * what Copy should write, and what Send does.
 *
 * Copy-only mode (issue #598, the course Ask AI card): with no `onSend` there is no Send button at
 * all, Copy becomes the primary (filled) button, and `copyHint` sits under the card. No AI call.
 */

type RecognitionResult = { 0: { transcript: string }; isFinal: boolean; length: number };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<RecognitionResult> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionCtor = new () => Recognition;

const recognitionCtor = (): RecognitionCtor | null => {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
};

export type PromptButtonCardProps = {
  /** The prompt as built from the profile. Shown until the person edits it. */
  prompt: string;
  /** What Copy writes for the current text (masks private fields). */
  copyText: (text: string) => string;
  /** Called with the text on the card when Send is pressed. Omit it for a copy-only card (no Send button). */
  onSend?: (text: string) => void | Promise<void>;
  /** A short line under the card, for a copy-only card ("Copy, then paste into any AI."). */
  copyHint?: string | null;
  /** The AI's latest answer to this button, shown under the card. */
  answer?: string | null;
  /** True while the AI is answering. */
  sending?: boolean;
  /** Send is blocked (with the reason shown as a hint). */
  sendDisabledReason?: string | null;
  /** The card's heading. */
  title: string;
  /** Extra controls under the answer (Save plan). */
  children?: ReactNode;
  /** The prompt asks the person to say something themselves (an empty mission): shown beside the mic. */
  micHint?: string | null;
  /**
   * A gap in the prompt the person fills before Send (e.g. «(say it)»). While it is on the card
   * Send waits, with `fillReason` as the hint; the microphone writes into the gap.
   */
  fillToken?: string | null;
  fillReason?: string | null;
  testId?: string;
};

const PromptButtonCard = ({
  prompt,
  copyText,
  onSend,
  copyHint = null,
  answer,
  sending = false,
  sendDisabledReason = null,
  title,
  children,
  micHint = null,
  fillToken = null,
  fillReason = null,
  testId,
}: PromptButtonCardProps) => {
  const { t } = useTranslation();
  const [text, setText] = useState(prompt);
  const [edited, setEdited] = useState(false);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const baseRef = useRef("");
  const afterRef = useRef("");
  const micSupported = recognitionCtor() !== null;

  // The prompt follows the profile (and #6's tapped line) until the person has edited it.
  useEffect(() => {
    if (!edited) setText(prompt);
  }, [prompt, edited]);

  useEffect(() => () => recognitionRef.current?.stop(), []);

  const changeText = (value: string) => {
    setText(value);
    setEdited(true);
  };

  const resetPrompt = () => {
    setEdited(false);
    setText(prompt);
  };

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  const toggleMic = () => {
    if (listening) {
      stopListening();
      return;
    }
    const Ctor = recognitionCtor();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = (typeof navigator !== "undefined" && navigator.language) || "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    // With a gap on the card, the spoken words go into the gap; otherwise they are added at the end.
    const gapAt = fillToken ? text.indexOf(fillToken) : -1;
    baseRef.current = gapAt >= 0 ? text.slice(0, gapAt).trimEnd() : text.trim();
    afterRef.current = gapAt >= 0 ? text.slice(gapAt + (fillToken?.length ?? 0)) : "";
    setEditing(true);
    rec.onresult = (e) => {
      let spoken = "";
      for (let i = 0; i < e.results.length; i++) spoken += e.results[i][0].transcript;
      const joined = [baseRef.current, spoken.trim()].filter(Boolean).join(" ") + afterRef.current;
      setText(joined);
      setEdited(true);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  };

  const copy = async () => {
    const out = copyText(text);
    try {
      await navigator.clipboard.writeText(out);
    } catch {
      // Older browsers / blocked clipboard: fall back to a hidden textarea.
      const area = document.createElement("textarea");
      area.value = out;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(area);
      }
    }
    setCopied(true);
    toast(t("promptCard.copiedToast", "Copied. Paste it into any AI."));
    window.setTimeout(() => setCopied(false), 2000);
  };

  const send = () => {
    if (listening) stopListening();
    void onSend?.(text.trim());
  };

  const gapOpen = !!fillToken && text.includes(fillToken);
  const reason = sendDisabledReason ?? (gapOpen ? fillReason ?? t("promptCard.fillGap", "Fill the gap first.") : null);
  const blocked = sending || !!reason || text.trim().length === 0;
  const canSend = !!onSend;

  return (
    <section
      className="rounded-xl border border-border bg-card p-4 shadow-sm"
      aria-label={title}
      data-testid={testId}
    >
      <h3 className="mb-2 text-sm font-semibold text-foreground">{title}</h3>

      {editing ? (
        <Textarea
          value={text}
          onChange={(e) => changeText(e.target.value)}
          rows={Math.min(10, Math.max(4, Math.ceil(text.length / 60)))}
          aria-label={t("promptCard.promptAria", "Prompt, editable")}
          className="text-sm"
        />
      ) : (
        <p className="whitespace-pre-wrap rounded-md bg-muted/50 p-3 text-sm leading-relaxed text-foreground">{text}</p>
      )}

      {micHint ? <p className="mt-2 text-xs text-muted-foreground">{micHint}</p> : null}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {canSend ? (
          <Button type="button" size="sm" onClick={send} disabled={blocked}>
            {sending ? <Loader2 className="mr-1.5 h-4 w-4 animate-spin" /> : <Send className="mr-1.5 h-4 w-4" />}
            {sending ? t("promptCard.sending", "Sending") : t("promptCard.send", "Send")}
          </Button>
        ) : null}
        <Button type="button" size="sm" variant="outline" onClick={() => setEditing((v) => !v)} aria-pressed={editing}>
          <Pencil className="mr-1.5 h-4 w-4" />
          {editing ? t("promptCard.doneEditing", "Done editing") : t("promptCard.edit", "Edit")}
        </Button>
        <Button
          type="button"
          size="sm"
          variant={listening ? "default" : "outline"}
          onClick={toggleMic}
          disabled={!micSupported}
          aria-pressed={listening}
          title={micSupported ? t("promptCard.micTooltip", "Say it your own way") : t("promptCard.micUnavailable", "Voice input is not available in this browser")}
        >
          {listening ? <MicOff className="mr-1.5 h-4 w-4" /> : <Mic className="mr-1.5 h-4 w-4" />}
          {listening ? t("promptCard.stop", "Stop") : t("promptCard.microphone", "Microphone")}
        </Button>
        <Button type="button" size="sm" variant={canSend ? "outline" : "default"} onClick={copy}>
          {copied ? <Check className="mr-1.5 h-4 w-4" /> : <Copy className="mr-1.5 h-4 w-4" />}
          {copied ? t("promptCard.copied", "Copied") : t("promptCard.copy", "Copy")}
        </Button>
        {edited ? (
          <button type="button" onClick={resetPrompt} className="text-xs text-muted-foreground underline">
            {t("promptCard.reset", "Reset to the original")}
          </button>
        ) : null}
      </div>

      {reason ? <p className="mt-2 text-xs text-muted-foreground">{reason}</p> : null}
      {!canSend && copyHint ? <p className="mt-2 text-xs text-muted-foreground">{copyHint}</p> : null}

      {answer ? (
        <div className="mt-4 rounded-md border border-border bg-background p-3" aria-live="polite">
          <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">{t("promptCard.answer", "Answer")}</p>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{answer}</p>
        </div>
      ) : null}

      {children}
    </section>
  );
};

export default PromptButtonCard;
