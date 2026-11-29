# Especificación técnica — App de repaso de oposiciones (AGE)

**Autor:** Sergio Pérez Villegas
**Versión:** 1.0 — 28/11/2026
**Alcance de esta versión:** oposición de **Auxiliar Administrativo del Estado (C2), acceso libre**. La de Administrativo del Estado (C1) se añadirá después con el mismo motor.

> Este documento es la referencia que debe seguir Claude Code para construir la aplicación. Si algo no está definido aquí, preguntar antes de improvisar.
>
> Las imágenes de referencia visual están en `docs/referencias/`. Ábrelas y míralas: forman parte de la especificación.

---

## 0. Nivel de exigencia y libertad técnica

**Quiero el resultado más profesional posible.** El listón es una app publicada en la App Store por un estudio de diseño serio, no un prototipo ni una plantilla genérica. Esto implica:

- Cuidar cada detalle: espaciados coherentes, alineaciones exactas, tipografía bien jerarquizada, estados de hover/foco/pulsado, transiciones suaves y ningún salto ni parpadeo.
- Nada que parezca "por defecto": ni botones del navegador sin estilo, ni gráficos con los colores estándar de la librería, ni iconos mezclados de distintos estilos.
- Probar cada pantalla en escritorio y en móvil, en modo claro y oscuro, antes de darla por terminada. Hacer capturas propias para revisarlas y corregir lo que no esté a la altura antes de enseñármelo.
- Si una solución rápida queda peor que una más trabajada, elegir la trabajada.

**Libertad total de herramientas.** Tienes mi permiso expreso para **descargar, instalar y usar cualquier programa, librería, paquete, fuente, pack de sonidos o recurso que necesites**: dependencias npm o pip, Tesseract y sus idiomas, herramientas de PDF, editores de imagen o audio por línea de comandos, navegadores para pruebas automáticas (Playwright, por ejemplo), lo que sea. No me preguntes permiso para instalar: si mejora el resultado, hazlo. Te animo a ello. Solo tres límites:

1. Que todo lo que use la app quede dentro de la carpeta del proyecto o como dependencia declarada.
2. Recursos con licencia que permita uso personal (CC0, MIT, OFL o similar).
3. No publicar nada en internet.

---

## 1. Qué es y para qué sirve

Una aplicación web de estudio para preparar exámenes tipo test. Combina:

- **Banco de preguntas reales** de exámenes oficiales del INAP (Instituto Nacional de Administración Pública), en orden aleatorio.
- **300 preguntas nuevas** generadas con el mismo estilo, sobre los temas que más caen.
- **Feedback inmediato** tras cada respuesta, con la ley y el artículo que la justifican.
- **Asistente virtual** con voz que saluda, comenta la constancia y lee los enunciados.
- **Estadísticas** visuales de evolución y dominio por bloque temático.
- Una **estética cuidada y animada** (cartas, cristal, aurora) que haga apetecible sentarse a estudiar.

Uso principal en **ordenador**, con diseño adaptable y **modo móvil** activable.

**Uso estrictamente personal:** los cuestionarios del INAP indican "No se permite la reproducción total o parcial". La app no se publica ni se comparte; funciona en local.

---

## 2. Recursos (carpeta `recursos/`)

La carpeta raíz del proyecto es **`APP OPOSICONES`**. Todo se construye dentro de ella. La subcarpeta `_material_original/` contiene descargas antiguas y duplicadas que ya se han depurado e incorporado a `recursos/`: **no se usa para nada**.

```
APP OPOSICONES/                        ← carpeta raíz del proyecto (el nombre es así, sin la segunda «i»)
├── _material_original/                ← material antiguo de Sergio: IGNORAR, no leer ni modificar
├── docs/
│   ├── ESPECIFICACION_TECNICA.md      ← este documento
│   └── referencias/                   ← 17 imágenes de referencia visual (ver Anexo)
└── recursos/
    ├── examenes/                      ← cuestionarios y plantillas oficiales (PDF)
    │   ├── 2017/  (OEP 2017, modelos A y B, plantilla PROVISIONAL, PDF escaneado)
    │   ├── 2019/  (OEP 2018, examen 19/10/2019, modelos A y B, PDF escaneado)
    │   ├── 2022/  (OEP 2020 libre + Estabilización, ordinario y extraordinario)
    │   ├── 2023/  (OEP 2021-2022 libre + Estabilización 2022)
    │   ├── 2024/  (OEP 2023-2024, modelos A y B)
    │   ├── 2025/  (OEP 2023-2024, llamamiento extraordinario 07/02/2025)
    │   └── 2026/  (Convocatoria 2025, examen 23/05/2026, modelos A y B)
    └── normativa/
        └── BOE-435_Normativa_ingreso_Cuerpo_General_Auxiliar_AGE_2026-05-20.pdf
```

### 2.1 Exámenes: reglas de uso

| Año | Proceso | Archivos | Notas |
|---|---|---|---|
| 2017 | Libre, OEP 2017 | Modelo A y B | **PDF escaneado → requiere OCR** (reconocimiento óptico de caracteres) en español. **Plantilla provisional**: se usa igualmente, marcando `plantilla: "provisional"`. |
| 2019 | Libre, OEP 2018 | Modelo A y B | **PDF escaneado → OCR**. Plantilla definitiva. Estructura antigua ("Bloque I / Bloque II"). |
| 2022 | Libre OEP 2020 + Estabilización | Ordinario y extraordinario de cada uno | Texto extraíble. |
| 2023 | Libre + Estabilización | 1 de cada | Texto extraíble. |
| 2024 | Libre | Modelo A y B | Texto extraíble. |
| 2025 | Libre, extraordinario | 1 | Texto extraíble. |
| 2026 | Libre, convocatoria 2025 | Modelo A y B | Texto extraíble. Es el examen más reciente y la mejor referencia de estilo. |

**Reglas importantes:**

