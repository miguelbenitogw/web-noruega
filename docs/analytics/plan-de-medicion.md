# Plan de medición — globalworking.no (GA4)

Última revisión: 17-12-2026 · Código: `src/lib/clickTracking.js`, `src/lib/analytics.js`

## 1. Para qué medimos

La web tiene un objetivo: que un responsable de una kommune noruega que necesita
sykepleiere fijas **nos contacte** (formulario, e-mail o teléfono) o **pida acceso al
Talentportalen**. Todo lo que se mide responde a una de estas preguntas:

1. **¿Cuántos contactan y por qué vía?** (formulario, e-mail, teléfono, persona concreta).
2. **¿Qué páginas y qué botones llevan al contacto?** (qué CTA funciona y cuál sobra).
3. **¿Interesa el Talentportalen?** (omvisning empezada/terminada, «Be om tilgang», «Logg inn»).
4. **¿Qué contenido convence?** (comparación vikar/fijo, preguntas frecuentes, vídeos, prensa).
5. **¿Dónde se pierde la gente?** (llegan al bloque de contacto pero no hacen clic; empiezan el formulario y no lo envían).

Lo que no responde a ninguna pregunta no se mide.

## 2. Limitación importante: solo se mide a quien acepta cookies

Desde el 16-12-2026 Google Analytics **solo se carga si el visitante pulsa «Godta»** en el
aviso de cookies. Sin aceptar no se manda nada a Google, ni siquiera pings anónimos
(decisión aprobada por el cliente; ver la cabecera de `src/lib/analytics.js`).

Consecuencias para leer los informes:

- Las cifras de GA4 son **una muestra** (los que aceptan), no el total de visitas. Hay que
  mirar **tasas y proporciones** (qué % de quien ve /talentportalen pulsa «Be om tilgang»),
  no números absolutos.
- Para el volumen real de visitas desde Google, la fuente es **Search Console**.
- Para el número real de contactos, la fuente es **el buzón** (EmailJS / kontakt@): GA4 solo
  verá los envíos de quien aceptó cookies.
- Quien retira el consentimiento («Endre samtykke» en el pie) deja de enviar eventos al
  instante.

## 3. Cómo está hecho (para desarrolladores)

- **Una sola escucha delegada** (`installInteractionTracking()` en `App.jsx`) en fase de
  captura sobre `document`. No hay `onClick` de medición repartidos por los componentes.
- Reglas automáticas: `mailto:` → `click_email`; `tel:` → `click_phone`; enlaces al portal →
  `portal_access_click`; enlaces de la cabecera y el pie → `nav_click`; `<summary>` de un
  `<details>` cerrado → `faq_open`; `.knapp` y `.lenkepil` → `cta_click`.
- Marcado explícito con atributos cuando hace falta otro evento o parámetros:
  `data-track="evento"`, `data-track-<param>="valor"` (→ parámetro `param` en snake_case),
  `data-track-when="open"` (solo cuenta al abrir), `data-track-location` (en un contenedor:
  fija el `location` de todo lo de dentro), `data-track-view="nombre"` (sección que dispara
  `section_view`), `data-track-form="nombre"` (formulario que dispara `form_start`).
- `location` automático: `hero` en los heros, el `data-track-view` o el `id` de la
  `<section>`, o su título (h2) en snake_case.
- **Sin datos personales**: nunca se envían direcciones, teléfonos, nombres ni texto del
  formulario. Se envían rótulos de botones, preguntas del FAQ, ids de sección y de vídeo.
- Todos los eventos llevan además `page_path`, `page_location` y `page_title`.

Para añadir un botón nuevo: si tiene clase `.knapp` ya se mide como `cta_click`. Si debe
ser otro evento, añade `data-track="…"` y sus `data-track-…`.

## 4. Eventos

### 4.1 Conversiones (marcar como «evento clave» en GA4)

| Evento | Cuándo | Parámetros | Pregunta que responde |
|---|---|---|---|
| `generate_lead` | Formulario de /kontakt enviado con éxito | `lead_type`, `method` (`contact_form`, `kandidat_form`) | ¿Cuántos contactos por formulario? (el evento recomendado por GA4 para leads) |
| `click_email` | Clic en cualquier `mailto:` | `location` (`kontakt`, `visittkort`, `hero`, `kontakt_generell`, `kontaktperson`…) | ¿Cuántos prefieren escribir un e-mail, y desde qué bloque? |
| `click_phone` | Clic en cualquier `tel:` | `location` (igual que arriba) | ¿Cuántos llaman? (en móvil, el clic abre la llamada) |
| `portal_access_click` | «Logg inn på portalen», «Be om tilgang» (página y omvisning) | `location`, `cta` (`logg_inn_pa_portalen`, `be_om_tilgang`) | ¿Cuántas kommuner quieren entrar o pedir acceso al portal? |
| `tour_complete` | La omvisning abierta en grande llega al último capítulo («Kom i gang») | `location` | ¿Cuántos ven el recorrido del portal entero? |

