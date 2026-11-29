# Informe de extracción de preguntas oficiales

Generado por `node scripts/construir_datos.mjs` el 29/11/2026. Fuente: `recursos/examenes/`, solo el **modelo A** de cada examen (o el único modelo publicado).

## Recuento por examen

| Clave | Año | Proceso | OEP | 1.ª parte | 2.ª parte | Total | Anuladas | En la app (vigentes con explicación) | Extracción |
|---|---|---|---|---|---|---|---|---|---|
| 2026-L | 2026 | Libre | 2025 (cabecera) | 60 + 5 R | 50 + 5 R | **120** | 1 | 119 | pdftotext |
| 2025-LX | 2025 | Libre, extraordinario | 2024 (cabecera) | 60 + 5 R | 50 + 5 R | **120** | 1 | 119 | pdftotext |
| 2024-L | 2024 | Libre | 2024 (cabecera) | 60 + 5 R | 50 + 5 R | **120** | 1 | 119 | pdftotext |
| 2023-E | 2023 | Estabilización | 2022 estabilización (cabecera) | 40 + 0 R | 30 + 5 R | **75** | 0 | 75 | pdftotext |
| 2023-L | 2023 | Libre | 2022 (cabecera) | 60 + 5 R | 50 + 5 R | **120** | 3 | 117 | pdftotext |
| 2022-E | 2022 | Estabilización | estabilización | 40 + 5 R | 30 + 5 R | **80** | 2 | 78 | pdftotext |
| 2022-EX | 2022 | Estabilización, extraordinario | estabilización | 40 + 5 R | 30 + 5 R | **80** | 1 | 79 | pdftotext |
| 2022-L | 2022 | Libre | 2020 | 60 + 5 R | 50 + 5 R | **120** | 2 | 118 | pdftotext |
| 2022-LX | 2022 | Libre, extraordinario | 2020 | 60 + 5 R | 50 + 5 R | **120** | 2 | 118 | pdftotext |
| 2019-L | 2019 | Libre | 2018 | 60 + 5 R | 30 + 5 R | **100** | 2 | 98 | Escaneado: transcrito de la imagen |
| 2017-L | 2017 | Libre | 2017 | 60 + 3 R | 30 + 3 R | **96** | 0 | 96 | Escaneado: transcrito de la imagen · plantilla provisional |
| **Total** | | | | | | **1151** | 15 | 1136 | |

Todos los recuentos por parte coinciden con su plantilla de respuestas (cada pregunta tiene su letra y cada letra su pregunta).
Estructura: desde 2022 libre, 60 + 50 (+ 5 + 5 de reserva); estabilización 2022, 40 + 30 (+ 5 + 5); estabilización 2023, 70 numeradas seguidas (1–40 primera parte, 41–70 segunda) + 5 de reserva; 2017 y 2019, estructura antigua de 60 + 30 (+ 3/5 de reserva).

## Anuladas (15)

Se conservan en los datos con `estado: "anulada"` y sin respuesta; no salen al estudiar (salvo que se active «Mostrar anuladas» en Ajustes).

- `2026-L-P2-013`: ¿Qué es un insider en ciberseguridad?
- `2025-LX-P2-048`: ¿Cuál de los siguientes corresponde a un software de Servidor Web?
- `2024-L-P1-023`: Conforme a la Ley 39/2006, de 14 de diciembre, de Promoción de la Autonomía Personal y Atención a las personas…
- `2023-L-P2-042`: ¿Cuál es el tipo de dato correcto en Access 2019 para una columna que permita introducir valores existentes de…
- `2023-L-P2-043`: ¿Qué operador se debe usar en Access 2019 para concatenar dos campos o cadenas en una consulta?
- `2023-L-P2-R03`: ¿Qué tipo de paquetes usa la herramienta de línea de comandos ping?
- `2022-LX-P1-054`: Halla el valor de x en la siguiente ecuación: 15 (3x - 4) = -x
- `2022-LX-P2-028`: En Windows 10, si queremos cambiar de usuario para iniciar sesión como un usuario distinto, ¿cuál de las sigui…
- `2022-L-P1-012`: Según la Ley 40/2015, le corresponde al Subsecretario de un Departamento, entre otras funciones:
- `2022-L-P1-053`: ¿Qué número continua la secuencia: 4, 1, 5, 2, 7, _?
- `2022-EX-P1-028`: Halla el valor de x en la siguiente ecuación: 15 (3x - 4) = -x
- `2022-E-P1-007`: Según la Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público, le corresponde al Subsecretario…
- `2022-E-P2-021`: Con respecto a la Bandeja de entrada del correo de Outlook, ¿cuál de los siguientes enunciados es correcto?
- `2019-L-P1-058`: Empresa 6.
- `2019-L-P2-026`: En Outlook, cuando en la configuración de la cuenta creo un Delegado, ¿a qué le estoy dando permiso?