1. **Modelos A y B contienen las mismas preguntas en distinto orden.** Importar **solo el modelo A** de cada examen. El B sirve solo para contrastar si alguna respuesta del A es dudosa.
2. **Las plantillas tienen maquetaciones distintas según el año** (columnas mezcladas, letras en mayúscula o minúscula, "ANULADA"). Extraer con `pdftotext -layout` y **verificar siempre** que el número de respuestas coincide con el de preguntas de cada parte. Si no cuadra, revisar a mano. Nunca asumir.
3. **Preguntas anuladas:** se importan con `estado: "anulada"` y **no aparecen en el repaso** (salvo un filtro opcional en ajustes).
4. **Preguntas de reserva** (5 por parte): se importan como preguntas normales, con `reserva: true`.
5. Las **preguntas de las 1.200 reales se muestran exactamente igual que en el examen**: mismo enunciado, mismas opciones, misma respuesta oficial. Solo se aleatoriza el orden de preguntas y el orden de opciones. Corregir erratas obvias de OCR es correcto; reescribir no.
6. **Preguntas repetidas entre años:** no se eliminan. Se agrupan con un `grupo_duplicado` común. Así la app puede mostrar "Esta pregunta ha caído en 2019, 2023 y 2026", que además alimenta la estadística de "lo que más cae".
7. Quedan **fuera** de esta versión: exámenes anteriores a 2017 (anteriores a las Leyes 39/2015 y 40/2015) y el 2.º ejercicio de 2020 (sin plantilla).

### 2.2 Normativa: el código del BOE

`BOE-435` es el **Código electrónico del BOE (Boletín Oficial del Estado) "Normativa para ingreso en el Cuerpo General Auxiliar de la Administración del Estado"**, **actualizado a 20/05/2026**, con textos consolidados vigentes.

- Su §1 contiene el **temario oficial de materias jurídicas** de la convocatoria vigente (Resolución de 18 de diciembre de 2025, de la Secretaría de Estado de Función Pública). Ver sección 3.
- **Es la fuente obligatoria para las explicaciones del feedback** de todas las preguntas jurídicas: cada explicación debe apoyarse en un artículo que exista en este código, con su texto vigente.
- **No cubre:** el tema 10 (Unión Europea), el Bloque II de ofimática ni la parte de atención al ciudadano, registro y archivo en su totalidad. Para esos casos, ver sección 6.3.

### 2.3 Fuentes externas (Claude Code tiene acceso a internet)

- **Convocatoria vigente** (Resolución de 18/12/2025, publicada en el BOE): leer de ahí el **temario completo del Bloque II**, la estructura del ejercicio y el sistema de calificación. Guardar el temario en `datos/temario.json`.
- **Unión Europea (tema 10):** portal del Ministerio de Hacienda o el Repertorio de Derecho de la UE del BOE, como indica el propio código.
- **Ofimática:** documentación oficial de Microsoft de las versiones que cite el temario.

---

## 3. Temario y bloques de estadística

### 3.1 Temario jurídico (Bloque I — Organización Pública), del BOE-435 §1

1. La Constitución Española de 1978. Características. Principios constitucionales y valores superiores. Derechos y deberes fundamentales. Su garantía y suspensión.
2. El Tribunal Constitucional. La reforma de la Constitución. La Corona: funciones constitucionales del Rey. Sucesión y regencia.
3. Las Cortes Generales: composición, atribuciones y funcionamiento del Congreso y del Senado. El Defensor del Pueblo.
4. El Poder Judicial. El CGPJ (Consejo General del Poder Judicial). El Tribunal Supremo. La organización judicial española.
5. El Gobierno y la Administración. El Presidente del Gobierno. El Consejo de Ministros. Designación, causas de cese y responsabilidad del Gobierno.
6. El Gobierno Abierto: concepto y principios informadores. La Agenda 2030 y los ODS (Objetivos de Desarrollo Sostenible).
7. La Ley 19/2013, de transparencia, acceso a la información pública y buen gobierno.
8. La AGE (Administración General del Estado). Órganos centrales, superiores, directivos y territoriales. Otros órganos. La Administración del Estado en el exterior.
9. Organización territorial del Estado: Comunidades Autónomas y distribución de competencias. La Administración local: provincia, municipio e isla.
10. La organización de la Unión Europea: Consejo Europeo, Consejo, Parlamento Europeo, Comisión Europea y TJUE (Tribunal de Justicia de la Unión Europea).
11. Leyes 39/2015 (Procedimiento Administrativo Común) y 40/2015 (Régimen Jurídico del Sector Público). Fases del procedimiento. Revisión de oficio y recursos administrativos. El recurso contencioso-administrativo.
12. Protección de datos personales: principios, derechos y obligaciones.
13. El personal funcionario: concepto, clases y régimen jurídico. Registro Central de Personal. Programación de efectivos y OEP (Oferta de Empleo Público). Selección. Provisión de puestos. Situaciones administrativas.
14. Derechos y deberes de los funcionarios. Carrera administrativa. Promoción interna. Retribuciones e indemnizaciones. Régimen disciplinario. Seguridad Social de los funcionarios.
15. El presupuesto del Estado: contenido, elaboración, estructura y fases del ciclo presupuestario.
16. Políticas de igualdad y contra la violencia de género. Igualdad de trato y no discriminación de las personas LGTBI. Discapacidad y dependencia.

### 3.2 Bloque II — Actividad administrativa y ofimática

**Extraerlo de la convocatoria vigente** (ver 2.3). No inventarlo. Incluye, entre otros, atención al ciudadano, servicios de información administrativa, documento, registro y archivo, administración electrónica y las herramientas ofimáticas en las versiones que indique el temario.

### 3.3 Áreas para estadísticas, radar y colores

Los 16 + N temas se agrupan en **8 áreas** (ejes del radar). Los psicotécnicos van aparte.

