// Proyectos del inicio (destacados) y de la página de proyectos; uno sin imágenes ni textOnly no se muestra
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;
export interface Project {
  id: string;
  name: string;
  featured: boolean;
  openSource: boolean;
  images: { dir: string; count: number; width?: number; height?: number };
  // Imagen compuesta para la tarjeta del inicio (pantallas sin texto), nombre base dentro de assets/img/<dir>/
  cover?: string;
  summary: Text;
  description: Text;
  highlights: Record<Lang, string[]>;
  facts: { label: Text; value: string | Text }[];
  stack: string;
  links: { label: Text; href: string | Text; primary?: boolean }[];
  textOnly?: boolean;
}

const gh = 'https://github.com/alaancuevas';

export const projects: Project[] = [
  {
    id: 'turnero',
    name: 'Turnero',
    featured: true,
    openSource: false,
    images: { dir: 'Turnero', count: 8 },
    cover: 'destacada',
    summary: {
      es: 'Una institución de salud necesitaba ordenar sus filas. Lo diseñé y lo desarrollé: tótems, pantallas de TV y celulares sincronizados en tiempo real, con roles, sesiones revocables y protección CSRF.',
      en: 'A healthcare institution needed to manage its queues. I designed and built the system: kiosks, TV screens and phones synced in real time, with roles, revocable sessions and CSRF protection.',
    },
    description: {
      es: 'Una institución de salud necesitaba ordenar sus filas. Lo diseñé y lo desarrollé: tótems, pantallas de TV y celulares sincronizados en tiempo real.',
      en: 'A healthcare institution needed to manage its queues. I designed and built the system: kiosks, TV screens and phones synced in real time.',
    },
    highlights: {
      es: [
        'Sincronización en tiempo real por WebSockets entre tótems, pantallas y celulares.',
        'Acceso por roles, sesiones revocables y protección CSRF.',
        'Mejorado a partir de lo que pedían quienes lo usaban.',
      ],
      en: [
        'Real-time sync over WebSockets between kiosks, screens and phones.',
        'Role-based access, revocable sessions and CSRF protection.',
        'Improved based on what its users asked for.',
      ],
    },
    facts: [
      { label: { es: 'Pacientes por mes', en: 'Patients a month' }, value: { es: '4.200+', en: '4,200+' } },
      { label: { es: 'Tests automáticos', en: 'Automated tests' }, value: '370+' },
    ],
    stack: 'Node.js · Express · Socket.IO · SQLite',
    links: [{ label: { es: 'Ver el reporte', en: 'See the report (in Spanish)' }, href: 'assets/docs/Reporte%20Anal%C3%ADtico%20de%20Rendimiento.pdf' }],
  },
  {
    id: 'localpdf',
    name: 'LocalPDF Hub',
    featured: true,
    openSource: true,
    images: { dir: 'LocalPDF_Hub', count: 7, width: 960, height: 600 },
    summary: {
      es: '13 herramientas para PDF e imágenes que trabajan en tu propia computadora: tus documentos nunca se suben a internet. Versiones para Windows y macOS.',
      en: '13 tools for PDFs and images that run on your own computer: your documents are never uploaded. Available for Windows and macOS.',
    },
    description: {
      es: 'Herramientas para PDF que trabajan en tu propia computadora: unir, dividir, comprimir, proteger y convertir, sin subir tus archivos a ningún lado.',
      en: 'PDF tools that run on your own computer: merge, split, compress, protect and convert, without uploading your files anywhere.',
    },
    highlights: {
      es: [
        'Un servidor local que solo atiende a su propia página: token de arranque en cada pedido y control de Host y Origin contra el DNS rebinding.',
        'Cada archivo se procesa en una carpeta temporal y se borra apenas tenés el resultado.',
        'Integración continua en Windows y macOS, con una prueba de la aplicación ya empaquetada.',
      ],
      en: [
        'A local server that only accepts requests from its own page: a launch token on every request, and Host and Origin header checks against DNS rebinding.',
        'Each file is processed in a temporary folder and deleted as soon as you have the result.',
        'Continuous integration on Windows and macOS, including a test of the packaged app.',
      ],
    },
    facts: [
      { label: { es: 'Herramientas', en: 'Tools' }, value: '13' },
      { label: { es: 'Tests automáticos', en: 'Automated tests' }, value: '170' },
      { label: { es: 'Sistemas', en: 'Platforms' }, value: 'Windows · macOS' },
    ],
    stack: 'Python · FastAPI · pypdf · pdf.js · PyInstaller',
    links: [
      { label: { es: 'Descargar', en: 'Download' }, href: `${gh}/LocalPDF-Hub/releases/latest`, primary: true },
      { label: { es: 'GitHub', en: 'GitHub' }, href: `${gh}/LocalPDF-Hub` },
    ],
  },
  {
    id: 'key2pad',
    name: 'Key2Pad',
    featured: true,
    openSource: true,
    images: { dir: 'Key2Pad', count: 6 },
    summary: {
      es: 'Convierte el teclado en un control de Xbox 360 virtual en Windows, con 31 perfiles listos y un editor para armar los tuyos.',
      en: 'Turns the keyboard into a virtual Xbox 360 controller on Windows, with 31 ready-made profiles and an editor to build your own.',
    },
    description: {
      es: 'Una aplicación de Windows que convierte el teclado en un control de Xbox 360 virtual. Sirve para jugar con teclado los juegos que solo aceptan joystick, y para que quien no tiene uno pueda jugar en cooperativo con sus amigos, también a través de Remote Play Together de Steam.',
      en: 'A Windows app that turns the keyboard into a virtual Xbox 360 controller. It lets you use a keyboard in games that only support a controller, and lets people without a controller play co-op with friends, including through Steam Remote Play Together.',
    },
    highlights: {
      es: [
        'Motor nativo en C++ sobre el driver ViGEmBus, con un overlay en pantalla.',
        'Editor de perfiles desde la 2.1: cualquier tecla en cualquier botón, prueba sobre un control dibujado antes de jugar y vuelta al original en los de fábrica.',
        'Perfiles para compartir en archivos .k2p con el nombre de su autor: quien los importa puede cambiar las teclas, pero no el nombre.',
        'Gratis desde la 2.0.0: sin cuentas, sin activación y sin telemetría.',
      ],
      en: [
        'Native C++ engine on top of the ViGEmBus driver, with an on-screen overlay.',
        'Profile editor since 2.1: any key on any button, a test on a drawn controller before you play, and a way back to the original for built-in profiles.',
        "Shareable profiles as .k2p files that carry the author's name: whoever imports one can change its keys, but not its name.",
        'Free since version 2.0.0: no accounts, no activation and no telemetry.',
      ],
    },
    facts: [{ label: { es: 'Perfiles listos', en: 'Ready-made profiles' }, value: '31' }],
    stack: 'C++ · TypeScript · Electron',
    links: [
      { label: { es: 'Descargar', en: 'Download' }, href: `${gh}/Key2Pad/releases/latest`, primary: true },
      { label: { es: 'GitHub', en: 'GitHub' }, href: `${gh}/Key2Pad` },
    ],
  },
  {
    id: 'daily-logic',
    name: 'daily-logic',
    featured: false,
    openSource: false,
    images: { dir: 'daily-logic', count: 0 },
    summary: { es: '', en: '' },
    description: {
      es: 'Práctica diaria de lógica de programación, al estilo de Duolingo, para no perder habilidad técnica en la era de la IA: un problema de la vida real, el código armado con bloques y el resultado que se calcula antes de ejecutar.',
      en: 'Daily programming logic practice, in the style of Duolingo, to keep technical skills sharp in the age of AI: a real-life problem, code assembled from blocks and a result you work out before running it.',
    },
    highlights: {
      es: ['Python que corre dentro del navegador, con Pyodide.', 'Repaso espaciado con FSRS para volver a lo que más cuesta.', 'Se instala como aplicación y funciona sin conexión.'],
      en: ['Python running inside the browser, with Pyodide.', 'Spaced repetition with FSRS to revisit what you find hardest.', 'Installs as an app and works offline.'],
    },
    facts: [],
    stack: 'Svelte 5 · Vite · Pyodide · Cloudflare',
    links: [{ label: { es: 'Probarla', en: 'Try it' }, href: 'https://daily-logic.daily-logic.workers.dev', primary: true }],
  },
  {
    id: 'tides',
    name: 'Tides of Luck',
    featured: false,
    openSource: false,
    images: { dir: 'Tides_of_Luck', count: 0 },
    summary: { es: '', en: '' },
    description: {
      es: 'Un mod de pesca para Minecraft Java 1.21.1, para Fabric, Forge y NeoForge.',
      en: 'A fishing mod for Minecraft Java Edition 1.21.1, on Fabric, Forge and NeoForge.',
    },
    highlights: {
      es: ['93 especies que dependen del lugar, la hora y el clima.', 'Un minijuego de captura y niveles del 1 al 100 con árbol de habilidades.', 'Torneos contra los aldeanos, un mercader ambulante y criaturas marinas.'],
      en: ['93 species that depend on location, time of day and weather.', 'A catching minigame and levels from 1 to 100 with a skill tree.', 'Tournaments against villagers, a traveling merchant and sea creatures.'],
    },
    facts: [],
    stack: 'Java · Fabric · Forge · NeoForge',
    links: [],
  },
  {
    id: 'nexus',
    name: 'NEXUS',
    featured: false,
    openSource: false,
    images: { dir: 'NEXUS', count: 0 },
    summary: { es: '', en: '' },
    description: {
      es: 'El entorno con el que desarrollo: yo diseño la solución y tomo las decisiones, y los agentes de IA implementan dentro de reglas que no dependen de su buena voluntad.',
      en: 'The environment I build with: I design the solution and make the decisions, and AI agents implement within rules that do not depend on their goodwill.',
    },
    highlights: {
      es: [
        'Ningún cambio se da por bueno sin una prueba automática que lo verifique y deje registro.',
        'Antes de tocar código, cada plan pasa por un auditor con reglas propias y estrictas: contrasta cada dato con la documentación y el código, revisa la seguridad y puede rechazarlo.',
        'Una compuerta bloquea los cambios en un proyecto mientras su plan no esté aprobado.',
        'Memoria entre sesiones: cada una arranca con el estado, las decisiones y el próximo paso de la anterior.',
        'Revisión visual de interfaces en tres anchos de pantalla y medición de rendimiento en dispositivos reales por la red local.',
        'Escaneo de secretos antes de cada commit y push, y comprobación de que el cambio llegó a GitHub.',
        'Cada error deja una lección escrita que se consulta en el trabajo siguiente.',
        'Servidor MCP propio (memoria, backlog y verificación) y memoria semántica con LanceDB.',
      ],
      en: [
        'No change counts as done without an automated test that verifies it and leaves a record.',
        'Before any code is touched, each plan goes through an auditor with its own strict rules: it checks every claim against the documentation and the code, reviews security and can reject the plan.',
        'A gate blocks changes to a project until its plan is approved.',
        'Memory across sessions: each one starts with the state, decisions and next step of the previous one.',
        'Visual review of interfaces at three screen widths, and performance measurement on real devices over the local network.',
        'Secret scanning before every commit and push, and a check that the change reached GitHub.',
        'Every mistake leaves a written lesson that is looked up in the next piece of work.',
        'Its own MCP server (memory, backlog and verification) and semantic memory with LanceDB.',
      ],
    },
    facts: [{ label: { es: 'Herramientas en su servidor MCP', en: 'Tools in its MCP server' }, value: '40+' }],
    stack: 'Node.js · MCP · LanceDB · Claude Code',
    links: [{ label: { es: 'Leer el caso de estudio', en: 'Read the case study' }, href: { es: 'es/case-security-tests.html', en: 'case-security-tests.html' }, primary: true }],
    // Se usa desde la terminal: se muestra solo con texto, sin capturas
    textOnly: true,
  },
];

export const shown = projects.filter((p) => p.images.count > 0 || p.textOnly);
export const featured = shown.filter((p) => p.featured);
export const factValue = (v: string | Text, lang: Lang) => (typeof v === 'string' ? v : v[lang]);