**Examen 2026:** la app muestra 119 de 120 porque la n.º 13 de la segunda parte (`2026-L-P2-013`, «¿Qué es un insider en ciberseguridad?») figura como **«Anulada»** en la plantilla definitiva.

## Dudosas o revisadas a mano

- **2017 y 2019 son escaneados** sin capa de texto: se transcribieron leyendo cada página (`scripts/datos/transcripciones/`). Las fórmulas de Excel se comprobaron ampliando la imagen. Erratas del original conservadas tal cual (p. ej. `2017-L-P2-003` a) incluye el texto «C) El Registro Electrónico…»).
- **2017: plantilla provisional** (es la única publicada en `recursos/`); se indica en la carta.
- **Preguntas agrupadas** («31 a 32. ¿Cuál…? 31. EXTREMO»): la instrucción común se incluye en el enunciado de cada una para que se entiendan sueltas.
- **Enunciado común de varias preguntas** (`2017-L-P1-051/052`, el edificio): va en `contexto`.
- **Preguntas de clasificar** («Marque a) para la categoría A…»): las opciones no se barajan.
- **Tablas** (19): se muestran como imagen recortada del cuestionario (`public/datos/imagenes/`), revisadas una a una. La de `2024-L · Laboratorios` es una imagen dentro del PDF.
- Ningún duplicado tiene respuesta oficial distinta entre años.

## Respuestas oficiales dudosas o normativa cambiada (6)

Se mantiene siempre la respuesta de la plantilla oficial (es la que puntuó en el examen); la carta muestra un aviso destacado.

- `2026-L-P2-006`: Esta respuesta era correcta en el examen (mayo de 2026), pero la norma cambió después. La Ley 4/2026, de 1 de octubre (en vigor desde el 23/10/2026), modificó el art. 2.j) del RDLeg 1/2013: la definición se llama ahora «Inclusión» y tiene otra redacción («proceso o estado irrenunciable que asegura… la presencia, participación y progreso plenos de todas las personas…»). Si vuelve a caer, estudia la redacción nueva.
- `2025-LX-P2-002`: Respuesta oficial dudosa: la plantilla definitiva da por buena la c), pero el art. 13.1 del RD 366/2007 prohíbe usar siglas o abreviaturas. Según la norma, la correcta sería la d).
- `2025-LX-P2-029`: Respuesta oficial dudosa: la plantilla definitiva da por buena la d) «Firma, Etiqueta y Mensaje», aunque ni la firma ni la etiqueta son obligatorias para enviar un correo.
- `2025-LX-P2-030`: Respuesta oficial dudosa: la plantilla definitiva da por buena la a) «Tabla de envío», pero en Outlook esta agrupación se llama «Grupo de contactos» (d).
- `2023-L-P1-R05`: Respuesta oficial discutible: hacen falta 13 contrataciones de 85; si se contrata cada dos días, se completaría el día 26. La plantilla da por buena «el día 13».
- `2017-L-P2-016`: Pregunta de 2017: hoy el registro de funcionarios habilitados se regula en la Ley 39/2015 (art. 12) y su normativa de desarrollo; revisa la norma vigente.

## Duplicados entre exámenes

Similitud ≥ 0.85 del texto normalizado (enunciado + opciones). **161 grupos con 322 preguntas.** En la app solo entra una de cada grupo por sesión y la carta indica «Ha caído en: …». 155 preguntas usan la explicación de su duplicado.

