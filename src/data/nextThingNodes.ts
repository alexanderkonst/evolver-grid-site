/**
 * The growth tree's nodes, as data for the one-next-thing recommender.
 * Source: docs/core/synthesis/growth-tree-draft-2026-12.md §2.1 (trunk T1–T9), §2.2 (branches).
 * Spec: docs/specs/my-ai/one-next-thing.md.
 *
 * Every node is one shift in rule 11 form (Когда · Было: мог · Стало: могу). The Russian lines are the
 * tree's, verbatim; the English lines are its English twins plus a «when» written for this file.
 * Only the branch nodes the catalog uses are listed; add a node here when an item is added for it.
 */

export type Lang = "ru" | "en";

export interface ShiftLine {
  /** Когда: the moment the shift is for. */
  when: string;
  /** Было: мог. */
  was: string;
  /** Стало: могу. */
  now: string;
}

export type TrunkId = "T1" | "T2" | "T3" | "T4" | "T5" | "T6" | "T7" | "T8" | "T9";
/** Branch node ids are `B<branch>.<n>` (tree ①.1 = `B1.1`). */
export type BranchId = `B${number}.${number}`;
export type NodeId = TrunkId | BranchId;

export interface TreeNode {
  id: NodeId;
  title: Record<Lang, string>;
  /** Nodes that must be met before this one can be walked (the tree's Needs column). */
  needs: TrunkId[];
  /** Branch nodes open from one trunk node; absent on the trunk. */
  parent?: TrunkId;
  shift: Record<Lang, ShiftLine>;
}

