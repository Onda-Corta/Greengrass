# Glosario de traducción — GreenGrass

Terminología canónica para la traducción al español de la documentación de GreenGrass.
Este archivo es el contrato: si un término aparece aquí, se traduce así en **todos** los
documentos. Cuando haga falta un término nuevo que se repita, añádelo aquí antes de usarlo.

El público es de Puerto Rico y América Latina. Español latinoamericano, no peninsular.
Registro directo y llano — el mismo que el inglés original, no el español administrativo.

## Reglas generales

- **Voseo y vosotros: nunca.** Segunda persona del plural = *ustedes*.
- **Tuteo por defecto** cuando hay que dirigirse a alguien. Nada de *usted* ceremonioso.
- **Sin pasivas burocráticas.** *Se procederá a configurar* → *configura* / *el sistema configura*.
- **Sin relleno.** Fuera *en aras de*, *a los efectos de*, *de conformidad con lo anteriormente expuesto*.
- **Vocabulario latinoamericano:** *computadora* (no *ordenador*), *celular* (no *móvil*),
  *manejar/gestionar* según contexto, *boleta* (no *papeleta*), *carro* (no *coche*).
- **Títulos en oración,** no en mayúsculas de título: *Diseño y localización*, no *Diseño Y Localización*.
- **Cada archivo empieza con un `# H1`.** Sin excepción — el generador del sitio lo necesita.

## Términos del producto — no se traducen

GreenGrass · NationBuilder · Action Network · Mobilize · WhatsApp · ATH Móvil · Venmo · Zelle
BYOK · passkey · Shamir · SMS · CRM · GOTV · webhook · API · token

**Notas de uso:**

- **passkey** — se mantiene en inglés; es el término técnico establecido. Género masculino: *el passkey*, *los passkeys*.
- **BYOK** — se mantiene la sigla. En la primera aparición de cada documento, glosarla:
  *BYOK (Bring Your Own Key — la organización controla su propia llave de cifrado)*.
- **GOTV** — se mantiene la sigla. Primera aparición por documento:
  *GOTV (Get Out The Vote — movilización del voto)*. Después, GOTV a secas.
- **CRM** — se mantiene. *el CRM*.

## Núcleo del dominio

| Inglés | Español | Nota |
|---|---|---|
| tenant | **organización** | Decidido. *Inquilino* es un calco inmobiliario que no dice nada; *arrendatario* es peor. Cuando el texto necesite distinguir la organización-como-unidad-de-facturación-y-aislamiento de la organización-como-grupo-de-personas, usar *organización cliente*. |
| tenancy | **la organización** / **el aislamiento por organización** | Según el sentido: unidad administrativa vs. propiedad de arquitectura. |
| single-tenant | **de organización única** | |
| multi-tenant | **multiorganización** | |
| campaign | **campaña** | |
| voter file | **padrón electoral** | Término estándar en PR y América Latina. |
| voter | **votante** | |
| constituent | **constituyente** | |
| supporter | **simpatizante** | No *seguidor* (redes sociales) ni *partidario* (más ideológico que operativo). |
| volunteer | **voluntario / voluntaria** | |
| donor | **donante** | |
| staff | **personal** / **equipo** | *Equipo* cuando se habla de las personas; *personal* en contexto de roles y permisos. |
| candidate | **candidato / candidata** | |
| alliance | **alianza** | |
| coalition | **coalición** | |
| jurisdiction | **jurisdicción** | |
| compliance | **cumplimiento** | Nunca *compliance*. |
| disclaimer | **aviso legal** | En contexto electoral: el texto obligatorio de atribución de pauta. |

## Trabajo de campo

| Inglés | Español | Nota |
|---|---|---|
| canvassing | **trabajo de campo** | Genérico. |
| to canvass | **hacer trabajo de campo** / **tocar puertas** | *Tocar puertas* cuando es específicamente puerta a puerta. Nunca *canvasear*. |
| door-knocking | **puerta a puerta** | |
| turf | **territorio** | La unidad geográfica asignada a un equipo. |
| walk list | **lista de recorrido** | |
| phone bank | **jornada de llamadas** | La actividad. *Banco de llamadas* para la herramienta si hace falta distinguir. |
| field mode | **modo de campo** | |
| field organizer | **organizador / organizadora de campo** | |
| script | **guion** | Sin tilde (RAE). El texto que lee quien hace contacto. |
| pledge | **compromiso de voto** | |
| turnout | **participación electoral** | |

## Datos

| Inglés | Español | Nota |
|---|---|---|
| data trust | **fideicomiso de datos** | Término consolidado; conserva la carga jurídica del inglés. |
| sharing contract | **contrato de intercambio** | |
| dedup / deduplication | **deduplicación** | Verbo: *deduplicar*. |
| merge (records) | **fusionar** | |
| record | **registro** | |
| contact | **contacto** | |
| segment | **segmento** | Verbo: *segmentar*. |
| tag | **etiqueta** | |
| import / export | **importación / exportación** | |
| audit trail | **registro de auditoría** | |
| event sourcing | **event sourcing** | Se mantiene; es un patrón de arquitectura con nombre propio. Glosarlo en la primera aparición: *event sourcing (el estado se deriva de un registro inmutable de eventos)*. |
| provenance | **procedencia** | |
| claims ledger | **libro de afirmaciones** | |
| dossier | **expediente** | |
| field-level | **a nivel de campo** | |
| default-deny | **denegación por defecto** | |

## Seguridad y acceso

| Inglés | Español | Nota |
|---|---|---|
| threat model | **modelo de amenazas** | |
| tier (isolation) | **nivel** | Los nombres de los niveles se traducen: Standard → **Estándar**, Enhanced → **Reforzado**, Maximum → **Máximo**, Self-hosted → **Autoalojado**. |
| encryption at rest / in transit | **cifrado en reposo / en tránsito** | *Cifrado*, nunca *encriptado*. |
| key | **llave** | En criptografía. *Clave* se reserva para contraseñas. |
| trusted contact | **contacto de confianza** | |
| duress | **coacción** | *Código de coacción*, *acceso bajo coacción*. |
| panic wipe | **borrado de emergencia** | |
| surveillance | **vigilancia** | |
| role | **rol** | |
| permission | **permiso** | |
| Organization Admin | **Administrador de la organización** | Los nombres de rol van en mayúscula inicial, como en inglés. |
| least privilege | **privilegio mínimo** | |
| session | **sesión** | |

## Comunicaciones y prensa

| Inglés | Español | Nota |
|---|---|---|
| outreach | **alcance** / **contacto** | Según contexto; evitar el calco *outreach*. |
| messaging | **mensajería** | El sistema. Cuando significa *el mensaje político*, usar **discurso** o **encuadre**. |
| broadcast | **difusión** | |
| opt-in / opt-out | **consentimiento expreso / baja** | Verbos: *dar de alta* / *darse de baja*. |
| press release | **comunicado de prensa** | |
| embargo | **embargo informativo** | Para no confundir con el embargo comercial o judicial. |
| endorsement | **respaldo** | |
| rapid response | **respuesta rápida** | |
| escalation | **escalamiento** | |
| talking points | **puntos de mensaje** | |

## Producto y plataforma

| Inglés | Español | Nota |
|---|---|---|
| offline-first | **con prioridad sin conexión** | En la primera aparición de cada documento: *diseñado para funcionar sin conexión primero (offline-first)*. Después, la forma en español. |
| offline | **sin conexión** | |
| sync | **sincronización** | |
| low-bandwidth | **de bajo ancho de banda** | |
| onboarding | **incorporación** | Para personas (voluntarios, personal). |
| onboarding (tenant setup) | **puesta en marcha** | Para organizaciones nuevas. |
| wizard | **asistente** | |
| dashboard | **panel** | |
| feature | **funcionalidad** | Nunca *feature* ni *característica*. |
| workflow | **flujo de trabajo** | |
| screen | **pantalla** | |
| wireframe | **wireframe** | Se mantiene; término de oficio. |
| stakeholder | **parte interesada** | |
| rollout | **despliegue** | |
| pilot | **piloto** | |
| Global South | **Sur Global** | Ambas en mayúscula. |
| grassroots | **de base** | *Campañas de base*, *organización de base*. Nunca *raíces de hierba*. |
| fundraising | **recaudación de fondos** | |
| processing fee | **cargo por procesamiento** | |
| recurring donation | **donación recurrente** | |

---

# Términos añadidos durante la traducción de `spec/`

Estos surgieron al traducir los 14 documentos. Están en uso y son vinculantes igual
que los de arriba. Donde dos traducciones chocaron, la forma elegida se marca y se
explica por qué.

## Reglas resueltas

- **Nombres de rol: mayúscula solo en la primera palabra.** *Director de campo*, no
  *Director de Campo*. Se normalizaron todos los archivos.
- **`REVISIT:` y `DECIDED:`** — `REVISIT:` se deja en inglés dentro de los comentarios
  HTML (es un marcador que se busca con grep); su prosa sí se traduce. `DECIDED:` sí se
  traduce, como **DECIDIDO:**.
- **Citas textuales entre documentos.** Cuando un documento cita a otro entre comillas o
  en blockquote, la cita debe copiarse **literalmente** de la traducción del documento
  citado, no traducirse otra vez. Si cambia el original, hay que actualizar la cita.
- **Meses abreviados en tablas:** minúscula y con punto (*sep.*, *oct.*, *ene.*).

## Roles

| Inglés | Español |
|---|---|
| Campaign Manager | **Gerente de campaña** |
| Communications Director | **Director de comunicaciones** |
| Finance Director | **Director de finanzas** |
| Field Director | **Director de campo** |
| Policy Director | **Director de política** |
| Volunteer Coordinator | **Coordinador de voluntarios** |
| Transport Coordinator | **Coordinador de transporte** |
| Data Manager | **Gestor de datos** (no *Gerente de datos*) |
| Team Leader | **Líder de equipo** |
| Platform Admin | **Administrador de la plataforma** |
| Alliance Admin | **Administrador de la alianza** |
| Alliance Steward | **Custodio de la alianza** |
| Deputy (plantilla de rol) | **Adjunto** — es un segundo al mando permanente, no un sustituto ocasional; por eso no *Suplente*. |
| Staff (categoría) | **Personal** |

## Conceptos de producto y método

| Inglés | Español | Nota |
|---|---|---|
| gate (decision gate, MVP gate) | **punto de decisión** | Elegido sobre *punto de control*. En el sentido verbal (*cheap ones gate expensive ones*) se reformula: *que las baratas condicionen a las caras*. |
| war room | **centro de mando** | Elegido sobre *sala de operaciones*. |
| load-bearing (assumption) | **estructural** | *supuesto estructural* |
| falsifiable claim / to falsify | **afirmación falsable** / **refutar** | |
| counterfactual | **contrafactual** | |
| kill criteria | **criterios de cancelación** | |
| pass bar | **umbral de aprobación** | |
| stretch goal | **objetivo secundario** | |
| readiness interview | **entrevista de preparación** | |
| Wizard-of-Oz (método) | **Mago de Oz** | |
| roadmap | **hoja de ruta** | |
| free-riding | **aprovecharse sin aportar** | Frase verbal; no hay sustantivo limpio. |
| primitive (n.) | **primitiva** | *primitiva de confianza*, *primitiva de coordinación* |
| moat | **la ventaja más defendible** | No *foso*. |
| mobile-first | **prioridad móvil** | |
| provisioning | **aprovisionamiento** | |
| scope (permisos) / unscoped | **ámbito** / **sin ámbito** | |
| sovereign tenant | **organización soberana** | |
| omni-list | **lista única** | |
| advocacy | **incidencia** | *organización de incidencia* |
| astroturfing | *astroturfing* | Se mantiene. |

## Datos y análisis

| Inglés | Español |
|---|---|
| mutual suppression / suppression list | **supresión mutua** / **lista de supresión** |
| blind index | **índice ciego** |
| contribution ledger | **libro de contribuciones** |
| overlap | **solapamiento** (no *traslape*) |
| match / match rate | **cruce** / **tasa de coincidencia** |
| data wrangling | **limpieza y preparación de datos** |
| data residency / data sovereignty | **residencia de datos** / **soberanía de datos** |
| bounce | **rebote** |
| churn (donantes) | **fuga de donantes** |

## Seguridad

| Inglés | Español | Nota |
|---|---|---|
| threat actor | **actor de amenaza** | Los niveles de amenaza son *Nivel 1..5*. |
| metadata protection tier | **nivel de protección de metadatos** | Ojo: eje distinto al de aislamiento. Sus valores son *moderado* y **agresivo**, y no se confunden con Estándar/Reforzado/Máximo/Autoalojado. |
| blast radius | **radio de impacto** |
| defense in depth | **defensa en profundidad** |
| key escrow | **custodia de llaves** |
| envelope key | **llave de sobre** |
| forward secrecy | **secreto hacia adelante** | Glosar en inglés la primera vez. |
| post-compromise security | **seguridad tras compromiso** |
| duress mode / decoy view | **modo de coacción** / **vista señuelo** |
| device attestation | **atestación de dispositivo** |
| rate limiting | **limitación de frecuencia** |
| gag order | **orden de confidencialidad** |
| air-gapped machine | **máquina aislada de la red** |
| warrant canary, domain fronting, credential stuffing | *se mantienen en inglés* | Términos de oficio sin equivalente asentado. |
| opt-in (modo arquitectónico) | **opcional** + decir quién lo activa | Distinto del *consentimiento expreso* de comunicaciones. |

## Cumplimiento y legal

| Inglés | Español |
|---|---|
| data controller / processor / sub-processor | **responsable / encargado / subencargado del tratamiento** |
| data subject | **interesado** |
| legal basis | **base jurídica** |
| retention | **conservación** |
| right to erasure | **derecho de supresión** |
| subject-access request | **solicitud de acceso del titular** |
| DPA / DPIA / DPO / SCCs | **Acuerdo de tratamiento de datos (DPA)** / **Evaluación de impacto (DPIA)** / **delegado de protección de datos (DPO)** / **Cláusulas contractuales tipo (SCC)** |
| campaign finance | **financiamiento de campañas** (no *financiación*) |
| disclosure (finanzas de campaña) | **declaración** |
| incorporation jurisdiction | **jurisdicción de constitución** |
| lawful interception | **interceptación legal** |