### 4.2 Navegación y llamadas a la acción

| Evento | Cuándo | Parámetros | Pregunta que responde |
|---|---|---|---|
| `cta_click` | Clic en un botón `.knapp` o enlace con flecha `.lenkepil` (heros, secciones, «Kontakt» de la cabecera, bloque de contacto) | `location`, `cta` (rótulo en snake_case), `link_url` | ¿Qué botones se usan y cuáles no? ¿Qué CTA del hero lleva más gente a seguir? |
| `nav_click` | Enlace del menú o del pie | `location` (`header`, `mobile_menu`, `footer`), `label`, `link_url` | ¿Se usa el menú? ¿Qué apartado interesa primero? ¿En móvil se abre el menú? |
| `form_start` | Primer foco en el formulario de /kontakt (una vez por página) | `form_name` (`kontakt`), `location` | ¿Cuántos empiezan el formulario y no lo envían? (frente a `generate_lead`) |
| `section_view` | Una sección clave entra en pantalla (35 %), una vez por página | `section` (`kontakt`, `vikar_eller_fast`, `kart`, `omvisning`, `sammenligning`) | ¿Llega la gente al bloque de contacto? ¿Ve la comparación? |

### 4.3 Contenido

| Evento | Cuándo | Parámetros | Pregunta que responde |
|---|---|---|---|
| `tour_start` | Botón «Start omvisningen» de /talentportalen | `location` | ¿Cuántos quieren ver cómo funciona el portal? |
| `tour_progress` | Cada capítulo de la omvisning abierta en grande (una vez por capítulo y apertura) | `chapter` (1–9), `chapter_name`, `location` | ¿Hasta dónde llegan? ¿En qué capítulo abandonan? |
| `video_play` | Clic en la miniatura de un vídeo (VideoLightbox) | `video_id`, `location` | ¿Se ven los vídeos? ¿Cuál? |
| `faq_open` | Se abre una pregunta frecuente (portada, /vikar-eller-fast-sykepleier, /kontakt, /om-oss) | `question`, `location` | ¿Qué dudas tienen las kommuner? (material para textos y para ventas) |
| `les_mer_open` | Se abre un «Les mer» o un pliegue (solo móvil) | `section`, `label` (en pliegues con título) | ¿Se lee el texto plegado en móvil? |
| `vis_alle_click` | «Vis alle» de listas recortadas (solo móvil) | `section` | ¿Alguien quiere ver más de lo que enseñamos? |
| `compare_toggle` | Interruptor Fast/Vikar de la tabla de comparación (móvil) | `choice` (`fast`, `vikar`), `location` | ¿Se usa la comparación? ¿Miran la columna vikar? |
| `compare_moment` | Momento de la línea del tiempo de la comparación (escritorio, /vikar-eller-fast-sykepleier): «Før første vakt», «De første månedene», «Over tid» | `label` (`for_forste_vakt`, `de_forste_manedene`, `over_tid`), `location` | ¿Recorren la comparación en escritorio? ¿Hasta qué momento llegan? |
| `media_click` | Clic en una noticia de prensa (sale a otro medio) | `outlet`, `kommune`, `location` | ¿Qué prensa da credibilidad? ¿De qué municipios se interesan? |
| `news_filter` | Clic en un filtro de /nyheter | `filter`, `location` | ¿Qué tipo de contenido buscan (artículos, prensa…)? |
| `map_click` | Enlace al mapa de la oficina de Alicante en /kontakt | `office`, `location` | ¿Alguien busca la oficina física? |

### 4.4 Heredados y de servicio (siguen vivos)

| Evento | Dónde | Nota |
|---|---|---|
| `page_view` | Todas | Se manda a mano (`send_page_view: false`) |
| `contact_submit` | Formulario /kontakt | Duplica a `generate_lead`; útil solo con `contact_type`. No marcar como clave |
| `contact_error`, `contact_blocked_bot` | Formulario /kontakt | `reason`: diagnóstico de fallos y bots |
| `kandidat_submit`, `kandidat_error`, `kandidat_blocked_bot` | Formulario de candidatos (Spansk i Alicante) | Público candidato, no kommune |
| `cookie_consent_accept` | Aviso de cookies | Es el primer evento de cada visitante medido |
| `news_open` | Al abrir un artículo (`slug`, `tag`) | Lectura de artículos |
| `news_card_click`, `news_related_click` | Tarjetas de artículos en páginas antiguas y relacionados | Antes `news_read_more_click` / `news_open` al hacer clic: unificados |
| `cta_click` en páginas antiguas | Spansk i Alicante, Helsenorsk… | Ya seguían la convención `{location, cta}` |

