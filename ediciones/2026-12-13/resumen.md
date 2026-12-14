# Semanario devsChile — semana del 7 al 13 de diciembre de 2026

<!-- Generado por scripts/generar_resumen.mjs desde propuesta.json. -->
<!-- Para ajustar el contenido, edita el JSON y vuelve a correr el script. -->

## La semana

**El rol del dev con agentes, el recorte de Spotify y 238 pegas nuevas**

La conversación más larga de la semana partió preguntando si alguien quiere **alejarse del desarrollo web** y derivó en qué hace hoy quien trabaja con agentes: se habló de sistemas embebidos y ciberseguridad como caminos posibles, y de cómo el rol ahora mezcla producto, soporte y DevOps. En herramientas, el **review de código con IA** tuvo su propia discusión: una opción open source de Alibaba se comparó con CodeRabbit en costo y tokens. En la industria, **Spotify anunció un recorte del 5%** de su personal y la conversación se fue a cómo funcionan los *workers council* en Alemania frente a los sindicatos locales.

**21 links · 5 temas · 238 pegas nuevas**

## Lo más comentado

- **[¿Leen los bots de IA el llms.txt, los alternates en Markdown, el SKILL.md o el MCP?](https://tornikeo.com/do-ai-bots-read-llms-txt-markdown-mcp/)** — Un experimento de **14 días** con 87.381 invocaciones miró qué formatos de descubrimiento usan realmente los bots. Los crawlers de búsqueda como Googlebot se quedan **solo con el HTML**, los **alternates en Markdown** sí los siguen ClaudeBot, ExaSearchBot y Applebot, y el **llms.txt** lo leen los agentes en vivo (ChatGPT-User, Claude-User, ExaUser). Para publicar, **curl le ganó 196 a 1 al MCP**. · compartido por `jorgeepunan`
- **[Earth 64: cualquier lugar de la Tierra como nivel de Super Mario 64](https://supermochi64.github.io/earth64/)** — Elige una zona en el mapa y la app construye sus calles, árboles y terreno en un **ROM de Super Mario 64** que corre en el navegador. Pide subir tu propia copia del juego: la app solo agrega el nivel. · compartido por `livercake`
- **[Alien Metal, de King Gizzard & The Lizard Wizard](https://kinggizzard.bandcamp.com/album/alien-metal)** — La banda cambió de registro y sacó un disco **electrónico**, hecho con **sintetizadores modulares**. Originalmente iba a ser un lanzamiento doble junto a *Entropy*. · compartido por `livercake`
- **[Frank Miller, historietista detrás de Batman: The Dark Knight Returns y Sin City, muere a los 69 años](https://www.hollywoodreporter.com/movies/movie-news/frank-miller-dead-batman-dark-knight-returns-sin-city-1236771716/)** — El escritor y dibujante detrás de **Daredevil: Born Again**, **Batman: Year One** y **300** revolucionó el cómic con un estilo que marcó a toda una generación de lectores. · compartido por `carlo`
- **[Spotify recortará el 5% de su personal y anticipa más reducciones en 2027](https://www.cnbc.com/2026/12/09/spotify-layoff-workforce-job-cuts.html)** — Spotify **reducirá cerca del 5%** de su personal como parte de una reorganización que podría traer más recortes el próximo año. En Alemania y Países Bajos los cambios pasan por consulta a los **workers council**. · compartido por `janogonzalez`

## Proyectos de la comunidad

Lo que se está construyendo acá. Cada semana elegimos uno o dos desde los issues del repositorio.

- **[Georg md](https://www.dasgeorg.cc/md/)** — Un **editor de Markdown nativo para macOS**, liviano: se formatea mientras escribes, con Quick Look y **sin telemetría**. Los archivos quedan como `.md` planos. · compartido por `jorgeepunan`

## IA y agentes

- **[Open Code Review: review de código open source de Alibaba](https://github.com/alibaba/open-code-review)** — Una herramienta de **arquitectura híbrida** —pipelines deterministas más un agente LLM— que entrega comentarios por línea. En el hilo la compararon con CodeRabbit: según se citó, usa **cerca de un noveno de los tokens** de un agente general, a costa de encontrar menos problemas, y para algunos resultó más barato pagar un servicio que mantener la infraestructura propia. · compartido por `arveja`
- **[All Code Is Slop (Except Mine)](https://www.youtube.com/watch?v=O_zcc6Xl12g)** — Una charla sobre lo que cuesta **entender código que no pasó por tus manos** y sobre cómo mantener el criterio propio cuando el que escribe es un agente. · compartido por `arveja`
- **[Curso de agentes de IA de Hugging Face](https://huggingface.co/learn/agents-course/unit0/introduction)** — Un curso **gratis** para aprender a construir agentes, desde la introducción hasta frameworks como smolagents y LangGraph, con una unidad extra de **observabilidad y evaluación** y un proyecto final con certificación. · compartido por `carlo`
- **[Anvil, la app que armé para medir el rendimiento real de mi PC](https://log.devschile.cl/anvil-la-app-que-arme-para-medir-el-rendimiento-real-de-mi-pc/)** — Un post del **Log de devsChile** sobre **IA local**: cómo el motor **Strata** reparte un modelo entre tarjeta de video, RAM y disco para correr uno de **763 mil millones de parámetros** en un PC común, y las reglas que sigue el autor para medir velocidad con datos y no a ojo. Cierra con una guía de cuánto hardware conviene comprar según el presupuesto. · compartido por `lucioadons`
  - [Anvil](https://anvil.neorgon.com/)

## Desarrollo y frontend

- **[Garo: un lenguaje orientado a arreglos con operadores compuestos](https://garo-lang.interjectedfuture.com)** — Cada operador es **una sílaba** armada a partir de lo que hace, sobre qué corre y cómo termina. Se puede probar en el navegador. · compartido por `janogonzalez`
- **[Materia UI: la interfaz de Final Fantasy VII para React](https://www.materia-ui.com/)** — **45 componentes pixel-perfect** de Final Fantasy VII, **6 temas de color** de las ventanas clásicas y los efectos de sonido del menú incluidos. · compartido por `camilorivera86`
- **[Jiggicons: más de 6.000 íconos animados con sonido espacial](https://jiggicons.com/)** — Íconos que **se mueven y suenan** como lo que representan, con audio espacial. Pago único, sin suscripción. · compartido por `jorgeepunan`

## Juegos

- **[Caves of Qud: Diaspora, la primera expansión de Caves of Qud](https://store.steampowered.com/app/5249200/Caves_of_Qud_Diaspora/)** — Juega como **planta o animal mutado** con nuevas mutaciones, criaturas, objetos y **caravanas nómades**. En el canal la compararon con el modo aventura de Dwarf Fortress, pero con historia propia. · compartido por `gmq`

## Trabajo e industria

- **[Claude Corps: un fellowship pagado de Anthropic y CodePath para construir IA en organizaciones sin fines de lucro](https://www.codepath.org/claude-corps)** — Un programa de **12 meses**, a tiempo completo y con un sueldo de **85.000 dólares**, para construir herramientas de IA dentro de una organización sin fines de lucro en Estados Unidos. No exige título ni experiencia previa en programación: el primer paso son dos cursos online gratis. · compartido por `jorgeepunan`
- **[SaveMoney: IA para finanzas personales, y la duda de conectar el banco](https://savemoney.cl/)** — Organiza las finanzas **conectando el banco** o contándole los gastos a una asistente en la app. La conversación se inclinó por **no entregar credenciales** a servicios de terceros: una persona contó que lo usa solo para buscar descuentos, sin cuentas vinculadas. · compartido por `eseceve`

## Comunidad

- **[Claude Frontier Academy: la academia de Anthropic para formar 10.000 ingenieros](https://www.anthropic.com/news/claude-frontier-academy)** — Un programa **presencial de varios días** en San Francisco, Nueva York y Londres, seguido de una **residencia de 12 semanas**. Anthropic invierte **100 millones de dólares** para formar a 10.000 ingenieros hasta fines de 2027. La participación es por **nominación de la empresa**. · compartido por `lucioadons`

## También sonaron

- [State of AI 2026, el estudio de OpenRouter](https://openrouter.ai/state-of-ai/2026)
- [pstack, el set de skills que usa a diario un ingeniero de Cursor](https://github.com/cursor/plugins/tree/main/pstack)
- [GPT-6.3 Astra, el nuevo modelo insignia de OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

## Pegas de la semana

La semana cerró con **238 pegas nuevas** publicadas en pegas.devschile.cl: **87 declaradas remotas** y **76 con sueldo** a la vista. La tanda más grande llegó el viernes, con **84** de una vez.

- **[Senior Back-end Engineer (Kotlin), Real Time Market Data](https://www.getonbrd.com/empleos/desarrollo-mobile/senior-backend-engineer-kotlin-real-time-market-data-scanz-remote)** · Scanz · remoto · USD 4.500–6.000/mes
- **[Ingeniero Back-end](https://www.getonbrd.com/empleos/programacion/ingeniero-backend-tazki-santiago)** · Tazki · Santiago · USD 2.900–3.900/mes

[Ver todas las pegas →](https://pegas.devschile.cl)

## Cierre

> Que el próximo commit venga con contexto y sin sorpresas.

**Regalo de Navidad devsChile — Tienda devsChile:** Stickers, chapitas, tazones, imanes y el **kit swag** con su pato de goma, con **envío a domicilio** o retiro. Hay productos en oferta y **descuento para miembros Gold** de devsChile, y en preventa la tabla de madera nativa hecha a mano junto a VC Taller. · [Comprar en la tienda →](https://tienda.devschile.cl/)