Los nombres de regímenes legales (GDPR, LGPD, PDPA, DPDPA, FCRA, CAN-SPAM, TCPA,
Marco Civil da Internet…) y el texto legalmente obligatorio (*"Paid for by…"*) se
mantienen en el idioma original.

## Recaudación de fondos

| Inglés | Español | Nota |
|---|---|---|
| pledge (donación) | **promesa de donación** | Distinto de *compromiso de voto*, que es el sentido de campo. |
| contribution limit | **límite de contribución** |
| disbursement | **desembolso** |
| settlement | **liquidación** |
| refund | **reembolso** |
| split (entre organizaciones) | **reparto** |
| matching gifts | **donaciones pareadas por empleadores** |
| reconciliation | **conciliación** |
| chain of custody | **cadena de custodia** |

## Operaciones de campo y día de elecciones

| Inglés | Español | Nota |
|---|---|---|
| shift | **turno** |
| check in | **registrar la entrada** |
| roster | **lista del equipo** |
| volunteer pool | **bolsa de voluntarios** |
| RSVP | **confirmación de asistencia** |
| debrief | **balance del turno** |
| support score | **puntaje de apoyo** |
| poll watcher | **observador / observadora electoral** |
| polling location / booth | **centro de votación** / **mesa de votación** |
| precinct | **precinto** |
| constituency | **circunscripción** |
| early / absentee voting | **voto adelantado** / **voto ausente** |
| rides to polls | **transporte a las urnas** |
| chase calls | **llamadas de seguimiento** |
| staging location | **punto de concentración** |
| quiet period / silence period | **veda electoral** |
| voter registration | **inscripción de votantes** |
| training | **capacitación** |
| election protection | **protección electoral** |
| fallback | **recurso / alternativa de reserva** | No *respaldo*, reservado para *endorsement*. |

## Comunicaciones, prensa e inteligencia

| Inglés | Español | Nota |
|---|---|---|
| earned media | **medios ganados** | Glosar en la primera aparición: *—la cobertura que no se paga—*. |
| outlet | **medio** |
| beat (periodismo) | **fuente** | En `comms-intelligence.md`, donde *fuente* ya significa *source*, se usa **área temática**. |
| sentiment (cobertura) | **tono** | No *sentimiento*. |
| pitch | **propuesta** |
| media advisory / media kit | **aviso a medios** / **kit de prensa** |
| boilerplate | **texto institucional** |
| spokesperson | **vocero / vocera** |
| endorser | **quien respalda** |
| press pool | **grupo de prensa** |
| media monitoring | **monitoreo de medios** | LatAm: *monitoreo*, no *monitorización*. |
| comms / media intelligence | **inteligencia de comunicaciones / de medios** |
| fact check | **verificación de datos** |
| candidate vetting | **investigación de antecedentes de candidaturas** | Deliberadamente no *escrutinio*: en un producto electoral eso significa el conteo de votos. |
| opposition research | **investigación de la oposición** |
| dossier store | **almacén de expedientes** |
| actor graph / media map | **grafo de actores** / **mapa de medios** |
| compartmented / compartmentation | **compartimentado** / **compartimentación** |
| scraping | **extracción automática** |
| read logging | **registro de lecturas** |
| threading / thread | **hilos** / **hilo** |
| read / delivery receipts | **confirmaciones de lectura / de entrega** |
| quiet hours / Do Not Disturb | **horas de silencio** / **No molestar** |
| drip sequence | **secuencia escalonada** |
| wave (comms) | **oleada** |

---

# Términos añadidos para `design/architecture/`, `decisions/` y `design/ux/`

Acuñados al preparar la traducción de la arquitectura, los 18 ADR y los 15 documentos
de diseño de UX que no son wireframes. Vinculantes igual que los de arriba. Cuando dos
lecturas del corpus propusieron palabras distintas para lo mismo, aquí está la que ganó
y por qué: esa discusión no se vuelve a abrir archivo por archivo.

## Reglas resueltas

- **`DECISION NEEDED:`** se trata como `REVISIT:` — el marcador queda en inglés porque se
  busca con grep, y la prosa que lo sigue se traduce.
- **Los nombres de pantalla se consultan, no se acuñan.** La forma canónica en español de
  la pantalla `AREA-NNN` es la que diga la columna *Pantalla* de
  `i18n/es/design/ux/01-information-architecture/screen-inventory.md`. Si un documento
  nombra una pantalla, se copia de ahí. Si aparece sin su ID, se busca por el nombre en
  inglés. Son 236 pantallas: nadie las reinventa.
- **Las abreviaturas de perfil (`OA CD FD FiD VC DM V TL C S`) son identificadores y
  quedan en inglés.** No hay esquema limpio en español —*Director de comunicaciones* y
  *Director de campo* dan las dos `DC`; *Director de finanzas* y *Director de campo* dan
  las dos `DF`— y los 23 documentos de wireframes, que siguen en inglés, usan `FiD`
  68 veces. `FiD` va en mayúscula y minúscula a propósito, para distinguirse de `FD`: no
  se "normaliza". Se glosa una vez por documento —*el OA (Org Admin, el Administrador de
  la organización)*— y después se usa suelta. Plural: *los OA*, no *los OAs*. Lo que **no**
  es un código de dos letras en esas columnas sí es prosa y se traduce: `Public` →
  *Público*, `All authenticated` → *Toda persona autenticada*, `All staff` → *Todo el
  personal*.
- **Los diagramas de caja se traducen y se vuelven a alinear.** El español corre entre un
  15 % y un 25 % más largo que el inglés, así que traducir una etiqueta dentro de un
  `┌─┐│└┘` sin recalcular el ancho rompe el marco. Se traduce el bloque entero y se
  reajustan los bordes, nunca fila por fila. Las etiquetas que son identificadores
  —nombres de componente, de token, de ruta, de tecnología— no se traducen y por eso
  muchas cajas de arquitectura casi no cambian. Los diagramas de árbol (`├── └──`) no
  tienen marco y se pueden alargar sin romperse, pero su contenido suele ser código.
- **Los valores de enumeración dentro de los bloques del modelo de datos son cadenas de
  base de datos.** `voter | donor | volunteer | supporter`, `draft | ai_generated |
  human_reviewed | published`, `spoke | not_home | refused | moved`, `standard | enhanced
  | maximum | self_hosted`. Son las mismas palabras que en la prosa sí se traducen, y ahí
  está la trampa.
- **La numeración `#N:` de la ADR-016 no se toca.** Son 81 encabezados numerados del 1 al
  89 con huecos en 14, 21, 27, 31, 32, 51, 52 y 84, y esa aritmética sostiene la
  afirmación final del documento. La lista del Apéndice A de `04-wireframes/audit.md` es
  posicional y se queda en inglés: `#N` es lo único que une los dos documentos. No se
  localiza (*N.º 5*), no se reordena, no se rellenan los huecos. La flecha `→` que separa
  las dos mitades de cada encabezado se conserva con sus espacios.
- **Las incoherencias del inglés se traducen tal cual y se marcan `REVISIT:`, no se
  arreglan.** Hay al menos tres: la ADR-002 mezcla el eje de protección de metadatos con
  el de aislamiento; la ADR-006 dice 48 px en un encabezado y 56 px en el cuerpo; la
  ADR-016 lista tres funcionalidades pilares en una tabla y cuatro en las consecuencias.
  Un traductor cuidadoso las "corrige" y crea una divergencia EN/ES que ninguna
  verificación estructural detecta.
- **Orden de traducción.** La ADR-017 cita literalmente a la ADR-003 y a la ADR-004, así
  que esas dos se traducen antes. El glosario en documento de `00-overview.md` copia sus
  definiciones de este archivo, no las reescribe: ahí fue donde nació el conflicto
  *centro de mando* / *sala de operaciones*.
- **`ATH Movil` sin tilde es un error del original.** En español va **ATH Móvil**, en los
  dos sitios donde aparece.
- **`global south` en minúscula es un descuido del original.** Va **Sur Global**, siempre.

## Encabezados y rótulos que se repiten

Una quinta parte de los encabezados del lote son quince cadenas que se repiten. Un
encabezado mal traducido es invisible dentro de un archivo y saltón en la barra lateral
del sitio, y además arrastra un ancla. Se fijan aquí y no se vuelven a decidir.

| Inglés | Español |
|---|---|
| Context / Decision / Consequences | **Contexto** / **Decisión** / **Consecuencias** |
| `**Status:** Accepted` / `**Status:** Proposed` | `**Estado:** Aceptada` / `**Estado:** Propuesta` |
| `**Date:**` / `**Sources:**` | `**Fecha:**` / `**Fuentes:**` |
| `**Alternatives considered:**` | `**Alternativas consideradas:**` |
| `**Benefits:**` / `**Costs:**` / `**Constraints:**` | `**Beneficios:**` / `**Costos:**` / `**Restricciones:**` |
| `**Related ADRs:**` | `**ADR relacionados:**` |
| Purpose | **Propósito** |
| Where It Appears | **Dónde aparece** |
| Behaviors / Common Behaviors | **Comportamientos** / **Comportamientos comunes** |
| Open Questions | **Preguntas abiertas** |
| Home Screen | **Pantalla de inicio** |
| Sidebar Sections | **Secciones de la barra lateral** |
| Mobile Experience / Mobile Variant | **Experiencia en móvil** / **Variante móvil** |
| What They Don't See | **Lo que no ven** |
| Anatomy / Rationale | **Anatomía** / **Fundamento** |
| In scope: / Out of scope: / Deferred: | **Dentro del alcance:** / **Fuera del alcance:** / **Aplazado:** |
| Notes / Action / Trigger / Example / Mechanism | **Notas** / **Acción** / **Disparador** / **Ejemplo** / **Mecanismo** |
| Blocking? / Deletable? | **¿Bloquea?** / **¿Se puede borrar?** |

Las fechas de los ADR se quedan en formato ISO (`2026-03-03`): son metadatos, no prosa,
y la regla de meses abreviados no les aplica. `ADR-001`…`ADR-017` y las referencias con
`§` tampoco cambian. *ADR* es masculino —*el ADR-004*, *los ADR relacionados*— porque es
un *registro* de decisión de arquitectura, como ya dice la portada en español.

## Sistemas distribuidos, eventos y sincronización

| Inglés | Español | Nota |
|---|---|---|
| event log / event store / event stream | **registro de eventos** / **almacén de eventos** / **flujo de eventos** | Tres cosas distintas. *Registro de eventos* choca de vista con *registro de auditoría*, pero el original ya explica que aquí son lo mismo: la colisión viene de arriba y se conserva. |
| append-only | **de solo adición** | Nunca se modifica ni se borra: solo se añade al final. |
| event replay / to replay | **reproducción de eventos** / **reproducir** | No *repetición*: no se repite nada, se vuelve a aplicar la secuencia para reconstruir el estado. |
| materialized view | **vista materializada** | Término de base de datos con nombre propio. No parafrasear como *vista precalculada*. |
| idempotency / idempotent | **idempotencia** / **idempotente** | Es una garantía del protocolo, no una cualidad vaga: reenviar el mismo evento no cambia nada. |
| last-write-wins | **gana la última escritura** | Frase fija; también *gana el servidor* y *gana el cliente*. No *el último gana*, que suena a juego. |
| merge-and-flag / suggest-and-confirm | **fusionar y marcar** / **sugerir y confirmar** | Nombres propios de dos políticas de resolución. Siempre idénticos. |
| to flag / flagged | **marcar** / **marcado** | Deliberadamente no *etiquetar*: *etiqueta* ya es `tag`. Un registro marcado espera revisión humana; una etiqueta la pone una persona. |
| to unmerge | **deshacer la fusión** | No *desfusionar*. |
| fuzzy matching | **cruce aproximado** | Coherente con `match → cruce`. No *coincidencia difusa*. |
| confidence threshold | **umbral de confianza** | Distinto del *umbral de aprobación*, que es un criterio humano; este es un número del motor de deduplicación. |
| eventual consistency | **consistencia eventual** | Término asentado. No *coherencia final*. |
| read replica / replication lag | **réplica de lectura** / **retraso de replicación** | No *demora*, que en América Latina suena a incumplimiento. |
| failover | **conmutación ante fallos** | No *tolerancia a fallos*, que es otra cosa. No se deja en inglés. |
| checkpoint (sincronización) | **punto de control** | Queda libre porque el glosario descartó *punto de control* para `gate`. El *checkpoint* pedagógico de la ADR-014 es otra cosa: **verificación de conocimiento**. |
| snapshot | **instantánea** | No *captura* ni *copia*. |
| backup | **copia de seguridad** | Deliberadamente no *respaldo*, reservado para `endorsement`. Mismo razonamiento que la nota de `fallback`. |
| queue / to queue | **cola** / **quedar en cola** | No *fila*: en América Latina la fila es de personas. El verbo es *quedan en cola*, no *hacen fila*. Hay al menos cinco colas distintas en el corpus y todas son *cola de …*. |
| pending changes queue | **cola de cambios pendientes** | El documento dice *Pending Changes Queue*, no *sync queue*. Se traduce lo que dice. |
| cache / cached | **caché** / **en caché** | Femenino, de *memoria caché*: *la caché*, *la capa de caché*. No *memoria oculta*. |
| stale / stale data | **desactualizado** / **datos desactualizados** | Da nombre a un estado: *Connected (stale)* → **Conectado (desactualizado)**. No *obsoleto*, que es `deprecated`; no *rancio*. |
| data freshness / freshness indicator | **actualidad de los datos** / **indicador de actualidad** | No *frescura*: en español la frescura es de los alimentos. No *vigencia*, que es jurídico. |
| conflict resolution | **resolución de conflictos** | Los tres botones del panel: *Keep Mine / Keep Theirs / Both* → **Quedarme con la mía / Quedarme con la suya / Ambas**. |
| downtime | **tiempo de inactividad** | No *caída*, que implica falla; aquí es una interrupción planificada que precisamente no ocurre. |
| batch | **por lotes** | *Canal por lotes*, *procesamiento por lotes*, frente al de tiempo real. |

## Infraestructura y despliegue