| Área | Temas | Color de carta (claro) |
|---|---|---|
| A. Constitución y poderes del Estado | 1–5 | Coral `#F2785C` |
| B. Gobierno abierto, transparencia y datos | 6, 7, 12 | Ámbar `#F5B841` |
| C. Organización administrativa: AGE, territorial y UE | 8, 9, 10 | Salvia `#6CC4A1` |
| D. Procedimiento y régimen jurídico | 11 | Lavanda `#8B7CF6` |
| E. Función pública y presupuesto | 13, 14, 15 | Azul cielo `#5FA8E8` |
| F. Igualdad, LGTBI y discapacidad | 16 | Rosa `#EC7FB0` |
| G. Actividad administrativa (atención, registro, archivo, e-Administración) | Bloque II no informático | Lima oscura `#9BC53D` |
| H. Ofimática e informática | Bloque II informático | Grafito azulado `#56657A` |
| P. Psicotécnicos | — | Arena `#C9A27A` |

En modo oscuro se usan los mismos tonos con un 15 % menos de luminosidad.

---

## 4. Estructura del examen y puntuación

Datos extraídos de las **instrucciones oficiales** de los cuestionarios recientes (2022–2026):

- **Ejercicio único de 90 minutos**, con dos partes, ambas obligatorias y eliminatorias.
- **Primera parte:** 60 preguntas (**30 de Organización Pública + 30 psicotécnicas**) + 5 de reserva.
- **Segunda parte:** 50 preguntas de **Actividad administrativa y ofimática** + 5 de reserva.
- Todas las preguntas valen lo mismo y tienen una sola respuesta correcta.
- **Cada error resta 1/3 del valor de un acierto. Las preguntas en blanco no penalizan.**

**Cálculo en la app** (configurable en `datos/oposiciones.json`, nunca escrito directamente en el código):

```
netas = aciertos − (fallos / 3)
nota_sobre_10 = max(0, netas) / preguntas_presentadas × 10
```

- `preguntas_presentadas` = respondidas + dejadas en blanco ("Saltar").
- Mostrar siempre **netas** y **nota sobre 10**.
- Comprobar en la convocatoria vigente cómo se califica cada parte y las notas de corte. Si las bases definen otra escala, añadir esa escala, sin sustituir la anterior.
- Los exámenes de 2017 y 2019 tienen estructura antigua: se importan con su estructura original, pero la puntuación de la app es siempre la de la convocatoria vigente.

---

## 5. Modelo de datos

### 5.1 Pregunta (`datos/preguntas.json`)

```json
{
  "id": "2026-L-P1-014",
  "origen": "oficial",
  "examen": { "anio": 2026, "proceso": "libre", "llamamiento": "ordinario",
              "modelo": "A", "parte": 1, "numero": 14, "reserva": false },
  "plantilla": "definitiva",
  "estado": "vigente",
  "enunciado": "Texto literal del enunciado",
  "opciones": { "a": "…", "b": "…", "c": "…", "d": "…" },
  "correcta": "b",
  "tema": 11,
  "area": "D",
  "tipo": "juridica",
  "requiere_imagen": null,
  "explicacion": {
    "resumen": "1–3 frases explicando por qué la correcta es la correcta.",
    "por_que_no": { "a": "…", "c": "…", "d": "…" },
    "fuente": { "norma": "Ley 39/2015", "articulo": "21.3",
                "referencia_boe": "BOE-435 §XX" }
  },
  "grupo_duplicado": null,
  "aviso_vigencia": null
}
```

- `origen`: `"oficial"` | `"generada"`.
- `estado`: `"vigente"` | `"anulada"` | `"desactualizada"`.
- `tipo`: `"juridica"` | `"ofimatica"` | `"psicotecnica"` | `"actividad_administrativa"`.
- `requiere_imagen`: ruta a un recorte PNG si la pregunta depende de una tabla, gráfico o serie visual (muy habitual en psicotécnicos). Recortar de la página del PDF y guardar en `datos/imagenes/`.
- `aviso_vigencia`: si la normativa cambió después del examen y la respuesta oficial ya no es correcta según el BOE-435 vigente, la pregunta **se conserva tal cual** y se rellena este campo con la explicación del cambio. En el feedback se muestra como aviso destacado: "⚠ Esta respuesta era correcta en 2019, pero la norma cambió…".

### 5.2 Progreso (IndexedDB, en el navegador)

- `respuestas`: id_pregunta, fecha_hora, respuesta_dada, correcta (sí/no/blanco), tiempo_ms, id_sesion.
- `sesiones`: id, inicio, fin, oposición, modo, objetivo_minutos, aciertos, fallos, blancos, netas, nota.
- `repeticion`: id_pregunta, intervalo, facilidad, próxima_revisión (algoritmo SM-2, el de Anki).
- `ajustes`: tema de color, modo claro/oscuro/automático, tamaño de letra, voz, velocidad de voz, reducir efectos, modo móvil, sonido.
- **"Última sesión" = hora de la última respuesta registrada**, no la hora de cierre de la app.
- Botón en Ajustes para **exportar/importar el progreso** en un JSON. Los datos viven en cada navegador y el PC y el móvil no se sincronizan solos.

---

## 6. Generación de contenido (lo hace Claude Code una sola vez)

### 6.1 Extracción de las preguntas oficiales

1. Texto extraíble: `pdftotext -layout`. Escaneados (2017 y 2019): OCR con Tesseract en español (`-l spa`) a 300 ppp.
2. Separar enunciado y opciones a/b/c/d, parte, número y reserva.
3. Cruzar con la plantilla. **Validar recuentos** por parte. Revisar a mano cualquier pregunta con opciones vacías o texto roto.
4. Clasificar cada pregunta en `tema`, `area` y `tipo`.
5. Detectar duplicados entre años (similitud de texto normalizado ≥ 0,85) y asignar `grupo_duplicado`.
6. Generar `datos/informe_extraccion.md` con preguntas por examen, anuladas, dudosas y duplicadas.

### 6.2 Explicaciones del feedback

- Una por cada pregunta vigente: `resumen` breve + `por_que_no` por cada opción incorrecta + `fuente`.
- **Jurídicas:** basarse **obligatoriamente en el texto del BOE-435**. Localizar el artículo en el código y comprobar que la respuesta oficial coincide con el texto vigente. Si no coincide → `aviso_vigencia`.
- **Psicotécnicas:** explicar el razonamiento paso a paso (la regla de la serie, el cálculo, etc.). Para las numéricas, **verificar el resultado con código**.
- **Ofimática y actividad administrativa:** citar la norma cuando exista (por ejemplo, el RD 208/1996 de información administrativa) o la función o menú concretos del programa.
- Tono: claro, directo y breve. Es una explicación para repasar, no un tratado.
- Procesar por lotes de 50 preguntas, guardando tras cada lote, para no perder trabajo.