/** The trunk in its recommended order. */
export const TRUNK: readonly TreeNode[] = [
  {
    id: "T1",
    title: { ru: "Дар назван", en: "Gift named" },
    needs: [],
    shift: {
      ru: {
        when: "не можешь сказать, в чём ты силён",
        was: "описывать себя списком качеств и не узнавать себя в нём",
        now: "назвать свой дар одним предложением и узнать себя в нём; с него начинается всё остальное",
      },
      en: {
        when: "you cannot say what you are strong at",
        was: "I could describe myself as a list of qualities and not recognize myself in it",
        now: "I can name my gift in one sentence and recognize myself in it",
      },
    },
  },
  {
    id: "T2",
    title: { ru: "Дар узнан людьми", en: "Gift recognized" },
    needs: ["T1"],
    shift: {
      ru: {
        when: "получил описание себя (например, результат теста таланта)",
        was: "прочитать его и остаться в сомнении, правда ли это про меня",
        now: "показать его людям, которые меня знают, и по их ответам понять, видят ли они во мне то же, а значит, можно ли на это опираться",
      },
      en: {
        when: "you got a description of yourself (for example a talent test result)",
        was: "I could read a description of myself and stay unsure it was true",
        now: "I can show it to people who know me and see from their answers whether they see the same",
      },
    },
  },
  {
    id: "T3",
    title: { ru: "Жизнь видна целиком", en: "Whole seen" },
    needs: ["T1"],
    shift: {
      ru: {
        when: "хочешь расти и не знаешь, с чего начать",
        was: "браться за то, что болит громче всего, и терять остальное из виду",
        now: "увидеть свою жизнь по областям и свои ресурсы, назвать одну область и начать с неё",
      },
      en: {
        when: "you want to grow and do not know where to start",
        was: "I could take on whatever hurt loudest and lose the rest from view",
        now: "I can see my life by areas and resources, name one area and start there",
      },
    },
  },
  {
    id: "T4",
    title: { ru: "Известно, ради чего", en: "Myth" },
    needs: ["T1"],
    shift: {
      ru: {
        when: "не знаешь, ради чего всё это",
        was: "объяснять себя через биографию",
        now: "сказать одной фразой, что я зажигаю в мире, и сверять по ней свои решения",
      },
      en: {
        when: "you do not know what all this is for",
        was: "I could explain myself through my biography",
        now: "I can say in one sentence what I light in the world and check my decisions by it",
      },
    },
  },
  {
    id: "T5",
    title: { ru: "Известно, для кого", en: "Mission" },
    needs: ["T4"],
    shift: {
      ru: {
        when: "работа важна, а кому она нужнее всего, непонятно",
        was: "помогать всем подряд",
        now: "назвать человека в его ситуации, которому мой дар нужнее всего, и искать его там",
      },
      en: {
        when: "the work matters and it is unclear who needs it most",
        was: "I could help everyone",
        now: "I can name the person, in their situation, who needs my gift most",
      },
    },
  },
  {
    id: "T6",
    title: { ru: "Свой ритм", en: "Held shift" },
    needs: ["T3"],
    shift: {
      ru: {
        when: "узнал о себе важное, а через неделю всё по-старому",
        was: "вдохновиться и вернуться к прежнему",
        now: "вести небольшую практику в своём ритме (день, луна, тело) и видеть по неделям, что в ней меняется",
      },
      en: {
        when: "you learned something important about yourself and a week later all is as before",
        was: "I could be inspired and slide back within a week",
        now: "I can keep a small practice in my own rhythm and see week by week what it changes",
      },
    },
  },
  {
    id: "T7",
    title: { ru: "Дар дошёл до человека", en: "Gift given" },
    needs: ["T1", "T5"],
    shift: {
      ru: {
        when: "дар назван и никому ещё не отдан",
        was: "шлифовать описание и ждать готовности",
        now: "предложить его одному живому человеку честно, с одной просьбой, и по его ответу увидеть, что это ему дало",
      },
      en: {
        when: "the gift is named and not yet given to anyone",
        was: "I could polish the description and wait to be ready",
        now: "I can offer my gift honestly to one living person, with one request, and see from their answer what it gave",
      },
    },
  },
  {
    id: "T8",
    title: { ru: "Нашёл своих", en: "Own people" },
    needs: ["T7"],
    shift: {
      ru: {
        when: "идёшь своим путём и один",
        was: "знакомиться со многими и не находить тех, с кем по пути",
        now: "найти человека, близкого по ценностям и сильного там, где я слаб, и начать с ним одну общую работу",
      },
      en: {
        when: "you walk your own path alone",
        was: "I could meet many people and not find the ones on my way",
        now: "I can find a person close in values and strong where I am weak, and start one piece of work with them",
      },
    },
  },
  {
    id: "T9",
    title: { ru: "Мастерство упаковано", en: "Mastery packed" },
    needs: ["T6", "T7"],
    shift: {
      ru: {
        when: "твой способ помогать работает, пока ты рядом",
        was: "помогать лично и каждый раз начинать заново",
        now: "описать свой способ так, чтобы незнакомый человек получил результат без меня, и узнать об этом из его слов",
      },
      en: {
        when: "your way of helping works only while you are near",
        was: "I could help in person and start over each time",
        now: "I can describe my way so a stranger gets the result without me, and learn that from their words",
      },
    },
  },
];

/** Branch nodes the catalog uses (tree §2.2). */
export const BRANCHES: readonly TreeNode[] = [
  {
    id: "B2.1",
    title: { ru: "Одна практика", en: "One practice" },
    parent: "T3",
    needs: ["T3"],
    shift: {
      ru: {
        when: "хочешь вырасти в одном месте и не знаешь, какую практику взять",
        was: "читать о практиках и не пробовать",
        now: "взять одну практику из библиотеки, сделать её сегодня и записать, что заметил",
      },
      en: {
        when: "you want to grow in one place and do not know which practice to take",
        was: "I could read about practices and not try them",
        now: "I can take one practice from the library, do it today and write down what I noticed",
      },
    },
  },
  {
    id: "B2.2",
    title: { ru: "Тренинг до результата", en: "A training to its result" },
    parent: "T3",
    needs: ["T3"],
    shift: {
      ru: {
        when: "хочешь пройти путь целиком",
        was: "бросить курс на середине",
        now: "пройти мини-тренинг до его одного результата и сказать, что теперь делаю иначе",
      },
      en: {
        when: "you want to walk a path to its end",
        was: "I could drop a course halfway",
        now: "I can finish a mini-training to its one result and say what I do differently now",
      },
    },
  },
];

const ALL: readonly TreeNode[] = [...TRUNK, ...BRANCHES];

export const getNode = (id: NodeId): TreeNode | undefined => ALL.find((n) => n.id === id);

export const isTrunkId = (id: NodeId): id is TrunkId => id.startsWith("T");