| Inglés | Español | Nota |
|---|---|---|
| deployment | **despliegue** | El glosario ya fija `rollout → despliegue` y las dos palabras convergen aquí. Es deliberado: en el original son casi sinónimas. Cuando la frase necesita distinguir el plan de la instancia desplegada, la instancia es una **instalación** (*instalaciones autoalojadas*). |
| cluster | **clúster** | Con tilde. No *grupo*, que se confunde con equipos de personas. |
| node pool | **grupo de nodos** | El nivel Reforzado se define exactamente por esto; si se traduce mal, deja de distinguirse del Estándar. |
| namespace | **espacio de nombres** | |
| container orchestration | **orquestación de contenedores** | |
| cloud account | **cuenta de proveedor de nube** | *Cuenta de nube* a secas se lee como una cuenta de almacenamiento personal. |
| -agnostic (cloud-, provider-, client-) | **independiente de…** | Nunca *agnóstico*: además de calco, es ruido en un producto que opera en contextos religiosamente sensibles. |
| object storage | **almacenamiento de objetos** | |
| adapter / adapter layer / adapter slot | **adaptador** / **capa de adaptadores** / **punto de conexión para adaptadores** | Es el patrón estructural de todo el sistema: pagos, comunicaciones, IA, integraciones, datos electorales. El *adapter slot* es una ranura prevista pero todavía vacía. |
| integration hub | **centro de integraciones** | No se deja *hub*. |
| pipeline | **cadena de procesamiento** | En el sentido comercial (*endorsement pipeline*) es **flujo de respaldos**. No usar *flujo de trabajo* para el sentido técnico: eso ya es `workflow`. |
| rollback / to roll back | **reversión** / **revertir** | No *retroceso*. |
| maintenance window | **ventana de mantenimiento** | |
| window (temporal, genérico) | **ventana** | *Ventana de respuesta*, *de silencio*, *de reembolso*, *de envío*. Una sola palabra para todas: si alterna con *plazo* y *período*, se pierde que son el mismo mecanismo. |
| cooling-off period | **período de espera** | Es fricción deliberada, no un trámite. No *enfriamiento*. |
| health check | **verificación de estado** | No *chequeo de salud*. |
| graceful degradation | **degradación controlada** | Nunca *degradación elegante*. |
| hydration / progressive enhancement | **hidratación** / **mejora progresiva** | |
| server-side rendering (SSR) | **renderizado en el servidor (SSR)** | |
| service worker | **service worker** | Se mantiene, masculino. |
| IP warm-up | **calentamiento de IP** | Jerga de entregabilidad. No *precalentamiento*. |
| deliverability | **entregabilidad** | Término del oficio. No *capacidad de entrega*, que se confunde con el volumen de envío. |
| federation layer / federated identity | **capa de federación** / **identidad federada** | Vocabulario retirado con la aceptación de la ADR-024 y la ADR-025: se mantiene solo donde el texto conserva el diseño anterior a la vista (las notas de «se conserva para que el cambio de criterio quede a la vista») y en las ADR históricas que lo nombran como lo reemplazado. En el texto vivo, *federation* no aparece: es **afiliación** (gobernanza) o **el bus de eventos** (mecanismo). |
| human in the loop | **intervención humana** | *Sin intervención humana*. No *humano en el bucle*. |
| vendor lock-in | **dependencia del proveedor** | No se deja *lock-in*, no *cautiverio*. |
| map tile | **tesela de mapa** | Nunca *azulejo* ni *baldosa*. |
| geocoding / routing engine | **geocodificación** / **motor de cálculo de rutas** | El *routing* de mapas no es el `channel router`, que es el **enrutador de canales**. |
| API key | **llave de API** | Ni contraseña ni llave criptográfica, pero se alinea con la regla existente `key → llave`. |
| rate limit (sustantivo, API) | **límite de solicitudes** | El proceso sigue siendo *limitación de frecuencia*, que ya está fijado. |
| frequency cap | **tope de frecuencia** | Deliberadamente distinto del anterior: lo configura el AO, no la infraestructura. Si los dos se llaman "frecuencia", la sección de orquestación entre canales se vuelve ilegible. |
| lazy loading / code splitting | **carga diferida** / **división de código** | |
| bundle | **paquete** | |
| performance budget | **presupuesto de rendimiento** | |

## Confianza, contratos y compartimentos

| Inglés | Español | Nota |
|---|---|---|
| party (de un contrato) | **parte** | Trampa mayor: en el mismo documento *Party* también es **partido político**, y las dos acepciones aparecen con tres líneas de distancia. Traducirlo todo como *parte* borra al partido; traducirlo todo como *partido* rompe el ADR entero. |
| counterparty | **contraparte** | Quien está del otro lado del contrato, no un adversario político. |
| to contract (verbo) | **restringir** | *Unanimidad para ampliar una concesión; decisión unilateral para restringirla.* En un documento sobre contratos, el verbo *to contract* significa lo contrario de lo que parece. |
| compartment | **compartimento** | No *compartimiento*, para que cuadre con *compartimentado* y *compartimentación*, ya fijados. |
| rung / ladder | **peldaño** / **escala** | Es la metáfora estructural de la ADR-017. Si se disuelve en *nivel*, choca con `tier` y el argumento deja de leerse. |
| grant (n.) / to grant | **concesión** / **otorgar** | Nunca *subvención*: en un producto de recaudación de fondos eso es dinero de una fundación. |
| to revoke / revocation | **revocar** / **revocación** | *La revocación nunca es silenciosa.* No *anular* ni *retirar*. |
| unanimity / unilateral | **unanimidad** / **unilateral** | |
| deadlock | **estancamiento** | No *interbloqueo* (informático) ni *bloqueo*, que se confunde con bloquear el acceso. |
| tiebreaker | *(se reformula)* | **La plataforma nunca desempata.** No hay sustantivo limpio, y *árbitro* introduce una autoridad que el ADR niega expresamente. |
| standing (to lose standing) | **la condición de parte** | Es un concepto jurídico —el derecho a participar en el contrato—, no *posición* ni *reputación*. |
| boundary | **límite** | No *frontera*, que arrastra connotación geopolítica en un producto que además habla de países de verdad. |
| observability | **observabilidad** | |
| insider threat / insider | **amenaza interna** / **persona con acceso legítimo** | El punto entero es que no es un intruso; *interno* a secas se pierde. |
| footgun | *(se reformula)* | **El riesgo de mal uso descrito arriba.** Cualquier calco rompe el registro. |
| leverage (negociación) | **poder de negociación** | Nunca *apalancamiento*, que es financiero. |
| candidacy | **candidatura** | El ADR-017 distingue sistemáticamente la *candidate* (la persona) de la *candidacy* (la campaña como entidad soberana). Hay que mantener las dos. |
| to be deselected | *(se reformula)* | **Perder la nominación del partido.** Término del sistema británico sin verbo equivalente. No *deseleccionado*. |
| supersedes | **deja sin efecto** | Convención de los ADR. Importa que la decisión anterior queda anulada, no sustituida por algo equivalente. |
| compelled / compulsion (legal) | **verse obligado por vía legal** / **requerimiento legal** | Nunca *coacción*: eso ya es `duress`, y confundirlos borra la diferencia entre una orden judicial y una pistola en la sien. |
| assume-breach | **arquitectura que da por hecho el compromiso** | Coherente con *seguridad tras compromiso*, ya fijado. |
| chilling effect | **efecto inhibidor** | No *efecto escalofriante*. |
| lèse-majesté | **lesa majestad** | Existe en español jurídico. Se glosa la primera vez: es un delito penal grave en Tailandia. |

## Estructura de navegación

| Inglés | Español | Nota |
|---|---|---|
| shell / navigation shell | **marco** / **marco de navegación** | También *marco de modo de campo*, *marco del asistente*, *marco del portal*. No *caparazón*, no *estructura* —`load-bearing` ya es *estructural* y chocarían en el mismo párrafo—, no *shell*. |
| universal chrome | **elementos permanentes de la interfaz** | Forma corta después de la primera aparición: *los elementos permanentes*. No *cromo*: en español eso es el metal o el navegador. Tampoco *elementos universales*, que se lee como "estándar de la industria" y no como "están siempre". |
| persona (arquetipo de usuario) | **arquetipo (de usuario)** | No *persona*: la traducción publicada satura esa palabra con su sentido corriente —*«personas que inician sesión»*, *«los datos viajan con la persona»*— y estos documentos ponen las dos acepciones en la misma oración. Tampoco *perfil*: `profile` ya es **perfil**, y la columna quedaría encabezada *Perfiles* justo encima de la fila `PROF-001 | Perfil personal`. El original da la salida al definir la persona como *«archetypal users»*. El archivo sigue llamándose `persona-views.md`. |
| settings / setting / configuration | **ajustes** / **ajuste** / **configuración** | El inglés ya distingue las tres y el inventario de pantallas lo respeta: `Settings` es el área y la sección de la barra lateral (*Ajustes y administración*, *Ajustes de seguridad*, *Centro de ajustes*), un `setting` suelto es un **ajuste**, y `Configuration` es una pantalla concreta (*Configuración de cumplimiento*, *Configuración del dominio de correo*). Sin el desdoblamiento sale *«la configuración de la configuración»*. |
| role template | **plantilla de rol** | Ya aparece dentro de este glosario, en la nota de `Deputy`, y tres veces en `spec/users.md`: se formaliza, no se decide. |
| sidebar | **barra lateral** | |
| header bar / top bar | **barra superior** | El original alterna las dos formas para el mismo elemento; el español usa una. |
| bottom tab bar | **barra de pestañas inferior** | No *tabs*, no *solapas*. |
| detail panel | **panel de detalle** | Nunca acortado a *panel*: `dashboard` ya es **panel**, así que *panel* a secas siempre significa el tablero. |
| drawer | **panel lateral** | Tres cosas distintas que el original distingue con cuidado: el *drawer* entra desde un borde y se cierra, el *panel de detalle* vive dentro de la maquetación de escritorio, la *barra lateral* es navegación permanente. |
| notification drawer | **bandeja de notificaciones** | Ya publicado así en `spec/messaging.md`. |
| split view | **vista dividida** | |
| breadcrumb | **ruta de navegación** | No *migas de pan*: es folclore de traducción, no lenguaje de producto. |
| layout group | **layout group** *(no se traduce)* | Concepto de SvelteKit atado a nombres literales del código —`(public)`, `(auth)`, `(app)`, `(field-mode)`, `(portal)`, `(wizard)`, `+layout.svelte`—. Glosa en la primera aparición de cada documento: *layout group (grupo de rutas que comparten un marco, sin afectar la URL)*. |
| layout (general) | **maquetación** / **disposición** | *Maquetación* cuando es el oficio (*la maquetación se rompe*); *disposición* cuando es el arreglo concreto de una pantalla. |
| layout shift | **saltos de maquetación** | Nada de *turno*, que ya es `shift`. |
| full-screen takeover | **pantalla completa exclusiva** | En forma verbal se reformula: *el modo de campo se apodera de toda la pantalla*. |
| sticky header | **encabezado fijo** | |

## Sistema de diseño

| Inglés | Español | Nota |
|---|---|---|
| design token | **token de diseño** | `token` ya está entre los términos que no se traducen. Masculino. Los **nombres** de token (`--space-4`, `--color-surface-raised`) nunca se traducen. |
| primitive palette / Primitives | **paleta primitiva** / **Primitivas** | Se reutiliza `primitive → primitiva`, ya fijado en sentido conceptual: es la misma metáfora, y una segunda palabra solo abre la puerta a una tercera. |
| semantic token / semantic color | **token semántico** / **color semántico** | |
| surface | **superficie** | El verbo inglés *to surface* no es esto: es **mostrar** o **destacar**. Nunca *superficializa*. |
| elevation | **elevación** | La profundidad de sombra que comunica qué está encima de qué. No *relieve* ni *altura*. |
| type scale / line height | **escala tipográfica** / **interlineado** | No *altura de línea*. |
| contrast ratio | **relación de contraste** | Las cifras van tal cual: *4.5:1*, *3:1*. No *tasa* ni *ratio*. |
| hue | **matiz** | Deliberadamente no *tono*: el glosario reserva *tono* para el `sentiment` de la cobertura de prensa. |
| grid (maquetación) | **cuadrícula** | *Cuadrícula de 12 columnas*. No *grilla* ni *rejilla*. `CSS grid` y `Layout/Grid` se quedan. |
| column gap | **separación entre columnas** | El corpus nunca dice *gutter*; dice *column gap*. |
| padding / margin / radius | **relleno** / **margen** / **radio** | Los nombres de propiedad CSS y los tokens `--radius-*` no se tocan. |
| card | **tarjeta** | No *ficha*: eso sugiere registro de datos, y ya es la `door card`. |
| overlay / backdrop | **superposición** / **fondo de la superposición** | No *capa*, reservada para las capas del sistema de color. |
| modal | **ventana modal** | Primera aparición completa; después *modal* (m.) a secas. |
| bottom sheet | **hoja inferior** | No *ficha*, no *sábana*. |
| dropdown | **desplegable** | Masculino. *Menú desplegable* cuando haga falta desambiguar de una lista. |
| popover / tooltip | **globo contextual** / **globo de ayuda** | *Globo de ayuda* ya está publicado en `spec/support.md`. Son familia: el popover lleva contenido, no solo texto. |
| toast | **aviso emergente** | Ya publicado así en `spec/messaging.md`. No *tostada*; tampoco *notificación emergente*, que choca con `push notification`. |
| snackbar / banner | **snackbar** / **banner** | Los dos se mantienen, masculinos. *Snackbar* aparece una sola vez, junto a *toasts*, y traducirlo borraría la distinción que esa línea hace. |
| skeleton / spinner | **esqueleto de carga** / **indicador de carga** | Los componentes `Skeleton` y `Spinner` no se traducen. |
| progress bar / divider / avatar | **barra de progreso** / **separador** / **avatar** | |
| step indicator | **indicador de pasos** | |
| command palette | **paleta de comandos** | |
| focus ring | **anillo de foco** | No *anillo de enfoque*: *enfoque* es óptica o estrategia. |
| chip / filter chip | **chip** / **chip de filtro** | Masculino, se mantiene. No *etiqueta*, que ya es `tag`; tampoco *ficha*, que ya es la `door card`. |
| label (de formulario) | **rótulo** | `tag` ya es *etiqueta*, y los dos aparecen en la misma pantalla en el CRM y en la búsqueda. |
| breakpoint | **punto de quiebre** | No *punto de interrupción*, que es de depuración. Los tokens `--bp-*` no se tocan. |
| viewport | **viewport** | Masculino, se mantiene. Glosa en la primera aparición de cada documento: *viewport (el área visible de la pantalla)*. |
| density | **densidad** | Los dos modos son prosa, no identificadores: Default → **Predeterminada**, Compact → **Compacta**. |
| touch target | **área táctil** | No *objetivo táctil*, que es calco. Las medidas van tal cual: *44x44px*. |
| tap / swipe / pull-to-refresh | **tocar** / **deslizar** / **deslizar para actualizar** | |
| drag-and-drop | **arrastrar y soltar** | |
| scroll / infinite scroll | **desplazamiento** / **desplazamiento infinito** | Nunca *scrollear*. |
| virtualized list | **lista virtualizada** | No *virtualización* a secas: suena a máquinas virtuales. |
| truncation | **truncamiento** | |
| safe area | **área segura** | Término de iOS y Android. `env(safe-area-inset-top)` no se toca. |
| theme / theming | **tema** / **aplicación de temas** | *Estrategia de temas*. Rechazado *tematización*: es exactamente el español administrativo que prohíben las reglas generales. En prosa, preferir la forma verbal: *los temas se aplican sobrescribiendo tokens*. |
| theme override | **override de tema** / **sobrescritura de tema** | *Override* cuando acompaña a un nombre de token literal; *sobrescritura* en prosa corrida. |
| dark / light / color mode | **modo oscuro** / **modo claro** / **modo de color** | El atributo `data-color-mode` no se toca. |
| branding (por organización) | **identidad visual** | *Identidad visual por organización*. Nunca *por inquilino*: `tenant` es **organización**. |
| brand color / brand palette | **color de marca** / **paleta de marca** | |
| high contrast / large text mode | **modo de alto contraste** / **modo de texto grande** | |
| reduced motion | **movimiento reducido** | La media query `prefers-reduced-motion` no se traduce. |
| white-label | **marca blanca** | |
| role-adaptive | **adaptable al rol** | |
| collapsible / collapsed / expanded (prosa) | **plegable** / **plegado** / **desplegado** | Solo en prosa; como valores de estado son identificadores y se quedan en inglés. |

