/* Plan de cierre SALVIA (Instrucciones de cierre v1.3, corte 22-dic-2026).
   Une las tareas del plan con las pantallas de la Red de acción (ids de N en datos.js).
   Actualizado el 22-dic-2026 con Jira (export del 17-dic), commits hasta el 21-dic (PR #158 a testing),
   los correos de SALVIA del 21 y 22-dic, la carta de saldo del 15-dic y la primera sesión de configuración
   del servidor del Ministerio (22-dic). La producción en AWS sigue en la versión del 10-sep.
   Para actualizar: cambie el estado de una tarea o de una pantalla y suba este archivo.
   Estados de tarea: hecho, revision, curso, porhacer, sintarea, cliente, confirmar, plan.
   Estados de pantalla en el cierre: prod, testing, revision, parcial, pendprod, sintarea, mock. */
const CIERRE = {
  version: '1.3',
  corte: '22-dic-2026',
  fuentes: 'Jira (export del 17-dic), commits hasta el 21-dic (testing y develop, PR #158), correos de SALVIA del 21 y 22-dic, carta de saldo y plan de cierre del 15-dic y sesión de configuración del servidor del Ministerio del 22-dic',

  semanas: [
    ['S1', '2026-10-26', '2026-10-31', 'Desarrollo'], ['S2', '2026-11-02', '2026-11-07', 'Desarrollo · despliegue 1'],
    ['S3', '2026-11-09', '2026-11-14', 'Desarrollo'], ['S4', '2026-11-16', '2026-11-21', 'Desarrollo · despliegue 2 · aceptación A'],
    ['S5', '2026-11-23', '2026-11-28', 'Desarrollo · aceptación B'], ['S6', '2026-11-30', '2026-12-05', 'Desarrollo · seguimiento V4 y registro'],
    ['S7', '2026-12-07', '2026-12-12', 'Desarrollo · acta 092 (9-dic)'], ['S8', '2026-12-14', '2026-12-19', 'Desarrollo · entregas del 16 y 18-dic'],
    ['S9', '2026-12-21', '2026-12-31', 'Entrega 22-dic · descargas 23 o 24-dic · familiares e interoperabilidad 28-dic · recibo 31-dic']
  ],

  estadosTarea: {
    hecho: ['Terminada (en testing)', 'ok'], revision: ['En revisión', 'build'], curso: ['En curso', 'accent'],
    porhacer: ['Por hacer (en Jira)', 'warn'], sintarea: ['Sin tarea en Jira', 'risk'], cliente: ['Espera a SALVIA', 'mock'],
    confirmar: ['Por confirmar', 'warn'], plan: ['Programada', 'mock']
  },
  estadosPantalla: {
    prod: ['En producción', 'ok'], testing: ['En testing', 'build'], revision: ['En revisión', 'build'], parcial: ['En construcción', 'warn'],
    pendprod: ['Pendiente de producción', 'warn'], sintarea: ['Sin tarea en Jira', 'risk'], mock: ['Solo en el mockup', 'mock']
  },

  // Estado de cada pantalla al 22-dic. «En producción» es la versión del 10-sep en AWS; lo posterior está en testing.
  pantallas: {
    rep: ['testing', 'Reporte web con las preguntas ajustadas al Excel de SALVIA (16-dic), columna y filtro «Origen del reporte» y cierre por reporte de prueba, en testing. Falta el paso a producción.'],
    mis: ['testing', 'Mis Reportes con columna y filtro de origen del reporte en el listado y la descarga (16-dic), en testing.'],
    rec: ['parcial', 'El recontacto 3x3 está en testing. El ajuste de «Intento fallido» (a quién se contactó, con la opción de corregir el registro) quedó aprobado por SALVIA el 22-dic y falta construirlo.'],
    l155: ['sintarea', 'Sin tareas de construcción registradas.'],
    bus: ['sintarea', 'Faltan «nuevo caso sobre un registro existente» y «actualizar caso»; sin tareas en Jira.'],
    ing: ['testing', 'Registro V3 en testing. Entre el 10 y el 21-dic: listas desplegables, orden Sí/No, municipios preseleccionados, rediseño visual y correcciones de uso, y calendario de seguimientos al finalizar. Falta validarlo con el equipo SALVIA.'],
    tz: ['testing', 'Tamizaje dentro de Registro V3 con la etiqueta de rama aclarada y las cuatro ramificaciones, en testing.'],
    gs: ['testing', 'Gestión Salvia en testing; las acciones institucionales del registro pasaron a listas desplegables (16-dic). Falta igualar las secciones de entidades con el formulario de seguimiento.'],
    ai: ['testing', 'Alerta inminente rediseñada según el acta 092, en testing desde el 21-dic: el formulario registra la alerta en la tabla urgent_alert, sin crear remisiones. Incluye supervisor y agente activador (AJU-12) y criterios con casillas y observación (AJU-13). Falta el QA y la revisión de SALVIA.'],
    ges: ['parcial', 'La bandeja de la gestora quedó cubierta en parte por la sección de alertas del detalle del caso y el filtro de la lista. Confirmar con SALVIA si se mantiene una bandeja aparte tras el rediseño.'],
    act: ['parcial', 'Con el rediseño, la activación de rutas la hace el agente activador (AJU-12); el flujo de extremo a extremo se debe revisar con SALVIA.'],
    hist: ['testing', 'Historial de alertas en el detalle del caso y columnas y filtros de fecha y de cantidad de alertas en la Lista de casos (21-dic), en testing.'],
    caso: ['testing', 'Lista de casos en producción desde septiembre. Los ajustes posteriores (estados de registro, columnas y filtros de alertas, importar y descargar decisiones) están en testing. El 21-dic SALVIA decidió no pasar a producción solo estos ajustes; la asignación automática sigue sin reconocer a los agentes nuevos.'],
    area: ['prod', 'En producción.'],
    mseg: ['testing', 'Formulario de seguimiento V4 implementado según el prototipo aprobado (16-dic), con plazo hasta las 12:00 del siguiente día hábil. SALVIA aprobó el 22-dic un solo botón «+ Nuevo seguimiento» (AJU-1) y el seguimiento informativo, sin la opción «no requiere reasignar un agente» (AJU-2). Falta construirlos y que SALVIA pruebe y apruebe el V4.'],
    mtar: ['testing', 'Mis tareas muestra el comentario del agente en la tarea de alerta por barreras (17-dic), en testing.'],
    lid: ['mock', 'Falta definir qué datos de la víctima puede ver la lideresa.'],
    rps: ['prod', 'En producción.'],
    mps: ['parcial', 'El registro de la atención por secciones está en producción. El formulario psicosocial definitivo y el comportamiento de sus barreras están en mockup para revisión de SALVIA; con su aprobación pasa a desarrollo.'],
    met: ['testing', 'Remisión, detalle y revisión del Equipo Técnico en testing. Remitir a mesa técnica queda solo para el Supervisor (10-dic) y la remisión descartada muestra el texto del Equipo Técnico (19-dic).'],
    msup: ['testing', 'Asignación y reasignación en bloque en testing. Medidas agrupadas por remisión con historial (AJU-3, 18-dic).'],
    mag: ['testing', 'Bandeja del agente y caracterización en testing; edad del núcleo familiar entre 0 y 100 (AJU-8) y sin la pregunta «Estado del caso» en la caracterización (AJU-9).'],
    mcon: ['revision', 'Bandeja del Convenio en testing. Hace falta probar la aprobación de cotizaciones con una remisión real hasta el Convenio.'],
    cruz: ['testing', 'Cotizaciones, avance y tarea para marcar las medidas como otorgadas en testing (19-dic). Falta renombrar «Cruz Roja» como «operador».'],
    not: ['testing', 'Historial, filtros y fechas de los oficios, «Ruta del documento» en lugar de Kofax y validación de fechas futuras en la respuesta, en testing (14-dic). Faltan el campo URL de respuesta de la entidad y devolver un oficio con varias razones.'],
    mbar: ['testing', 'Gestión del enlace territorial en el detalle de la barrera (14-dic), «Activar enlace» exige enlace del departamento y gestión completa del enlace en el timeline del caso y de la barrera (AJU-10, 21-dic), en testing.'],
    ment: ['testing', 'Rol «Operador territorio medidas» solo de consulta y flujo de medidas sin el paso de Enlace territorial (19-dic), en testing.'],
    cent: ['testing', 'Casos Entidad y Mis acciones institucionales en testing; la acción institucional se agrega al elegir una entidad. Falta el paso a producción.'],
    cmec: ['pendprod', 'Pendiente de producción. El caso llega al mecanismo al gestionar la alerta por barreras (en revisión).'],
    dir: ['testing', 'Directorio con lectura y escritura sobre las sedes de entidad, Personerías, Defensorías y Procuradurías dentro de Ministerio Público, y carga masiva en paralelo (14 y 17-dic), en testing.']
  },

  personas: [
    { id: 'af', nombre: 'Andrés Felipe Ascencio', foco: 'Registro, Alerta inminente y Familiares',
      lineas: 'Registro y Reporte (S1 a S4) y Registro de Familiares de Feminicidio. Sin tareas asignadas en Jira para diciembre; el mockup de familiares se revisa con SALVIA.',
      hecho: 'El mockup de familiares queda aprobado y el módulo construido la semana del 28-dic.' },
    { id: 'br', nombre: 'Brayan Marbello', foco: 'Registro V3, reportes, QA y documentación',
      lineas: 'Registro V3 (ajustes de SALVIA y correcciones del 20 y 21-dic), formulario de reporte, botón único de seguimiento, 3x3 en reportes, réplica de errores, QA y manuales de usuario.',
      hecho: 'El equipo SALVIA valida el Registro y los manuales quedan entregados.',
      nota: 'Es la persona más cargada del plan: prueba, prioriza y documenta mientras construye los ajustes AJU-1 a AJU-3.' },
    { id: 'jn', nombre: 'Juan Nicolás Buitrago', foco: 'Alerta inminente, Medidas, Barreras y plazos de seguimiento',
      lineas: 'Alerta inminente rediseñada, Medidas de Emergencia (AJU-3 a AJU-9 y rol Operador territorio), enlace territorial en barreras y timeline, plazos y reasignación de seguimientos.',
      hecho: 'La alerta se registra con supervisor, agente activador y criterios con observación; la medida queda agrupada por remisión y el enlace gestiona la barrera sin pasos de más.',
      nota: 'La asignación automática con los agentes nuevos es su tarea más urgente.' },
    { id: 'bm', nombre: 'Brandon Martín', foco: 'Notificaciones, Entidades y Psicosocial',
      lineas: 'Oficios y notificaciones, Directorio de entidades y formulario psicosocial.',
      hecho: 'Los oficios cierran su ciclo con URL de respuesta y el mockup psicosocial queda aprobado.',
      nota: 'Sus tareas de oficios figuran «por hacer» en Jira aunque ya hay commits del 14-dic.' },
    { id: 'sr', nombre: 'Santiago Ramos', foco: 'Formulario de seguimiento V4, Lista de casos y descargas',
      lineas: 'Formulario de seguimiento V4 (prototipo aprobado e implementación del 16-dic), barreras y entidades del seguimiento, Lista de casos, importador de decisiones y pantalla de descargas.',
      hecho: 'SALVIA prueba y aprueba el V4 y la pantalla de descargas V1 se entrega el 23 o 24-dic.' },
    { id: 'ca', nombre: 'Camilo Arias', foco: 'Despliegue y servidores',
      lineas: 'Responsable de H09 en el tablero. Sin tareas asignadas en Jira para diciembre; confirmar su participación en la migración al servidor del Ministerio.',
      hecho: 'La copia de la base de datos y los componentes quedan montados en el servidor del Ministerio.' },
    { id: 'ap', nombre: 'Andrés Posada', foco: 'Dirección y empalme',
      lineas: 'Dirección del proyecto, carta de saldo y plan de cierre, reportes de horas, comunicación con la supervisión y empalme. El contrato termina el 31-dic-2026.',
      hecho: 'Los productos, el código fuente y los soportes DNDA quedan entregados, y el empalme deja a quien continúa con la información necesaria.' }
  ],

  // id, quién, texto, semana inicial, semana final, estado, pantallas, historias, jira, nota, etiquetas
  tareas: [
    // Entrega del 16-dic
    ['sr-v4', ['sr'], 'Formulario de seguimiento V4 implementado según el prototipo aprobado, con barreras, entidades, valoración del riesgo y conclusión', 6, 9, 'revision', ['mseg'], ['A'], 'PSWYA-871 a 878', 'Commits del 11 al 17-dic, el principal a37a317 (16-dic). SALVIA aún no lo prueba ni lo aprueba (correo del 21-dic).', []],
    ['jn-plazos', ['jn', 'sr'], 'Plazos de seguimiento: hasta las 12:00 del siguiente día hábil, estado «No se completó», marcador de seguimiento en proceso, orden y reasignación', 6, 9, 'revision', ['mseg', 'area'], ['A'], '', 'Commits del 10 y 14-dic; nuevo cronograma por nivel de riesgo (bc41b5b, 21-dic).', []],
    ['jn-asignacion', ['jn'], 'Asignación automática con los agentes nuevos y opción para que el administrador asigne el rol de operador de seguimiento', 9, 9, 'curso', ['caso', 'mseg'], ['A'], '', 'Urgente para SALVIA: hoy la asignación solo reconoce a cuatro agentes antiguos y los casos se asignan a mano. Revisar si el commit e9f2891 (rama fix-asignacion) es la base.', []],
    ['br-botones', ['br'], 'AJU-1 y AJU-2 del seguimiento: un solo botón «+ Nuevo seguimiento» y seguimiento informativo, sin la opción «no requiere reasignar un agente»', 9, 9, 'curso', ['mseg', 'caso'], ['A'], '', 'Mockups aprobados por SALVIA el 22-dic con el ajuste de eliminar la opción «no requiere reasignar un agente».', []],
    ['br-3x3', ['br'], 'AJU-3: «Intento fallido» en reportes con víctima, contacto de emergencia o institución, y opción de corregir el registro', 9, 9, 'porhacer', ['rec', 'mis'], ['A'], '', 'Mockup aprobado por SALVIA el 22-dic con dos cambios: las opciones de contacto y la corrección de un intento mal registrado.', []],
    ['br-reporte', ['br', 'jn'], 'Formulario de reporte con la terminología del Excel de SALVIA, columna y filtro de origen del reporte y cierre por reporte de prueba', 8, 9, 'revision', ['rep', 'mis'], ['A'], '', 'Commits dbdc2c5, 9868760 y 5a4e56c (14 y 16-dic). Sus tareas siguen «por hacer» en Jira.', []],
    ['bm-notif', ['bm'], 'Notificaciones y oficios: historial, filtros y fechas, entidad destinataria visible, ruta del documento y fechas futuras en la respuesta', 7, 9, 'revision', ['not'], ['A'], '', 'Commit d40efdc (14-dic). Sus tareas siguen «por hacer» en Jira.', []],
    ['bm-notif-pend', ['bm'], 'Oficios: URL de respuesta de la entidad con validación y devolver un oficio con varias razones', 9, 9, 'porhacer', ['not'], ['A'], '', 'Sin commit a 21-dic.', []],
    ['jn-equipo', ['jn'], 'Equipo técnico: remitir a mesa técnica solo para el Supervisor y justificación en la solicitud de mesa técnica', 7, 9, 'curso', ['met', 'mbar'], ['A', 'B'], '', 'La restricción al Supervisor está en testing (411a071, 10-dic); la justificación no tiene commit.', []],
    ['jn-enlace', ['jn'], 'Enlace territorial y mecanismo: gestión del enlace en la barrera, «Activar enlace» con enlace del departamento y gestión completa en el timeline (AJU-10)', 8, 9, 'revision', ['mbar', 'cmec'], ['A'], '', 'Commits 49ebe24, 9608f02 y d925cdf (14 a 21-dic).', []],
    ['bm-directorio', ['bm'], 'Directorio de entidades: sedes de entidad, Ministerio Público y carga masiva en paralelo', 8, 9, 'curso', ['dir', 'cent'], ['A'], '', 'Commits ae3738f, cd8d26e y e446144 (14 y 17-dic).', []],
    // Entrega del 18-dic
    ['jn-medidas', ['jn'], 'Medidas de Emergencia: medidas agrupadas por remisión con historial, edad del núcleo familiar, remisión descartada visible y rol Operador territorio', 8, 9, 'revision', ['met', 'msup', 'mag', 'mcon', 'cruz', 'ment'], ['B'], '', 'Commits 4164110 (18-dic) y 4d7c9c7 (19-dic). Falta renombrar «Cruz Roja» como «operador».', []],
    // Entrega del 22-dic
    ['jn-alerta', ['jn'], 'Alerta inminente rediseñada: registro en la tabla urgent_alert, supervisor y agente activador, criterios con observación, alertas en el detalle del caso y columna y filtro en la Lista de casos', 8, 9, 'revision', ['ai', 'hist', 'ges', 'act'], ['B'], '', 'Commit e0cc797 (21-dic), en testing. Sus tareas siguen «por hacer» en Jira.', ['alerta']],
    ['br-qa-alerta', ['br'], 'QA de la funcionalidad de alerta inminente', 9, 9, 'curso', ['ai', 'hist'], ['B'], '', '', ['qa', 'alerta']],
    ['br-registro', ['br'], 'Registro V3: ajustes pedidos por SALVIA (listas desplegables, Sí/No, municipios, tamizaje, rediseño visual)', 6, 8, 'hecho', ['ing', 'tz', 'gs'], ['A'], '', 'Terminados entre el 7 y el 14-dic; commits del 10 al 17-dic.', []],
    ['br-registro-fix', ['br'], 'Registro V3: correcciones de uso del 20 y 21-dic y calendario de seguimientos al finalizar el registro', 9, 9, 'hecho', ['ing'], ['A'], '', 'En testing, sin tarea en Jira.', []],
    ['br-registro-val', ['br'], 'Validar con el equipo SALVIA el formulario de Registro y la remisión a equipos', 9, 9, 'porhacer', ['ing', 'gs'], ['A'], '', 'Condición para dar por entregado el Registro del 22-dic.', []],
    ['bm-psico', ['bm'], 'Atención psicosocial y comportamiento de sus barreras: mockup del formulario definitivo para revisión de SALVIA', 8, 9, 'cliente', ['mps'], ['B'], '', 'Prototipo ajustado el 14 y 17-dic. Con la aprobación de SALVIA pasa a desarrollo.', []],
    ['sr-descargas', ['sr'], 'Pantalla de descargas V1: entrega comprometida el miércoles 23-dic por la tarde o, a más tardar, el jueves 24-dic antes del mediodía', 9, 9, 'porhacer', ['caso'], ['A'], '', 'Sin commit a 21-dic. No se alcanzó para el 22-dic.', []],
    // Entrega del 28-dic
    ['af-familiares', ['af'], 'Registro de Familiares de Feminicidio: mockup para revisión y módulo construido la semana del 28-dic', 9, 9, 'plan', ['bus', 'ing'], ['C'], '', 'Mockup listo; sin tareas en Jira.', []],
    ['ap-interop', ['ap'], 'Interoperabilidad con SIVIGE: reunión para definir el alcance y lo que se espera de la entrega', 9, 9, 'sintarea', [], ['C'], '', 'Sin tareas en Jira ni código a 21-dic. Entrega comprometida el 28-dic.', []],
    // Despliegue y migración
    ['ap-crono', ['ap', 'ca'], 'Validar con SALVIA el cronograma de entregas para pruebas y, con él, la fecha de despliegue a producción', 9, 9, 'confirmar', ['caso', 'mseg'], ['A', 'B', 'C'], '', 'Correo del 21-dic: no se pasa a producción solo Lista de casos; hay 304 commits pendientes y 48 tocan datos y migraciones.', ['despliegue']],
    ['ca-servidor', ['ca', 'br'], 'Primera sesión de configuración del servidor del Ministerio: servicio de la aplicación, rama produccion_miel, ejecutor de GitHub Actions, Git y Go', 9, 9, 'curso', [], [], '', 'Realizada el 22-dic de 10:00 a 13:00. El flujo registró un error de PowerShell con código de salida 1; falta diagnosticarlo.', ['despliegue']],
    ['ca-copia', ['ca'], 'Copia de la base de datos y de los componentes front y back desde la versión de producción en AWS (10-sep): cómo obtenerla y si requiere pausar el servicio', 9, 9, 'confirmar', [], [], '', 'Diana valida y envía los accesos al servidor del Ministerio; el equipo de desarrollo confirma la forma de obtener la copia.', ['despliegue']],
    ['ca-ramas', ['ca', 'ap'], 'Resolver los 10 commits que solo están en ramas laterales (desingSebas, app-salvia y fix-asignacion): integrar o descartar', 9, 9, 'porhacer', [], [], '', 'Antes del 31-dic, para no perderlos ni entregarlos sin revisar.', ['despliegue']],
    // QA y documentación
    ['br-bitacora', ['br'], 'Bitácora con las evidencias de las filas solucionadas', 9, 9, 'curso', [], [], 'PSWYA-1077', '', ['qa']],
    ['br-replicar', ['br'], 'Réplica de errores: fallo de registro en producción, alerta por barreras, decisión del comité y oficio de cierre', 6, 9, 'revision', ['ing', 'mbar', 'not'], ['A'], '', '', ['qa']],
    ['br-qa-pend', ['br'], 'QA de medidas de emergencia, creación de entidades y usuarios, y reporte y registro nuevos', 5, 9, 'revision', ['met', 'dir', 'rep', 'ing'], ['A', 'B'], 'PSWYA-805, 910 y 911', 'Siguen en revisión desde noviembre.', ['qa']],
    ['br-manuales', ['br', 'ap'], 'Manuales de usuario de los módulos: nueve manuales actualizados al 18-dic con los commits de diciembre', 8, 9, 'curso', ['mseg', 'ing', 'met'], [], 'PSWYA-893', 'Actualización entregada el 18-dic; la tarea sigue en curso en Jira.', ['doc']],
    ['ap-capacitacion', ['ap', 'br'], 'Material de capacitación: manuales de usuario, manuales técnicos y videos explicativos', 9, 9, 'plan', [], ['A', 'B', 'C'], '', 'Se valida con la supervisión en el acta de recibo del 31-dic.', ['doc']],
    ['ap-h11', ['ap'], 'Documentación para la DNDA, publicación final en Google Play y entrega del código fuente con transferencia de conocimiento (H11)', 9, 9, 'plan', [], [], '', 'Incluye el empalme con quienes continúan después del 31-dic.', ['doc']],
    ['ap-empalme', ['ap'], 'Empalme: selección de los documentos clave y presentación ejecutiva para quienes continúan la entrega', 9, 9, 'curso', [], [], '', 'El contrato de gerencia termina el 31-dic y no habrá más accesos.', ['doc']],
    ['ap-carta', ['ap'], 'Respuesta de la supervisión a la carta de saldo del 15-dic (horas de noviembre y diciembre, Bolsa 2 y validación de las correcciones)', 9, 9, 'cliente', [], [], '', 'Sin respuesta registrada.', []]
  ],

  // Recorrido de cada historia: [pantalla o null, paso]
  historias: [
    { id: 'A', titulo: 'Daniela', sub: 'Reporte de un familiar',
      pasos: [['rep', 'Consuelo reporta en la web'], ['mis', 'La Gestoría asigna el reporte'], ['rec', 'Recontacto 3x3'], ['ing', 'Registro'], ['tz', 'Tamizaje «pareja»'], ['gs', 'Rutas y Barreras'], ['caso', 'Caso en Seguimiento'], ['mseg', 'Seguimiento'], ['mps', 'Psicosocial'], ['not', 'Oficio a la Comisaría'], ['cent', 'La Comisaría responde'], ['mbar', 'Enlace territorial'], ['cmec', 'Mecanismo Articulador'], ['mseg', 'El agente cierra la barrera']],
      hoy: 'Reporte, Registro V3, Seguimiento V4, Notificaciones, Barreras con enlace territorial y Directorio están en testing con los cambios hasta el 21-dic. Producción sigue en la versión del 10-sep. El recontacto 3x3 de reportes espera su ajuste aprobado el 22-dic.',
      falta: 'Que SALVIA pruebe y apruebe el Seguimiento V4 y los reportes; validar el Registro con el equipo SALVIA; completar los oficios; construir los ajustes AJU-1 a AJU-3; y definir la fecha de despliegue a producción.',
      aceptacion: 'S9' },
    { id: 'B', titulo: 'Alejo', sub: 'Riesgo extremo, LGBTIQ+ no pareja',
      pasos: [['rep', 'Autorreporte'], ['tz', 'Tamizaje «LGBTIQ+ no pareja»'], ['ai', 'Alerta inminente'], ['ges', 'La Gestora valida'], ['act', 'Activación de rutas'], ['mps', 'Psicosocial urgente'], ['met', 'Remisión priorizada y revisión técnica'], ['msup', 'Asignación'], ['mag', 'Caracterización'], ['mcon', 'Supervisión del Convenio'], ['cruz', 'Entrega de la medida']],
      hoy: 'La Alerta inminente rediseñada (acta 092) está en testing desde el 21-dic. Medidas de Emergencia tiene los ajustes AJU-3 a AJU-9 y el rol Operador territorio en testing. El formulario psicosocial definitivo está en mockup.',
      falta: 'QA de la alerta inminente y revisión de SALVIA; aprobación del mockup psicosocial; probar la aprobación del Convenio con una remisión real; renombrar «Cruz Roja» como «operador».',
      aceptacion: 'S9' },
    { id: 'C', titulo: 'Familia de Marisol', sub: 'Familiares de feminicidio',
      pasos: [['bus', 'Búsqueda por cédula'], [null, 'Registro de familiares anclado a la víctima'], [null, 'Registro Nacional de Huérfanos'], ['met', 'Remisión a Medidas'], ['mag', 'Atención de Medidas'], [null, 'Estabilización']],
      hoy: 'El registro de familiares está en mockup y se construye la semana del 28-dic. Estabilización sigue por diseñar. Interoperabilidad con SIVIGE sin alcance definido.',
      falta: 'Revisión del mockup de familiares por SALVIA y su construcción; reunión para definir la interoperabilidad con SIVIGE; Estabilización diseñada.',
      aceptacion: 'S9' }
  ],

  traspasos: [
    ['Puerta de entrada → Registro', 'El reporte validado arrastra sus datos al formulario sin volver a preguntarlos.', ['rec', 'bus', 'ing'], ['A']],
    ['Registro → Seguimiento y Equipos especializados', 'Rutas y Barreras desde el mismo formulario; remisión priorizada a Medidas. Al finalizar el registro se genera el calendario de seguimientos.', ['gs', 'caso', 'met'], ['A', 'B']],
    ['Seguimiento → Territorio', 'Barrera, alerta por barrera, enlace, Mecanismo Articulador y compromisos registrados.', ['mseg', 'mbar', 'cmec'], ['A']],
    ['Equipos especializados → Territorio', 'Medida aprobada, Supervisión del Convenio, operador territorio y entrega en territorio.', ['msup', 'mcon', 'ment', 'cruz'], ['B', 'C']],
    ['Cualquier franja → Alerta inminente', 'El profesional registra la alerta con supervisor y agente activador, y el caso queda con historial y marca en la Lista de casos; la alerta ya no crea remisiones por sí sola.', ['ai', 'ges', 'act', 'hist'], ['B']]
  ],

  // semana, qué se necesita, quién, historias, estado (resuelta, parcial, abierta, programada), vence, pantallas, nota
  cliente: [
    ['S9', 'Aprobación de los ajustes AJU-1, AJU-2 y AJU-3 (botón único, seguimiento informativo e intento fallido del 3x3)', 'Santiago Moreno Gentil (SALVIA)', ['A'], 'resuelta', '2026-12-22', ['mseg', 'rec'], 'Aprobados el 22-dic con cambios: sin la opción «no requiere reasignar un agente», opciones víctima, contacto de emergencia e institución, y corrección de intentos mal registrados. Los demás ajustes quedan aprobados.'],
    ['S9', 'Revisión y aprobación del mockup de Atención psicosocial y del comportamiento de sus barreras', 'Equipo SALVIA', ['B'], 'abierta', '2026-12-24', ['mps'], 'Con la aprobación pasa a desarrollo. Fecha propuesta por Kreivo.'],
    ['S9', 'Revisión del mockup de Registro de Familiares', 'Equipo SALVIA', ['C'], 'abierta', '2026-12-24', ['bus', 'ing'], 'El módulo se construye la semana del 28-dic. Fecha propuesta por Kreivo.'],
    ['S9', 'Reunión para definir el alcance de la interoperabilidad con SIVIGE', 'Kreivo y SALVIA', ['C'], 'abierta', '2026-12-23', [], 'Fecha propuesta por Kreivo; la entrega está comprometida para el 28-dic.'],
    ['S9', 'Validar el cronograma de entregas para pruebas, base de la fecha de despliegue a producción', 'SALVIA y oficina de desarrollo', ['A', 'B', 'C'], 'parcial', '2026-12-21', ['caso', 'mseg'], 'Correo del 21-dic: no se despliega solo Lista de casos; la sesión del 21-dic debía validar el cronograma. Fecha de producción por definir.'],
    ['S9', 'Accesos al servidor del Ministerio: Diana Hernández los valida y los envía', 'Diana Hernández (SALVIA)', [], 'abierta', '2026-12-24', [], 'La configuración del servidor inició el 22-dic. Fecha propuesta por Kreivo.'],
    ['S9', 'Prueba y aprobación del formulario de seguimiento V4 y de los reportes por el equipo SALVIA', 'Equipo SALVIA (cerca de 40 personas)', ['A'], 'abierta', '2026-12-24', ['mseg', 'rep', 'mis'], 'Sin esa aprobación no se mezcla con Lista de casos en producción. Fecha propuesta por Kreivo.'],
    ['S9', 'Revisión de la alerta inminente rediseñada y de los criterios de la entrega del 22-dic', 'Equipo SALVIA', ['B'], 'abierta', '2026-12-24', ['ai', 'hist'], 'Desarrollada en testing el 21-dic. Fecha propuesta por Kreivo.'],
    ['S9', 'Respuesta de la supervisión a la carta de saldo del 15-dic', 'Supervisión', [], 'abierta', '2026-12-23', [], 'Fecha propuesta por Kreivo.'],
    ['S9', 'Acta de recibo a satisfacción y validación de manuales', 'Supervisión', ['A', 'B', 'C'], 'programada', '2026-12-31', [], '']
  ],

  novedades: [
    ['Entregado en testing', 'ok', 'Desde el 10-dic: Seguimiento V4 según el prototipo aprobado (16-dic), notificaciones con historial y filtros (14-dic), directorio con carga masiva, enlace territorial en barreras (hasta el 21-dic), Medidas con los ajustes AJU-3 a AJU-9 y el rol Operador territorio (18 y 19-dic), Registro V3 con los ajustes de SALVIA y Alerta inminente rediseñada (21-dic).'],
    ['Decisión de SALVIA del 21-dic', 'warn', 'No se pasan a producción solo los commits de Lista de casos. Producción en AWS sigue en la versión del 10-sep. Motivos: los commits dependen unos de otros (57 de 96 archivos principales se comparten con otros módulos), 48 de los 304 pendientes tocan datos y migraciones, la combinación no se probó aislada, una falla sería difícil de revertir y el V4 y los reportes aún no están aprobados por cerca de 40 personas. Mientras tanto SALVIA asigna los casos a mano.'],
    ['Migración al servidor del Ministerio', 'build', 'El 22-dic, de 10:00 a 13:00, se hizo la primera sesión de configuración: servicio de la aplicación, rama produccion_miel, ejecutor de GitHub Actions, Git y Go. El flujo registró un error con código de salida 1. Siguen los accesos de Diana y la copia de la base de datos desde AWS (versión del 10-sep).'],
    ['Respuesta de SALVIA a los ajustes', 'ok', 'El 22-dic aprobaron AJU-1 (botón único «+ Nuevo seguimiento»), AJU-2 (seguimiento informativo, sin «no requiere reasignar un agente») y AJU-3 (intento fallido con víctima, contacto de emergencia o institución, con corrección del registro). Los demás ajustes quedan aprobados.'],
    ['Compromisos de entrega', 'ok', '16 y 18-dic: desarrollo realizado y en testing. 22-dic: Alerta inminente y Registro avanzados; Atención psicosocial y sus barreras como mockup. Descargas: miércoles 23 por la tarde o jueves 24 antes del mediodía. 28-dic: Familiares (mockup listo) e Interoperabilidad con SIVIGE por definir.'],
    ['Sin tarea o sin estado actualizado en Jira', 'risk', 'Interoperabilidad con SIVIGE, las correcciones del Registro del 20 y 21-dic y los familiares no tienen tarea. Varias tareas con commit siguen «por hacer» en Jira (oficios, reporte, medidas y alerta inminente).'],
    ['Producción congelada desde septiembre', 'risk', 'El último PR a main es el #110 del 10-sep. La rama testing es igual a develop desde el PR #158 (21-dic, 17:04). Hay 10 commits que solo están en ramas laterales.'],
    ['Horas', 'warn', 'La carta de saldo del 15-dic fija 361,9 h pendientes (68,1 h en la Bolsa 1). La estimación del 1 al 21-dic, calculada desde Jira y commits, suma unas 351 h (253 de tareas, 58 de commits sin tarea y 40 de gerencia). Es una estimación, no horas reportadas; el saldo exacto se confirma con las horas que Kreivo registre.'],
    ['Empalme', 'warn', 'El contrato de gerencia termina el 31-dic y no habrá más accesos. Se está seleccionando la documentación clave y se prepara una presentación ejecutiva para quienes continúan.']
  ],

  horas: { restantes: 361.9, b1: 68.1, b2: 293.8, porSemana: 85, corte: '15-dic', octubre: 584.5, reprocesosOct: 215 },

  hitos: {
    M1: 'Seguimiento V4, notificaciones, directorio y enlace territorial en testing; faltan la prueba y la aprobación de SALVIA y el paso a producción',
    M2: 'Registro V3 en testing con los ajustes de SALVIA; falta validarlo con el equipo SALVIA; Alerta inminente rediseñada en testing',
    M4: 'Preguntas OSIGD dentro de Registro V3; falta su paso a producción',
    M5: 'Formulario ASP dentro del registro; tratamiento del módulo integral sin decisión',
    M3: 'Medidas con los ajustes AJU-3 a AJU-9 y el rol Operador territorio en testing; psicosocial y familiares en mockup',
    APP: 'Google Play con directorio, sincronización, Línea 155 y botón de alerta. Faltan manual, video y QA; App Store sin decisión',
    H06: 'Casos migrados con formularios vacíos (SEG-01, SEG-02)',
    H07: 'Póliza actualizada (anexo del 6-nov); faltan las actas de aceptación del cierre',
    H08: 'Sin UAT formal; el V4 y los reportes esperan la aprobación del equipo SALVIA',
    H09: 'Despliegue a producción sin fecha: SALVIA debe validar el cronograma de pruebas; configuración del servidor del Ministerio iniciada el 22-dic',
    H10: 'Nueve manuales de usuario actualizados al 18-dic; videos y manuales técnicos en preparación',
    H11: 'DNDA, publicación final en tiendas, entrega del código fuente y empalme antes del 31-dic'
  },

  brechas: [
    ['Producción en AWS sin actualizar desde el 10-sep', '304 commits pendientes; 48 tocan datos y migraciones; el despliegue parcial de Lista de casos se descartó el 21-dic', 'Validar el cronograma de pruebas con SALVIA y fijar la fecha de despliegue completo; montar la copia en el servidor del Ministerio', ['caso', 'mseg']],
    ['Asignación automática con los agentes nuevos y rol de operador de seguimiento', 'SALVIA asigna a mano; la asignación solo reconoce a cuatro agentes antiguos', 'Construirla y definir si el commit e9f2891 (rama fix-asignacion) es la base', ['caso', 'mseg']],
    ['Formulario de seguimiento V4 y reportes sin aprobación', 'Implementado en testing; cerca de 40 personas lo usarán', 'Que SALVIA lo pruebe y apruebe; construir AJU-1, AJU-2 y AJU-3', ['mseg', 'rec', 'rep']],
    ['Alerta inminente rediseñada', 'En testing desde el 21-dic', 'QA, revisión de SALVIA y confirmar si se mantiene una bandeja aparte', ['ai', 'ges', 'act', 'hist']],
    ['Atención psicosocial y sus barreras', 'Mockup para revisión', 'Aprobación de SALVIA y desarrollo posterior', ['mps']],
    ['Descargas', 'Pantalla V1 sin construir; comprometida para el 23 o 24-dic', 'Construirla y probar las descargas por fechas', ['caso']],
    ['Familiares de feminicidio', 'Mockup listo, sin tareas en Jira', 'Aprobación del mockup y construcción la semana del 28-dic', ['bus', 'ing']],
    ['Interoperabilidad con SIVIGE', 'Sin tareas ni código', 'Reunión para definir el alcance y lo que se espera', []]
  ],

  riesgos: [
    ['Producción congelada y despliegue sin fecha', 'main en el PR #110 del 10-sep; 304 commits pendientes, 48 con migraciones', 'Cronograma de pruebas validado, copia en el servidor del Ministerio y despliegue completo, no parcial'],
    ['Aprobación pendiente de SALVIA', 'El V4, los reportes y los mockups de psicosocial y familiares esperan respuesta', 'Cinco días hábiles por decisión; sin respuesta se implementa la opción más simple y queda en acta'],
    ['Migración al servidor del Ministerio', 'Accesos por validar, copia de la base sin definir y un error de flujo (código 1) en la primera sesión', 'Diagnosticar el error, confirmar si requiere pausar el servicio y repetir la sesión'],
    ['Fin del contrato de gerencia el 31-dic', 'Sin accesos después de esa fecha; documentación dispersa', 'Empalme con presentación ejecutiva, inventario de repositorios, ramas, Jira y servidores, y entrega del código fuente'],
    ['Trabajo en ramas laterales', '10 commits solo en desingSebas, app-salvia y fix-asignacion', 'Integrarlos o descartarlos antes del 31-dic'],
    ['Trazabilidad entre Jira y commits', 'Varias tareas con commit siguen «por hacer» y hay trabajo sin tarea', 'Actualizar los estados en Jira y pedir la clave PSWYA en cada mensaje de commit'],
    ['Entregas del 22-dic incompletas', 'Descargas no alcanzada; psicosocial en mockup', 'Descargas el 23 o 24-dic; mockup para revisión'],
    ['Credenciales en documentos de trabajo', 'El archivo de la sesión de configuración del 22-dic trae un token de registro del ejecutor de GitHub en texto plano', 'No compartir ese archivo, regenerar el token si sigue vigente y usar un gestor de secretos'],
    ['Saldo de horas', 'La estimación del 1 al 21-dic (cerca de 351 h) se acerca al saldo de 361,9 h', 'Confirmar con las horas reportadas y acordar con la supervisión el tratamiento de lo que exceda'],
    ['Datos personales en pruebas', 'Consultar reportes y Primer contacto traían datos personales en la página (noviembre)', 'Pedir datos ficticios en el servidor de pruebas; ninguna captura se publica sin reemplazar los datos de las personas']
  ]
};