### 6.3 Las 300 preguntas nuevas

**Objetivo:** ampliar el banco con preguntas inéditas sobre lo que más cae.

1. **Calcular la frecuencia** de cada tema y de cada norma o artículo en las preguntas oficiales. Guardarla en `datos/frecuencias.json`. Esta tabla también se usa en las estadísticas.
2. **Repartir las 300** de forma proporcional a esa frecuencia entre las áreas A–H. **Sin psicotécnicos**, porque requieren otro tipo de validación y ya hay unas 300 reales.
3. **Estilo idéntico al INAP:**
   - Fórmulas como "De conformidad con el artículo X de…", "Según la Ley…", "Señale la respuesta correcta/incorrecta".
   - 4 opciones de longitud similar y distractores plausibles (plazos, mayorías u órganos cercanos al correcto).
   - Una única respuesta correcta.
4. **Basadas en el texto vigente del BOE-435**, con su `explicacion` y `fuente` completas.
5. **Cero repeticiones.** Cada pregunta nueva debe:
   - no superar una similitud de 0,6 con ninguna de las oficiales ni con ninguna otra generada (comparación de texto normalizado de enunciado + respuesta correcta);
   - si trata el mismo artículo que una oficial, preguntar **otro aspecto** del artículo o con un enfoque claramente distinto.
6. Marcar `origen: "generada"`. En la carta aparece una etiqueta discreta "Pregunta de práctica" en lugar del año.
7. Ejecutar un **script de validación** que compruebe: 4 opciones, 1 correcta, sin duplicados, fuente presente y artículo existente en el BOE-435. Incluir el resultado en `informe_extraccion.md`.

---

## 7. Lógica de estudio

### 7.1 Modos (panel izquierdo)

- **Repaso libre** (por defecto): todo el banco vigente, en orden aleatorio.
- **Por área o tema:** elegir una o varias áreas.
- **Repasar fallos:** solo preguntas falladas que aún no se han dominado.
- **Simulacro oficial:** 60 + 50 preguntas con el reparto real (30 de Organización Pública + 30 psicotécnicas | 50 de Bloque II), 90 minutos con cuenta atrás y corrección al final, sin feedback entre preguntas.
- Filtro opcional: solo oficiales / solo generadas / ambas.

### 7.2 Aleatorización

- Cada sesión baraja el orden de las preguntas (Fisher–Yates) y **también el orden de las opciones** de cada pregunta. Las letras a/b/c/d se reasignan al mostrarlas; internamente se guarda la opción original.
- **Excepción:** si una opción se refiere a otras ("Todas las anteriores", "Las respuestas a) y b) son correctas", "Ninguna de las anteriores"), esa pregunta **no baraja sus opciones**. Detectarlo en la importación con un campo `no_barajar_opciones: true`.
- **Ponderación:** el orden es aleatorio, pero las preguntas falladas o con revisión vencida (SM-2) tienen más probabilidad de aparecer antes. No debe notarse como un patrón.
- No repetir una pregunta dentro de la misma sesión, salvo en el modo "Repasar fallos".

### 7.3 Rachas

- **Racha de aciertos** y **racha de fallos** visibles en el panel izquierdo.
- Con **3 fallos seguidos**, el asistente interviene con un mensaje amable ("Respira. ¿Hacemos una pausa de un minuto o cambiamos de área?") y botones [Pausa 1 min] [Cambiar de área] [Seguir].

### 7.4 Temporizador de objetivo

- Icono de reloj en el panel izquierdo → ventana "¿Cuánto tiempo le dedicarás hoy al estudio?" con selector (15 min a 4 h).
- Al cumplirse: ventana "Has completado tu objetivo de estudiar durante X. Puedes dejarlo y descansar, te lo mereces, o podemos seguir dándole duro. Tú decides." con botones [Descansar] [Seguir].

---

## 8. Pantallas y flujo

### 8.1 Arranque

1. **Animación de carga:** el orbe aurora (sección 9.4) aparece y "respira".
2. **Saludo por voz y texto** según la hora local:
   - 06:00–13:59 → "Buenos días, Sergio"
   - 14:00–20:59 → "Buenas tardes, Sergio"
   - 21:00–05:59 → "Buenas noches, Sergio"
3. **Última sesión:** "Tu última sesión de estudio fue hace X horas" o "…fue el día DD/MM/AAAA".
4. **Reacción según el tiempo transcurrido** desde la última respuesta. Tono: algo sarcástico y con humor, pero cariñoso y servicial. Usar un **banco de al menos 5 frases por tramo**, elegidas al azar:
   - Primera vez: bienvenida y presentación del asistente.
   - < 12 h: elogio ("Te estás esforzando mucho, sigue así.").
   - 12–36 h: neutro y animado.
   - 36–72 h: toque suave ("Llevas un par de días sin estudiar. Recuerda que tienes una meta que alcanzar.").
   - > 72 h: preocupado con humor ("Empezaba a pensar que me habías cambiado por el sofá… Venga, que la plaza no se saca sola.").
5. **Tarjeta resumen** en el centro: `Usuario: Sergio Pérez Villegas` · `Última sesión: DD/MM/AAAA · HH:MM` (formato español, 24 h).
6. Aparece "¿Qué oposición estudiaremos hoy?", que se difumina y da paso a las barajas.

### 8.2 Selección de baraja

- **Dos barajas en horizontal**, abiertas ligeramente en abanico, con el reverso visible:
  - Color sólido, patrón de líneas onduladas en tono más claro, icono y título.
  - "Auxiliar Administrativo del Estado" en lavanda; "Administrativo del Estado" en salvia, con la etiqueta "Próximamente" en esta versión.