## Estados, listas y búsqueda

| Inglés | Español | Nota |
|---|---|---|
| empty state / loading state / error state | **estado vacío** / **estado de carga** / **estado de error** | *Estado vacío* ya se usa así en `spec/security.md`: se confirma, no se recoina. |
| greyed out / to grey out | **atenuado** / **atenuar** | No *griseado*. Tampoco *deshabilitado*: eso es `disabled`, un estado distinto. Aparece dentro de un `DECIDED:` que se cita en otros dos documentos, así que las tres apariciones dicen lo mismo palabra por palabra. |
| inline validation | **validación en línea** | *En línea* para toda la familia: *errores en línea*, *ayuda en línea*. |
| confirmation dialog | **diálogo de confirmación** | |
| undo | **deshacer** | Verbo, no sustantivo: *deshacer*, no *el deshacer*. |
| retry | **reintentar** / **reintento** | Verbo en los botones, sustantivo en la estrategia de reintentos. |
| bulk action | **acción masiva** | Fijado ahora para que no derive a *acción en lote* o *en bloque*. |
| drill-down / to drill down | **desglose** / **desglosar** | No *profundizar*, que es vago y metafórico. |
| dead end | **callejón sin salida** | Las dos apariciones son metáforas y las dos importan. Se traduce como metáfora, no se neutraliza. |
| deep link | **enlace directo** | No *enlace profundo*: en español no significa nada. |
| type-ahead | **búsqueda predictiva** | No *anticipación de escritura*. |
| scoped search | **búsqueda acotada a…** | *Ámbito* ya está tomado por los permisos; aquí *scoped to* es adjetival y se resuelve con *acotada*. |
| saved filter / saved search | **filtro guardado** / **búsqueda guardada** | |
| progressive disclosure | **revelación progresiva** | No *divulgación*: divulgar es hacer público, y aquí se trata de mostrar campos poco a poco. Ver el desdoblamiento de `disclosure` más abajo. |
| auto-refresh / auto-save | **actualización automática** / **guardado automático** | El *auto-save* produce un `draft` → **borrador**. |
| polling (técnico) | **sondeo periódico** | Deliberadamente nada con *encuesta* ni *votación*: en el mismo corpus *poll watcher* es **observador electoral** y *polling location* es **centro de votación**. Los paneles consultan al servidor cada 30 segundos; no encuestan a nadie. |

## Analítica, IA y producto

| Inglés | Español | Nota |
|---|---|---|
| guardrails | **salvaguardas** | Las reglas que impiden que la IA se salga del mensaje. No *barandillas* ni *barandas*. |
| grounded / grounding | **anclado en fuentes** / **anclaje en fuentes** | No *fundamentado*, demasiado débil: el punto es que no puede salirse. Acompaña *respuesta inventada* para `hallucinated answer`. |
| concierge (AI concierge) | **concierge** *(se mantiene)*, masculino | No *conserje*, que es el portero de un edificio. Y sobre todo no *asistente*: eso ya es `wizard`. *AI Concierge* → **concierge de IA**. |
| AI (en nombres de producto) | **IA** | La única sigla de producto que sí se traduce, porque en español existe y se usa. |
| BYOM / BYOP | **BYOM** / **BYOP** | Se mantienen, como BYOK. Glosa en la primera aparición de cada documento: *BYOM (Bring Your Own Model — la organización configura su propio proveedor de IA)*, *BYOP (Bring Your Own Phone — se usan los celulares personales de los voluntarios)*. |
| knowledge base (KB) | **base de conocimiento** | |
| widget | **widget** | Masculino, se mantiene: *el widget*, *los widgets*. Ninguna perífrasis española aguanta *widget builder*, *widget vocabulary* ni `Dashboard/WidgetGrid`. |
| in scope / out of scope | **dentro del alcance** / **fuera del alcance** | No *ámbito*: eso está reservado para `scope` de permisos. |
| AI agent | **agente de IA** | No *asistente* (es `wizard`) ni *concierge* (es el de soporte). El plural es *agentes de IA*. Un `agent` sin *AI* delante, en este corpus, sigue siendo siempre de IA. |
| agent characteristics / agent-shaped | **características de agente** | *Una capacidad con características de agente*. Evitar *agéntico*, que no dice nada en español. |
| prompt | **prompt** *(se mantiene)*, masculino | *El prompt*, *los prompts*, *los datos del prompt*. Como `token` y `widget`: ninguna perífrasis aguanta `prompt injection` ni `prompt data`. |
| prompt injection | **inyección de prompts** | Paralelo a `SQL injection` → *inyección de SQL*. |
| model exfiltration | **exfiltración de modelo** | |
| automated decision-making | **decisiones automatizadas** | Como en el RGPD art. 22 y la LGPD art. 20, que es donde aparece. No *toma de decisiones automatizada*, más largo y sin ganancia. |
| profiling (RGPD/LGPD) | **elaboración de perfiles** | Término del RGPD en español. No *perfilado*. Nada que ver con `profile` → **perfil**, que es la pantalla. |
| tool authority | **capacidad de invocar herramientas** | Se reformula porque *autoridad de herramientas* no se entiende. El contraste es con devolver texto para que una persona actúe. |
| read scope | **alcance de lectura** | *Alcance*, no *ámbito*: coherente con `in scope` → *dentro del alcance*. |
| non-human actor | **actor no humano** | Coherente con `threat actor` → **actor de amenaza**. |
| superuser read path | **vía de lectura de superusuario** | |
| inference / per-token cost | **inferencia** / **costo por token** | `token` no se traduce; ver la regla general. |
| machine proposes, human disposes | **la máquina propone, la persona dispone** | Calca deliberadamente el refrán. No *el humano dispone*. |
| gate (sobre producción) | **condicionar** (verbo) / **punto de decisión** (sustantivo) | Amplía la fila de `gate` de la primera parte: *la revisión condiciona la producción*, no *la producción está bloqueada*. El sustantivo sigue siendo *punto de decisión*. |
| scope creep | **expansión descontrolada del alcance** | |
| deferred | **aplazado** | Marcador de estado en encabezados. No *diferido*, que en finanzas significa otra cosa, ni alternar con *pospuesto*. |
| revisit criteria | **criterios de reevaluación** | El marcador `REVISIT:` de los comentarios HTML sigue en inglés; esto es la prosa. |
| first-class | **de pleno derecho** | *Capacidad de pleno derecho.* No *de primera clase*, que suena a avión. El sentido es "no es un añadido posterior". |
| tentpole | **pilar** | *(pilar de la v2)*. |
| v2 forward reference | **referencia anticipada a la v2** | Rótulo en negrita repetido cinco veces; idéntico en las cinco. |
| universe (GOTV) | **universo** | Término de oficio de campaña: el conjunto de votantes objetivo. No *público objetivo* (eso es `audience`) ni *lista de contacto*. |
| resource reallocation | **reasignación de recursos** | No *redistribución*, que sugiere equidad; aquí es mover gente de un precinto a otro. |
| gamification / leaderboard / badge (gamificación) | **gamificación** / **tabla de posiciones** / **insignia** | La ADR-015 las rechaza explícitamente. *Gamificación*, no *ludificación*. *Tabla de posiciones*, no *de clasificación*. La `insignia` de gamificación no es el `distintivo` de estado ni el `contador` numérico: tres cosas. |
| walkthrough / interactive tour | **recorrido guiado** | |
| enforcement / to enforce | **aplicación** / **hacer cumplir** | *Aplicación estricta* frente a *aplicación flexible*. No *imposición*. |
| chase list | **lista de seguimiento** | Coherente con *llamadas de seguimiento* y con la familia *lista de recorrido / de supresión / única*. |

## Pagos, cumplimiento y legal

| Inglés | Español | Nota |
|---|---|---|
| payfac / payment facilitator | **facilitador de pagos (payfac)** | Categoría regulatoria; se glosa la sigla en la primera aparición y se conserva porque así se nombra en la regulación. |
| direct merchant model | **modelo de comercio directo** | Cada organización firma directamente con el procesador. |
| escrow (aportaciones) | **retención en custodia** | Distinto de `key escrow → custodia de llaves`. Aquí el dinero queda retenido hasta la revisión de cumplimiento; son mecanismos sin relación. |
| screening (aportaciones) | **filtrado** | No *escrutinio*, que en un producto electoral es el conteo de votos; no *investigación de antecedentes*, reservado para `candidate vetting`. |
| A/B testing / variant | **pruebas A/B** / **variante** | |
| breach | **brecha** | |
| campaign period | **período de campaña** | El período en que aplican las restricciones del TSE. No confundir con `quiet period → veda electoral`, que es su opuesto. |
| subsidiary | **filial** | No *subsidiaria*. |
| do-not-call / click-to-call / preview dialer | **lista de no llamar** / **llamada con un clic** / **marcador con vista previa** | *Lista de no llamar* no es la `suppression list`, que ya está fijada como **lista de supresión**. |
| number masking | **enmascaramiento de números** | Oculta el celular personal del voluntario. |
| purpose (consentimiento) | **finalidad** | Término del RGPD y de la LGPD. No *propósito*, que no tiene peso jurídico. |

## Un inglés, dos españoles

Además de los desdoblamientos que el glosario ya registra para `opt-in` y `pledge`:

| Inglés | Español | Nota |
|---|---|---|
| party | **partido** (político) / **parte** (de un contrato) | Aparecen con tres líneas de distancia en la ADR-017, y una de las dos es además una columna de la base de datos. |
| primary | **primaria** (elección) / **principal** (infraestructura, identificador, moneda) | |
| scope | **ámbito** (permisos) / **alcance** (producto) / **acotar** (verbo) | Cuatro lecturas de la misma palabra, todas correctas. Los identificadores `geographic_scope`, `scope_ids` no se traducen. |
| reconciliation | **conciliación** (recaudación) / **cómo se concilia con…** (encabezado de ADR) / **resolver** (registros en conflicto) | |
| conversion rate | **tasa de cambio** (divisa) / **tasa de conversión** (analítica) | |
| migration | **migración** (esquema) / **mudanza desde otra plataforma** (soporte) | |
| gate / gating | **punto de decisión** (método) / **requisito bloqueante** (acceso) | Un *punto de decisión de certificación* no significa nada. La capacitación incompleta **bloquea**. |
| checkpoint | **punto de control** (sincronización) / **verificación de conocimiento** (capacitación) | |
| disclosure | **declaración** (finanzas de campaña) / **revelación** (interfaz) | Nunca *divulgación*. |
| badge | **contador** (numérico) / **distintivo** (de estado) / **insignia** (gamificación) | El contador se topa en `99+`; el distintivo dice *sin conexión*; la insignia es la medalla que la ADR-015 rechaza. |
| default | **por defecto** / **predeterminada** / `default` | *By default* → *por defecto*; el modo de densidad y la columna *Default Value* → *predeterminada* y *valor predeterminado*; el estado `default` es un identificador. |
| placeholder | **texto de ejemplo** (campo de formulario) / **marcador de posición** (mapa sin cachear) | |
| issue | **problema** / **incidente** | Nunca *incidencia*: eso ya es `advocacy`. Los *poll watcher issue threads* son *hilos de problemas reportados*. |
| log | **registro** / **bitácora** | *Registro* ya carga con `record`, `audit trail` y `read logging`. Cuando dos sentidos caen en la misma frase, el segundo es **bitácora**. |
| field | **campo** (dato) / **de campo** (trabajo) | Convergen en español y es tolerable, pero *una llave derivada del token de sesión de campo* tiene que leerse como el turno, no como la columna. |
| tier | **nivel** (aislamiento, metadatos, conservación, autenticación, analítica, filtrado) / **plan** (suscripción) | Seis escalas distintas usan la misma palabra inglesa. Los *flat tiers* de precio son **planes**; si todo es "nivel", se cruzan. |

