/* Plan de cierre SALVIA (Instrucciones de cierre v1.4, corte 10-dic-2026).
   Une las tareas del plan con las pantallas de la Red de acción (ids de N en datos.js).
   Ajustado el 18-nov-2026 con las capturas del servidor de pruebas (39 pantallas, 11 roles) y la póliza expedida.
   Actualizado el 2-dic-2026 con el export de Jira del proyecto PSWYA (última actualización de las incidencias: 29-nov) y las horas corregidas al 30-nov.
   Actualizado el 10-dic-2026: informe de Jira del 10-dic, acta 092, respuesta del cliente del 9-dic, SM-FR-001, informe técnico del cliente y horas (saldo oficial de 266,4 h).
   Revisión de atrasadas del 10-dic: las tareas con cota (campo 12 de cada fila, fecha tope AAAA-MM-DD) quedan atrasadas solo cuando pasa su cota; las demás, cuando pasa su semana final.
   Para actualizar: cambie el estado de una tarea o de una pantalla y suba este archivo.
   Cada tarea: [id, quién, texto, semana inicial, semana final, estado, pantallas, historias, Jira, nota, etiquetas, cota opcional].
   Estados de tarea: hecho, revision, curso, porhacer, sintarea, cliente, confirmar, plan.
   Estados de pantalla en el cierre: prod, testing, revision, parcial, pendprod, sintarea, mock. */