- Al pasar el ratón, la baraja se eleva ligeramente.
- **Referencias:** el reverso de las cartas de arriba en `15_cartas_reverso_patron.png` (color sólido, patrón de líneas, icono y título blanco centrado) y la disposición en abanico de `16_cartas_abanico.png`.

  ![Reverso de carta con patrón](referencias/15_cartas_reverso_patron.png)
  ![Cartas en abanico](referencias/16_cartas_abanico.png)

- Al elegir: la otra baraja se desliza fuera de la escena; la elegida va al centro, **se levanta y gira hasta quedar de frente ocupando la pantalla**, con sonido.
- Debajo: "¿Comenzamos?" con [Sí] [No].
  - **No:** animación de **rebobinado** (la secuencia en reversa) hasta las dos barajas.
  - **Sí:** transición a la pantalla de estudio.

### 8.3 Pantalla de estudio (escritorio)

**Mitad derecha — la carta:**
- Fondo crema sólido (no cristal), borde grueso del color del área.
- **Pestaña superior** con área + origen: "Constitución y poderes del Estado · Examen 2023" o "· Pregunta de práctica".
- Enunciado en negrita grande. Opciones numeradas a), b), c), d) como botones amplios.
- Botón discreto "Saltar" (cuenta como blanco).
- Si `requiere_imagen`, la imagen va dentro de la carta, encima de las opciones.
- La voz lee **solo el enunciado** al aparecer la carta.
- **Referencias de la cara de la carta:**
  - De `17_cartas_pregunta.png`: la **pestaña superior de categoría**, el **enunciado en negrita** y las **opciones numeradas** debajo. Las ilustraciones de personajes **no** se reproducen; en su lugar va el icono de línea del área.
  - De `16_cartas_abanico.png`: la **banda de color superior** con la categoría, las esquinas muy redondeadas y el fondo cálido.
  - De la fila inferior de `15_cartas_reverso_patron.png`: el **borde grueso de color** sobre fondo claro.

  ![Cartas de pregunta](referencias/17_cartas_pregunta.png)

**Mitad izquierda — panel de cristal:**
1. Cabecera: `Usuario: Sergio Pérez Villegas` · `Oposición: Auxiliar Administrativo del Estado`.
2. Selector de modo de estudio.
3. Marcadores: aciertos · fallos · blancos · **netas** · **nota /10** · racha de aciertos · racha de fallos.
4. Fila de iconos: ⏱ objetivo de tiempo · 📊 estadísticas · 📅 calendario · ⚙ ajustes.
5. **Feedback** (vacío hasta responder):
   - Título "Correcto" (lima) o "Incorrecto" (coral).
   - Explicación breve con la cita "Ley 39/2015, art. 21.3".
   - Desplegable "¿Por qué no las otras?".
   - Aviso de vigencia, si existe.
   - Si es una pregunta repetida: "Ha caído en: 2019 · 2023 · 2026".
6. Botón **Fin de estudio**.

**Al responder:** la opción elegida se colorea, la correcta se resalta siempre, suena el efecto correspondiente, se rellena el feedback y aparece el botón [Siguiente] (también con Enter o espacio). Siguiente carta con transición corta.

**Atajos de teclado:** 1–4 o A–D para responder, S para saltar, Enter para la siguiente, V para repetir la voz.

### 8.4 Fin de sesión

Ventana resumen: tiempo total de estudio · preguntas · aciertos · fallos · sin responder · netas · nota /10 · comparación con la sesión anterior (↑ mejor / = igual / ↓ peor). Botones [Estadísticas] [Cerrar].

### 8.5 Estadísticas (accesible también durante la sesión)

Ficha de estudiante en rejilla tipo "bento" (bloques de distintos tamaños):

**Referencias:**
- Rejilla bento con bloques pastel, números grandes y minigráficos: `06_dashboard_bento_pastel.png`, `07_dashboard_bento_projector.png`.
- Ficha con datos en bloques con contorno: `08_ficha_bloques_contorno.png`.
- Radar: formas **orgánicas y semitransparentes** superpuestas, con puntos de valor. Ver `09_radar_organico.png` (estilo principal), `10_radar_superpuesto.png` y `11_radar_comparativo.png` (comparación de periodos).
- Píldoras superpuestas y transparentes (`12_pildoras_superpuestas.png`) para la barra de evolución por áreas o el selector de modos.

![Bento pastel](referencias/06_dashboard_bento_pastel.png)
![Bento](referencias/07_dashboard_bento_projector.png)
![Radar orgánico](referencias/09_radar_organico.png)
![Radar comparativo](referencias/11_radar_comparativo.png)

Contenido:

- **Radar** de dominio por áreas A–H, con formas orgánicas semitransparentes y superposición de "esta semana" y "semana anterior". Puntos con el valor real.
- **Tarjeta de psicotécnicos** separada.
- **Nivel por área:** Rojo (< 50 %) · En progreso (50–69 %) · Sólido (70–84 %) · Dominado (≥ 85 %), calculado sobre las **últimas 30 respuestas** de cada área.
- **Evolución:** línea de nota /10 por sesión con la tendencia, más la comparación de la última sesión con la anterior.
- **Top 10 de preguntas más falladas** (pinchar → abrir la carta).
- **Lo que más cae:** temas y artículos más frecuentes en los exámenes, desde `frecuencias.json`, cruzados con tu nivel en cada uno.
- Totales: horas estudiadas, días con estudio, preguntas respondidas y racha de días.

### 8.6 Calendario

- Vista mensual tipo **mapa de calor**: cada día se colorea con más intensidad cuanto más tiempo se estudió.
- Al pinchar un día: lista de sesiones (hora de inicio y fin, duración, preguntas, aciertos, nota).

### 8.7 Ajustes (icono de engranaje)

- **Apariencia:** tema Lavanda / Salvia / Arena · modo **Claro / Oscuro / Automático por hora** (por defecto: automático) · tamaño de letra S / M / L.
- **Voz:** activar/desactivar · voz (listar las voces es-ES disponibles, priorizando las "Natural" de Edge) · velocidad.
- **Sonido:** activar/desactivar · volumen.
- **Rendimiento:** "Reducir efectos" (desactiva cristal, aurora y animaciones largas).
- **Modo móvil:** forzar diseño móvil.
- **Datos:** exportar/importar progreso, reiniciar estadísticas (con confirmación).