Además, si la **medición mejorada** de GA4 está activa, Google cuenta solo `scroll`,
`click` saliente (`outbound`), `file_download` y `video_*` de YouTube. Ver 5.1.

## 5. Guía paso a paso en GA4

Todo esto se hace en <https://analytics.google.com>, en la propiedad de globalworking.no,
con un usuario con rol de **Editor** o superior. Son cambios de configuración de la
cuenta: los tiene que hacer el responsable de la cuenta.

### 5.1 Revisar la medición mejorada

1. **Administrar** (rueda abajo a la izquierda) → **Flujos de datos** → el flujo web de
   globalworking.no.
2. En **Medición mejorada**, pulsa la rueda:
   - **Desplazamientos**: activado.
   - **Clics salientes**: activado (cubre los enlaces externos que no tienen evento propio).
   - **Búsqueda en el sitio**: desactivado (la web no tiene buscador).
   - **Interacciones con formularios**: **desactivado**. El formulario se envía por
     EmailJS sin recargar y GA4 lo mide mal; además usa el mismo nombre `form_start` que
     nuestro evento. Ya medimos `form_start` y `generate_lead` a mano.
   - **Interacciones con vídeos**: da igual (los vídeos van en `youtube-nocookie` y no los
     ve); contamos `video_play` al pulsar.
   - **Descargas de archivos**: activado.
3. Guarda.

### 5.2 Registrar las dimensiones personalizadas

Sin este paso los parámetros llegan a GA4 pero **no se pueden usar en informes**.

1. **Administrar** → **Visualización de datos** → **Definiciones personalizadas** →
   **Crear dimensión personalizada**.
2. Crea una por fila. Ámbito: **Evento** en todas.

| Nombre de la dimensión | Parámetro de evento |
|---|---|
| Ubicación | `location` |
| CTA | `cta` |
| Etiqueta | `label` |
| Sección | `section` |
| Pregunta FAQ | `question` |
| ID de vídeo | `video_id` |
| Medio | `outlet` |
| Kommune (prensa) | `kommune` |
| Filtro noticias | `filter` |
| Capítulo omvisning | `chapter_name` |
| Elección comparación | `choice` |
| Formulario | `form_name` |
| Tipo de lead | `lead_type` |
| Método de lead | `method` |
| Motivo (errores) | `reason` |
| URL del enlace | `link_url` |

3. Opcional, como **métrica personalizada** (Unidad: estándar): `chapter` → «Nº de capítulo».

Notas: las dimensiones solo muestran datos **desde el día en que se crean** (no hacia atrás),
y tardan hasta 24-48 h en aparecer. La propiedad gratuita permite 50 dimensiones de evento:
aquí usamos 16.

### 5.3 Marcar los eventos clave (conversiones)

1. Los eventos deben haber llegado al menos una vez (después de publicar, entra en la web,
   acepta cookies y pulsa cada cosa; o espera un día).
2. **Administrar** → **Visualización de datos** → **Eventos**.
3. En la columna **Marcar como evento clave**, activa:
   - `generate_lead` ← el principal
   - `click_email`
   - `click_phone`
   - `portal_access_click`
   - `tour_complete`
4. Si algún evento aún no sale en la lista: **Eventos clave** → **Nuevo evento clave** y
   escribe el nombre exacto.

### 5.4 Comprobar que llega (DebugView)

1. Instala la extensión de Chrome **Google Analytics Debugger** y actívala.
2. Abre globalworking.no, acepta cookies y pulsa botones.
3. GA4 → **Administrar** → **DebugView**: los eventos aparecen en segundos con sus
   parámetros. También sirve **Informes → Tiempo real**.

### 5.5 Informes recomendados

**a) Embudo portada → página → contacto** (Explorar → **Exploración de embudo**)

1. **Explorar** → **Exploración de embudo** → nombre «Embudo contacto».
2. Pasos (lápiz en **Pasos**):
   1. «Portada»: evento `page_view` con el parámetro `page_path` exactamente igual a `/`.
   2. «Página de servicio»: `page_view` con `page_path` coincide con la expresión regular
      `^/(vikar-eller-fast-sykepleier|sykepleierne|talentportalen)`.
   3. «Ve el contacto»: `section_view` con `section` = `kontakt`, **o** `page_view` con
      `page_path` = `/kontakt`.
   4. «Contacta»: `generate_lead` **o** `click_email` **o** `click_phone`.
3. Activa **Embudo abierto** (que se pueda entrar en cualquier paso).
4. **Desglose**: «Categoría de dispositivo» (móvil frente a escritorio).
5. Duplícalo con el paso 2 = `/talentportalen` y el 4 = `portal_access_click` para el
   embudo del portal: `page_view /talentportalen` → `tour_start` → `tour_complete` →
   `portal_access_click`.