- 2022-L-P1-001 = 2022-E-P1-001
- 2022-L-P1-002 = 2022-E-P1-R03
- 2022-L-P1-003 = 2022-E-P1-003
- 2022-L-P1-004 = 2022-E-P1-002
- 2022-L-P1-005 = 2022-E-P1-004
- 2022-L-P1-006 = 2022-E-P1-005
- 2022-L-P1-007 = 2022-E-P1-006
- 2022-L-P1-010 = 2022-E-P1-008
- 2022-L-P1-012 = 2022-E-P1-007
- 2022-L-P1-014 = 2022-E-P1-R04
- 2022-L-P1-015 = 2022-E-P1-009
- 2022-L-P1-016 = 2022-E-P1-010
- 2022-L-P1-017 = 2022-E-P1-011
- 2022-L-P1-020 = 2022-E-P1-012
- 2022-L-P1-021 = 2022-E-P1-018
- 2022-L-P1-023 = 2022-E-P1-015
- 2022-L-P1-025 = 2022-E-P1-016
- 2022-L-P1-027 = 2022-E-P1-017
- 2022-L-P1-028 = 2022-E-P1-020
- 2022-L-P1-038 = 2022-E-P1-027
- 2022-L-P1-039 = 2022-E-P1-021
- 2022-L-P1-040 = 2022-E-P1-022
- 2022-L-P1-041 = 2022-E-P1-024
- 2022-L-P1-042 = 2022-E-P1-034
- 2022-L-P1-043 = 2022-E-P1-R02
- 2022-L-P1-050 = 2022-E-P1-023
- 2022-L-P1-051 = 2022-E-P1-026
- 2022-L-P1-052 = 2022-E-P1-025
- 2022-L-P1-054 = 2022-E-P1-028
- 2022-L-P1-056 = 2022-E-P1-029
- 2022-L-P1-057 = 2022-E-P1-030
- 2022-L-P1-058 = 2022-E-P1-031
- 2022-L-P1-059 = 2022-E-P1-032
- 2022-L-P1-060 = 2022-E-P1-033
- 2022-L-P1-R01 = 2022-E-P1-R01
- 2022-L-P1-R04 = 2022-E-P1-R05
- 2022-L-P2-020 = 2022-E-P2-003
- 2022-L-P2-021 = 2022-E-P2-004
- 2022-L-P2-022 = 2022-E-P2-006
- 2022-L-P2-023 = 2022-E-P2-007
- 2022-L-P2-024 = 2022-E-P2-R05
- 2022-L-P2-026 = 2022-E-P2-008
- 2022-L-P2-027 = 2022-E-P2-009
- 2022-L-P2-029 = 2022-E-P2-013
- 2022-L-P2-032 = 2022-E-P2-016
- 2022-L-P2-033 = 2022-E-P2-017
- 2022-L-P2-034 = 2022-E-P2-018
- 2022-L-P2-035 = 2022-E-P2-019
- 2022-L-P2-036 = 2022-E-P2-R04
- 2022-L-P2-039 = 2022-E-P2-R03
- 2022-L-P2-040 = 2022-E-P2-020
- 2022-L-P2-041 = 2022-E-P2-022
- 2022-L-P2-042 = 2022-E-P2-023
- 2022-L-P2-044 = 2022-E-P2-024
- 2022-L-P2-045 = 2022-E-P2-027
- 2022-L-P2-046 = 2022-E-P2-028
- 2022-L-P2-047 = 2022-E-P2-R02
- 2022-L-P2-048 = 2022-E-P2-029
- 2022-L-P2-049 = 2022-E-P2-030
- 2022-L-P2-R02 = 2022-E-P2-R01
- 2022-L-P2-R03 = 2022-E-P2-005
- 2022-L-P2-R05 = 2022-E-P2-010
- 2022-LX-P1-001 = 2022-EX-P1-001
- 2022-LX-P1-002 = 2022-EX-P1-002
- 2022-LX-P1-003 = 2022-EX-P1-003
- 2022-LX-P1-005 = 2022-EX-P1-005
- 2022-LX-P1-006 = 2022-EX-P1-006
- 2022-LX-P1-007 = 2022-EX-P1-007
- 2022-LX-P1-008 = 2022-EX-P1-014
- 2022-LX-P1-009 = 2022-EX-P1-012
- 2022-LX-P1-013 = 2022-EX-P1-008
- 2022-LX-P1-014 = 2022-EX-P1-009
- 2022-LX-P1-015 = 2022-EX-P1-011
- 2022-LX-P1-016 = 2022-EX-P1-R05
- 2022-LX-P1-017 = 2022-EX-P1-R02
- 2022-LX-P1-018 = 2022-EX-P1-013
- 2022-LX-P1-019 = 2022-EX-P1-015
- 2022-LX-P1-020 = 2022-EX-P1-019
- 2022-LX-P1-021 = 2022-EX-P1-016
- 2022-LX-P1-022 = 2022-EX-P1-017
- 2022-LX-P1-023 = 2022-EX-P1-018
- 2022-LX-P1-030 = 2022-EX-P1-020
- 2022-LX-P1-031 = 2022-EX-P1-021
- 2022-LX-P1-032 = 2022-EX-P1-037
- 2022-LX-P1-033 = 2022-EX-P1-036
- 2022-LX-P1-034 = 2022-EX-P1-034
- 2022-LX-P1-035 = 2022-EX-P1-038
- 2022-LX-P1-036 = 2022-EX-P1-033
- 2022-LX-P1-037 = 2022-EX-P1-035
- 2022-LX-P1-040 = 2022-EX-P1-029
- 2022-LX-P1-042 = 2022-EX-P1-030
- 2022-LX-P1-043 = 2022-EX-P1-032
- 2022-LX-P1-052 = 2022-EX-P1-039
- 2022-LX-P1-053 = 2022-EX-P1-040
- 2022-LX-P1-054 = 2022-EX-P1-028
- 2022-LX-P1-R02 = 2022-EX-P1-004
- 2022-LX-P1-R03 = 2022-EX-P1-R03
- 2022-LX-P1-R04 = 2022-EX-P1-031
- 2022-LX-P1-R05 = 2022-EX-P1-R01
- 2022-LX-P2-006 = 2022-EX-P2-001
- 2022-LX-P2-007 = 2022-EX-P2-005
- 2022-LX-P2-009 = 2022-EX-P2-007
- 2022-LX-P2-010 = 2022-EX-P2-009
- 2022-LX-P2-011 = 2022-EX-P2-010
- 2022-LX-P2-012 = 2022-EX-P2-011
- 2022-LX-P2-014 = 2022-EX-P2-R02
- 2022-LX-P2-015 = 2022-EX-P2-R03
- 2022-LX-P2-016 = 2022-EX-P2-R04
- 2022-LX-P2-017 = 2022-EX-P2-023
- 2022-LX-P2-018 = 2022-EX-P2-024
- 2022-LX-P2-019 = 2022-EX-P2-026
- 2022-LX-P2-033 = 2022-EX-P2-002
- 2022-LX-P2-034 = 2022-EX-P2-003
- 2022-LX-P2-035 = 2022-EX-P2-004
- 2022-LX-P2-036 = 2022-EX-P2-006
- 2022-LX-P2-037 = 2022-EX-P2-008
- 2022-LX-P2-038 = 2022-EX-P2-013
- 2022-LX-P2-039 = 2022-EX-P2-014
- 2022-LX-P2-040 = 2022-EX-P2-015
- 2022-LX-P2-041 = 2022-EX-P2-016
- 2022-LX-P2-042 = 2022-EX-P2-018
- 2022-LX-P2-043 = 2022-EX-P2-019
- 2022-LX-P2-044 = 2022-EX-P2-020
- 2022-LX-P2-045 = 2022-EX-P2-021
- 2022-LX-P2-046 = 2022-EX-P2-R05
- 2022-LX-P2-047 = 2022-EX-P2-025
- 2022-LX-P2-048 = 2022-EX-P2-028
- 2022-LX-P2-049 = 2022-EX-P2-029
- 2022-LX-P2-050 = 2022-EX-P2-030
- 2022-LX-P2-R01 = 2022-EX-P2-R01
- 2022-LX-P2-R03 = 2022-EX-P2-022
- 2022-LX-P2-R04 = 2022-EX-P2-012
- 2022-LX-P2-R05 = 2022-EX-P2-017
- 2023-E-P2-066 = 2017-L-P2-025
- 2023-L-P1-005 = 2023-E-P1-003
- 2023-L-P1-008 = 2023-E-P1-010
- 2023-L-P1-023 = 2023-E-P1-017
- 2023-L-P1-025 = 2023-E-P2-R05
- 2023-L-P1-030 = 2023-E-P1-019
- 2023-L-P1-031 = 2023-E-P1-021
- 2023-L-P1-032 = 2023-E-P1-022
- 2023-L-P1-033 = 2023-E-P1-023
- 2023-L-P1-034 = 2023-E-P1-024
- 2023-L-P1-035 = 2023-E-P1-025
- 2023-L-P1-038 = 2023-E-P1-026
- 2023-L-P1-040 = 2023-E-P1-027
- 2023-L-P1-042 = 2023-E-P1-028
- 2023-L-P1-043 = 2023-E-P1-029
- 2023-L-P1-044 = 2023-E-P1-030
- 2023-L-P1-045 = 2023-E-P1-031
- 2023-L-P1-046 = 2023-E-P1-032
- 2023-L-P1-047 = 2023-E-P1-033
- 2023-L-P1-R03 = 2023-E-P2-R03
- 2023-L-P2-019 = 2023-E-P2-R01
- 2023-L-P2-028 = 2023-E-P2-R04
- 2023-L-P2-R03 = 2023-E-P2-068
- 2023-L-P2-R04 = 2023-E-P2-069
- 2025-LX-P1-028 = 2023-E-P1-020
- 2025-LX-P1-036 = 2025-LX-P1-R04
- 2025-LX-P2-005 = 2023-L-P2-R01
- 2026-L-P1-028 = 2025-LX-P1-029

## Validación

✓ Sin errores: 4 opciones, una correcta, «por qué no» de cada incorrecta, fuente presente y, en las jurídicas con referencia, artículo existente en el BOE-435.


Avisos (78): jurídicas cuya norma no está en el BOE-435; se citan con su texto consolidado.