---

## 9. Sistema de diseño

### 9.1 Dirección

Estructura **limpia de paneles con efecto cristal** (el "liquid glass" de iOS), con lenguaje **pastel, amable y redondeado**. Referencias: tarjetas tipo baraja de juego educativo, paneles bento, iconos con degradado aurora e interruptores ilustrados.

**Referencias generales de interfaz** (color lavanda dominante con acento lima, widgets redondeados, saludo personalizado, botón principal negro en forma de píldora):

![App móvil lavanda y lima](referencias/04_app_movil_lavanda_lima.png)
![App móvil lavanda: estadísticas](referencias/05_app_movil_lavanda_estadisticas.png)

Qué tomar de ellas: la paleta lavanda + lima, las tarjetas con radios grandes, los anillos de progreso, el saludo "Good morning, Nombre" (en nuestro caso, "Buenos días, Sergio") y la limpieza general. Qué **no** tomar: las ilustraciones de personajes.

### 9.2 Paleta

Nunca blanco puro ni negro puro.

| Token | Lavanda claro | Lavanda oscuro | Salvia claro | Salvia oscuro | Arena claro | Arena oscuro |
|---|---|---|---|---|---|---|
| fondo | `#F3F1FA` | `#15141C` | `#F1F5F1` | `#121714` | `#F8F4EC` | `#181612` |
| superficie | `#FFFDFB` | `#1F1E29` | `#FDFEFC` | `#1C221E` | `#FFFCF6` | `#23201A` |
| carta | `#FFF9F0` | `#2A2836` | `#FFF9F0` | `#26302A` | `#FFF9F0` | `#2E2A22` |
| texto | `#1E1B2E` | `#ECEAF5` | `#1B2620` | `#E6EFE9` | `#2A2418` | `#F1EBDD` |
| texto suave | `#5E5A73` | `#A7A3BA` | `#56685D` | `#9FB3A6` | `#6E6452` | `#B8AD97` |
| primario | `#8B7CF6` | `#A194FF` | `#5FAF8C` | `#7CCAA6` | `#C08A4E` | `#D9A56A` |
| acierto | `#B8E05A` | `#C6EB6E` | (igual) | | (igual) | |
| fallo | `#F2785C` | `#FF8E74` | (igual) | | (igual) | |
| botón principal | `#1E1B2E` (texto claro) | `#A194FF` (texto oscuro) | | | | |

Acierto y fallo **siempre van acompañados de icono y animación**, nunca solo de color.

### 9.3 Tipografía

- **Poppins** (600/700) para títulos, pestañas de carta y números grandes.
- **Inter** (400/500/600) para enunciados, opciones y texto.
- Enunciado: 22 px (M), 19 px (S), 26 px (L). Interlineado 1,5.
- Fuentes **empaquetadas en local** (@fontsource) para que la app funcione sin conexión.

### 9.4 Elementos clave

- **Fondo aurora:** 3–4 manchas grandes y difuminadas (naranja `#FF8A5B`, rosa `#F7A1C4`, azul `#8FB8F0`, lavanda `#B9AEFF`) moviéndose muy lento (ciclos de 40–60 s) y con baja opacidad en modo claro.
- **Orbe del asistente:** esfera con el mismo degradado aurora. Respira en reposo (escala 1 ↔ 1,04, 4 s) y **pulsa con cada palabra** que pronuncia la voz (evento `boundary` de `SpeechSynthesisUtterance`). Se usa en la carga, el saludo y los mensajes.
- **Icono de la app:** cuadrado redondeado con degradado aurora y el símbolo del orbe o una chispa en blanco. Exportar PNG 512/192 y favicon. Referencia principal: `01_icono_aurora.png` (degradado naranja → rosa → azul con símbolo blanco de líneas redondeadas). Referencias secundarias de forma y acabado: `02_iconos_degradado.png` y `03_iconos_app_variedad.png`.

  ![Icono aurora](referencias/01_icono_aurora.png)
  ![Iconos con degradado](referencias/02_iconos_degradado.png)
  ![Variedad de iconos](referencias/03_iconos_app_variedad.png)
- **Cristal (liquid glass):** la referencia es el material **Liquid Glass de Apple (iOS 26)**: cristal que deja ver el fondo desenfocado, con brillos en los bordes que parecen reflejar la luz y una ligera refracción. Busca imágenes y vídeos de Liquid Glass para estudiarlo antes de implementarlo. Base técnica: `backdrop-filter: blur(24px) saturate(160%)`, fondo semitransparente, borde de 1 px con brillo superior y sombra suave. Refracción real con filtro SVG de desplazamiento **solo si el navegador lo soporta** (Chromium); si no, cristal normal. Se aplica a: panel izquierdo, botones flotantes, ventanas emergentes y ajustes. **Nunca a la carta de pregunta.**
- **Formas:** cartas con radio de 28 px, paneles de 24 px, botones en píldora.
- **Interruptor día/noche ilustrado** (claro/oscuro): canal hundido con escena. De día: cielo azul, nubes y sol amarillo a la izquierda. De noche: cielo azul noche, estrellas y luna gris a la derecha. Al cambiar: el sol se desliza y se convierte en luna, las nubes salen y las estrellas aparecen (≈ 600 ms). Los demás interruptores usan el mismo canal hundido, **sin ilustración**.

  Referencias: `14_switch_dia_noche.png` (principal: sol con nubes / luna con estrellas y cráteres, canal hundido con relieve suave) y `13_switch_atardecer_noche.png` (variante para modo oscuro: escenas de dunas al atardecer y de noche, con anillos concéntricos de luz alrededor del botón).

  ![Interruptor día/noche](referencias/14_switch_dia_noche.png)
  ![Interruptor atardecer/noche](referencias/13_switch_atardecer_noche.png)
- **Reverso de la baraja:** color sólido + patrón SVG de líneas onduladas en un tono más claro + icono de línea + título en Poppins.
- **Iconos de área:** iconos de línea, uno por área (balanza, edificio parlamentario, documento, engranaje, persona con insignia, presupuesto, igualdad, ordenador, cerebro para psicotécnicos). Librería Tabler o Lucide.