## Acuñados durante la traducción

Todo lo que los traductores tuvieron que inventar sobre la marcha, incluido lo que no
chocó con nada. Se recoge aquí para que quien traduzca los wireframes empiece con un
contrato más fuerte del que tuvo esta ronda.

### Pantallas, artefactos y acciones

| Inglés | Español | Nota |
|---|---|---|
| builder (de segmentos, guiones, comunicados, universo…) | **constructor de…** | Una sola palabra para los doce constructores. Ya publicado como *Constructor de comunicados* en `spec/press.md`. |
| composer | **redactor de…** | Deliberadamente distinto de *constructor*: el redactor escribe un mensaje, el constructor arma un artefacto reutilizable. No *compositor*, que es de música. |
| check-in (sustantivo) | **registro de entrada** | Forma nominal de `check in → registrar la entrada`. |
| drive (de inscripción, de llamadas) | **jornada** | Ya publicado en `spec/workflows.md`. |
| dispatcher | **despachador** | Ya publicado en `spec/gotv.md`. |
| turf cutting | **corte de territorios** | Ya publicado en `spec/gotv.md`. |
| magic link | **enlace mágico** | Ya publicado en `spec/users.md` y `spec/fundraising.md`. No se deja en inglés. |
| login fallback | **inicio de sesión alternativo** | La rama *alternativa* de `fallback`; *de reserva* se lee raro como título de pantalla. |
| tenant switcher | **selector de organización** | |
| permission override | **ajuste de permisos** | No *override*, que aquí queda reservado para los tokens de diseño. |
| quiz | **cuestionario** | Se califica; la *verificación de conocimiento* no. |
| report (documento generado) | **informe** | El corpus usa *reporte* para la presentación regulatoria y *informe* para el documento generado. |
| year-end statement | **estado de cuenta anual** | Ya publicado en `spec/fundraising.md`. |
| delivery event (de una petición) | **acto de entrega** | No *evento*: eso es la funcionalidad de Eventos. |
| embed config | **configuración de incrustación** | |
| signup page | **página de inscripción** | Evita *registro*, ya sobrecargado con `record` y `log`. |
| feature area | **área funcional** | |
| Settings Hub | **Centro de ajustes** | |
| ticket (de evento) | **entrada** | No *boleto*: *boleta* es la papeleta electoral y *Boleto* es un método de pago brasileño que ya aparece en el corpus. Los campos `ticket_type` / `ticket_quantity` no se tocan. |
| attendee | **persona asistente** | Forma larga a propósito: *asistente* solo ya es `wizard`. |
| town hall | **asamblea comunitaria** | |
| Event Manager | **Gerente de eventos** | Nombre de rol: mayúscula solo en la primera palabra. |
| target (de una acción de activismo) | **destinatario** | La persona legisladora o el organismo al que se le escribe. |

### Interfaz

| Inglés | Español | Nota |
|---|---|---|
| chevron | **chevrón** | En plural, *chevrones*. |
| hamburger menu | **menú hamburguesa** | |
| overflow menu (⋯) | **menú de desbordamiento** | |
| sidebar footer | **pie de la barra lateral** | |
| shift timer | **cronómetro del turno** | |
| phone bank call card | **ficha de llamada** | Familia de *ficha de puerta*. |
| dirty state | **cambios sin guardar** | *Estado sucio* es inusable. El rótulo en negrita se lee **Cambios sin guardar**. |
| debounced | **con retardo entre pulsaciones** | Forma corta después de la primera aparición: *con retardo*. No hay sustantivo limpio; se reformula. |
| standard app | **app estándar** | Se opone a *modo de campo*. |
| enrollment / to enroll (passkey) | **alta** / **dar de alta** | Evita *registro*, ya cargado por `record` y `log`, e *inscripción*, reservada para `voter registration`. |
| battery / data awareness | **adaptación a la batería** / **al consumo de datos** | *Awareness* no tiene sustantivo limpio; lo que el texto describe es adaptación. |
| exponential backoff | **espera exponencial** | |
| sync receipt | **acuse de recibo de sincronización** | |
| placeholder value | **valor provisional** | Tercer sentido: ni *texto de ejemplo* (campo de formulario) ni *marcador de posición* (mapa sin cachear). |
| full-table scan | **recorrido completo de tabla** | |
| metered connection | **conexión con límite de datos** | |
| key generation ceremony / recovery phrase | **ceremonia de generación de llaves** / **frase de recuperación** | |
| breadcrumbs (la metáfora, *no breadcrumbs*) | **sin rastros** | Deliberadamente **no** `breadcrumb → ruta de navegación`: aquí son las migas de Hansel y Gretel, no el componente de navegación. |
| user agent | **user agent** *(se mantiene)* | |

| activity feed | **flujo de actividad** | |
| feed (del centro de mando) | **feed** *(se mantiene, m.)* | Como `snackbar` y `widget`: *flujo continuo* choca con `stream → flujo`. |
| acknowledgment (modal) | **acuse de recibo** | No *confirmación*, ya tomada por `confirmation dialog`. |
| thermometer (widget) | **termómetro** | |
| Overview (sección) | **Resumen** | Coherente con `spec/users.md` y `spec/workflows.md`. |
| My Stuff (sección) | **Lo mío** | |
| Help Center | **Centro de ayuda** | No choca con *centro de notificaciones* ni con *centro de mando*. |
| no-show | **ausencia sin aviso** | Forma corta después: *ausencia*. *Inasistencia* pierde el matiz de "confirmó y no apareció". |
| Keep Left / Keep Right | **Quedarme con la izquierda / con la derecha** | Familia de *Quedarme con la mía / con la suya / Ambas*. |
| merge field / merge tag | **campo de combinación** | Término asentado de combinación de correspondencia; deja libre `tag → etiqueta`. |
| vanity URL | **URL personalizada** | Femenino; plural *las URL*. |
| catch-all route | **ruta comodín** | |
| auth guard | **guardia de autenticación** | También *guardia de turno activo*. |
| **Override:** (rótulo de excepción) | **Excepción:** | No es el `theme override`; aquí rotula una excepción documentada a un valor por rol. |

### Sistema de diseño y plataforma web

| Inglés | Español | Nota |
|---|---|---|
| responsive | **adaptable** | *Estrategia de diseño adaptable*, *imágenes adaptables*. Ni el calco *responsive* ni *adaptativo*. |
| tablet | **tableta** | Forma de la RAE. En Puerto Rico se oye *tablet*, pero el registro escrito pide *tableta*. |
| hover (en prosa) | **al pasar el cursor** | Como valor de estado, `hover` es identificador y no se toca. |
| mouse | **mouse** | LatAm y Puerto Rico. No *ratón*. |
| font stack | **pila de fuentes** | |
| easing | **curva de aceleración** | Los valores `ease-out` / `ease-in-out` no se tocan. |
| splash screen | **pantalla de bienvenida** | No *pantalla de inicio*, reservada para `Home Screen`. |
| Feedback (categoría de componentes) | **Retroalimentación** | |
| slot / Slot Pattern | **slot** / **Patrón de slots** | Las claves `[slot: default]` quedan intactas. |
| deferred loading | **carga aplazada** | Deliberadamente distinto de `lazy loading → carga diferida`: aparecen en el mismo documento. |
| chunk (por ruta) | **fragmento** | Distinto de `bundle → paquete`. |
| gzipped | **comprimido con gzip** | |
| CTA | **llamada a la acción** | Se desarrolla; no se deja la sigla. |
| First Contentful Paint / Time to Interactive | *(se mantienen en inglés)* | Nombres propios de métricas web, como `WCAG`. |
| custom domain | **dominio personalizado** | |
| SLA | **SLA** *(se mantiene)* | |

### Arquitectura y datos

| Inglés | Español | Nota |
|---|---|---|
| technology stack | **stack tecnológico** | `stack` ya se usa suelto en `spec/integrations.md`. No *pila tecnológica*. |
| envelope encryption | **cifrado de sobre** | Deriva de `envelope key → llave de sobre`. |
| to hash | **hashear** | |
| certificate pinning | **fijación de certificados** | |
| Shamir's secret sharing | **reparto de secretos de Shamir** | El apellido no se traduce; el resto sí. |
| attribute scoping | **acotación por atributos** | Se apoya en `scope → ámbito` y `scoped → acotada`. |
| additive merge | **fusión aditiva** | Distinto de `merge-and-flag`. |
| battery-aware sync | **sincronización consciente de la batería** | |
| push + pull (refresco de listas) | **push y pull** | Nombres del mecanismo; el verbo sí se traduce (*el servidor envía*). |
| bootstrap problem | **el problema del arranque** | |
| feedback loop | **bucle de retroalimentación** | |
| ward | **barrio** | Nivel de la jerarquía geográfica, junto a *precinto* y *centro de votación*. |
| adapter shim | **capa de compatibilidad mínima** | El punto de la frase es que el adaptador nativo no es un remiendo. |
| framework | **framework** *(se mantiene, m.)* | *Marco* ya es `shell` y chocarían en el mismo párrafo. |
| SMS gateway | **pasarela de SMS** | No *puerta de enlace*. |
| purge | **purga / purgar** | |
| timestamp | **marca de tiempo** | Salvo dentro de listas de campos de metadatos, donde `spec/messaging.md` ya publica *fecha y hora*. |
| buffer (geográfico) | **margen** | |
| data feed | **flujo de datos** | No *fuente*, reservada para `source` y `beat`. |
| GIS | **SIG** | Sigla española asentada; se glosa en la primera aparición. |
| NLP | **PLN (procesamiento de lenguaje natural)** | Se glosa en la primera aparición. |
| electoral boundary data | **datos de límites electorales** | Aplica `boundary → límite`. |
| translation memory | **memoria de traducción** | |
| settlement currency / amount | **moneda de liquidación** / **monto liquidado** | |
| sentiment score (de un votante) | **puntaje de inclinación política** | Ya publicado así en `spec/security.md`. Distinto del `support score → puntaje de apoyo` y del *puntaje de identificación de votantes*. |
| voter ID score | **puntaje de identificación de votantes** | El resultado del proceso de identificación, no la escala de apoyo. |

### Método, negocio y cumplimiento

| Inglés | Español | Nota |
|---|---|---|
| metadata trove | **acervo de metadatos** | No *tesoro*, que suena a hallazgo feliz; no *botín*, que mete un ladrón que la frase no nombra. |
| gap | **vacío** | *Brecha* está tomada por `breach`; *laguna* suena jurídico. |
| to draw a boundary | **trazar un límite** | Frase fija. |
| to narrow (un contrato) | **estrechar** | Distinto de `to contract → restringir`, el término de arte de la regla unánime/unilateral. |
| to operationalize | **hacer operativa** | |
| contract graph / traversal | **grafo de contratos** / **recorrido** | Coherente con `actor graph → grafo de actores`. |
| status quo | **statu quo** | |
| syntactic sugar | **azúcar sintáctico** | |
| feature creep | **proliferación descontrolada de funcionalidades** | Deliberadamente distinto de `scope creep → expansión descontrolada del alcance`: aparecen en el mismo documento. |
| headcount | **plantilla** | |
| cold signups | **inscripciones espontáneas** | No *en frío*, que es calco. |
| curated | **curado** | |
| scrutiny (regulatoria) | **fiscalización** | No *escrutinio*, que en un producto electoral es el conteo de votos: la misma razón que `candidate vetting`. |
| rollup (analítica) | **consolidado** | Ya usado en `spec/workflows.md`. |
| appeal (recaudación) | **convocatoria** | Ya usado en `spec/workflows.md`. |
| outcomes (de llamadas) | **desenlaces** | Ya usado en `spec/workflows.md`. |
| engagement (redes) | **interacción** | |
| asset | **recurso** | *Biblioteca compartida de recursos*. |
| checklist | **lista de verificación** | |
| capacity (de un local) | **aforo** | |
| date/time slot | **franja de fecha y hora** | |
| timeout (plazo) | **plazo** | |
| approval routing | **enrutamiento a aprobación** | Distinto de `channel router → enrutador de canales`. |
| crash recovery | **recuperación tras un fallo** | |
| mockup | **mockup** *(se mantiene)* | Como `wireframe`. |
| exemplar | **ejemplo de referencia** | |

### Tres sentidos más que hay que desdoblar

| Inglés | Español | Nota |
|---|---|---|
| roster | **lista del equipo** (Team Roster, del líder de equipo) / **lista de voluntarios** (Roster, del coordinador de voluntarios) | El inglés distingue las dos con un calificador; en español la misma cadena en los dos sitios borraría la distinción. En `url-structure.md`, *Volunteer Roster* es **Lista del equipo de voluntarios**, con el calificador completo. |
| script | **guion** (texto de contacto) / **sistema de escritura** (latino, tailandés, devanagari) | No hay ningún `script` de JavaScript en el corpus. |
| pipeline | **cadena de procesamiento** (técnico) / **flujo de respaldos** (endorsement) / **flujo de etapas** (vista kanban) | |
| override | **sobrescritura** (ajustes, temas) / **Excepción:** (rótulo de excepción a un valor por rol) | |

---

# Términos añadidos para la ADR-019 (servicios centrales y facturación medida)

Fijados antes de traducir la ADR y las secciones que enmienda, para que la traducción no los acuñe sobre la marcha.

## Servicios y facturación