const CIERRE = {
  version: '1.4',
  corte: '10-dic-2026',
  fuentes: 'Jira PSWYA al 10-dic (informe de tareas de diciembre), actas 087 a 092, respuesta del cliente del 9-dic, instrucción de modificación No. 2 (SM-FR-001, 10-dic), informe técnico del cliente de diciembre, estimación de horas v4 y matriz contractual v7, tablero de hitos y Red de acción',

  semanas: [
    ['S1', '2026-10-26', '2026-10-31', 'Desarrollo'], ['S2', '2026-11-02', '2026-11-07', 'Desarrollo · despliegue 1'],
    ['S3', '2026-11-09', '2026-11-14', 'Desarrollo'], ['S4', '2026-11-16', '2026-11-21', 'Desarrollo · despliegue 2 · aceptación A'],
    ['S5', '2026-11-23', '2026-11-28', 'Desarrollo · aceptación B'], ['S6', '2026-11-30', '2026-12-05', 'Desarrollo · despliegue 3 · aceptación C'],
    ['S7', '2026-12-07', '2026-12-12', 'Último desarrollo · congelamiento'], ['S8', '2026-12-14', '2026-12-19', 'Capacitación y documentación'],
    ['S9', '2026-12-21', '2026-12-31', 'Entrega y recibo a satisfacción']
  ],

  estadosTarea: {
    hecho: ['Terminada (en testing)', 'ok'], revision: ['En revisión', 'build'], curso: ['En proceso', 'accent'],
    porhacer: ['Por hacer (en Jira)', 'warn'], sintarea: ['Sin tarea en Jira', 'risk'], cliente: ['Espera a SALVIA', 'mock'],
    confirmar: ['Por confirmar', 'warn'], plan: ['Programada', 'mock']
  },
  estadosPantalla: {
    prod: ['En producción', 'ok'], testing: ['En testing', 'build'], revision: ['En revisión', 'build'], parcial: ['En construcción', 'warn'],
    pendprod: ['Pendiente de producción', 'warn'], sintarea: ['Sin tarea en Jira', 'risk'], mock: ['Solo en el mockup', 'mock']
  },

  // Estado de cada pantalla al 13-nov (la Red de acción conserva el estado de los manuales del 13-oct)
  pantallas: {
    rep: ['testing', 'Reporte V2 en testing (Sprint 22); sus tareas siguen abiertas en Jira.'],
    mis: ['testing', 'Gestión de reportes en testing desde el 19-oct.'],
    rec: ['testing', 'Recontacto 3x3 en testing desde el 19-oct.'],
    l155: ['sintarea', 'Sin tareas de construcción registradas.'],
    bus: ['sintarea', 'Faltan «nuevo caso sobre un registro existente» y «actualizar caso»; sin tareas en Jira.'],
    ing: ['prod', 'En producción. Registro V3 en testing y tres hallazgos del registro en revisión. Acta 092: Registro no aprobado por el cliente (faltan rutas y barreras, interfaz compleja).'],
    tz: ['prod', 'En producción. Tamizaje en formato tabla dentro de Registro V3, en testing.'],
    gs: ['testing', 'Gestión Salvia en testing desde el 19-oct.'],
    ai: ['sintarea', 'Acta 092: rediseño completo para alinearlo con el mock-up original; mock-up por aprobar. Sin tareas propias en Jira (PSWYA-1027 es el QA).'],
    ges: ['sintarea', 'Bandeja de alertas validada en el mockup; sin tareas en Jira.'],
    act: ['sintarea', 'Activación de rutas desde la alerta sin tareas en Jira.'],
    hist: ['sintarea', 'Casos con alerta validado en el mockup; sin tareas en Jira.'],
    caso: ['prod', 'En producción. Listado ampliado con filtros por fecha, persona asignada, casos sin asignar y agente inactivo, reporte por agentes y descarga para el supervisor en testing (9-nov; confirmado con el rol sv el 18-nov). Aún no tiene el filtro de casos a escalar.'],
    area: ['prod', 'En producción.'],
    mseg: ['prod', 'En producción. La página de seguimiento ya integra el formulario V4, conectado con barreras activas, medidas de emergencia y obligaciones pendientes de las entidades (rol ro, 18-nov); conserva el formulario anterior para los seguimientos viejos. Su QA no tiene responsable.'],
    mtar: ['prod', 'En producción.'],
    lid: ['mock', 'Falta definir qué datos de la víctima puede ver la lideresa.'],
    rps: ['prod', 'En producción. Historial de remisiones de la supervisión confirmado en testing con el rol sv (18-nov): filtros por estado, sesiones, dupla, riesgo y equipo.'],
    mps: ['prod', 'En producción. Detalle de la remisión con validación y botón de intento de contacto del 3x3 separado de «Registrar contacto», y registro de la atención por secciones con seguimiento a barreras y a entidades, confirmados con los roles ps y ts (18-nov). Formularios definitivos por hacer.'],
    met: ['testing', 'Pantallas de remisión, detalle y revisión del Equipo Técnico en testing (Sprint 22). Hoy la acción «Revisar (Equipo Técnico)» la tiene la supervisión (rol sv); falta un usuario del rol te para probarla. Acta 092: aprobado con ajustes de UI/UX.'],
    msup: ['testing', 'Asignación y reasignación en bloque con recomendación confirmadas con los roles sv y sm (18-nov). La bandeja maneja 18 estados, cuatro de ellos de riesgo inminente. La revisión de la caracterización está en las tareas de Juan.'],
    mag: ['parcial', 'Bandeja del agente y tarea «Contactar víctima y realizar entrevista de caracterización» en testing (rol am, 18-nov), con contador de intentos 3x3 y paso a consentimiento informado. La entrevista de caracterización (secciones I a VIII y resultado) ya se ve en el detalle como supervisión; confirmar si PSWYA-916 se puede cerrar.'],
    mcon: ['revision', 'Bandeja del Convenio en testing (rol sc, 18-nov), pero sus botones solo abren el detalle y ahí no hay controles para preaprobar medidas ni aprobar cotizaciones. Depende de las tareas de Medidas de Juan en revisión.'],
    cruz: ['parcial', 'Carga de cotizaciones, envío a aprobación y avance en testing (rol cr, 18-nov); escalamiento y entrega de la medida inmediata en testing. Falta marcar la medida como otorgada y registrar el valor entregado frente al aprobado.'],
    not: ['prod', 'En producción. Pestaña «Mis oficios» y filtros por agente confirmados con el rol an (18-nov); la aprobación previa de solicitudes de Mi SALVIA (hallazgo 119) no aparece.'],
    mbar: ['prod', 'En producción. Envío al mecanismo y recomendaciones guardadas en revisión. Mis barreras del enlace recibe también solicitudes de mesa técnica, y el detalle de la barrera muestra «Seguimientos a esta barrera» con respuesta institucional, gestión y actuaciones (rol en, 18-nov).'],
    ment: ['revision', 'Gestión de la medida por el enlace dentro de las tareas de Medidas en revisión.'],
    cent: ['testing', 'Casos Entidad y Mis acciones institucionales confirmados en testing con el rol et (18-nov): pendientes y completadas, «Relación con entidad», radicado o NUNC; tarjetas con «Objetivo» y «Solicitud». El usuario de prueba quedó en la sede Policía Nacional, sin casos, así que el detalle del caso como entidad no se pudo probar. Falta el paso a producción.'],
    cmec: ['pendprod', 'Pendiente de producción. El caso llega al mecanismo al gestionar la alerta por barreras (en revisión).'],
    dir: ['prod', 'En producción. QA de creación de entidades y usuarios en revisión; entidades nacionales y departamentales por revisar. Acta 092: Rutas no aprobada; 246 entidades en pruebas frente a más de 3.000 en el Excel.']
  },

  personas: [
    { id: 'af', nombre: 'Andrés Felipe Ascencio', foco: 'Puerta de entrada, Registro y Alerta inminente',
      lineas: 'Registro y Reporte (S1 a S4) y Registro Familiares Feminicidio (S2 a S5). Mueve M2, M4, M5 y la parte de familiares de M3.',
      hecho: 'La historia A corre desde el reporte de Consuelo hasta el ID de registro, la historia C hasta los dos menores inscritos, y la alerta se activa desde las cuatro franjas.' },
    { id: 'br', nombre: 'Brayan Marbello', foco: 'Calidad, Mecanismo y documentación',
      lineas: 'Mecanismo Articulador (S1 a S3), Seguimiento y Detalle del Caso (S4 a S6) y el plan de documentación. Mueve H08, H10 y parte de M1.',
      hecho: 'Cada historia tiene un guion que pasa en testing y en producción, con evidencia en video.',
      nota: 'Es la persona más cargada del plan. Los arreglos que salgan de QA se reparten entre Juan y Brandon; Brayan prueba, prioriza y documenta.' },
    { id: 'jn', nombre: 'Juan Nicolás Buitrago', foco: 'Coordinación territorial y segunda mitad de Medidas',
      lineas: 'Notificaciones (S2 a S4) y Enlace territorial (S3 a S7), más 7 pasos del flujo «Terminar Medidas». Mueve M1 y M3.',
      hecho: 'En la historia A la barrera de Daniela escala del agente al profesional de barreras, al enlace y al comité municipal; en la historia B la medida de Alejo queda otorgada.' },
    { id: 'bm', nombre: 'Brandon Martín', foco: 'Entidades y expediente',
      lineas: 'Entidad territorial (S2 a S5). Mueve M1 (6.1.12).',
      hecho: 'En la historia A la Comisaría recibe la solicitud, responde desde Mis acciones institucionales y esa respuesta aparece en el caso para que el agente cierre la barrera.' },
    { id: 'sr', nombre: 'Santiago Ramos', foco: 'Primera mitad de Medidas, Psicosocial y App MASP',
      lineas: 'Medidas de Emergencia (S1 a S4) y Equipo Psicosocial (S4 a S7), más el formulario de seguimiento V4 y la App MASP. Mueve M3, M1 y APP.',
      hecho: 'En la historia B la remisión priorizada de Alejo pasa por revisión técnica, asignación y vía de atención sin esperar al día siguiente.' },
    { id: 'ca', nombre: 'Camilo Arias', foco: 'Despliegue y discapacidad',
      lineas: 'Ajustes de discapacidad (S3 a S7) y responsable de H09 en el tablero.',
      hecho: 'Cada despliegue deja acta y las tres historias pasan en producción en la semana 7.' },
    { id: 'ap', nombre: 'Andrés Posada', foco: 'Dirección',
      lineas: 'Hombres (S4 a S5) y Estabilización (S5 a S7), las dos en ideación.',
      hecho: 'Hitos con acta, horas dentro del tope y entrega contractual (H11) completa.' }
  ],

  // id, quién, texto, semana inicial, semana final, estado, pantallas, historias, jira, nota, etiquetas
  tareas: [
    ['af-alerta', ['af'], 'Núcleo de la Alerta inminente en Registro V3: activar la alerta y pausar la actividad del operador', 1, 3, 'sintarea', ['ai', 'ing'], ['B'], '', 'Prioridad de la semana 4. Jira al 2-dic: sin tarea propia para el núcleo; las PSWYA-932 y 956 solo cubren activarla desde el detalle del caso. Revisión del 10-dic: Sin tarea propia en Jira (PSWYA-1027 es solo el QA). Acta 092: rediseño completo; mock-up por aprobar. Retraso real: el desarrollo (22 h) depende de aprobar el mock-up y no cabe antes del congelamiento del 12-dic.', ['alerta'], '2026-11-14'],
    ['af-boton', ['af'], 'Botón reutilizable de activación en Seguimiento, Psicosocial, Medidas y Territorio, con cada dueño de franja', 3, 5, 'curso', ['ai', 'mseg', 'mps', 'mag', 'mbar'], ['A', 'B'], 'PSWYA-932 y 956', 'Jira al 2-dic: la activación desde el detalle del caso (Seguimiento) está en curso con Brandon (PSWYA-932; la 956 por hacer). Faltan Psicosocial, Medidas y Territorio.', ['alerta']],
    ['af-hallazgos', ['af'], 'Hallazgos de supervisión del registro: entidad que no se asocia al guardar, etiqueta del checklist y canales de activación que no generan tareas', 1, 3, 'curso', ['ing', 'gs'], ['A'], 'PSWYA-846 a 848', 'Las tres siguen en revisión en Jira al 2-dic. Revisión del 10-dic: PSWYA-846 a 848 en revisión en Jira; no figuran en el informe del 10-dic. Desarrollo terminado; solo falta cerrar la revisión antes del congelamiento.', [], '2026-12-12'],
    ['af-sprint22', ['af'], 'Registro V3 y Reporte V2 del Sprint 22: cerrar en Jira las 12 tareas (sus horas ya se reportaron en octubre)', 4, 4, 'curso', ['rep', 'mis', 'ing', 'tz', 'gs'], ['A'], 'PSWYA-897 a 908', 'Revisión del 10-dic: Cierre administrativo en Jira de las 12 tareas del Sprint 22; no tiene esfuerzo de desarrollo. Cabe en la cota con menos de una hora de trabajo.', [], '2026-12-12'],
    ['af-paquete', ['af', 'ca'], 'Paquete del despliegue de la semana 2: Registro V3 y gestión de reportes', 2, 2, 'confirmar', ['rep', 'mis', 'rec', 'gs'], ['A'], '', 'Revisión del 10-dic: El cliente evaluó Registro sin las rutas y barreras que el Registro V3 ya tiene en testing (acta 092). Retraso real: el despliegue a producción no está confirmado y el congelamiento es el 12-dic.', ['despliegue'], '2026-11-07'],
    ['af-filtro', ['af', 'sr'], 'Filtro de casos a escalar en la Lista de casos, que reemplaza el tablero del Mecanismo', 2, 3, 'sintarea', ['caso', 'cmec'], ['A'], '', 'Requiere validación de SALVIA. Confirmado el 18-nov: la Lista de casos todavía no tiene ese filtro. Revisión del 10-dic: Sin tarea en Jira; la Lista de casos no tenía el filtro al 18-nov. Retraso real: nadie lo tiene asignado y no hay horas estimadas.', [], '2026-11-14'],
    ['af-nuevocaso', ['af'], '«Nuevo caso sobre un registro existente» y «actualizar caso», que Registro V3 aún no tiene', 3, 4, 'sintarea', ['bus', 'ing'], ['A', 'C'], '', 'Base del cierre de la historia A y del inicio de la historia C. Revisión del 10-dic: Sin tarea en Jira; el acta 092 no aprueba Registro. Retraso real: es base del cierre de la historia A y no tiene tarea.', [], '2026-11-21'],
    ['af-familiares', ['af'], 'Mockup de familiares con SALVIA y registro anclado a la cédula de la víctima, con hijos y Registro Nacional de Huérfanos', 2, 5, 'sintarea', ['bus', 'ing'], ['C'], '', 'El mockup espera revisión de SALVIA (semana 2). Revisión del 10-dic: Informe técnico del cliente: sin mockup ni avance. Acta 092, compromiso 7: mock-up por revisar antes de construir. Retraso real: sin mock-up aprobado no hay desarrollo; 22 h adicionales a P-19 y P-16.', [], '2026-11-28'],

    ['br-guiones', ['br'], 'Guiones de prueba reproducibles en Playwright para las tres historias, incluida la reapertura de casos', 1, 3, 'curso', ['rep', 'ing', 'gs', 'mseg', 'mbar', 'cmec', 'ai', 'met', 'mag', 'bus'], ['A', 'B', 'C'], '', 'Criterio de aceptación: video del guion en producción. Revisión del 10-dic: QA en marcha: PSWYA-1027 (alerta inminente) en curso y PSWYA-1005 a 1009 en revisión. Los guiones se escriben contra testing; el criterio de video en producción depende del despliegue.', ['qa'], '2026-12-12'],
    ['br-validar', ['br'], 'Validar con SALVIA dónde quedan las recomendaciones del equipo técnico y la respuesta de las entidades en Mis acciones institucionales', 1, 3, 'hecho', ['mbar', 'cent'], ['A'], 'PSWYA-892 y 894', 'Validado el 2-nov.', ['qa']],
    ['br-qa-barreras', ['br'], 'QA de asignaciones y alertas por barreras', 2, 3, 'hecho', ['mseg', 'mbar'], ['A'], 'PSWYA-909', 'Completado el 9-nov.', ['qa']],
    ['br-qa-entidades', ['br'], 'QA de creación de entidades y usuarios', 3, 4, 'curso', ['dir', 'cent'], ['A'], 'PSWYA-911, 923, 964 y 965', 'En revisión en Jira al 2-dic. Revisión del 10-dic: PSWYA-911, 923, 964 y 965 en revisión; Brayan tiene cinco QA en revisión en diciembre. La revisión sigue activa y cabe antes del congelamiento.', ['qa'], '2026-12-12'],
    ['br-qa-medidas', ['br'], 'QA del flujo de Medidas de Emergencia', 3, 4, 'curso', ['met', 'msup', 'mag', 'mcon', 'cruz'], ['B'], 'PSWYA-910, 925, 963 y 966', 'En revisión en Jira al 2-dic (cuatro tareas de QA de Brayan, dos de ellas del 28-nov). Desde el 18-nov hay usuarios de prueba para sm, am, sc y cr; falta el rol te. Antes de la aceptación de la historia B hace falta una remisión con cotizaciones reales que llegue hasta el Convenio. Revisión del 10-dic: Acta 092: Medidas de Emergencia aprobado con ajustes de UI/UX. El QA ya sustentó la aprobación del cliente; quedan los ajustes (compromiso 2).', ['qa'], '2026-12-12'],
    ['br-qa-registro', ['br'], 'QA de Reporte y Registro nuevos', 3, 4, 'curso', ['rep', 'mis', 'rec', 'ing', 'gs'], ['A'], 'PSWYA-805', 'En revisión en Jira; última actualización el 24-nov. Revisión del 10-dic: PSWYA-805 en revisión y PSWYA-1005 (replicar el fallo al registrar casos en producción) en revisión. Registro no está aprobado (acta 092), pero el QA sigue activo.', ['qa'], '2026-12-12'],
    ['br-docs-seg', ['br'], 'Los 11 documentos técnicos de Seguimiento (módulo al 95 %)', 1, 3, 'curso', ['caso', 'area', 'mseg', 'mtar'], [], '', 'Sin registro en Jira. Revisión del 10-dic: Sin registro en Jira. Acta 092: Seguimiento casi completo. La documentación se entrega en las semanas 8 y 9; todavía no vence su cota.', ['doc'], '2026-12-19'],
    ['br-bandeja', ['br'], 'Bandeja de alertas por validar y casos con alerta', 4, 6, 'sintarea', ['ges', 'hist'], ['B'], '', 'Revisión del 10-dic: Sin tarea en Jira; depende del rediseño de Alerta inminente. Retraso real: la bandeja depende del mock-up y del desarrollo del núcleo.', ['alerta'], '2026-12-05'],
    ['br-seguimiento', ['br'], 'Cerrar los hallazgos abiertos de Seguimiento y documentar Reporte y Registro (semanas 5 y 6)', 4, 6, 'curso', ['caso', 'mseg', 'rep', 'ing'], ['A'], '', 'Revisión del 10-dic: Acta 092: Seguimiento casi completo; se corrigen errores de producción (PSWYA-1005 y 1006 en revisión). Avanza y cabe antes del congelamiento.', ['doc'], '2026-12-12'],
    ['br-manuales', ['br'], 'Manuales de usuario para las capacitaciones y documentación de Medidas', 7, 8, 'curso', ['met', 'msup', 'mag', 'mcon'], [], 'PSWYA-893, 968 y 969', 'Los manuales de usuario arrancaron antes de lo previsto. Al 29-nov también están en revisión la presentación de capacitación de Seguimiento y Psicosocial (968) y las demos de alerta por barreras y seguimiento (969).', ['doc']],

    ['jn-medidas', ['jn'], 'Medidas: caracterización, revisión del supervisor, trazabilidad y cotizaciones de la Supervisión del Convenio, gestión por el enlace y medidas otorgadas por Cruz Roja', 1, 4, 'curso', ['mag', 'msup', 'mcon', 'ment', 'cruz'], ['B'], 'PSWYA-896', 'Al 18-nov el Convenio no tiene controles para aprobar y Cruz Roja no puede marcar la medida como otorgada; las remisiones de prueba tienen estados cargados a mano. Jira al 2-dic: trazabilidad (938), cotizaciones (939), aprobación por medida (940) y beneficiarios (942) en revisión; el otorgamiento por fases (941) en curso; siete errores nuevos de la caracterización del 28-nov (979 a 986). Revisión del 10-dic: PSWYA-896 sin cambios en el informe del 10-dic. Acta 092: Medidas aprobado con ajustes. El cliente ya lo aprobó; queda cerrar la revisión y los ajustes.', [], '2026-12-12'],
    ['jn-mecanismo', ['jn'], 'El caso llega al mecanismo al gestionar la alerta por barreras, sin redigitar datos', 2, 3, 'curso', ['mbar', 'cmec'], ['A'], 'PSWYA-890 y 835', 'En revisión en Jira al 2-dic. Revisión del 10-dic: PSWYA-890 y 835 en revisión desde el 2-dic. Desarrollo terminado; falta cerrar la revisión.', [], '2026-12-12'],
    ['jn-recomend', ['jn'], 'Recomendaciones del equipo técnico guardadas en Atención SALVIA', 2, 3, 'curso', ['mbar'], ['A'], 'PSWYA-891 y 837', 'En revisión en Jira al 2-dic. Revisión del 10-dic: PSWYA-891 y 837 en revisión desde el 2-dic. Desarrollo terminado; falta cerrar la revisión.', [], '2026-12-12'],
    ['jn-caract', ['jn'], 'Caracterización visible en Medidas de Emergencia', 4, 4, 'curso', ['mag'], ['B'], 'PSWYA-916 y 935', 'En revisión en Jira al 2-dic. La entrevista de caracterización ya se ve en el detalle (captura del 18-nov), aunque la página no carga caracterizacion-view.js; confirmar si se puede cerrar. Revisión del 10-dic: PSWYA-916 y 935 en revisión; la caracterización ya se ve en el detalle. Falta confirmar que se puede cerrar.', [], '2026-12-12'],
    ['jn-diferenciadas', ['jn'], 'Estado de las medidas diferenciadas visible en Atención SALVIA', 4, 4, 'curso', ['caso', 'mag'], ['B'], 'PSWYA-917 y 936', 'En revisión en Jira al 2-dic. Revisión del 10-dic: PSWYA-917 y 936 en revisión. Desarrollo terminado; falta cerrar la revisión.', [], '2026-12-12'],
    ['jn-activacion', ['jn'], 'Activación de rutas desde la Alerta inminente por el agente de notificaciones', 3, 4, 'sintarea', ['act'], ['B'], '', 'Revisión del 10-dic: Sin tarea en Jira; hace parte del rediseño de Alerta inminente. Retraso real: depende del mock-up aprobado.', ['alerta'], '2026-11-21'],
    ['jn-enlace', ['jn'], 'Enlace territorial: acciones y trazabilidad visibles fuera de la línea de tiempo', 4, 7, 'revision', ['mbar'], ['A'], 'PSWYA-915', 'En revisión en Jira al 2-dic (la 934, duplicada, en curso). El detalle de la barrera ya muestra «Seguimientos a esta barrera» con las actuaciones (captura del 18-nov); confirmar si eso cumple la tarea.', []],

    ['bm-usuario', ['bm'], 'Usuario de entidad creado solo desde el Directorio de Entidades (vínculo correcto desde el administrador)', 1, 2, 'curso', ['dir', 'cent'], ['A'], 'PSWYA-887 y 830', 'En revisión en Jira al 2-dic. Revisión del 10-dic: PSWYA-887 y 830 en revisión. Desarrollo terminado; falta cerrar la revisión.', [], '2026-12-12'],
    ['bm-hallazgos', ['bm'], 'Cuatro hallazgos sin asignar de Rutas (111, 112, 114 y 115)', 1, 2, 'curso', ['cent', 'dir', 'not'], ['A'], '', 'Esperan que SALVIA defina los campos. El 109 (instituciones por sector) y el 119 (aprobación de Notificaciones) ya se terminaron en Jira el 17-nov (PSWYA-945 a 947 y 951). Revisión del 10-dic: Acta 092, compromiso 10: Laura González aporta ejemplos de entidades con competencias faltantes. Hay un compromiso con fecha; si no llega la definición, rige la regla de cinco días hábiles.', [], '2026-12-12'],
    ['bm-nacionales', ['bm'], 'Revisión de entidades nacionales y departamentales', 4, 4, 'revision', ['dir'], ['A'], 'PSWYA-912 y 928', 'En revisión en Jira al 2-dic. Revisión del 10-dic: Acta 092: Rutas no aprobada; 246 entidades en pruebas frente a más de 3.000 en el Excel. PSWYA-1052 (migrar el mapeo de actores territoriales a producción) por hacer. Retraso real: el cliente rechazó la migración y la corrección sigue por hacer.', [], '2026-11-21'],
    ['bm-agente', ['bm'], 'Confirmación del agente asignado en los casos', 4, 4, 'curso', ['caso'], ['A'], 'PSWYA-914 y 927', 'La 927 (confirmar que agentId muestra el agente en la lista y en el detalle) está en revisión en Jira; la 914 sigue por hacer. Revisión del 10-dic: PSWYA-927 en revisión; PSWYA-1057 (agentes faltan al reasignar y filtrar) por hacer en el Sprint 28. Hay una tarea en revisión y otra asignada al sprint en curso.', [], '2026-12-12'],
    ['bm-alcaldias', ['bm'], 'Ciclo de la entidad con las alcaldías piloto (Puerto Inírida, Leticia, Mitú) y Amazonía', 3, 5, 'plan', ['cent', 'mtar', 'not'], ['A'], '', 'Revisión del 10-dic: Sin tarea ni evidencia de un ciclo con las alcaldías piloto; faltan usuarios de prueba por rol. Retraso real: depende de una decisión abierta del cliente y de usuarios de prueba.', [], '2026-11-28'],
    ['bm-expediente', ['bm'], 'Expediente unificado dentro de Rutas (responsable por confirmar)', 3, 5, 'sintarea', ['caso', 'cent', 'cmec'], ['A', 'C'], '', 'Revisión del 10-dic: Sin tarea en Jira y sin responsable confirmado. Retraso real: nadie lo tiene asignado.', [], '2026-11-28'],
    ['bm-alerta', ['bm'], 'Alerta inminente desde el enlace territorial y la entidad', 4, 5, 'sintarea', ['ai', 'mbar', 'cent'], ['B'], '', 'Revisión del 10-dic: Sin tarea en Jira; parte del rediseño de Alerta inminente. Retraso real: depende del mock-up aprobado.', ['alerta'], '2026-11-28'],
    ['bm-psico', ['bm', 'sr'], 'Versión definitiva de los formularios de Psicosocial', 3, 5, 'curso', ['mps'], ['B'], 'PSWYA-889, 913 y 926', 'En Jira, la 889 y la 913 siguen por hacer; la 926 (Formulario Psicosocial) está en revisión. Revisión del 10-dic: PSWYA-1046 (ajustar el prototipo de formularios psicosociales a producción) en el Sprint 28; gerencia lo confirmó para el 11-dic. Tiene tarea, responsable y fecha.', [], '2026-12-11'],

    ['sr-remisiones', ['sr'], 'Flujo de remisiones de Medidas: escalamiento a Cruz Roja, entrega y confirmación de la medida inmediata, revisión del Equipo Técnico, devolución y descarte, asignación del agente y contacto 3x3', 1, 4, 'hecho', ['met', 'msup', 'mag', 'cruz'], ['B'], 'PSWYA-879', 'Terminado el 30-oct (Sprint 22).', []],
    ['sr-intentos', ['sr'], 'Contacto en Medidas sin el límite de tres intentos', 3, 3, 'hecho', ['mag'], ['B'], 'PSWYA-918', 'Terminado el 9-nov.', []],
    ['sr-v4', ['sr'], 'Formulario de seguimiento V4 sembrado sin reemplazar el vigente', 1, 3, 'hecho', ['mseg'], ['A'], 'PSWYA-871 a 878', 'Terminado el 26-oct.', []],
    ['sr-qa-v4', ['sr', 'br'], 'QA del nuevo formulario de seguimiento V4', 4, 4, 'hecho', ['mseg'], ['A'], 'PSWYA-922', 'Finalizada en Jira el 25-nov, sin responsable asignado (la PSWYA-952, de la misma QA, sigue en revisión). El V4 ya está integrado en la página de seguimiento (captura del 18-nov).', ['qa']],
    ['sr-listado', ['sr'], 'Listado de casos ampliado con filtros por fecha, pantalla de reporte por agentes y descarga de casos con filtros para el supervisor', 3, 3, 'hecho', ['caso', 'area'], ['A'], 'PSWYA-919 a 921', 'Terminado el 9-nov.', []],
    ['sr-3x3', ['sr'], 'Botón exclusivo de intento de contacto y cierre por falta de contacto en el 3x3 de Psicosocial', 4, 7, 'hecho', ['mps'], ['B'], 'PSWYA-886', 'Adelantado: estaba previsto para las semanas 4 a 7.', []],
    ['sr-alerta', ['sr'], 'Alerta inminente en Medidas (riesgo inminente hacia Cruz Roja) y en Psicosocial', 3, 6, 'sintarea', ['ai', 'mag', 'mps', 'cruz'], ['B'], '', 'Depende de la regla de riesgo inminente que debe fijar SALVIA. Revisión del 10-dic: Sin tarea en Jira; depende de la regla de riesgo inminente de SALVIA y del rediseño. Retraso real: bloqueada por decisiones del cliente.', ['alerta'], '2026-12-05'],
    ['sr-bugs-et', ['sr'], 'Medidas: acceso y ruta del Equipo Técnico a las remisiones, revisión de la medida sin error, «Remitir a equipos» con remisión inminente y tareas completadas con su autor', 5, 5, 'hecho', ['met', 'msup', 'mag'], ['B'], 'PSWYA-988 a 992', 'Resuelta en FigJam (pulgar arriba, Sprint 23 Nov). Las cinco siguen «por hacer» en Jira: falta cerrarlas.', ['qa']],
    ['sr-diagrama', ['sr'], 'Diagrama de las líneas que modifican el estado del caso', 5, 5, 'hecho', ['caso'], ['A'], 'PSWYA-987', 'Resuelta en FigJam (pulgar arriba, Sprint 23 Nov). Sigue «por hacer» en Jira.', ['doc']],
    ['sr-app', ['sr'], 'App MASP: documentar lo publicado en Google Play (directorio, sincronización, Línea 155, botón de alerta) para el manual y el video', 5, 8, 'plan', ['dir'], [], '', 'App Store solo si SALVIA lo decide.', ['doc']],

    ['ca-desp2', ['ca'], 'Despliegue a main de la semana 2, con respaldo y plan de reversa', 2, 2, 'confirmar', ['rep', 'mis', 'rec', 'gs', 'cent', 'cmec'], ['A', 'B', 'C'], '', 'La última sincronización del repositorio (26-oct) mostraba main en el 10-sep. Revisión del 10-dic: El cliente evaluó Registro sin las rutas y barreras que V3 ya tiene en testing; producción sin confirmar. Retraso real: el despliegue sigue pendiente a dos días del congelamiento.', ['despliegue'], '2026-11-07'],
    ['ca-desp4', ['ca'], 'Despliegue de la semana 4 (16 al 21-nov): todo lo probado en testing desde el 10-sep si el de la semana 2 no se hizo', 4, 4, 'plan', ['rep', 'mis', 'rec', 'gs', 'met', 'msup', 'cent', 'cmec'], ['A', 'B', 'C'], '', 'Revisión del 10-dic: Mismo paquete que el despliegue de la semana 2; no se ha desplegado. Retraso real: se acumula con el despliegue de la semana 2.', ['despliegue'], '2026-11-21'],
    ['ca-desp6', ['ca'], 'Despliegue de la semana 6 y congelamiento en la semana 7', 6, 7, 'plan', [], ['A', 'B', 'C'], '', '', ['despliegue']],
    ['ca-discap', ['ca'], 'Ajustes de discapacidad: si SALVIA no define la ruta, se documenta como evolución futura', 3, 7, 'cliente', [], [], '', 'La remisión a equipos en testing ya incluye «Discapacidad» como destino.', []],

    ['ap-poliza', ['ap'], 'Póliza actualizada por la prórroga', 1, 2, 'hecho', [], [], '', 'Anexo de modificación expedido por Seguros Mundial el 6-nov-2026.', []],
    ['ap-mesa', ['ap'], 'Mesa de diseño de Hombres y Estabilización', 3, 3, 'porhacer', [], ['C'], '', 'Estaba prevista para la semana 3. La remisión a equipos en testing ya lista Estabilización, Atención Hombres, Salvia Dignidad y Discapacidad. Revisión del 10-dic: Sin mesa de diseño; Masculinidades queda pendiente por ideación. Retraso real: por la regla del plan, sin diseño aprobado la línea pasa a evolución futura.', [], '2026-11-14'],
    ['ap-viernes', ['ap'], 'Cada viernes: malla, tablero, horas contra el tope de unas 85 h por semana y registro de decisiones del cliente', 1, 8, 'curso', [], [], '', '', []],
    ['ap-h11', ['ap'], 'Documentación para la DNDA, publicación final en Google Play y entrega del código fuente (H11)', 7, 9, 'plan', [], [], '', '', ['doc']],

    ['br-medidas-ux', ['br'], 'Medidas: corregir los comentarios de UI/UX del acta 092 (detalle de la derivación en la vista del caso, barra de progreso y comentarios en entregas parciales, validación de edad, «Operador» y «Operador territorial»)', 7, 7, 'sintarea', ['met', 'msup', 'mag', 'cruz'], ['B'], '', 'Acta 092, compromiso 2. Estimado en P-09, P-10, P-11 y P-17.', [], '2026-12-12'],
    ['br-mesa-casos', ['br'], 'Restringir las derivaciones a la Mesa de Casos a Supervisor y Administrador, y agregar el diferenciador «Psicosocial» a la vista de derivaciones del supervisor', 7, 7, 'sintarea', ['met', 'msup', 'mps'], ['B'], '', 'Acta 092, compromisos 3 y 4. Estimado en P-12 y P-13.', [], '2026-12-12'],

    ['af-notif-enlace', ['af', 'bm'], 'Campo de enlace de la respuesta de las entidades en Notificaciones e investigación de la asignación automática de reportes', 7, 7, 'porhacer', ['not', 'rep', 'mis'], ['A'], 'PSWYA-1003', 'Acta 092, compromisos 5 y 6 (Felipe). En Jira, la PSWYA-1003 está por hacer a nombre de Brandon.', [], '2026-12-12'],
    ['af-mockups', ['af'], 'Mock-ups del rediseño de Alerta inminente y del módulo de Feminicidio, para revisión de SALVIA antes de desarrollar', 7, 7, 'plan', ['ai', 'ing'], ['B', 'C'], '', 'Acta 092, compromiso 7 (P-15 y P-16, 9 h cada uno). Sin su aprobación no empieza el desarrollo de Alerta ni de Familiares.', ['alerta'], '2026-12-12'],

    ['ap-interop', ['ap'], 'Interoperabilidad con SIVIGE (producto 16 del último pago): documento, mapeo de campos, API de lectura autenticada y pruebas con la entidad (opción A, 40 h)', 7, 8, 'sintarea', [], [], '', 'SM-FR-001 e informe del cliente: «esperando desarrollo de Kreivo». Sin mecanismo definido y sin responsable asignado.', [], '2026-12-19'],
    ['ap-descargas', ['ap'], 'Descargas CSV: corregir filtros de fecha, variables mezcladas, encabezados y registros faltantes con las historias y diccionarios de Gestión del Conocimiento (12 HU-SAL-DES)', 7, 8, 'cliente', ['caso'], [], '', 'Acta 092, compromiso 9: el cliente envía las historias y los diccionarios; la directriz es sacar el ajuste en diciembre. Sin tarea en Jira.', [], '2026-12-19'],
    ['ap-asp', ['ap'], 'Enviar a la supervisión el consolidado cronológico del módulo ASP (fechas, versiones y soportes de la app con el componente ASP) y dejar por escrito que el módulo 5 se cumple', 7, 8, 'plan', [], [], '', 'Respuesta del cliente del 9-dic. La respuesta no fija fecha; la cota es una propuesta.', ['doc'], '2026-12-19'],
    ['ap-productos', ['ap', 'ca'], 'Aprobación escrita de los 16 productos, el código fuente y la propiedad intelectual (condición del último pago)', 9, 9, 'plan', [], ['A', 'B', 'C'], '', 'Instrucción de modificación No. 2 (SM-FR-001, 10-dic).', ['doc'], '2026-12-31']
  ],

  // Recorrido de cada historia: [pantalla o null, paso]
  historias: [
    { id: 'A', titulo: 'Daniela', sub: 'Reporte de un familiar',
      pasos: [['rep', 'Consuelo reporta en la web'], ['mis', 'La Gestoría asigna el reporte'], ['rec', 'Recontacto 3x3'], ['ing', 'Registro'], ['tz', 'Tamizaje «pareja»'], ['gs', 'Rutas y Barreras'], ['caso', 'Caso en Seguimiento'], ['mseg', 'Seguimiento'], ['mps', 'Psicosocial'], ['not', 'Oficio a la Comisaría'], ['cent', 'La Comisaría responde'], ['mbar', 'Enlace territorial'], ['cmec', 'Mecanismo Articulador'], ['mseg', 'El agente cierra la barrera']],
      hoy: 'Seguimiento, Psicosocial, Barreras y Notificaciones en producción. Registro V3 y gestión de reportes en testing. Casos Entidad y Casos Mecanismo pendientes de producción. Reapertura implementada. Ubicación de las recomendaciones y respuesta de la entidad validadas con SALVIA (2-nov); envío al mecanismo y recomendaciones guardadas, en revisión.',
      falta: 'Cerrar la revisión del envío al mecanismo y de las recomendaciones; Análisis del caso (en revisión); acciones del enlace visibles fuera de la línea de tiempo; filtro de casos a escalar; despliegue a main.',
      aceptacion: 'S4' },
    { id: 'B', titulo: 'Alejo', sub: 'Riesgo extremo, LGBTIQ+ no pareja',
      pasos: [['rep', 'Autorreporte'], ['tz', 'Tamizaje «LGBTIQ+ no pareja»'], ['ai', 'Alerta inminente'], ['ges', 'La Gestora valida'], ['act', 'Activación de rutas'], ['mps', 'Psicosocial urgente'], ['met', 'Remisión priorizada y revisión técnica'], ['msup', 'Asignación'], ['mag', 'Caracterización'], ['mcon', 'Supervisión del Convenio'], ['cruz', 'Entrega de la medida']],
      hoy: 'Tamizaje y Psicosocial operan. Alerta inminente aprobada en el mockup, sin tareas en Jira. Medidas: pantallas de remisión y detalle, flujo de remisiones y contacto sin límite de tres intentos en testing; tareas de Juan en revisión.',
      falta: 'Alerta inminente en todas las franjas; caracterización visible en Medidas y estado de las medidas diferenciadas; QA del flujo de Medidas; criterios de aceptación de Medidas aprobados por SALVIA.',
      aceptacion: 'S5' },
    { id: 'C', titulo: 'Familia de Marisol', sub: 'Familiares de feminicidio',
      pasos: [['bus', 'Búsqueda por cédula'], [null, 'Registro de familiares anclado a la víctima'], [null, 'Registro Nacional de Huérfanos'], ['met', 'Remisión a Medidas'], ['mag', 'Atención de Medidas'], [null, 'Estabilización']],
      hoy: 'Registro de familiares en mockup y sin tareas en Jira. Estabilización pendiente de idear (mesa en las semanas 5 a 7). Expediente unificado en construcción dentro de Rutas, sin tareas en Jira.',
      falta: 'Mockup aprobado y construido; Estabilización diseñada y construida; entidades de familiares en Rutas; expediente unificado.',
      aceptacion: 'S6' }
  ],

  traspasos: [
    ['Puerta de entrada → Registro', 'El reporte validado arrastra sus datos al formulario sin volver a preguntarlos.', ['rec', 'bus', 'ing'], ['A']],
    ['Registro → Seguimiento y Equipos especializados', 'Rutas y Barreras desde el mismo formulario; remisión priorizada a Medidas.', ['gs', 'caso', 'met'], ['A', 'B']],
    ['Seguimiento → Territorio', 'Barrera, alerta por barrera, enlace, Mecanismo Articulador y compromisos registrados.', ['mseg', 'mbar', 'cmec'], ['A']],
    ['Equipos especializados → Territorio', 'Medida aprobada, Supervisión del Convenio y entrega en territorio.', ['msup', 'mcon', 'ment', 'cruz'], ['B', 'C']],
    ['Cualquier franja → Alerta inminente', 'El operador pausa su actividad, activa la alerta, la gestora la valida, el agente de notificaciones activa las rutas y el caso queda con historial de alerta.', ['ai', 'ges', 'act', 'hist'], ['B']]
  ],

  // semana, qué se necesita, desbloquea, historias, estado (resuelta, parcial, abierta, programada), vence, pantallas, nota
  cliente: [
    ['S1', 'Retroalimentación del Equipo Técnico-Administrativo sobre el prototipo de Medidas y aprobación de sus criterios de aceptación y estados', 'Santiago, Juan', ['B', 'C'], 'abierta', '2026-11-06', ['met', 'msup', 'mag'], ''],
    ['S1', 'Regla de riesgo inminente en Medidas y su relación con la Alerta inminente: cuándo va por la vía de Cruz Roja sin caracterización previa', 'Santiago, Andrés Felipe', ['B'], 'abierta', '2026-11-06', ['ai', 'cruz'], ''],
    ['S1', 'Dónde deben quedar las recomendaciones del equipo técnico al agente; si Notificaciones aprueba antes de enviar a la entidad una solicitud de Mi SALVIA (hallazgo 119)', 'Juan, Brandon', ['A'], 'parcial', '2026-11-06', ['mbar', 'not', 'cent'], 'Recomendaciones validadas el 2-nov; el hallazgo 119 sigue sin respuesta.'],
    ['S1', 'Si la App MASP se publica también en App Store o queda solo en Google Play', 'Santiago', [], 'abierta', '2026-11-06', [], ''],
    ['S1', 'Si los reportes y recordatorios de la ruta diferencial entran al cierre o quedan como evolución futura', 'Juan', ['A'], 'abierta', '2026-11-06', ['caso'], 'Sin respuesta, queda como evolución futura.'],
    ['S1–S2', 'Campos «¿Qué debe gestionar la víctima en esta entidad?», «Objetivo de la entidad» y checklists de competencias y acciones institucionales (hallazgos 111, 112, 114 y 115)', 'Brandon', ['A'], 'abierta', '2026-11-13', ['cent', 'dir'], ''],
    ['S2', 'Validar la Alerta inminente ajustada, el filtro de casos a escalar y el formulario de seguimiento V4', 'Andrés Felipe, Santiago', ['A', 'B'], 'abierta', '2026-11-13', ['ai', 'caso', 'mseg'], ''],
    ['S2', 'Ventana de despliegue a producción con respaldo, y quién valida en producción', 'Camilo', ['A', 'B', 'C'], 'abierta', '2026-11-13', [], ''],
    ['S2', 'Revisión del mockup de Registro de Familiares', 'Andrés Felipe', ['C'], 'abierta', '2026-11-13', ['bus', 'ing'], ''],
    ['S3', 'Insumos y reunión de diseño para Hombres y Estabilización; definir la ruta de discapacidad', 'Andrés Posada, Camilo', ['C'], 'abierta', '2026-11-20', [], ''],
    ['S2–S7', 'Usuarios de prueba por rol: alcaldías piloto, mecanismo articulador, enlaces, Supervisión del Convenio y operador externo (Cruz Roja)', 'Brayan, Brandon', ['A', 'B', 'C'], 'parcial', '2026-12-12', ['cent', 'cmec', 'mbar', 'mcon', 'cruz', 'met', 'ges', 'lid'], 'Al 18-nov hay usuarios de ro, sv, en, et, ps, ts, an, sm, am, sc y cr. Faltan mecanismo articulador, equipo técnico, abogado, administrador, agente integral, gestora y lideresa. El usuario de entidad quedó en una sede sin casos.'],
    ['S4, S5, S6', 'Una sesión de aceptación por historia (A, B y C), con acta firmada', 'Todo el equipo', ['A', 'B', 'C'], 'programada', '2026-12-05', [], 'Deben agendarse ya.'],
    ['S8', 'Capacitaciones masivas con Línea 155 y gestoras, con lista de asistencia', 'Brayan', ['A', 'B', 'C'], 'programada', '2026-12-19', [], ''],
    ['S9', 'Acta de recibo a satisfacción y validación de manuales', 'Andrés Posada', ['A', 'B', 'C'], 'programada', '2026-12-31', [], ''],
    ['S7', 'Aprobar los mock-ups de Alerta inminente y de Feminicidio antes de desarrollar (acta 092, compromiso 7)', 'Andrés Felipe', ['B', 'C'], 'abierta', '2026-12-12', ['ai', 'ing'], 'Sin aprobación no se desarrolla: 22 h de Alerta y 40 h de Familiares están condicionadas.'],
    ['S7', 'Historias de usuario y diccionarios de datos de las descargas CSV (acta 092, compromiso 9)', 'Equipo de desarrollo', ['A'], 'abierta', '2026-12-12', ['caso'], 'Gestión del Conocimiento también enviará el documento formal con los soportes. Directriz: ajustar en diciembre.'],
    ['S7', 'Lista de usuarios con problemas de acceso (compromiso 1) y ejemplos de entidades con competencias faltantes (compromiso 10)', 'Brandon, Brayan', ['A'], 'abierta', '2026-12-12', ['dir', 'cent'], 'Luis Alejandro Niño y Laura González.'],
    ['S7', 'Definir el mecanismo de interoperabilidad con SIVIGE (producto 16 del último pago)', 'Equipo de desarrollo', [], 'abierta', '2026-12-12', [], 'Propuesta de Kreivo: API de lectura autenticada validada con la entidad (40 h). El cliente la marca «esperando desarrollo de Kreivo».'],
    ['S7', 'Respuesta al otrosí que sustituía el módulo ASP por Atención Psicosocial (comunicación del 7-dic)', 'Andrés Posada', [], 'resuelta', '2026-12-09', [], '9-dic: no procede el otrosí; el módulo ASP sí se desarrolló y Psicosocial es evolución funcional de la plataforma. Piden el consolidado cronológico de desarrollos, versiones y soportes.'],
    ['S7–S8', 'Dejar por escrito que el módulo 5 se cumple con la app en Google Play y los formularios ASP en el registro de Mi SALVIA', 'Andrés Posada', [], 'abierta', '2026-12-19', [], 'El cliente lo manifiesta; la respuesta escrita del 9-dic no lo dice con esas palabras y pide soportes primero.'],
    ['S9', 'Aprobación escrita de los 16 productos, el código fuente y la propiedad intelectual (último pago, SM-FR-001)', 'Andrés Posada', ['A', 'B', 'C'], 'programada', '2026-12-31', [], 'Instrucción de modificación No. 2 del 10-dic: no cambia valor ni plazo.']
  ],

  novedades: [
    ['Acta 092 (9-dic)', 'warn', 'Medidas de Emergencia y Equipo técnico aprobados con ajustes; Alerta inminente pasa a rediseño completo; Registro y Rutas no aprobados (246 entidades en pruebas frente a más de 3.000 en el Excel); descargas CSV con errores de integridad. Once compromisos.'],
    ['Módulo 5 cumplido según el cliente', 'ok', 'El cliente manifiesta que la app en Google Play y los formularios ASP integrados en el registro, dentro de Mi SALVIA, cumplen el módulo 5: no requiere ampliación ni modificación del contrato. Falta dejarlo por escrito.'],
    ['Respuesta del cliente (9-dic)', 'warn', 'No procede el otrosí que sustituía el módulo ASP por Atención Psicosocial: el módulo ASP sí se desarrolló y Psicosocial es evolución funcional. Piden el consolidado cronológico de desarrollos, versiones y soportes de la app con el componente ASP.'],
    ['Instrucción de modificación No. 2 (10-dic)', 'warn', 'SM-FR-001: el último pago queda condicionado a la aprobación escrita de 16 productos, el código fuente y la propiedad intelectual. No cambia valor ni plazo (31-dic). Saldo oficial de la Bolsa 2: 266,4 h.'],
    ['Jira al 10-dic', 'build', '87 tareas del mes: 10 completadas (todas de Santiago, del 1 al 4-dic), 5 en revisión (QA de Brayan), 2 en curso (manuales y QA de Alerta inminente) y 70 por hacer.'],
    ['Informe técnico del cliente', 'warn', '93 puntos cotejados: 38 cubiertos, 25 parciales, 10 por verificar, 9 que no estaban en actas ni en Jira y 11 informativos. Familiares figura sin mockup ni avance.'],
    ['Horas al 10-dic', 'risk', 'Saldo oficial de 266,4 h (361,9 menos 95,5 estimadas de diciembre). Demanda pendiente de 465,3 h con garantía o 556,1 h sin ella; déficit de 217,4 h o 359,7 h.'],
    ['Revisión de atrasadas', 'ok', 'De 32 tareas marcadas «Atrasada», 17 pasan a «En proceso» con una cota (12-dic para desarrollo y QA, 19-dic para documentación) y 15 siguen atrasadas: sin tarea, sin despliegue o dependientes del rediseño de Alerta inminente.'],
    ['Terminado', 'ok', 'Flujo de remisiones de Medidas (Sprint 22) y, el 9-nov, contacto en Medidas sin límite de tres intentos, listado de casos con filtros por fecha, reporte por agentes y descarga para el supervisor. También el botón de intento de contacto del 3x3 de Psicosocial (adelantado) y la siembra del formulario de seguimiento V4. Del 17 al 25-nov se cerraron en Jira nueve ajustes de Medidas y entidades (concepto técnico visible, entidades genéricas por sector, aprobación de Notificaciones antes de enviar a la entidad), el diccionario de estados, el filtro «Radicado por», el contador de oficios, el reporte ciudadano nuevo y el QA del formulario de seguimiento V4.'],
    ['Resuelto en FigJam', 'ok', 'El tablero marca con pulgar arriba 13 tarjetas del equipo de Santiago: 7 de los sprints del 2, 9 y 16 de noviembre, que coinciden con tareas completadas en Jira, y 6 del Sprint 23 Nov (PSWYA-987 a 992) que Jira todavía tiene por hacer. El tablero también señala sin respuesta que el enlace territorial no tiene ruta para gestionar la medida en territorio.'],
    ['Validado con SALVIA', 'ok', 'El 2-nov: dónde quedan las recomendaciones del equipo técnico y la respuesta de las entidades en Mis acciones institucionales. El 9-nov se completó el QA de asignaciones y alertas por barreras.'],
    ['En revisión', 'build', '98 issues en Jira al 2-dic: 52 de octubre y 42 de noviembre. Entre ellas, envío al mecanismo, recomendaciones guardadas, tareas del flujo de Medidas de Juan, usuario de entidad desde el administrador, QA de entidades, de Medidas y de Registro, y los errores de caracterización del 28-nov.'],
    ['Por hacer', 'warn', 'Las 12 de Registro V3 y Reporte V2 del Sprint 22, abiertas en Jira aunque sus horas ya se reportaron, y 22 nuevas desde el 17-nov (19 errores y 3 tareas), casi todas del 28-nov.'],
    ['Sin tareas en Jira', 'risk', 'Núcleo y bandeja de la Alerta inminente, activación de rutas, filtro de casos a escalar, expediente unificado, registro de familiares y guiones de prueba. Son el camino crítico de las semanas 4 a 6.'],
    ['Confirmado en pruebas', 'ok', 'El 17 y 18-nov se revisaron 39 pantallas del servidor de pruebas con 11 roles; cubren 20 de las 30 de la Red de acción. Funcionan el formulario de seguimiento V4 integrado, el registro de la atención psicosocial con barreras y entidades, la caracterización visible en Medidas y la carga de cotizaciones de Cruz Roja.'],
    ['Hallazgos en pruebas', 'risk', 'La aprobación del Convenio y el otorgamiento de Cruz Roja no se pueden probar todavía; la Lista de casos no tiene el filtro de casos a escalar; la Alerta inminente no aparece en ningún rol; Consultar reportes y Primer contacto traen datos personales en la página.'],
    ['Póliza', 'ok', 'Anexo de modificación de la póliza expedido por Seguros Mundial el 6-nov-2026.'],
    ['Por confirmar', 'warn', 'Despliegue a main de la semana 2 y las decisiones de SALVIA de la semana 1 distintas de las dos validadas.']
  ],

  horas: { restantes: 266.4, b1: 0, b2: 266.4, porSemana: 85, corte: '10-dic', octubre: 504.5, reprocesosOct: 215, saldo25nov: 361.9, consumoDic: 95.5, disponibleB: 247.9, disponibleA: 196.4, demandaB: 465.3, demandaA: 556.05, deficitB: -217.4, deficitA: -359.65, garantiaMax: 134, garantiaRecuperable: 51.5, reservaCierre: 171.9, deficitReserva: -389.3, pendienteB: 142, pendienteA: 207.5, historiasB: 281, historiasA: 298, contingenciaB: 42.3, contingenciaA: 50.55, semanas: [91, 99, 87, 84.9] },

  hitos: {
    M1: '36 hallazgos críticos o altos abiertos (revisión del 8-oct); Rutas no aprobada en el acta 092 (246 entidades frente a más de 3.000); Seguimiento casi completo; 70 tareas de Jira por hacer (10-dic)',
    M2: 'Registro no aprobado (acta 092): faltan rutas y barreras en lo que revisa el cliente; Registro V3 en testing; Alerta inminente a rediseño completo',
    M4: 'Preguntas OSIGD dentro de Registro V3; falta su paso a producción',
    M5: 'Cumplido según el cliente (app en Google Play y formularios ASP en el registro de Mi SALVIA); falta la aceptación escrita y el consolidado cronológico',
    M3: 'Medidas aprobado con ajustes (acta 092); Familiares sin mockup ni avance según el informe del cliente',
    APP: 'Google Play con directorio, sincronización, Línea 155 y botón de alerta. Faltan bitácora web, manual, video y QA; App Store sin decisión',
    H06: 'Casos migrados con formularios vacíos (SEG-01, SEG-02)',
    H07: 'Póliza actualizada; instrucción de modificación No. 2 (10-dic): último pago condicionado a 16 productos aprobados por escrito',
    H08: 'Sin UAT formal; estrés, seguridad y accesibilidad pendientes',
    H09: 'Despliegue pendiente: el cliente evalúa Registro sin lo que ya está en testing; congelamiento el 12-dic',
    H10: 'Manuales de usuario en curso; videos y capacitaciones con Línea 155 y gestoras',
    H11: 'DNDA, publicación final en tiendas y entrega del código fuente; el código fuente y la propiedad intelectual condicionan el último pago'
  },

  brechas: [
    ['Escalamiento automático de riesgo extremo, hoy por correo', 'Evolucionó a la Alerta inminente, funcionalidad estratégica y transversal', 'Llevarla a las cuatro franjas: activar, bandeja de la gestora, activación de rutas y casos con alerta', ['ai', 'ges', 'act', 'hist']],
    ['Definición de reapertura', 'Resuelta: el caso pasa de culminado o cerrado a reapertura', 'Incluirla en los guiones de prueba y en los manuales', ['caso', 'mseg']],
    ['Expediente unificado', 'En construcción para que funcione igual en todos los módulos', 'Terminarlo y probarlo con la historia C', ['caso', 'cent', 'cmec']],
    ['Tablero del Mecanismo Articulador', 'Se reemplaza por un filtro de casos «escalar» en la Lista de casos', 'Crear la tarea en Jira, construirlo y validarlo con SALVIA', ['caso', 'cmec']],
    ['Rutas para familiares', 'Abierta', 'Incluir las entidades que necesita la historia C', ['dir', 'cent']],
    ['Notificación al agente al registrar una barrera', 'Abierta; el QA de asignaciones y alertas por barreras pasó el 9-nov', 'Definir el mecanismo con SALVIA', ['mbar', 'mseg']],
    ['Remisión al Mecanismo sin redigitar datos', 'En revisión: el caso llega al mecanismo al gestionar la alerta por barreras', 'Cerrar la revisión y probarlo con la historia A', ['mbar', 'cmec']],
    ['Reportes y recordatorios de la ruta diferencial', 'En discusión; decisión de SALVIA vencida el 6-nov', 'Sin respuesta, queda como evolución futura', ['caso']]
  ],

  riesgos: [
    ['Horas insuficientes', 'Saldo oficial de 266,4 h en Bolsa 2 al 10-dic frente a 465,3 h de demanda con garantía (déficit de 217,4 h) o 556,1 h sin ella', 'Confirmar la garantía (categoría 1) y acordar alcance reducido por acta; el plan de 361,9 h (91, 99, 87 y 84,9 h por semana) sigue siendo la referencia semanal'],
    ['Alcance sin aprobar', 'Registro y Rutas no aprobados; Alerta inminente a rediseño completo; Familiares sin mockup', 'Mock-ups aprobados antes del 12-dic; sin diseño aprobado, la línea pasa a evolución futura'],
    ['Sustitución ASP no reconocida', 'El cliente respondió el 9-dic que no procede el otrosí', 'Enviar el consolidado cronológico del módulo ASP y dejar por escrito que el módulo 5 se cumple'],
    ['Despliegue único y tardío', 'El cliente evalúa Registro sin lo que ya está en testing; el congelamiento es el 12-dic', 'Desplegar con respaldo y recorrer las historias A, B y C con el cliente antes del 12-dic'],
    ['Alerta inminente a rediseño', 'Acta 092: la versión actual no cumple el mock-up original y no hay tareas propias en Jira', 'Mock-up aprobado antes de desarrollar; un solo componente reutilizable integrado por Andrés Felipe; QA lo prueba en las cuatro franjas'],
    ['Hallazgos que no terminan', '36 críticos o altos abiertos en M1; 98 issues en revisión en Jira (2-dic)', 'Solo entra un hallazgo si bloquea una de las tres historias'],
    ['Sobrecarga de personas', 'Brayan con tres líneas y la documentación; Juan y Santiago con Medidas y otra línea', 'Medidas va primero (S1 a S4); los arreglos de QA se reparten según capacidad'],
    ['Decisiones del cliente tardías', 'Criterios de Medidas sin aprobar; seis hallazgos de Rutas sin definir', 'Cinco días hábiles por decisión; sin respuesta, se construye la opción más simple y queda en acta'],
    ['Datos personales en pruebas', 'Consultar reportes y Primer contacto traen datos personales en la página, y la Lista de casos tiene 17.461 registros', 'Pedir datos ficticios en el servidor de pruebas; ninguna captura se publica sin reemplazar los datos de las personas'],
    ['Póliza sin actualizar', 'Resuelto: anexo de modificación expedido por Seguros Mundial el 6-nov', 'Archivar el anexo con los soportes de desembolso y las actas del cierre'],
    ['Alcance que crece', 'Hombres, Estabilización y discapacidad en ideación', 'Sin diseño aprobado al inicio de su línea, pasan a evolución futura'],
    ['Reprocesos que consumen el cierre', '215 h de reprocesos en octubre, cerca del 42 % del esfuerzo de desarrollo', 'Se registran en la Bolsa 3 cada viernes; solo se corrige lo que bloquea una de las tres historias']
  ],

  // Página plan_ejecutivo.html: plan del 15-sep al 15-oct actualizado al 10-dic
  planEjecutivo: {
    "titulo": "Plan Ejecutivo de Cierre",
    "original": "15 de septiembre al 15 de octubre de 2026",
    "actualizado": "10 de diciembre de 2026",
    "modulos": [
      {
        "nombre": "Seguimiento, Barreras y Tareas",
        "previsto": "En producción",
        "clave": "afinaciones",
        "etiqueta": "Casi completo",
        "corto": "Errores de producción en corrección",
        "detalle": "Acta 092: Seguimiento casi completo. Jira: 5 QA de Brayan en revisión (PSWYA-1005 a 1009); Sprint 28 con ajustes de formulario, barreras y notificaciones.",
        "fuente": "Acta 092 · Jira 10-dic"
      },
      {
        "nombre": "Módulo 5 · ASP y App MASP (Seguridad y SOS)",
        "previsto": "Completado · Play Store",
        "clave": "completado",
        "etiqueta": "Cumplido según el cliente",
        "corto": "App en Google Play + formularios ASP en el registro",
        "detalle": "El cliente manifiesta que la app publicada en Google Play y la integración de los formularios ASP en el registro dentro de Mi SALVIA cumplen el módulo: no requiere ampliación ni modificación del contrato. La respuesta escrita del 9-dic aún pide los soportes cronológicos.",
        "fuente": "Respuesta del cliente 9-dic"
      },
      {
        "nombre": "App MASP · Sincronización y bitácora",
        "previsto": "13 oct · Desarrollo",
        "clave": "desarrollo",
        "etiqueta": "Desarrollo",
        "corto": "Bitácora web, manual, video y QA",
        "detalle": "Publicada en Google Play con directorio, sincronización, Línea 155 y botón de alerta. Falta la bitácora web, el manual y el video de uso, y el QA; App Store solo si SALVIA lo decide.",
        "fuente": "Malla 10-dic"
      },
      {
        "nombre": "Atención Psicosocial",
        "previsto": "18 sep · Afinaciones",
        "clave": "afinaciones",
        "etiqueta": "Afinaciones",
        "corto": "Formulario definitivo para el 11-dic",
        "detalle": "En producción desde septiembre. Falta el formulario psicosocial definitivo (PSWYA-1046; gerencia lo confirmó para el 11-dic) y el diferenciador «Psicosocial» en las derivaciones del supervisor (acta 092). El cliente la considera evolución funcional, no un módulo nuevo.",
        "fuente": "Acta 092 · Respuesta 9-dic"
      },
      {
        "nombre": "Rutas, Portal de Entidades, semáforo y motor",
        "previsto": "25 sep · QA / Rama",
        "clave": "riesgo",
        "etiqueta": "No aprobado",
        "corto": "Migración incorrecta de entidades",
        "detalle": "Acta 092: no aprobada. En pruebas hay 246 entidades frente a más de 3.000 en el Excel, y los formularios de rutas y barreras no están integrados en todos los procesos.",
        "fuente": "Acta 092"
      },
      {
        "nombre": "Reporte y Registro V3 (tamizaje)",
        "previsto": "2 oct · Desarrollo",
        "clave": "riesgo",
        "etiqueta": "Registro no aprobado",
        "corto": "Reporte con ajustes",
        "detalle": "Acta 092: faltan rutas y barreras (el Registro V3 en testing ya los trae, por lo que conviene verificar contra producción), la interfaz es compleja y los tipos de tamizaje no son claros. En Reporte faltan la asignación automática y la columna «quién reporta».",
        "fuente": "Acta 092 · Informe del cliente"
      },
      {
        "nombre": "Medidas de Emergencia",
        "previsto": "2 oct · Desarrollo",
        "clave": "qa",
        "etiqueta": "Aprobado con ajustes",
        "corto": "UI/UX y trazabilidad",
        "detalle": "Acta 092: aprobado. Ajustes: detalle de la derivación en la vista principal del caso, barra de progreso y comentarios en entregas parciales, validación de edad, «Operador» y «Operador territorial». Usuarios de prueba por entregar.",
        "fuente": "Acta 092"
      },
      {
        "nombre": "Equipo técnico",
        "previsto": "—",
        "clave": "qa",
        "etiqueta": "Aprobado con restricción",
        "corto": "Mesa de Casos solo Supervisor y Administrador",
        "detalle": "Acta 092: aprobado; las derivaciones a la Mesa de Casos quedan solo para los roles Supervisor y Administrador (compromiso 3).",
        "fuente": "Acta 092"
      },
      {
        "nombre": "Alerta inminente",
        "previsto": "Mockup aprobado",
        "clave": "riesgo",
        "etiqueta": "Rediseño completo",
        "corto": "Mock-up por aprobar",
        "detalle": "Acta 092: la versión actual no cumple el mock-up original. Faltan el registro de todos los actores, el registro de las acciones tomadas y la lista de casos con alerta. Estimado: 22 h más 9 h del mock-up, condicionadas a su aprobación.",
        "fuente": "Acta 092"
      },
      {
        "nombre": "Familiares (AIF) y Registro de Huérfanos",
        "previsto": "9 oct · Entendimiento",
        "clave": "riesgo",
        "etiqueta": "Sin mockup ni avance",
        "corto": "Informe del cliente",
        "detalle": "El cliente informa sin mockup y sin avance. Estimado: 22 h incrementales, además de 18 h de registro, seguimiento y cierre (P-19) y 9 h de mock-up (P-16).",
        "fuente": "Informe técnico del cliente"
      },
      {
        "nombre": "LGBTIQ+ y Estabilización",
        "previsto": "9 oct · Mockup",
        "clave": "mockup",
        "etiqueta": "Mockup",
        "corto": "OSIGD en Registro V3; Estabilización por idear",
        "detalle": "Las preguntas OSIGD están dentro del Registro V3 en testing, pendientes de producción. Estabilización sigue pendiente de ideación.",
        "fuente": "Malla 10-dic"
      },
      {
        "nombre": "Masculinidades",
        "previsto": "9 oct · Mockup",
        "clave": "entendimiento",
        "etiqueta": "Por ideación",
        "corto": "Pendiente de reunión de diseño",
        "detalle": "Sin mesa de diseño. Por la regla del plan, sin diseño aprobado la línea pasa a evolución futura.",
        "fuente": "Malla 10-dic"
      },
      {
        "nombre": "Descargas de datos (CSV) y tableros",
        "previsto": "13 oct · Mockup",
        "clave": "desarrollo",
        "etiqueta": "Con errores",
        "corto": "12 HU de descargas por construir",
        "detalle": "Acta 092: filtros que traen el día siguiente, variables mezcladas, encabezados que no coinciden con el diccionario y registros faltantes. Gestión del Conocimiento enviará historias y diccionarios. El tablero BI v2 y la carga masiva de entidades se proponen como alcance reducido, con acta.",
        "fuente": "Acta 092 · Estimación 10-dic"
      },
      {
        "nombre": "Interoperabilidad con SIVIGE",
        "previsto": "—",
        "clave": "riesgo",
        "etiqueta": "Producto exigido",
        "corto": "Mecanismo sin definir",
        "detalle": "Es el producto 16 del último pago (SM-FR-001). Sin mecanismo definido; el cliente la marca «esperando desarrollo de Kreivo». Propuesta: API de lectura autenticada validada con la entidad (40 h).",
        "fuente": "SM-FR-001 · Informe del cliente"
      },
      {
        "nombre": "Despliegue a producción",
        "previsto": "—",
        "clave": "riesgo",
        "etiqueta": "Pendiente",
        "corto": "Congelamiento el 12-dic",
        "detalle": "El cliente evaluó Registro sin lo que ya está en testing; conviene desplegar y recorrer las historias punta a punta antes del congelamiento.",
        "fuente": "Acta 092 · Malla"
      },
      {
        "nombre": "Capacitación, documentación y entrega (H10 y H11)",
        "previsto": "12–15 oct · Cierre",
        "clave": "cierre",
        "etiqueta": "Semanas 8 y 9",
        "corto": "Del 14 al 31-dic",
        "detalle": "Capacitaciones masivas con Línea 155 y gestoras, manuales de usuario (PSWYA-893 en curso), registro DNDA, publicación final y entrega del código fuente.",
        "fuente": "Malla 10-dic"
      }
    ],
    "original_semanas": [
      [
        "Semana 1 · 15–20 sep",
        "Rutas (activación, derivación, entidades), correcciones de Psicosocial y Seguimiento, primera QA de Rutas.",
        "Psicosocial migró a producción en septiembre. Rutas pasó a testing; hoy no está aprobada (acta 092)."
      ],
      [
        "Semana 2 · 21–27 sep",
        "Mockups de Familiares y Masculinidades, segunda QA de Rutas, motor de Tamizaje, integración de la App MASP.",
        "La app quedó en Google Play. Familiares sigue sin mockup ni avance; Masculinidades, por ideación. El tamizaje quedó dentro del Registro V3."
      ],
      [
        "Semana 3 · 28 sep–4 oct",
        "LGBTIQ+ y Estabilización a desarrollo, pruebas extremo a extremo, alertas SOS de MASP.",
        "Las preguntas OSIGD quedaron dentro del Registro V3 en testing. Estabilización sigue por idear. El botón SOS está publicado."
      ],
      [
        "Semana 4 · 5–11 oct",
        "UAT y staging: tableros de BI, accesibilidad, pruebas de aceptación de todo el sistema.",
        "UAT formal, estrés, seguridad y accesibilidad siguen pendientes. El tablero BI v2 se propone como alcance reducido."
      ],
      [
        "Semana 5 · 12–15 oct",
        "Fusiones finales, documentación y aceptación del cliente.",
        "El Otrosí 1 (26-oct) amplió el plazo al 31-dic. La documentación, el DNDA y el código fuente pasaron a las semanas 8 y 9."
      ]
    ],
    "diciembre": [
      {
        "titulo": "Semana 6 · 1–5 dic",
        "tag": "Hecho · 91 h de plan",
        "foco": "Cierre de ajustes de Psicosocial, Barreras y Medidas; QA de Brayan.",
        "cards": [
          [
            "desarrollo",
            "Jira · 10 completadas",
            "Diagrama de estados del caso, botón «Remitir a equipos», cambios de equipo por riesgo, cálculo de puntos y motivo de la remisión psicosocial, barreras sin geografía y por llamada, campo de texto en la alerta por barrera, sugerencia de Medidas por factor extremo y filtros de notificaciones.",
            "Santiago Ramos"
          ],
          [
            "qa",
            "Jira · 5 en revisión",
            "Replicar el fallo al registrar casos en producción, aclarar el botón de seguimiento por rol, probar la alerta por barreras con equipo técnico y dos errores de tareas del comité y de oficios.",
            "Brayan Marbello"
          ],
          [
            "afinaciones",
            "Sprint 28 abierto",
            "70 tareas por hacer en el mes: notificaciones, oficios, rutas, formularios de seguimiento y de registro.",
            "Equipo de desarrollo"
          ]
        ]
      },
      {
        "titulo": "Semana 7 · 7–12 dic",
        "tag": "En curso · 99 h de plan",
        "foco": "Gobierno del cierre y último desarrollo antes del congelamiento del 12-dic.",
        "cards": [
          [
            "entendimiento",
            "Acta 092 y SM-FR-001",
            "Once compromisos del acta del 9-dic; la instrucción de modificación No. 2 condiciona el último pago a la aprobación escrita de 16 productos, el código fuente y la propiedad intelectual.",
            "Gerencia"
          ],
          [
            "mockup",
            "Mock-ups por aprobar",
            "Rediseño de Alerta inminente y módulo de Feminicidio (Familiares), antes de iniciar su desarrollo.",
            "Equipo de desarrollo"
          ],
          [
            "desarrollo",
            "Ajustes aprobados",
            "Medidas (UI/UX), Mesa de Casos solo Supervisor y Administrador, diferenciador Psicosocial, campo de enlace de respuesta en Notificaciones y formulario psicosocial del 11-dic.",
            "Brayan, Felipe, Brandon"
          ],
          [
            "despliegue",
            "Congelamiento 12-dic",
            "Último día para código nuevo. El despliegue a producción y el recorrido de las historias con el cliente siguen pendientes.",
            "Camilo Arias"
          ]
        ]
      },
      {
        "titulo": "Semana 8 · 14–19 dic",
        "tag": "Capacitación · 87 h de plan",
        "foco": "Capacitar y documentar, con el código congelado.",
        "cards": [
          [
            "cierre",
            "Capacitaciones masivas",
            "Línea 155 y gestoras, con lista de asistencia. Los manuales de usuario ya están en curso (PSWYA-893).",
            "Brayan Marbello"
          ],
          [
            "desarrollo",
            "Interoperabilidad con SIVIGE",
            "Documento, mapeo de campos, API de lectura autenticada y pruebas con la entidad (opción A, 40 h), si la supervisión aprueba el alcance reducido.",
            "Por asignar"
          ],
          [
            "qa",
            "QA de lo aprobado",
            "Guiones de prueba de las historias A, B y C y revisión de los ajustes del acta 092.",
            "Melissa, Brayan"
          ]
        ]
      },
      {
        "titulo": "Semana 9 · 21–31 dic",
        "tag": "Entrega · 84,9 h de plan",
        "foco": "Transferencia técnica y recibo a satisfacción.",
        "cards": [
          [
            "cierre",
            "Entrega contractual",
            "Documentación para la DNDA, publicación final en las tiendas y entrega del código fuente documentado.",
            "Gerencia, Tech Lead"
          ],
          [
            "cierre",
            "Aprobación escrita",
            "Los 16 productos, el código fuente y la propiedad intelectual, requisito del último pago (SM-FR-001).",
            "Supervisión"
          ],
          [
            "cierre",
            "Acta de recibo",
            "Acta de recibo a satisfacción y validación de manuales.",
            "Andrés Posada"
          ]
        ]
      }
    ],
    "riesgos": [
      [
        "Déficit de horas",
        "Saldo oficial de 266,4 h frente a 465,3 h de demanda con garantía (déficit de 217,4 h) o 556,1 h sin ella (359,7 h).",
        "Confirmar con la supervisión qué es garantía (categoría 1, hasta 134 h) y acordar alcance reducido por acta."
      ],
      [
        "Alcance sin aprobar",
        "Registro y Rutas no aprobados; Alerta inminente a rediseño; Familiares sin mockup.",
        "Mock-ups aprobados esta semana o la línea pasa a evolución futura."
      ],
      [
        "Sustitución ASP no reconocida",
        "El cliente respondió que no procede el otrosí: ASP sí se desarrolló y Psicosocial es evolución funcional.",
        "Enviar el consolidado cronológico y dejar por escrito que el módulo 5 se cumple; sustentar con soportes las 330 h de Psicosocial."
      ],
      [
        "Interoperabilidad sin mecanismo",
        "Producto 16 del último pago, sin mecanismo definido ni responsable.",
        "Proponer la opción A (API de lectura) y aprobarla por acta."
      ],
      [
        "Producción desactualizada",
        "El cliente evalúa sin lo que ya está en testing; el congelamiento es el 12-dic.",
        "Desplegar con respaldo y recorrer las historias A, B y C con el cliente."
      ],
      [
        "Reserva de cierre",
        "Capacitaciones (87 h) y documentación DNDA y código fuente (84,9 h) suman 171,9 h que no son desarrollo.",
        "Si se reservan intactas, el déficit del escenario B sube a 389,3 h."
      ]
    ],
    "accion": "Enviar a la supervisión el consolidado cronológico del módulo ASP, dejar por escrito la aceptación del módulo 5 y llevar al comité la propuesta de garantía y alcance reducido antes del congelamiento del 12-dic."
  }
};
