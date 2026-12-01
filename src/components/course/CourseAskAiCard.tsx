import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import PromptButtonCard from "@/components/mini-training/PromptButtonCard";
import { fillAskPrompt, type CourseAskContext } from "@/lib/courseAskAi";

/**
 * The Ask AI card after an episode's video (docs/templates/course-from-source.md: video first, then
 * the button). It reuses the mini-training PromptButtonCard: the prompt is filled from the platform's
 * own knowledge of the person (src/lib/courseAskAi.ts), editable, and Copy takes it to any AI.
 *
 * No Send, no AI call (issues #551, #598): Copy is the primary button, a hint says what to do next.
 */
const CourseAskAiCard = ({ code, prompt, context }: { code: string; prompt: string; context: CourseAskContext }) => {
    const { t } = useTranslation();
    // The prompt is read once per episode and per profile; it is not re-filled while the person types.
    const filled = useMemo(() => fillAskPrompt(prompt, context), [prompt, context]);

    return (
        <PromptButtonCard
            testId={`ask-ai-${code}`}
            title={t("course.askAi.title")}
            prompt={filled}
            copyText={(text) => text}
            copyHint={t("course.askAi.copyHint")}
        />
    );
};

export default CourseAskAiCard;