| Inglés | Español | Nota |
|---|---|---|
| central service | **servicio central** | Capacidad alojada en la plataforma que una organización activa desde el catálogo y que se ejecuta por organización. No *servicio compartido*: lo compartido es el código, nunca el estado, y la ADR insiste en esa diferencia. |
| internal module | **módulo interno** | Lo que corre dentro de la instancia de la organización sobre sus propios datos. Va en la suscripción fija. |
| service catalogue / catalog | **catálogo de servicios** | |
| entitlement | **derecho de uso** | El registro organización × servicio que crea el OA al activar un servicio. No *habilitación* (es la acción) ni *licencia* (es jurídico). En los bloques del modelo de datos, `Entitlement` no se traduce. |
| to enable / to disable (a service) | **activar** / **desactivar** | |
| metering / metered | **medición de uso** / **medido por uso** | *Servicio medido por uso*, *costos medidos*. Nunca *metraje*. |
| usage event | **evento de uso** | |
| billing plane | **plano de facturación** | Son dos: la suscripción fija y el traslado al costo. *Plano*, no *plan*: el plan ya es el `tier` de suscripción. |
| flat subscription | **suscripción fija** | Coherente con *niveles de suscripción fija* y *planes fijos*, ya en uso. |
| pass-through (at cost) | **traslado al costo** | Coherente con `processing fee pass-through → traslado del cargo por procesamiento`. |
| markup / margin | **margen** | *GreenGrass no le carga margen a los costos medidos.* No *sobreprecio*, que suena a abuso; no *comisión*, que ya es la de las donaciones. |
| no margin | **sin margen** | |
| spend cap | **tope de gasto** | Como `frequency cap → tope de frecuencia`. |
| soft warning / hard stop | **aviso** / **corte** | El tope de gasto tiene un aviso y un corte. |
| statement (billing) | **estado de cuenta** | Ya usado para donantes (*estados de cuenta anuales*). |
| supplier | **proveedor** | Quien factura el costo variable. Coincide con `provider → proveedor`; el contexto desambigua. |
| allocation (of an aggregate bill) | **reparto** | *Método de reparto publicado.* Coherente con `split → reparto` en recaudación. |
| à la carte / ad hoc | **a la carta** | |
| billing mode | **modo de facturación** | Los valores `member_pays` / `alliance_pays` son cadenas de base de datos y no se traducen. |
| alliance pays / member pays (prosa) | **paga la alianza** / **paga cada miembro** | |
| to pay on behalf of | **pagar en nombre de** | |
| free-rider | **quien se beneficia sin aportar** | Sin calco. |
| shared code, not shared state | **código compartido, no estado compartido** | Frase fija de la ADR-019. |
| amended by (encabezado de ADR) | **Enmendada por:** | La ADR-017 ya usa *enmendada*. |
| amendment banner | **aviso de enmienda** | Distinto de `supersession banner → aviso de sustitución`, ya usado en la ADR-018. |
| encryption perimeter | **perímetro de cifrado** | La ADR-018 traduce `encryption boundary` como *frontera de cifrado*; el original usa las dos palabras y se mantienen las dos. |
| superuser read path | **vía de lectura de superusuario** | Como ya aparece en la hoja de ruta de inteligencia de comunicaciones. |
| feature flagging | **activar funcionalidades por configuración** | Sin calco; la frase completa es más clara que cualquier sustantivo. |
| load-bearing (distinction) | **estructural** | *Una distinción estructural.* No *que soporta carga*. |

---

# Términos añadidos para la supresión mutua como servicio central

Fijados antes de traducir la tercera capa del motor de orquestación y los pasos nuevos de los flujos de envío.

## Supresión mutua en la ruta de envío