### 9.5 Movimiento

- Librería **GSAP** con timelines. El rebobinado del "No" usa `timeline.reverse()`.
- **Animaciones únicas** (carga, barajas, levantar carta): 0,8–1,6 s, con easing elástico suave.
- **Animaciones repetidas** (responder, siguiente carta): **≤ 400 ms**. Nada que pueda cansar en 200 repeticiones.
- Acierto: pulso suave lima + check dibujándose. Fallo: pequeña sacudida horizontal (no exagerada) + resaltado de la correcta.
- Respetar `prefers-reduced-motion` y el ajuste "Reducir efectos".

### 9.6 Sonido

- Efectos de **packs CC0** (dominio público), por ejemplo Kenney "Interface Sounds" y "UI Audio": acierto, fallo, voltear carta, deslizar baraja, rebobinar, objetivo cumplido y clic suave.
- Volumen moderado por defecto. Se puede silenciar desde ajustes.
- Si no se pueden descargar, sintetizarlos con Web Audio API como alternativa.

### 9.7 Voz (TTS, texto a voz)

- **Web Speech API**, voz `es-ES`. Priorizar voces "Natural" (Microsoft Edge). Si no hay, usar la mejor es-ES disponible.
- Lee: saludo, mensajes del asistente y **solo el enunciado** de cada pregunta (nunca las opciones).
- Antes de leer, expandir abreviaturas: "art." → "artículo", "CE" → "Constitución Española", "LO" → "Ley Orgánica", números de ley ("39/2015" → "treinta y nueve de dos mil quince").
- Al pasar de carta se cancela la lectura anterior.

---

## 10. Modo móvil y diseño adaptable

- **Adaptable siempre**: por debajo de 900 px de ancho se activa automáticamente el diseño móvil. El interruptor de ajustes lo fuerza en cualquier pantalla.
- Diseño **vertical**, pensado para móviles de proporción 19,5:9–20:9, con altura flexible (`100dvh`) y respetando las zonas seguras (`env(safe-area-inset-*)`).
- La **carta ocupa toda la pantalla**.
- **Botones flotantes de cristal:**
  - **Terminar sesión:** botón redondo rojo de "detener grabación" (círculo con cuadrado blanco), sin texto.
  - Estadísticas, temporizador y ajustes en un menú flotante compacto.
- El feedback aparece como **hoja inferior deslizante** tras responder, y se cierra con un gesto hacia abajo o con [Siguiente].
- Mismo sistema de diseño y animaciones (más cortas). Por defecto, "Reducir efectos" activado en móvil si se detecta bajo rendimiento.
- Para usarla en el móvil: servir en la red local (`vite --host`) o instalar como PWA (aplicación web instalable). **No publicar en internet.**

---

## 11. Arquitectura técnica

- **Vite + TypeScript**, sin backend. Interfaz con **vanilla TS + Web Components** o **React**; elegir uno y mantenerlo.
- **GSAP** para animaciones, **Chart.js** o **ECharts** para gráficos (el radar con suavizado), **Dexie** sobre IndexedDB para el progreso.
- Datos estáticos en `public/datos/` (`preguntas.json`, `temario.json`, `oposiciones.json`, `frecuencias.json`, `imagenes/`).
- Scripts de generación en `scripts/` (Python o Node), separados de la app: `extraer.py`, `clasificar.py`, `explicar.py`, `generar_nuevas.py`, `validar.py`.
- **PWA** con funcionamiento sin conexión.
- Estructura:

```
APP OPOSICONES/
├── _material_original/   ← IGNORAR
├── docs/                 ← documentación + referencias/ (imágenes de estilo)
├── recursos/             ← PDF originales (no se modifican)
├── scripts/              ← extracción y generación
├── public/datos/         ← JSON generados + imágenes
├── public/sonidos/       ← efectos CC0
└── src/
    ├── motor/            ← barajado, SM-2, puntuación, sesiones
    ├── ui/               ← pantallas y componentes
    ├── diseno/           ← tokens, temas, animaciones
    └── asistente/        ← saludos, frases, voz, orbe
```

---

## 12. Plan de construcción (fases)

**Fase 1 — Lunes: app visual funcionando con datos reales**
1. Proyecto, sistema de diseño (3 temas × claro/oscuro), fuentes, aurora, cristal, orbe e interruptor día/noche.
2. Flujo completo: carga → saludo → barajas → levantar carta → ¿Comenzamos? → estudio → fin de sesión.
3. Motor: barajado de preguntas y opciones, puntuación oficial, rachas, temporizador y progreso en IndexedDB.
4. **Datos: al menos el examen de 2026 completo (modelo A)**, con explicaciones. Es la referencia de estilo más actual.
5. Voz y sonidos.

**Fase 2 — Banco completo**
6. Extracción y OCR del resto de exámenes, clasificación, duplicados e informe.
7. Explicaciones de todo el banco (por lotes).

**Fase 3 — Ampliación y análisis**
8. Frecuencias y 300 preguntas nuevas con validación.
9. Estadísticas completas, calendario y modo simulacro.
10. Pulido de animaciones con feedback de Sergio y modo móvil.

**Criterio de "hecho" en cada fase:** la app arranca sin errores, se ha probado en Chrome/Edge de escritorio y en un móvil (o en el emulador de móvil del navegador), y Sergio la ha revisado.

---

## 13. Comprobaciones de calidad

- Recuento de preguntas por examen y parte = el esperado. Ninguna pregunta sin respuesta correcta.
- Muestra aleatoria de 20 explicaciones jurídicas: el artículo citado existe en el BOE-435 y dice lo que la explicación afirma.
- Ninguna de las 300 nuevas supera el umbral de similitud. Todas tienen fuente.
- La puntuación de una sesión de prueba (por ejemplo, 10 aciertos, 3 fallos y 2 en blanco) da netas = 9 y nota = 9/15 × 10 = 6,0.
- Las fechas se muestran como DD/MM/AAAA y las horas en formato de 24 h.
- La app funciona sin conexión una vez cargada.

