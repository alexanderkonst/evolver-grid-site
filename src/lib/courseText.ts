/**
 * Course names, module names and episode titles in the active language.
 * The data files keep the English text; the catalogs (`course.episodes.<slug>.<code>`,
 * `course.modules.<id>`, `courseCard.<slug>.name`) carry RU and ES. A missing key falls back to the data's English.
 */
import type { TFunction } from "i18next";

export const courseName = (t: TFunction, slug: string, english: string) =>
    t(`course.titles.${slug}`, { defaultValue: t(`courseCard.${slug}.name`, { defaultValue: english }) });

export const moduleName = (t: TFunction, moduleId: string, english: string) =>
    t(`course.modules.${moduleId}`, { defaultValue: english });

export const episodeName = (t: TFunction, slug: string, code: string, english: string) =>
    t(`course.episodes.${slug}.${code}`, { defaultValue: english });