| Inglés | Español | Nota |
|---|---|---|
| mutual suppression check | **verificación de supresión mutua** | Ya en uso en la sección de servicios centrales de `system.md`. Distinta de la `suppression list → lista de supresión`, que son las bajas y los rebotes propios de cada organización. Las dos aparecen en el mismo paso del flujo de correo. |
| suppression term (de un contrato) | **término de supresión** | Como *Términos uniformes en cada peldaño* en la ADR-017. No *cláusula*. |
| flag (sí/no) | **marca** | *Una marca de sí/no por destinatario*, como ya dice `mvp.md`. Nunca *bandera*. |
| to skip (a recipient) | **omitir** | El destinatario marcado se omite, no se aplaza. Distinto de `to defer → aplazar`, que es lo que hacen las capas 1 y 2. El *sáltatelo* coloquial de `mvp.md` se queda donde está. |
| send path | **ruta de envío** | Por donde pasa todo mensaje antes de despacharse. |
| alliance-keyed blind index | **índice ciego con llave de la alianza** | `key → llave`. Se opone al índice ciego con llave de la organización, que por diseño no cruza entre organizaciones. |
| probing / to probe (a partner's list) | **tanteo** / **tantear** | Consultar por personas con las que no se tiene relación para averiguar si el socio las tiene. No *sondeo*, que ya es `polling → sondeo periódico`. |
| unanswered member | **miembro que no responde** | *Un miembro que no responde no es un veto.* |
| send record | **registro del envío** | Lo que queda de cada envío. No confundir con el *registro de auditoría*. |

---

# Términos añadidos para la ADR-020 (los cuatro servicios centrales y los constructores)

Fijados antes de traducir la ADR-020 y las secciones de la hoja de ruta y la arquitectura que toca.

## Los cuatro servicios

| Inglés | Español | Nota |
|---|---|---|
| Capture (el servicio) | **captura** / **servicio de captura** | Ya en el diagrama de topología de `system.md`. Distinto de `snapshot → instantánea`, que prohíbe *captura* en otro sentido. |
| Analysis (el servicio) | **análisis** / **servicio de análisis** | |
| Builders (el servicio) | **constructores** / **servicio de constructores** | Sigue la regla `builder → constructor de…`. *Constructor de texto*, *de imágenes*, *de video*. Las *Artes* del tablero son el constructor de imágenes: `builder_image` en el catálogo. |
| channel transport / outbound dispatch | **transporte por canal** / **despacho de salida** | *Transporte por canal* ya está en `system.md`. *Despacho de salida* solo cuando se cita el tablero. |
| line-up (de servicios) | *(se reformula)* | **Los cuatro servicios centrales.** Sin calco de *alineación*, que en español de PR es de deportes. |
| published polls / commissioned polling | **encuestas publicadas** / **encuestas encargadas** | Nunca *sondeo*: ya es `polling → sondeo periódico` y `corpus probe → sondeo de corpus`. |
| transcription / transcribed | **transcripción** / **transcrito** | |
| electoral analysis / published results | **análisis electoral** / **resultados publicados** | |
| self-vetting | **investigación propia** | Como en la Iteración 5 de `comms-intelligence.md`. |
| brief (de un constructor) | **encargo** | Lo que la persona le entrega al constructor. No *brief*, que queda como anglicismo de agencia. |
| draft (lo que devuelve un constructor) | **borrador** | Ya fijado. El estado `ai_generated` es cadena de base de datos y no se traduce. |
| marked as generated | **marcado como generado** | |
| send authority | **capacidad de enviar** | Como `tool authority → capacidad de invocar herramientas`. |
| proposed (funcionalidad, no aceptada) | **propuesto** | Nunca *candidato*: en un producto electoral eso es la persona que se postula. El inglés evita *candidate* por la misma razón. |
| video editing / timeline editor | **edición de video** / **editor de línea de tiempo** | |
| synthetic media / identifiable person | **medios sintéticos** / **persona identificable** | |
| labelling (de contenido generado) | **identificación como contenido generado** | No *etiquetado*, que choca con `tag → etiqueta`; no *rótulo*, que ya es de formularios. |
| unscheduled | **sin iteración asignada** | |

---

# Términos añadidos para la ADR-021 (flujo de aprobación de contenido)

Fijados antes de traducir la ADR-021 y las secciones que registran sus pantallas. La primera versión de la ADR-021 especificaba también un programa de creadores; se retiró el mismo día, porque GreenGrass no es una herramienta para gestionar creadores de contenido. Sus términos quedan abajo, marcados como retirados, para que nadie los reintroduzca sin darse cuenta.

## Flujo de contenido

| Inglés | Español | Nota |
|---|---|---|
| content pipeline | **flujo de contenido** | Como `endorsement pipeline → flujo de respaldos`. |
| content approval pipeline (título de la ADR-021) | **flujo de aprobación de contenido** | |
| review round | **ronda de revisión** | *Revisión por rondas*, *aprobación final*. |
| review in rounds | **revisión por rondas** | |
| request revision | **pedir cambios** | El estado `REVISION_REQUESTED` es cadena de base de datos y no se traduce. |
| diff (entre rondas) | **comparación entre rondas** | |
| versioned asset | **recurso versionado** | `asset → recurso`. |
| batch approval | **aprobación en bloque** | No *aprobación por lote(s)*: *por lotes* es el procesamiento por lotes frente al de tiempo real. |
| emergency bypass | **excepción de emergencia** | Publicar sin la aprobación del candidato cuando la respuesta es urgente. No *salida de emergencia*. |
| Editor (plantilla de rol) | **Editor** | |
| Approver (plantilla de rol) | **Aprobador** | |
| Content Dashboard (CONTENT-001) | **Panel de contenido** | Los nombres de pantalla se buscan en el `screen-inventory.md` en español. |
| Approval (CONTENT-004) | **Aprobación** | |
| Revised (encabezado de ADR) | **Revisada:** | Como `Updated → Actualizada:`. |
| withdrawn (decisión) | **retirado** / **retirada** | *Lo que esta ADR ya no decide.* |
| conversation window (WhatsApp, 24 horas) | **ventana de conversación** | `window → ventana`. |
| template message (WhatsApp) | **mensaje de plantilla** | |
| staff-only | **solo para el equipo** | |

## Retirados con el programa de creadores

No se usan en el corpus vigente. Si vuelven a aparecer, es señal de que alguien está reintroduciendo el programa de creadores.

| Inglés | Español (retirado) |
|---|---|
| creator / creator program / creator profile | creador, creadora / programa de creadores / perfil de creador |
| influencer | influencer |
| tier (A–D, de creadores) / tier history | nivel / historial de niveles |
| Creator Manager (plantilla de rol) | Gestor de creadores |
| dispatch (a creadores) / post to publish | despacho / pieza para publicar |
| two-way inbox | bandeja de doble vía |
| in-kind contribution (de creadores) | contribución en especie |
| branded content / paid partnership | contenido patrocinado |

---

# Términos añadidos para la propuesta en revisión de la ADR-018

Fijados antes de traducir la sección nueva de la ADR-018.

## Arnés de agentes y ejemplo desarrollado

| Inglés | Español | Nota |
|---|---|---|
| Updated (encabezado de ADR) | **Actualizada:** | Como `Amended by → Enmendada por:`. |
| proposal under review | **propuesta en revisión** | |
| harness (agent harness) | **arnés de agentes** | Como lo llama el tablero. No *marco* ni *entorno*. |
| enclave | **enclave** | El recinto de cada organización en el tablero. |
| model router | **enrutador de modelos** | Distinto de `channel router → enrutador de canales`. |
| retrieval (RAG) | **recuperación** | *Memoria, recuperación, habilidades, contexto.* |
| skills (de un agente) | **habilidades** | |
| on behalf of (relación de auditoría) | **en nombre de** | *La relación «en nombre de».* |
| invoking person / to invoke | **la persona que lo invoca** / **invocar** | |
| background read | **lectura en segundo plano** | |
| floor / ceiling (del alcance de lectura) | **piso** / **techo** | |
| worked example | **ejemplo desarrollado** | |
| strategic fit (score) | **afinidad estratégica** / **puntuación de afinidad estratégica** | |
| production instructions | **instrucciones de producción** | Como en los wireframes originales, que ya estaban en español. |
| approve without AI | **aprobar sin IA** | Texto del botón en el original. |
| call to action | **llamada a la acción** | Ya usado en `workflows.md`. |
| publication window | **ventana de publicación** | `window → ventana`. |
| no agent dispatches | **ningún agente despacha** | Primera forma enumerada del principio de la compuerta humana. |
| campaign agent (el del ejemplo) | **Agente de Campaña** | Como aparece en el prototipo, que ya estaba en español. |
| voice note | **nota de voz** | |
| Approve / Request changes / Discard (botones de WhatsApp) | **Aprobado** / **Pedir cambios** / **Descartar** | Texto de los botones en el prototipo. |
| the approval tap | **el toque en Aprobado** | |
| schedule (de publicaciones) / to schedule | **programación** / **programar** | *Las programo*, en el prototipo. |
| it speaks first | **habla primero** | El agente inicia la conversación sin que nadie se lo pida. |
| business-initiated message (WhatsApp) | **mensaje que inicia la empresa** | Fuera de la ventana de 24 horas, solo con plantilla aprobada. |
| changes after approval | **cambios después de la aprobación** | |

---

# Términos añadidos para la presentación pre-MVP

Fijados al redactar `spec/pitch.md`, que se escribió primero en español y después se llevó al inglés.

## Presentación y demostración

| Inglés | Español | Nota |
|---|---|---|
| pitch (a una candidatura) | **presentación** | No *propuesta*: esa es el `pitch` a la prensa en `press.md`, y además choca con la *propuesta en revisión* de la ADR-018, que es otra cosa y sigue sin aceptarse. El archivo se llama `pitch.md`. |
| pre-MVP | **pre-MVP** | Como `MVP`, se mantiene. |
| demo / demonstration | **demostración** | *Una demostración que funciona.* No *demo* en prosa. |
| rehearsal | **ensayo** | |
| pack (la carpeta de cada candidatura) | **carpeta de candidatura** / **carpeta** | No *paquete*, que ya es `bundle`. En los bloques de código, `packs/`, `pack.yaml`, `pack:new` y `pack:check` no se traducen. |
| brand (identidad del partido o de la Alianza) | **identidad visual** | Como `branding`. En los bloques de código, `brands/` no se traduce. |
| artwork (las piezas gráficas) | **arte** / **artes** | Como en el prototipo: *revisó los artes*. |
| artwork template / template set | **plantilla de arte** / **juego de plantillas de arte** | Siempre con *de arte*: *plantilla* sola ya es de rol, de WhatsApp y `headcount`. |
| frame (mockup de cada red) | **mockup de la red** | `mockup` se mantiene. |
| type-only (variante) | **de solo tipografía** | |
| photo library | **banco de fotos** | |
| contact sheet | **hoja de contactos** | Término de fotografía. |
| demo clock | **reloj de demostración** | |
| simulated publisher | **publicador simulado** | |
| staff screen | **pantalla del equipo** | |
| conversation mirror | **espejo de la conversación** | |
| Start day (botón) | **Iniciar día** | Texto del botón; en el inglés se glosa como *Start day*. |
| display name (WhatsApp) | **nombre visible** | |
| routed by sender | **enrutado por remitente** | |
| simplified (estado en la tabla de real/simulado) | **simplificado** | Entre *real* y *simulado*: funciona de verdad, pero con menos que el producto. |
| on the safe side of the gate | **del lado seguro del punto de decisión** | Del lado de la experimentación, según la ADR-018. |

## Revisión de la presentación (Telegram, titulares, registro en vivo)

Fijados al revisar `spec/pitch.md` y `spec/demo.md` el 2026-10-04, tras el plan de trabajo del repositorio de la demostración.

| Inglés | Español | Nota |
|---|---|---|
| principal (a quien sirve el agente: `person` o `committee`) | **titular** | No *principal*, que ya es *primary* en infraestructura. En el código, `principal`, `person` y `committee` no se traducen. En `demo.md` se glosa una vez como «titular (`principal` en el código)». |
| committee (regional) | **comité regional** / **comité** | Aprobadora con nombre: **presidenta** del comité. |
| seeded (principal) | **precargado** | |
| shared link / start code | **enlace compartido** / **código de inicio** | |
| registration (open / closed) | **registro** (abierto / cerrado) | Es el alta de una persona en la demostración, no el *registro* de actividad. |
| ledger | **libro de registro** | |
| inbox (de la pantalla del equipo) | **bandeja** | |
| activity stream | **flujo de actividad** | |
| take over (a thread) | **tomar el control** (de un hilo) | |
| kill switch | **interruptor de emergencia** | |
| asset builder | **constructor de recursos** | No es el *constructor de imágenes* de la ADR-020: no genera nada. |
| inline keyboard (Telegram) | **teclado integrado** | |
| demo output / demo mark | **salida de demostración** / **marca de demostración** | La marca la pone el arnés, nunca el modelo. |
| stand-in (Telegram por WhatsApp) | **sustituto** | |

## Revisión de la presentación (el código de la demostración y el constructor de recursos)

Fijados al revisar `spec/pitch.md` y `spec/demo.md` el 2026-10-06, tras el código del repositorio de la demostración y su decisión de construir ahí el constructor de recursos. Desde esta revisión el saludo de las 5:30 lo dispara el reloj de demostración, así que **Iniciar día** ya no aparece en la demostración salvo para nombrar la revisión anterior.

| Inglés | Español | Nota |
|---|---|---|
| key messages | **mensajes clave** | Los tres que el agente manda en el chat antes del PDF. Distintos de los *puntos de mensaje* (`talking points`), que van en el PDF. |
| layout (del constructor de recursos) | **composición** | No *diseño*, que es el trabajo de quien diseña, ni *plantilla*, que ya está tomada. |
| placeholder layout | **composición provisional** | |
| redesign | **rediseño** | |
| brand kit | **kit de marca** | Una tinta, una familia tipográfica y un logotipo por juego de plantillas de arte. |
| headless browser | **navegador sin interfaz** | |
| mock (builder) | **simulación** | Ya usado en la revisión del 2026-10-04 para el *mock* del constructor de recursos. |
| published / held (al final de la mañana) | **publicada** / **retenida** | Estados finales de una pieza a las 7:18. |
| reset (al final de la sesión) | **reinicio** | El botón se llama *Reiniciar la demo*; en prosa, *el reinicio*. |
| retry | **reintentar** / **reintento** | |
| stalled (hilo) | **atascado** | |

---

# Términos añadidos para las ADR-022 a ADR-027 (Core, módulos, carriles, superficies, bus de eventos, identidad por cliente, precios por carril y sincronización con terceros)

Fijados antes de traducir las seis ADR y las secciones que enmiendan. La descripción de los
dos carriles la escribió en español quien dirige el producto, así que aquí manda su
vocabulario: donde ese texto ya tiene una palabra, se usa esa y no otra.

## Reglas resueltas

- **`Greengrass` nombra ahora el producto del carril político, no la infraestructura.** El
  corpus escribe `GreenGrass` en todas partes y con ese nombre se refería a la plataforma
  entera. No se normaliza ni en un sentido ni en el otro: los documentos anteriores quedan
  como están y la diferencia de grafía queda anotada como `REVISIT:` en la ADR-022, en los
  dos idiomas. El Core todavía no tiene nombre propio.
- **`la dueña del producto` y `la Comercializadora` se usan tal como las dio quien dirige
  el producto, sin definirlas.** En inglés son *the product's owner* y *the
  Comercializadora*. Cada documento que las usa las marca `REVISIT:` para pedir la
  definición, en los dos idiomas. No se glosan, no se sustituyen por un nombre de empresa.
- **`Verify:` es un marcador, como `REVISIT:`.** Señala un dato que el memo dio sin
  comprobar (el conector de NationBuilder de Parsons y su licencia, la API de NationBuilder,
  las funciones de NATS que necesita el bus). En español va **Verificar:**, en negrita, y
  la frase que lo sigue se traduce. No se afirma como cierto y no se borra.
- **Una ADR propuesta no enmienda: propone enmendar.** El aviso que una ADR `Propuesta`
  pone sobre una ADR aceptada dice **Enmienda propuesta por:**, no *Enmendada por:*, y
  aclara que nada cambia hasta que se acepte. *Enmendada por:* queda para las ADR aceptadas
  y para lo que una ADR propuesta registra como ya decidido.
- **`módulo interno` cambia de nombre.** La ADR-019 llamó *módulo interno* a lo que corre
  dentro de la instancia. Desde la ADR-022 eso es un **componente de instancia**, y
  *módulo* a secas es la unidad que un cliente activa. Los documentos anteriores a la
  ADR-022 que dicen *módulo interno* se leen como *componente de instancia*.
- **`Encuestas y sondeos` es el nombre de un módulo y va tal cual.** La regla de la ADR-020
  (*nunca «sondeo»* para `poll`) sigue en pie en la prosa; el nombre del módulo es de quien
  dirige el producto y no se toca.

## Core, módulos y carriles

| Inglés | Español | Nota |
|---|---|---|
| Core | **Core** / **producto central (Core)** | No se traduce. Masculino: *el Core*. La primera vez en cada documento, *el producto central (Core)*, como en el texto original. |
| lane | **carril** | *Carril político*, *carril comercial*. Un carril es configuración sobre una sola base de código, nunca una bifurcación. |
| lane-only (module) | **de un solo carril** | *Módulo de un solo carril.* |
| lane-neutral | **neutral respecto al carril** | |
| lane configuration / lane rule | **configuración de carril** / **regla del carril** | |
| Greengrass (el producto) | **Greengrass** | Ver la regla de arriba. |
| Basecamp (PR Media / Relacionistas.app) | **Basecamp (PR Media/Relacionistas.app)** | No se traduce. |
| Blimp.io · Onda Corta · R&R · PIP · MVC · Alianza de País · Asociación de Publicistas | *(no se traducen)* | En inglés la Asociación y la Alianza también quedan en español. |
| client | **cliente** | La organización que contrata el producto de un carril. `tenant → organización` no cambia; *cliente* se usa cuando lo que importa es la relación comercial. |
| instance | **instancia** | *Cada cliente corre su propia instancia.* `deployment → despliegue` sigue en pie; en esta dirección las dos palabras nombran lo mismo. |
| module | **módulo** | La unidad que un cliente activa y que lista el catálogo. |
| module catalogue | **catálogo de módulos** | Distinto del *catálogo de servicios* de la ADR-019, que lista servicios centrales. |
| shared module | **módulo compartido** | |
| in-tenant component | **componente de instancia** | El *módulo interno* de la ADR-019, con otro nombre. No *componente* a secas, que es del sistema de diseño. |
| module contract | **contrato de módulo** | Lo que todo módulo declara. No es un *contrato de intercambio*. |
| manifest | **manifiesto** | *El manifiesto del módulo.* |
| signed module package | **paquete de módulo firmado** | |
| vetted partner | **tercero aprobado** | Quien podrá construir módulos más adelante. No *socio*, que ya es el de una coalición. |
| first-party module | **módulo propio** | Construido por GreenGrass. |
| release train | **tren de versiones** | Cada carril fija las versiones que corre y actualiza a su ritmo. |
| to pin (a version) | **fijar** (una versión) | |
| breaking change / deprecation window | **cambio incompatible** / **plazo de retirada** | |
| extension point | **punto de extensión** | |
| operator (de un carril) | **operador** | Quien administra las instancias de un carril. |
| shared public corpus | **corpus público compartido** | |
| named, not yet specified | **nombrado, todavía sin especificar** | Estado de los módulos que el catálogo nombra y ningún documento especifica. |
| differentiator | **lo que ningún competidor tiene** | Se reformula. No *diferenciador*. |

## Los módulos del catálogo

Los nombres en español son los del texto original.

| Inglés | Español |
|---|---|
| Radio & TV monitoring | **Monitoreo de radio y TV** |
| Social monitoring | **Monitoreo de redes** |
| Press summary | **Resumen de prensa** |
| Ad-art builder | **Constructor de artes publicitarios** *(histórico desde el 2026-11-30: el módulo pasó a ser el Constructor)* |
| Builder (el módulo) | **Constructor** *(decidido el 2026-11-30; cubre artes publicitarios, textos —copy—, ilustraciones —artwork— y video; distinto de los constructores, el servicio central)* |
| Electoral analysis | **Análisis electoral** |
| Crisis management | **Manejo de crisis** |
| Polls & surveys | **Encuestas y sondeos** |
| Content distribution | **Distribución de contenido** |
| Street operations | **Operaciones de calle** |
| Events & volunteers | **Manejo de eventos y voluntarios** |
| Fundraising & payments | **Recaudación y pagos** |
| Voter File (el módulo) | **Padrón electoral** |
| Coalition Trust | **Fideicomiso de coalición** |
| Opposition research & vetting | **Investigación de la oposición e investigación propia** |
| Activism | **Activismo** |

## Superficies y chat

| Inglés | Español | Nota |
|---|---|---|
| surface | **superficie** | Donde una persona hace el trabajo: el chat, la UI de administración o la app de campo. Ya fijado en el sistema de diseño; aquí es el mismo sentido. |
| headless | **headless** | Se mantiene, como en el texto original. Primera aparición por documento: *headless (sin interfaz propia: todo es primero una operación de la API)*. El `headless browser → navegador sin interfaz` de la demostración no cambia. |
| chat UI | **UI de chat** | Masculino, como en el original: *un UI de chat*. |
| admin UI | **UI de administración** | |
| field app | **app de campo** | La superficie sin conexión. El *modo de campo* es su modo de trabajo y sigue en pie. |
| the person's hands | **las manos de la persona** | La posición propuesta: el chat no es un segundo actor. |
| second actor | **segundo actor** | |
| chat operation (read / write) | **operación de chat** (de lectura / de escritura) | |
| declared operations | **operaciones declaradas** | Las que el manifiesto del módulo enumera. El modelo elige entre ellas y no inventa otras. |
| confirmation card | **tarjeta de confirmación** | `card → tarjeta`. |
| confirmed write | **escritura confirmada** | |
| daily briefing | **resumen del día** | |
| digest | **resumen** | *Resumen del monitoreo*, *resumen diario de prensa*. |
| default chat channel | **canal de chat por defecto** | |
| in-app chat | **chat dentro de la app** | |
| to re-tag (screens by surface) | **reclasificar por superficie** | No *reetiquetar*: `tag → etiqueta` es del CRM. |

## Bus de eventos

| Inglés | Español | Nota |
|---|---|---|
| event bus / service bus | **bus de eventos** | *Service bus de eventos* en el original; en prosa, *bus de eventos*. |
| integration spine | **columna vertebral de integración** | |
| domain event | **evento de dominio** | Los nombres (`person.created`, `consent.changed`) son identificadores y no se traducen. |
| to publish / to subscribe / subscriber | **publicar** / **suscribirse** / **suscriptor** | |
| export / import (de un flujo de eventos) | **exportación** / **importación** | *Cada organización exporta un subconjunto filtrado de su flujo.* |
| filtered at the source | **filtrado en el origen** | |
| opaque in transit | **opaco en tránsito** | |
| relay | **retransmisor** | Lo que GreenGrass opere entre instancias: ve metadatos de enrutamiento, nunca contenido. |
| routing metadata | **metadatos de enrutamiento** | |
| durable consumer | **consumidor duradero** | |
| request and reply | **solicitud y respuesta** | |
| to claw back | **recuperar** (lo ya entregado) | *Lo ya entregado no se recupera.* |
| leaf node / account (NATS) | **nodo hoja** / **cuenta** | |

## Identidad por cliente

| Inglés | Español | Nota |
|---|---|---|
| identity per client | **identidad por cliente** | |
| shared platform identity service | **servicio de identidad compartido de la plataforma** | Lo que la ADR-025 deja sin efecto. |
| account | **cuenta** | *Sus propias cuentas.* |
| tenant selector | **selector de organización** | Desaparece con la ADR-025. |
| multi-org membership | **pertenencia a varias organizaciones** | |
| single sign-on | **inicio de sesión único** | |
| opt-in trust (entre instancias) | **confianza opcional entre instancias** | |
| per-instance operator procedure | **procedimiento del operador de cada instancia** | |

## Precios por carril

| Inglés | Español | Nota |
|---|---|---|
| the product's owner | **la dueña del producto** | Ver la regla de arriba. |
| the Comercializadora | **la Comercializadora** | Ver la regla de arriba. |
| commission | **comisión** | En el carril político, *la comisión que cubre el costo de vender*; en el comercial, *la comisión de la Comercializadora*. La nota de la ADR-019 que reservaba *comisión* para las donaciones queda acotada: la de las donaciones sigue siendo *comisión de la plataforma sobre las donaciones*, y sigue en cero. |
| cost of selling | **costo de vender** | |
| margin | **margen** | Ya fijado. *Un margen de 30 %.* |
| cost plus … | **al costo, más …** | *Se les cobra al costo, más la comisión que cubre el costo de vender.* |
| price rule | **regla de precio** | La que cada carril aplica encima del costo medido. |
| two-lane pricing | **precios por carril** | |
| statement line | **línea del estado de cuenta** | Costo, margen y comisión van en líneas separadas. |
| free tier | **plan gratuito** | Como en la ADR-019. |

## Sincronización con terceros y conectores

| Inglés | Español | Nota |
|---|---|---|
| third-party CRM sync | **sincronización del CRM con herramientas de terceros** | |
| bidirectional sync | **sincronización bidireccional** | |
| round trip (CSV) | **ida y vuelta** | *El CSV de ida y vuelta.* |
| connector | **conector** | Un enlace con una herramienta externa, como NationBuilder. Vive en el centro de integraciones y no es un módulo. Un *adaptador* es la pieza de código por proveedor; el conector es lo que el cliente activa. |
| connector layer | **capa de conectores** | |
| connector worker | **proceso de conectores** | El contenedor de Python aparte. No *trabajador*. |
| system of record | **sistema de referencia** | El que manda sobre un dato. No *sistema de registro*: `record` y `log` ya ocupan *registro*. |
| which side wins (per field) | **qué lado prevalece** (por campo) | |
| identity crosswalk / external-ID map | **correspondencia de identidades** / **mapa de identificadores externos** | |
| incremental cursor | **cursor incremental** | |
| the most restrictive value wins | **gana el valor más restrictivo** | |
| field scope | **campos incluidos** | *Denegado por defecto.* No *ámbito*, que es de permisos. |
| sync batch | **lote de sincronización** | |
| ETL | **ETL** | Se mantiene. |
| supply-chain surface | **superficie de ataque de la cadena de suministro** | |
| to pin and vendor (dependencias) | **fijar las versiones y guardar copia de las dependencias** | |
| sandboxed | **en un entorno restringido** | |
| spike | **prueba técnica** | No *pico*. |
| payment layer / shared payment layer | **capa de pagos** / **capa de pagos compartida** | |
| micropayment | **micropago** | |
| donation rules | **reglas de donación** | Configuración del carril político sobre la capa de pagos. |

## Acuñados durante la traducción

Los cuatro pases de traducción acuñaron estos términos. Donde dos pases eligieron palabras
distintas, aquí queda la que ganó.

| Inglés | Español | Nota |
|---|---|---|
| standing (de un punto: decidido, propuesto, abierto) | **situación** | *Situación frente a la ADR-018.* No *condición*. |
| Delivery / Commerce / Plumbing (grupos del Core) | **Entrega** / **Comercio** / **Infraestructura común** | |
| policy defaults / security defaults | **políticas por defecto** / **valores de seguridad por defecto** | |
| compliance packs | **paquetes de cumplimiento** | |
| deployment image | **imagen de despliegue** | |
| packaging (cómo se vende el monitor) | **empaquetado** | |
| price list | **lista de precios** | |
| API parity / internal-only API | **paridad de la API** / **API de uso solo interno** | |
| chat-first / chat-shaped | **donde el chat va primero** / **con forma de chat** | |
| follow-up work | **trabajo pendiente** | |
| reconciliation pass | **revisión de conciliación** | `reconciliation → conciliación`. No *pasada de reconciliación*. |
| itemised statement | **estado de cuenta desglosado** | No *detallado*. |
| rate limits (de una API) | **límites de solicitudes** | Ya fijado; no *límites de tasa*. |
| explicit acknowledgement (salida del perímetro) | **aceptación explícita** | Como en la ADR-019. El *acuse de recibo* del glosario es el de un modal. |
| trademark check | **verificación de marca registrada** | |
| critical path | **ruta crítica** | |
| proving exercise | **ejercicio de comprobación** | Junto a `spike → prueba técnica`. |
| safeguard | **salvaguarda** | |
| locked-out Org Admin | **Administrador de la organización que perdió el acceso** | |
| cooling-off period | **período de espera** | Como en la ADR-016. |
| to match (a una persona entre organizaciones) | **cruzar** / **el cruce** | Como en `system.md`. |
| inbound / outbound (CSV) | **de entrada** / **de salida** | |
| saved mapping | **mapeo guardado** | |
| keyed by (`nationbuilder_id`) | **con … como clave** | |
| cadence | **ritmo** | |
| standing access | **acceso permanente** | |
| data warehouse | **almacén de datos** | |
| runtime | **entorno de ejecución** | |
| to quote (un precio) | **cotizar** / **cotización** | |
| "No migration" (posición de producto) | **«Sin mudanza»** | De `migration → mudanza desde otra plataforma`. |
| kept so the reversal is visible | **se conserva para que el cambio de rumbo quede a la vista** | |
| RESOLVED, then reversed | **RESUELTO, y después revertido** | |
| becomes secondary (una pantalla) | **pasa a segundo plano** | |

---

# Términos añadidos para la ADR-028 (Coaching)

Fijados antes de traducir la ADR-028 y `spec/coaching.md`.

## Reglas resueltas

- **`Coach` y `Coaching` no se traducen.** Lo decidió quien dirige el producto: *Coach* en
  inglés y en español. Masculino: *el coach*, *los coaches*, *el Coaching* (la capacidad del
  Core). Nunca *eCoach*, que es el término de otro producto. Tampoco *asistente* (es
  `wizard`), *agente* (es el agente de IA de la ADR-018), *concierge* (es el de soporte) ni
  *entrenador*.
- **`Coaching` con mayúscula nombra la capacidad del Core;** *coach* con minúscula, cada uno
  de los asistentes. Igual que en inglés.

## Coaching

| Inglés | Español | Nota |
|---|---|---|
| Coach / Coaching | **coach** / **Coaching** | Ver la regla de arriba. |
| role coach | **coach del rol** | Uno por cada plantilla de rol, salvo Simpatizante. |
| coach the organization writes / written coach | **coach que escribe la organización** / **coach escrito** | |
| bounded coach | **coach acotado** | El que lee solo la conversación, los adjuntos y el contexto designado. |
| context layer (the organization's) | **capa de contexto** (de la organización) | Misión, voz, salvaguardas y documentos de contexto. |
| context document | **documento de contexto** | |
| to designate (a document as coach context) | **designar** | *Los documentos que la organización designó para ese coach.* |
| mission and voice | **misión y voz** | |
| suggested starter | **inicio sugerido** | Los mensajes que se muestran antes del primero, como *Un grupo está atascado*. |
| past conversations | **conversaciones anteriores** | |
| the notice (that coaches use AI) | **el aviso** | *El aviso de que los coaches usan IA y pueden equivocarse.* |
| briefing | **resumen del día** | Como `daily briefing`, ya fijado. |
| recommended action | **acción recomendada** | |
| Add task / Reach out (botones) | ***Añadir tarea*** / ***Contactar*** | Rótulos de la demostración que se vio; van en cursiva. |
| standing local group | **grupo local estable** | El que un líder lleva durante meses. El corpus no tiene un rol para quien lo dirige. |
| organizing craft / organizing knowledge | **el oficio de organizar** / **el conocimiento sobre organización** | |
| sandbox (de otro producto) | **entorno de prueba** | |

---

# Términos añadidos para la revisión de la ADR-018

Fijados antes de traducir la sección «La revisión» de la ADR-018, `spec/harness.md` y las
enmiendas que la revisión deja en los demás documentos.

## Reglas resueltas

- **`persona` (del arnés) sí se dice persona.** La regla `persona → arquetipo` cubre los
  arquetipos de usuario. La persona del arnés es otra cosa: un nombre, instrucciones,
  contexto designado y un conjunto de operaciones declaradas. El chat es el caso general;
  un coach es una persona con cero operaciones; el Agente de Campaña es el chat con los
  módulos de contenido activados. Si en una misma frase choca con el arquetipo o con la
  persona-que-es-gente, se glosa: *persona del arnés*.
- **El `trigger` de auditoría es `disparador`.** Ya fijado en los rótulos repetidos
  (`Trigger → Disparador`). El disparador registra a qué respondía el arnés: una petición
  de una persona, un toque de confirmación o una programación que una persona fijó.
- **`endpoint` se queda en inglés.** La ADR-018 en español ya dice *un endpoint externo*.
  Masculino: *el endpoint*. Un *endpoint dentro de la frontera de cifrado* es el que puede
  recibir datos compartimentados.

## El arnés y el enrutador de modelos

| Inglés | Español | Nota |
|---|---|---|
| provider policy | **política de proveedores** | La que configura cada organización: BYOM o el proveedor por defecto, y las reglas de enrutado. |
| platform default (proveedor) | **proveedor por defecto de la plataforma** | Frente a BYOM. |
| self-hosted model | **modelo autoalojado** | Como el nivel de aislamiento Autoalojado. |
| data class | **clase de datos** | Pública, personal, compartimentada. |
| routing rules | **reglas de enrutado** | Qué proveedor puede llevar qué clase. |
| in-boundary (endpoint) | **dentro de la frontera de cifrado** | Como `encryption boundary → frontera de cifrado`, ya fijado frente a *perímetro de cifrado*. |
| designated source | **fuente designada** | Lo que la organización designa para el arnés, por audiencia. |
| designation | **designación** | Ya en uso (*documentos designados*); se formaliza. La designación es un acto del OA, registrado y auditable. |
| persona (del arnés) | **persona** | Ver la regla resuelta arriba. |
| standing requirements (de un proveedor) | **requisitos permanentes** | No entrenar con datos del cliente, conservación declarada, subencargado declarado. Distinto de `standing → situación` en las tablas de las ADR. |
| metering (del enrutador) | **medición de uso** | Ya fijado. Cada llamada es un evento de uso con actor. |

## La revisión

| Inglés | Español | Nota |
|---|---|---|
| the review (de la ADR-018) | **la revisión** | *La revisión se celebró el 2026-11-26.* |
| human gate | **compuerta humana** | Ya fijado en «principio de la compuerta humana». |
| no non-human actor type | **ningún tipo de actor no humano** | La revisión responde con una negativa: el arnés nunca actúa; las personas actúan a través de él. |
| channel (de auditoría) | **canal** | *La persona es el actor; el arnés es el canal.* Distinto del transporte por canal. |
| trigger (de auditoría) | **disparador** | Ver la regla resuelta arriba. |
| confused deputy | **delegado confundido** | Término de arte de seguridad. Glosa en la primera aparición: un atacante lo dirige, a través del contenido que lee, para que abuse del alcance de una persona legítima. |
| untrusted content | **contenido no confiable** | *El contenido no confiable es dato, nunca instrucciones.* |
| cross-border transfer | **transferencia transfronteriza** | Ya fijado. Un prompt con datos personales a un endpoint externo es una. |
| standing document (de cumplimiento) | **documento permanente** | Lo que la organización recibe: el manejo de datos del arnés, legible por su oficial de cumplimiento. |
| distributed-organizing product | **producto de organización distribuida** | |

# Términos añadidos para la aceptación de la ADR-024 (el bus entre instancias)

## Reglas resueltas

- *Federation* como vocabulario queda retirado. La gobernanza es **afiliación**; el mecanismo es **el bus de eventos**. La palabra solo se conserva donde el texto muestra el diseño anterior a la vista.
- «Ligera», aplicada a una alianza, queda redefinida: con pocos módulos activados, no una organización de otro tipo. En los textos vivos ya no hay `tenant_type`.
- Las notas de reversión siguen la fórmula ya usada: *Se conserva para que el cambio de criterio quede a la vista:*.

## Tabla

| Inglés | Español | Nota |
|---|---|---|
| affiliation (de entidades soberanas) | **afiliación** | Ya en uso; se formaliza como el término de gobernanza que reemplaza a *federation*. |
| export filter | **filtro de exportación** | Componente del Core: compila el contrato en el filtro en el origen del flujo. |
| import landing | **destino de importación** | Componente del Core: escribe lo entregado en el almacén de la instancia, marcado con su contrato y como contenido no confiable. Acuñado aquí. |
| schema versioning | **versionado de esquemas** | Una exportación nunca emite una versión que la receptora no dijo entender. |
| untrusted at ingestion | **no confiable al incorporarlo** | Como `untrusted content → contenido no confiable`, ya fijado. *Los eventos del bus son datos no confiables.* |
| contract key | **llave de contrato** | La tienen los miembros, nunca GreenGrass; rota al cambiar la membresía. |
| kept so the reversal is visible | **se conserva para que el cambio de criterio quede a la vista** | Fórmula fija de las notas de reversión. |
| cross-organization dedup | **deduplicación entre organizaciones** | Ya en uso. Lo que la capa anterior prometía y el bus no reemplaza. |

# Términos añadidos para el encabezado y la barra de herramientas del módulo

## Reglas resueltas

- El encabezado del módulo lo dibuja el marco de la aplicación sobre la herramienta que enmarca. No es la *barra superior* de `Layout/Shell`: el marco de la demo (`core.ondacorta.net`) no tiene barra superior.
- Lo que el encabezado lleva tras el nombre son **distintivos** (de estado: *Beta*, *Demo*), como ya fija la entrada `badge`.

## Tabla

| Inglés | Español | Nota |
|---|---|---|
| module header (`Layout/ModuleHeader`) | **encabezado del módulo** | El nombre del módulo y sus distintivos, la dirección de la herramienta y las acciones del marco. |
| module toolbar (`Layout/ModuleToolbar`) | **barra de herramientas del módulo** | La fila de controles propios del módulo, bajo su encabezado: pestañas al principio, herramientas al final. |
| app frame | **marco de la aplicación** | Ya en uso en el inventario de componentes (`Layout/Shell`). |

# Términos añadidos para la vista dividida

## Reglas resueltas

- La **vista dividida** (`Layout/SplitView`, ya en esta tabla) se construyó primero para los módulos de Estrategia del marco de la aplicación. Sus dos panes son **la lista** y **el detalle**; *detalle* a secas no es el *panel de detalle* (`Layout/DetailPanel`), que se despliega desde la derecha.
- El botón que ocupa el lugar de una acción que todavía no existe dice **Próximamente** y no hace nada.

## Tabla

| Inglés | Español | Nota |
|---|---|---|
| list pane | **lista** | El panel izquierdo de la vista dividida. |
| detail pane | **detalle** | El panel derecho de la vista dividida. Distinto del *panel de detalle*. |
| chosen row | **fila elegida** | La que lleva `aria-current`; su contenido está en el detalle. |
| group header | **encabezado de grupo** | Plegable; agrupa filas de la lista y dice cuántas tiene. |
| coming soon | **Próximamente** | Etiqueta de un botón desactivado donde irá una acción futura. |