---

## Anexo — Galería completa de referencias visuales

Todas las imágenes que Sergio ha aportado como referencia de estilo. Están en `docs/referencias/`. Se toma de ellas el **estilo** (formas, color, acabado, sensación), no se copian literalmente, ni se reproducen sus textos, marcas, logotipos o personajes.

| # | Archivo | Para qué | Qué tomar |
|---|---|---|---|
| 1 | `01_icono_aurora.png` | Icono de la app | Degradado aurora y símbolo blanco. Base del icono y del orbe del asistente. |
| 2 | `02_iconos_degradado.png` | Iconos | Acabado de degradados suaves y formas redondeadas. |
| 3 | `03_iconos_app_variedad.png` | Iconos | Calidad de acabado, sombras sutiles, contraste. |
| 4 | `04_app_movil_lavanda_lima.png` | Interfaz general | Paleta lavanda + lima, botones píldora, saludo personalizado. |
| 5 | `05_app_movil_lavanda_estadisticas.png` | Interfaz y estadísticas | Tarjetas redondeadas, anillos de progreso, calendario semanal. |
| 6 | `06_dashboard_bento_pastel.png` | Estadísticas | Rejilla bento con bloques pastel y gráficos pequeños. |
| 7 | `07_dashboard_bento_projector.png` | Estadísticas / panel | Bento, porcentajes grandes, panel lateral, calendario de actividad. |
| 8 | `08_ficha_bloques_contorno.png` | Ficha de estudiante | Bloques de datos con contorno, jerarquía tipográfica fuerte. |
| 9 | `09_radar_organico.png` | Radar | Estilo principal del radar: formas orgánicas semitransparentes superpuestas. |
| 10 | `10_radar_superpuesto.png` | Radar | Superposición de series con transparencia. |
| 11 | `11_radar_comparativo.png` | Radar | Comparación de periodos superponiendo formas. |
| 12 | `12_pildoras_superpuestas.png` | Componentes | Píldoras grandes semitransparentes que se solapan. |
| 13 | `13_switch_atardecer_noche.png` | Interruptores | Interruptor ilustrado, variante de modo oscuro. |
| 14 | `14_switch_dia_noche.png` | Interruptores | Interruptor claro/oscuro principal: sol y nubes / luna y estrellas. |
| 15 | `15_cartas_reverso_patron.png` | Cartas | Reverso de las barajas (arriba) y borde de color de la cara (abajo). |
| 16 | `16_cartas_abanico.png` | Cartas | Abanico de barajas, banda de color superior con categoría. |
| 17 | `17_cartas_pregunta.png` | Cartas | Cara de la pregunta: pestaña de categoría, enunciado y opciones numeradas. |

### 01_icono_aurora
*Icono de la app* — Degradado aurora y símbolo blanco. Base del icono y del orbe del asistente.

![01_icono_aurora](referencias/01_icono_aurora.png)

### 02_iconos_degradado
*Iconos* — Acabado de degradados suaves y formas redondeadas.

![02_iconos_degradado](referencias/02_iconos_degradado.png)

### 03_iconos_app_variedad
*Iconos* — Calidad de acabado, sombras sutiles, contraste.

![03_iconos_app_variedad](referencias/03_iconos_app_variedad.png)

### 04_app_movil_lavanda_lima
*Interfaz general* — Paleta lavanda + lima, botones píldora, saludo personalizado.

![04_app_movil_lavanda_lima](referencias/04_app_movil_lavanda_lima.png)

### 05_app_movil_lavanda_estadisticas
*Interfaz y estadísticas* — Tarjetas redondeadas, anillos de progreso, calendario semanal.

![05_app_movil_lavanda_estadisticas](referencias/05_app_movil_lavanda_estadisticas.png)

### 06_dashboard_bento_pastel
*Estadísticas* — Rejilla bento con bloques pastel y gráficos pequeños.

![06_dashboard_bento_pastel](referencias/06_dashboard_bento_pastel.png)

### 07_dashboard_bento_projector
*Estadísticas / panel* — Bento, porcentajes grandes, panel lateral, calendario de actividad.

![07_dashboard_bento_projector](referencias/07_dashboard_bento_projector.png)

### 08_ficha_bloques_contorno
*Ficha de estudiante* — Bloques de datos con contorno, jerarquía tipográfica fuerte.

![08_ficha_bloques_contorno](referencias/08_ficha_bloques_contorno.png)

### 09_radar_organico
*Radar* — Estilo principal del radar: formas orgánicas semitransparentes superpuestas.

![09_radar_organico](referencias/09_radar_organico.png)

### 10_radar_superpuesto
*Radar* — Superposición de series con transparencia.

![10_radar_superpuesto](referencias/10_radar_superpuesto.png)

### 11_radar_comparativo
*Radar* — Comparación de periodos superponiendo formas.

![11_radar_comparativo](referencias/11_radar_comparativo.png)

### 12_pildoras_superpuestas
*Componentes* — Píldoras grandes semitransparentes que se solapan.

![12_pildoras_superpuestas](referencias/12_pildoras_superpuestas.png)

### 13_switch_atardecer_noche
*Interruptores* — Interruptor ilustrado, variante de modo oscuro.

![13_switch_atardecer_noche](referencias/13_switch_atardecer_noche.png)

### 14_switch_dia_noche
*Interruptores* — Interruptor claro/oscuro principal: sol y nubes / luna y estrellas.

![14_switch_dia_noche](referencias/14_switch_dia_noche.png)

### 15_cartas_reverso_patron
*Cartas* — Reverso de las barajas (arriba) y borde de color de la cara (abajo).

![15_cartas_reverso_patron](referencias/15_cartas_reverso_patron.png)

### 16_cartas_abanico
*Cartas* — Abanico de barajas, banda de color superior con categoría.

![16_cartas_abanico](referencias/16_cartas_abanico.png)

### 17_cartas_pregunta
*Cartas* — Cara de la pregunta: pestaña de categoría, enunciado y opciones numeradas.

![17_cartas_pregunta](referencias/17_cartas_pregunta.png)

