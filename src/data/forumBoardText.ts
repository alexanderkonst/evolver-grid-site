/**
 * Forum board names and one-line descriptions in Russian and Spanish (row 7 judge, 2026-12-25).
 * Module text in src/data/etalonFacets.ts is English only (the docs are), so a board looks up its
 * translation here by module id. English stays in etalonFacets.ts; a missing entry falls back to it.
 * A test keeps the keys equal to forumBoards.
 */
export type BoardText = { name: string; what: string };
export type BoardTextLang = "ru" | "es";

export const forumBoardText: Record<string, Record<BoardTextLang, BoardText>> = {
  // 1 · Theory of Everything
  "universal-ontology": {
    ru: { name: "Универсальная онтология", what: "Карта реальности как голонов: целых, которые являются частями больших целых, и все они растут." },
    es: { name: "Ontología universal", what: "Un mapa de la realidad como holones: totalidades que son partes de totalidades mayores, y todas crecen." },
  },
  "mathematical-formalization": {
    ru: { name: "Математическая формализация", what: "Онтология, записанная как математика." },
    es: { name: "Formalización matemática", what: "La ontología escrita como matemática." },
  },
  "physical-formalization": {
    ru: { name: "Физическая формализация", what: "Онтология, связанная с физикой." },
    es: { name: "Formalización física", what: "La ontología conectada con la física." },
  },
  "holonic-taxonomy-of-knowledge": {
    ru: { name: "Голоническая таксономия областей знания", what: "Все области знания на одном дереве." },
    es: { name: "Taxonomía holónica de los campos del conocimiento", what: "Todos los campos del conocimiento en un solo árbol." },
  },
  "modular-applied-theories": {
    ru: { name: "Модульные прикладные теории", what: "Небольшие теории, которые можно применять по одной." },
    es: { name: "Teorías aplicadas modulares", what: "Teorías pequeñas que se pueden aplicar de una en una." },
  },
  "primitives-maps": {
    ru: { name: "Таксономия и эволюционные карты примитивов", what: "Мельчайшие части каждой области и то, как они растут со временем." },
    es: { name: "Taxonomía y mapas evolutivos de primitivos", what: "Las partes más pequeñas de cada dominio y cómo crecen con el tiempo." },
  },
  "knowledge-graph": {
    ru: { name: "Граф знаний, обучение", what: "Источники, собранные в один граф, по которому человек может учиться." },
    es: { name: "Grafo de conocimiento, aprendizaje", what: "Fuentes unidas en un solo grafo del que una persona puede aprender." },
  },
  "research-collaboration": {
    ru: { name: "Исследовательское сотрудничество", what: "Открытая лаборатория, где авторы вносят свои работы в целое." },
    es: { name: "Colaboración de investigación", what: "Un laboratorio abierto donde los autores aportan su trabajo al todo." },
  },
  // 2 · I / the Game
  "the-game": {
    ru: { name: "Игра (и обучение)", what: "Игра «Быть собой»: браузерная игра о вашей собственной жизни." },
    es: { name: "El juego (y el tutorial)", what: "El Juego de Ser Yo: un juego de navegador sobre tu propia vida." },
  },
  "heros-path": {
    ru: { name: "Путь героя", what: "Семь шагов: узнать себя, учиться, обряды перехода, своё дело, найти своих людей, самоорганизация, вести в реальной жизни." },
    es: { name: "El camino del héroe", what: "Siete pasos: conocerte, aprender, ritos de paso, tu propio negocio, encontrar a tu gente, autoorganizarte, liderar en la vida real." },
  },
  "cult-design": {
    ru: { name: "Культовый статус, дизайн", what: "Дизайн, который люди любят и узнают с первого взгляда." },
    es: { name: "Estatus de culto, diseño", what: "Un diseño que la gente ama y reconoce de un vistazo." },
  },
  "cult-game-parts": {
    ru: { name: "Сборка из частей культовых игр", what: "Игра, собранная из частей, которые сработали в любимых играх." },
    es: { name: "Ensamblaje con partes de juegos de culto", what: "El juego construido con partes que funcionaron en juegos queridos." },
  },
  "game-navigation": {
    ru: { name: "Навигация: панели, курсор, пять стихий", what: "Как вы перемещаетесь по игре." },
    es: { name: "Navegación: paneles, cursor, cinco elementos", what: "Cómo te mueves por el juego." },
  },
  "villages-and-spaces": {
    ru: { name: "Деревни и пространства", what: "Цифровая деревня с домом и местами в ней." },
    es: { name: "Aldeas y espacios", what: "Una aldea digital con una casa y lugares en ella." },
  },
  "build-your-own": {
    ru: { name: "Постройте своё: деревню, приложение, магазин", what: "Игроки строят свою деревню, приложение или магазин." },
    es: { name: "Construye lo tuyo: aldea, app, tienda", what: "Los jugadores construyen su propia aldea, app o tienda." },
  },
  "real-architecture": {
    ru: { name: "Реальная архитектура растущих центров", what: "Вдохновение из настоящих мест, где растут новые способы жить." },
    es: { name: "Arquitectura real de centros en crecimiento", what: "Inspiración de lugares reales donde crecen nuevas formas de vivir." },
  },
  "no-xp": {
    ru: { name: "Без опыта, уровней и сравнения людей", what: "Правило дизайна: игра никогда не ранжирует людей." },
    es: { name: "Sin XP, niveles ni comparar personas", what: "Una regla de diseño: el juego nunca clasifica a las personas." },
  },
  "skill-tree": {
    ru: { name: "Древо сдвигов и навыков", what: "Древо сдвигов и навыков с библиотекой бесплатных трансформационных ресурсов." },
    es: { name: "Árbol de cambios y habilidades", what: "Un árbol de cambios y habilidades, con una biblioteca de recursos transformacionales gratuitos." },
  },
  "growth-systems": {
    ru: { name: "Реальные системы роста для древа навыков", what: "Настоящие карты человеческого развития под древом навыков." },
    es: { name: "Sistemas reales de crecimiento para el árbol de habilidades", what: "Mapas reales del desarrollo humano bajo el árbol de habilidades." },
  },
  "art-gallery": {
    ru: { name: "Галерея искусства", what: "Галерея искусства внутри игры." },
    es: { name: "Galería de arte", what: "Una galería de arte dentro del juego." },
  },
  "yellow-pages": {
    ru: { name: "Жёлтые страницы людей и магазинов", what: "Каталог людей и магазинов." },
    es: { name: "Páginas amarillas de personas y tiendas", what: "Un directorio de personas y tiendas." },
  },
  messenger: {
    ru: { name: "Мессенджер", what: "Комната рядом с каждым модулем и Круг лидеров: наш собственный форум." },
    es: { name: "Mensajero", what: "Una sala junto a cada módulo, más el Círculo de liderazgo, como nuestro propio foro." },
  },
  "bulletin-board": {
    ru: { name: "Доска объявлений", what: "Тот же форум как доска: темы, которые оседают в модуле." },
    es: { name: "Tablón de anuncios", what: "El mismo foro usado como tablón: hilos que se asientan en el módulo." },
  },
  // 3 · Meta-Etalon
  scales: {
    ru: { name: "Я → пара → деревня → регион → сеть", what: "Один и тот же узор на каждом масштабе: от одного человека до сети деревень." },
    es: { name: "Yo → pareja → aldea → región → red", what: "El mismo patrón en cada escala, de una persona a una red de aldeas." },
  },
  "path-growth-form": {
    ru: { name: "Путь · Рост · Форма", what: "Три эталона: голона (Форма), создания эталонов (Рост), голонавигации (Путь)." },
    es: { name: "Camino · Crecimiento · Forma", what: "Tres etalones: del holón (Forma), de construir etalones (Crecimiento), de la holonavegación (Camino)." },
  },
  "catalog-and-router": {
    ru: { name: "Каталог и маршрутизатор", what: "Один каталог всех эталонов и маршрутизатор, который подбирает нужные для задачи." },
    es: { name: "Catálogo y enrutador", what: "Un catálogo de todos los etalones y un enrutador que elige los adecuados para una tarea." },
  },
  "shift-shop": {
    ru: { name: "Магазин сдвигов", what: "Голонический магазин приложений, который продаёт сдвиги, а не инструменты." },
    es: { name: "La tienda de cambios", what: "Una tienda de apps holónica que vende cambios, no herramientas." },
  },
  "shift-as-product": {
    ru: { name: "Сдвиг = эталон = продукт = кнопка", what: "Одна единица: сдвиг одновременно эталон, продукт и кнопка." },
    es: { name: "Cambio = etalón = producto = botón", what: "Una sola unidad: un cambio es a la vez etalón, producto y botón." },
  },
  "building-apps": {
    ru: { name: "Эталон создания приложений", what: "Как приложение проходит путь от идеи до готового." },
    es: { name: "Etalón de construcción de apps", what: "Cómo una app pasa de la idea a estar construida." },
  },
  "wizard-and-template": {
    ru: { name: "Эталон = мастер + шаблон", what: "Форма каждого эталона." },
    es: { name: "Etalón = asistente + plantilla", what: "La forma de cada etalón." },
  },
  // 4 · Console
  "ai-trinity": {
    ru: { name: "Модель · гиперперсонализация · активация", what: "Ядро нашего ИИ: хорошая модель, знание человека и активация его потенциала." },
    es: { name: "Modelo · hiperpersonalización · activación", what: "El núcleo de nuestra IA: un buen modelo, conocer a la persona y activar su potencial." },
  },
  "console-of-etalons": {
    ru: { name: "Пульт эталонов", what: "Кнопки, сдвиги и навыки, и их сочетания." },
    es: { name: "Consola de etalones", what: "Botones, cambios y habilidades, y combinaciones de ellos." },
  },
  "hyper-personalization": {
    ru: { name: "Гиперперсонализация", what: "ИИ знает, кто вы, а не только что вы сказали." },
    es: { name: "Hiperpersonalización", what: "La IA sabe quién eres, no solo lo que dijiste." },
  },
  "activation-of-potential": {
    ru: { name: "Активация потенциала", what: "ИИ помогает сделать ваш следующий настоящий шаг и по ходу улучшает сам себя." },
    es: { name: "Activación del potencial", what: "La IA te ayuda a dar tu siguiente paso real y se mejora a sí misma al hacerlo." },
  },
  "golden-age-harness": {
    ru: { name: "ИИ-обвязка и исчезающие интерфейсы", what: "Машинное отделение вокруг модели и интерфейсы, которые уходят с дороги." },
    es: { name: "Arnés de IA e interfaces que desaparecen", what: "La sala de máquinas alrededor del modelo e interfaces que se apartan del camino." },
  },
  "token-payment": {
    ru: { name: "Токен как оплата плюс комиссия", what: "Вы платите передовым моделям по их цене плюс видимая комиссия; непередовые модели бесплатны." },
    es: { name: "Token como pago más comisión", what: "Pagas a los modelos de frontera a su precio más una comisión visible; los modelos que no son de frontera son gratis." },
  },
  // 5 · Uniqueness & collective
  "uniqueness-scanner": {
    ru: { name: "Сканер уникальности", what: "Находит суть человека, его направление и ресурсы." },
    es: { name: "Escáner de unicidad", what: "Encuentra la esencia, la dirección y los recursos de una persona." },
  },
  "unique-business-canvas": {
    ru: { name: "Холст уникального бизнеса", what: "Бизнес, нарисованный из уникальности одного человека, на одной странице." },
    es: { name: "Lienzo de negocio único", what: "Un negocio dibujado desde la unicidad de una persona, en una página." },
  },
  excalibur: {
    ru: { name: "Эскалибур / эталон PMF", what: "Находит единственное предложение, которое подходит рынку." },
    es: { name: "Excalibur / etalón PMF", what: "Encuentra la única oferta que encaja con el mercado." },
  },
  "pmf-built": {
    ru: { name: "PMF / BUILT: сессия и контейнер", what: "Сессия, которая меняет человека, и то, что она после себя оставляет." },
    es: { name: "PMF / BUILT: sesión y contenedor", what: "La sesión que cambia a alguien y lo que deja tras de sí." },
  },
  "modular-collaboration": {
    ru: { name: "Модульное сотрудничество", what: "Условия, приём, бизнес-модель и операции для совместной работы по модулям." },
    es: { name: "Colaboración modular", what: "Términos, admisión, modelo de negocio y operaciones para trabajar juntos por módulos." },
  },
  "founders-collective": {
    ru: { name: "Коллектив основателей", what: "Основатели, которые учатся вместе, сближаются, делят общую книгу и условия и самоорганизуются." },
    es: { name: "Colectivo de fundadores", what: "Fundadores que aprenden juntos, crean vínculos, comparten un libro y términos, y se autoorganizan." },
  },
  "bounty-system": {
    ru: { name: "Простая система наград", what: "Коллектив публикует задачу с наградой; кто её сделает, тому платят." },
    es: { name: "Sistema simple de recompensas", what: "El colectivo publica una tarea con recompensa; quien la haga recibe el pago." },
  },
  "economy-of-change": {
    ru: { name: "Экономика авторства, мастерства и трансформации", what: "Деньги идут тому, кто сделал изменение возможным, когда изменение показано." },
    es: { name: "Economía de la autoría, la maestría y la transformación", what: "El dinero fluye hacia quien hizo posible un cambio, una vez que el cambio se muestra." },
  },
  // 6 · Etalons & technologies
  "phase-shift-library": {
    ru: { name: "Библиотека технологий фазового сдвига", what: "Именованная открытая библиотека методов, меняющих состояние." },
    es: { name: "Biblioteca de tecnologías de cambio de fase", what: "Una biblioteca abierta y nombrada de métodos que cambian un estado." },
  },
  "living-etalons": {
    ru: { name: "Живые фрактальные эталоны", what: "Мастера и шаблоны для ИИ и людей, которые становятся лучше при каждом использовании." },
    es: { name: "Etalones fractales vivos", what: "Asistentes y plantillas para IA y humanos que mejoran con cada uso." },
  },
  infographics: {
    ru: { name: "Инфографика, иконография", what: "Образы, которые несут один сдвиг с первого взгляда." },
    es: { name: "Infografías, iconografía", what: "Imágenes que transmiten un cambio de un vistazo." },
  },
  "interface-design": {
    ru: { name: "Дизайн интерфейсов", what: "Интерфейсы, которые новичок понимает за секунды." },
    es: { name: "Diseño de interfaces", what: "Interfaces que un principiante entiende en segundos." },
  },
  "insight-to-button": {
    ru: { name: "Инсайт → продукт → кнопка → каталог", what: "Цепочка от инсайта до кнопки в каталоге." },
    es: { name: "Intuición → producto → botón → catálogo", what: "La cadena que va de una intuición a un botón en el catálogo." },
  },
  equilibrium: {
    ru: { name: "Equilibrium: улучшения", what: "Equilibrium, наш движок задач, и его ближайшие улучшения." },
    es: { name: "Equilibrium: mejoras", what: "Equilibrium, nuestro motor de tareas, y sus próximas mejoras." },
  },
};

/** Board name and description in the reader's language; English (or any other language) keeps the source text. */
export function boardText(moduleId: string | null | undefined, lang: string, en: { name: string; what?: string }): { name: string; what?: string } {
  const key = lang?.slice(0, 2);
  const row = moduleId && (key === "ru" || key === "es") ? forumBoardText[moduleId]?.[key] : undefined;
  return row ? { name: row.name, what: row.what } : en;
}
