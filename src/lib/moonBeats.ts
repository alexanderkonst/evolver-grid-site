import type { EqPhaseName } from "@/modules/equilibrium/phasePlan";
import type { LineLang } from "@/lib/uniquenessLine";

/**
 * The moon call's eight beats (roadmap row 4, step 4.3): one short prompt per Equilibrium phase, shown on the
 * Village moon dial when it is tapped. The cycle starts at Intending. Copy is Sasha's own, verbatim in Russian
 * (2026-12-19 06:25 MST, his edit of Evolver's draft); English and Spanish are its twins.
 *
 * Only Intending, Planning and Celebrating ask for an answer, and the answer is written where Equilibrium already
 * keeps it (Moon Focus, the three strategies, the cycle journal). Beats 3–7 are offered and never nag. A missed
 * beat waits until its phase ends, then passes without guilt. The dial shows the beat; it never counts.
 *
 * Keys are the stored phase names (`EqPhaseName`). The phase's name is the dial's own (`phaseLabel`, src/lib/moonDial.ts):
 * one name per phase on every surface.
 */

type Words = Record<LineLang, string>;

export interface MoonBeat {
  prompt: Words;
  /** The beat asks for an answer (1, 2, 8). */
  asks: boolean;
}

export const MOON_BEATS: Record<EqPhaseName, MoonBeat> = {
  Planning: {
    prompt: {
      ru: "Какой фокус формируется на эту луну?",
      en: "What focus is forming for this moon?",
      es: "¿Qué foco se está formando para esta luna?",
    },
    asks: true,
  },
  Planting: {
    prompt: {
      ru: "Какие три ключевые стратегии проявляются?",
      en: "Which three key strategies are showing up?",
      es: "¿Qué tres estrategias clave están apareciendo?",
    },
    asks: true,
  },
  Clearing: {
    prompt: {
      ru: "Что уходит, чтобы освободить место для большей версии меня?",
      en: "What is leaving to make room for a bigger version of me?",
      es: "¿Qué se va para hacer sitio a una versión más grande de mí?",
    },
    asks: false,
  },
  Gathering: {
    prompt: {
      ru: "Какие ресурсы приходят?",
      en: "What resources are coming in?",
      es: "¿Qué recursos están llegando?",
    },
    asks: false,
  },
  Seeing: {
    prompt: {
      ru: "Так что же произойдет в этом лунном цикле?",
      en: "So what will happen in this moon cycle?",
      es: "Entonces, ¿qué pasará en este ciclo lunar?",
    },
    asks: false,
  },
  Leading: {
    prompt: {
      ru: "Что нужно приготовить чтобы успеть: инструменты, помощников, время?",
      en: "What needs preparing to make it in time: tools, helpers, time?",
      es: "¿Qué hay que preparar para llegar a tiempo: herramientas, ayudantes, tiempo?",
    },
    asks: false,
  },
  Harvesting: {
    prompt: {
      ru: "Как оптимально собрать плоды урожая этого цикла?",
      en: "How do I best gather the harvest of this cycle?",
      es: "¿Cómo recojo mejor la cosecha de este ciclo?",
    },
    asks: false,
  },
  Celebrating: {
    prompt: {
      ru: "Какой урожай принесла эта луна? Что я теперь могу?",
      en: "What harvest did this moon bring? What can I do now?",
      es: "¿Qué cosecha trajo esta luna? ¿Qué puedo hacer ahora?",
    },
    asks: true,
  },
};

export const moonBeatFor = (phase: EqPhaseName): MoonBeat => MOON_BEATS[phase];

/** Where an answer to a beat is written: Equilibrium, which already keeps Moon Focus, strategies and the journal. */
export const MOON_BEAT_ANSWER_HREF = "/build/equilibrium";