**b) Formulario: empiezan vs. envían** (Exploración de forma libre)

- Filas: `page_path`. Valores: «Recuento de eventos». Filtro: nombre de evento es
  `form_start` o `generate_lead` (columnas: Nombre del evento). La diferencia es el
  abandono.

**c) Qué CTA funciona** (Exploración de forma libre)

- Filas: `page_path`, `Ubicación`, `CTA`. Valores: «Recuento de eventos», «Total de
  usuarios». Filtro: nombre de evento = `cta_click`.
- Repite con `nav_click` (filas: `Ubicación`, `Etiqueta`) para el menú.

**d) Dudas de las kommuner** (forma libre)

- Filas: `Pregunta FAQ`, `page_path`. Filtro: `faq_open`. Ordena por recuento: las
  primeras son las dudas a resolver arriba en la página o en la llamada comercial.

**e) Omvisning** (forma libre)

- Filas: `Capítulo omvisning` (o la métrica `chapter`). Filtro: `tour_progress`. Visualización:
  barras. La caída entre capítulos dice dónde se aburren.

**f) Páginas de destino** (informe estándar)

- **Informes** → **Interacción** → **Página de destino**. Añade la columna «Eventos clave»
  (desplegable: todos o `generate_lead`). Responde: ¿por qué página entran los que acaban
  contactando? Si no aparece en el menú: **Biblioteca** → colección «Ciclo de vida» →
  añadir el informe «Página de destino» y **Publicar**.

**g) Prensa y vídeo** (forma libre)

- `media_click`: filas `Medio`, `Kommune (prensa)`.
- `video_play`: filas `ID de vídeo`, `page_path`.

### 5.6 Panel en Looker Studio

1. <https://lookerstudio.google.com> → **Crear** → **Informe** → conector **Google
   Analytics** → la propiedad de globalworking.no. (Las dimensiones personalizadas del
   paso 5.2 aparecen como campos con su nombre.)
2. Control de **periodo** arriba (por defecto «Últimos 28 días» con comparación con el
   periodo anterior) y control de filtro por **Categoría de dispositivo**.
3. Página 1 — **Resumen**:
   - Fichas de resultado (scorecards): Usuarios · `generate_lead` · `click_email` ·
     `click_phone` · `portal_access_click` (cada una: métrica «Recuento de eventos» con un
     filtro de «Nombre del evento»). Muestra la variación frente al periodo anterior.
   - Serie temporal: eventos clave por semana, una línea por evento.
   - Tabla: Página de destino × Usuarios × Eventos clave × Tasa de eventos clave.
4. Página 2 — **Qué convence**:
   - Barras horizontales: `cta_click` por `CTA` (con `Ubicación` como desglose).
   - Barras: `faq_open` por `Pregunta FAQ` (top 10).
   - Tabla: `section_view` por `Sección` y página (qué % llega a «kontakt»).
5. Página 3 — **Talentportalen**:
   - Embudo (gráfico de embudo o barras en orden): `page_view` de /talentportalen →
     `tour_start` → `tour_complete` → `portal_access_click`.
   - Barras: `tour_progress` por `Capítulo omvisning`.
   - Tabla: `portal_access_click` por `CTA` y `Ubicación`.
6. Página 4 — **Canales**: tabla «Grupo de canales predeterminado de la sesión» × Usuarios
   × Eventos clave (orgánico, directo, referencias de la prensa, etc.).
7. En el pie de cada página, un cuadro de texto: «Solo visitantes que aceptan cookies.
   Volumen real: Search Console y el buzón».
8. **Compartir** → programar envío por e-mail mensual (opcional).

## 6. Cómo se verificó

Build de producción con un ID ficticio (`VITE_GA_MEASUREMENT_ID=G-TEST000000`),
`vite preview` y Playwright (Chromium) bloqueando las peticiones a Google y leyendo
`window.dataLayer`:

- Con `gw-cookies = accepted`: cada interacción de la tabla empuja el evento y los
  parámetros esperados en escritorio (1280 px) y en móvil (375 px), incluidos el menú
  móvil, los pliegues, el interruptor de la comparación, la omvisning (capítulo 1, 9 y
  `tour_complete`; la omvisning pequeña que corre sola no cuenta) y el CTA dentro del
  iframe. Cerrar un FAQ, volver a pulsar el mismo filtro o el mismo lado del interruptor
  no cuenta. Ningún parámetro lleva `@` ni números de teléfono.
- Con `declined` o sin decidir: no existe `window.dataLayer` ni `window.gtag` y no sale
  ninguna petición a Google.
