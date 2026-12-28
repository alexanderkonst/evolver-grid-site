import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { getOutroAnswer } from "@/lib/courseOutroAnswers";
import { courseShifts } from "@/data/skillTrees";
import SkillNode from "./SkillNode";
import type { SkillTree as SkillTreeType, SkillNode as SkillNodeType } from "@/data/skillTrees";

interface SkillTreeProps {
    tree: SkillTreeType;
    progress?: Record<string, "locked" | "available" | "in_progress" | "completed">;
    onNodeClick?: (node: SkillNodeType) => void;
}

const SkillTree = ({ tree, progress = {}, onNodeClick }: SkillTreeProps) => {
    // Calculate node status based on prerequisites and progress
    const nodeStatuses = useMemo(() => {
        const statuses: Record<string, "locked" | "available" | "in_progress" | "completed"> = {};

        tree.nodes.forEach((node) => {
            // If we have explicit progress for this node, use it
            if (progress[node.id]) {
                statuses[node.id] = progress[node.id];
                return;
            }

            // Otherwise, calculate based on prerequisites
            if (node.prerequisites.length === 0) {
                statuses[node.id] = "available";
            } else {
                const allPrereqsCompleted = node.prerequisites.every(
                    (prereqId) => progress[prereqId] === "completed"
                );
                statuses[node.id] = allPrereqsCompleted ? "available" : "locked";
            }
        });

        return statuses;
    }, [tree.nodes, progress]);

    // Generate connection lines between nodes
    const connections = useMemo(() => {
        const lines: { from: SkillNodeType; to: SkillNodeType }[] = [];

        tree.nodes.forEach((node) => {
            node.prerequisites.forEach((prereqId) => {
                const prereqNode = tree.nodes.find((n) => n.id === prereqId);
                if (prereqNode) {
                    lines.push({ from: prereqNode, to: node });
                }
            });
        });

        return lines;
    }, [tree.nodes]);

    return (
        <div className="relative w-full h-full min-h-[500px]">
            <div className="absolute inset-0 bg-[#2c3150]/10 rounded-xl" />

            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {connections.map(({ from, to }, index) => {
                    const fromStatus = nodeStatuses[from.id];
                    const toStatus = nodeStatuses[to.id];
                    const isActive = fromStatus === "completed" || toStatus !== "locked";

                    return (
                        <line
                            key={`${from.id}-${to.id}-${index}`}
                            x1={`${from.position.x}%`}
                            y1={`${from.position.y}%`}
                            x2={`${to.position.x}%`}
                            y2={`${to.position.y}%`}
                            stroke={isActive ? tree.color : "#333"}
                            strokeWidth={isActive ? 2 : 1}
                            strokeOpacity={isActive ? 0.5 : 0.2}
                            strokeDasharray={isActive ? "none" : "4 4"}
                        />
                    );
                })}
            </svg>

            {/* Nodes */}
            {tree.nodes.map((node) => (
                <SkillNode
                    key={node.id}
                    node={node}
                    status={nodeStatuses[node.id]}
                    color={tree.color}
                    onClick={() => onNodeClick?.(node)}
                />
            ))}

        </div>
    );
};

export default SkillTree;

// The tree tabs use the legacy IDs for Uniqueness and Mind.
export function CourseShifts({ treeId }: { treeId: string }) {
    const lineId = treeId === "showing-up" ? "uniqueness" : treeId === "growing-up" ? "learning" : null;
    return lineId && <CourseLine key={lineId} lineId={lineId} />;
}

function CourseLine({ lineId }: { lineId: typeof courseShifts[number]["lineId"] }) {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage ?? i18n.language;
    const locale = language === "ru" || language === "es" ? language : "en";
    const courses = useMemo(() => courseShifts.filter(course => course.lineId === lineId), [lineId]);
    const [userId, setUserId] = useState<string>();
    const [ratings, setRatings] = useState<Record<string, number>>({});

    useEffect(() => {
        const { data } = supabase.auth.onAuthStateChange((_, session) => {
            setUserId(session?.user.id);
        });
        return () => data.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (!userId) return;
        let active = true;
        for (const { slug } of courses) {
            getOutroAnswer(slug).then(answer => {
                if (active && answer?.user_id === userId) {
                    setRatings(previous => ({ ...previous, [userId + "/" + slug]: answer.rating }));
                }
            }).catch(() => { /* The public shift remains available offline. */ });
        }
        return () => { active = false; };
    }, [courses, userId]);

    return (
        <section className="mt-4 max-w-2xl mx-auto text-xs text-muted-foreground">
            <h3 className="mb-2 font-medium">{t(`skillTrees.courseShifts.${lineId}`)}</h3>
            <ul className="space-y-2">
                {courses.map(({ slug, shift }) => {
                    const rating = userId && ratings[userId + "/" + slug];
                    return (
                        <li key={slug} className="flex gap-2 rounded-lg bg-muted/40 px-3 py-2">
                            <span tabIndex={0} className="overflow-x-auto whitespace-nowrap">
                                <strong>{t(`courseCard.${slug}.name`)}</strong> · {shift[locale]}
                            </span>
                            {rating && <span className="shrink-0">{t("skillTrees.courseShifts.rating", { rating })}</span>}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
