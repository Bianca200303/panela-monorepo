// Listas de los controles de Norandino (áreas, puntos, ítems y opciones de
// desplegables), definidas en código. Antes vivían en la tabla
// form_configurations de la BD, que se dejó de usar: cada cooperativa tiene
// su propia app, así que sus listas viven aquí.
//
// Se conserva la forma de antes (por clave, lista de "campos" con options)
// porque las funciones load*() de @panela/core/lib/formConfig la leen así.

export const LISTAS = {
  // Control de calidad del ENVASADO (producto terminado, por lote de planta)
  // -- distinto del step "calidad" de arriba (materia prima en recepción).
  // Color reutiliza la misma lista que recepción a pedido del usuario;
  // sabor/textura son nuevos, sin catálogo previo en el sistema -- textura
  // reusa el mismo vocabulario que "appearance" (suelta/seca/cerosa), que ya
  // se usa en todo el sistema para describir la panela.
  calidad_envasado: [
    { key: 'color', label: 'Color', type: 'select', required: true, options: ['amarillo claro', 'amarillo oscuro', 'verde', 'marron claro', 'marron oscuro'], order: 1 },
    { key: 'sabor', label: 'Sabor', type: 'select', required: true, options: ['dulce', 'dulce intenso', 'caramelizado', 'acido', 'amargo', 'neutro'], order: 2 },
    { key: 'textura', label: 'Textura', type: 'select', required: true, options: ['suelta', 'seca', 'cerosa'], order: 3 },
  ],
  // Áreas del Control de Salud e Higiene del Personal (SIG-GIA-RG-005) --
  // solo las que aparecen en el formato físico de referencia. Configurable
  // por si hace falta sumar otra área a futuro sin tocar código.
  higiene_personal: [
    { key: 'area', label: 'Área', type: 'select', required: true, options: ['Envasado', 'Tamizado'], order: 1 },
  ],
  // Áreas físicas del Control del Programa de Limpieza y Sanitización de
  // Ambientes (SIG-GIA-RG-002) -- son ambientes/salas de la planta, no
  // pasos de proceso (por eso "Envasado" aquí es un lugar físico, distinto
  // del "Envasado" de higiene_personal que es una etapa de proceso).
  limpieza_ambientes: [
    { key: 'area', label: 'Área', type: 'select', required: true, options: [
      'Aduana Sanitaria', 'Oficina Administrativa', 'Almacenes', 'Operaciones', 'Envasado',
      'Laboratorio', 'Productos Químicos - Herramientas y Vestuarios', 'Servicios Higiénicos', 'Pasadizos',
    ], order: 1 },
  ],
  // Puntos de control del Control de Cloro Residual (SIG-GIA-RG-001) -- el
  // punto (texto libre) es a la vez el código que se guarda y la etiqueta
  // que se muestra, mismo criterio que "area" arriba -- no hay un id corto
  // aparte que pueda desincronizarse del texto visible.
  cloro_residual_puntos: [
    { key: 'punto', label: 'Punto de control', type: 'select', required: true, options: [
      'Punto 1: Aduana Sanitaria', 'Punto 2: Laboratorio', 'Punto 3: Área de Envasado',
    ], order: 1 },
  ],
  // Áreas e ítems de la Verificación del Programa de Limpieza y
  // Sanitización (SIG-GIA-RG-009) -- a diferencia de "area" arriba (solo
  // nombres), acá cada opción es { area, items: [{code, label}] } porque el
  // ítem necesita un código estable (se guarda como dato) separado de su
  // etiqueta visible.
  verificacion_limpieza_areas: [
    { key: 'areas', label: 'Áreas', type: 'grouped-list', required: true, options: [
      { area: 'Aduana Sanitaria', items: [
        { code: 'paredes_techo', label: 'Paredes, techo' },
        { code: 'puertas', label: 'Puertas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'lavatorios', label: 'Lavatorios' },
        { code: 'dispensadores', label: 'Dispensadores' },
        { code: 'dispensadores_indumentaria', label: 'Dispensadores indumentaria' },
        { code: 'lockers', label: "Locker's" },
        { code: 'personal', label: 'Personal *' },
        { code: 'presencia_plagas', label: 'Presencia o signos de plagas' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
      ] },
      { area: 'Oficina', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes_techo', label: 'Paredes, techo' },
        { code: 'puerta', label: 'Puerta' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'mobiliarios', label: 'Mobiliarios' },
      ] },
      { area: 'Encajado y Paletizado', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes', label: 'Paredes' },
        { code: 'puertas_ventanas', label: 'Puertas y ventanas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'balanzas', label: 'Balanzas' },
        { code: 'selladoras', label: 'Selladoras' },
        { code: 'mesas_sillas', label: 'Mesas y sillas' },
        { code: 'cucharones', label: 'Cucharones' },
        { code: 'recipientes', label: 'Recipientes' },
        { code: 'personal', label: 'Personal *' },
        { code: 'detector_metales', label: 'Detector de metales' },
        { code: 'envolvedor_pallets', label: 'Envolvedor de pallets' },
        { code: 'compresor', label: 'Compresor' },
        { code: 'transportador', label: 'Transportador' },
        { code: 'presencia_plagas', label: 'Presencia o signos de plagas' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
        { code: 'lavatorios', label: 'Lavatorios' },
        { code: 'dispensadores', label: 'Dispensadores' },
      ] },
      { area: 'Operaciones', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes', label: 'Paredes' },
        { code: 'puertas_ventanas', label: 'Puertas y ventanas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'balanzas_plataforma', label: 'Balanzas Plataforma' },
        { code: 'molino', label: 'Molino' },
        { code: 'homogenizador', label: 'Homogenizador' },
        { code: 'tamizadora', label: 'Tamizadora' },
        { code: 'cucharones', label: 'Cucharones' },
        { code: 'palanas', label: 'Palanas' },
        { code: 'recipientes', label: 'Recipientes' },
        { code: 'personal', label: 'Personal *' },
        { code: 'presencia_plagas', label: 'Presencia o signos de plagas' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
        { code: 'lavatorios', label: 'Lavatorios' },
      ] },
      { area: 'Laboratorio', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes', label: 'Paredes' },
        { code: 'puertas_ventanas', label: 'Puertas y ventanas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'determinador_humedad', label: 'Determinador de Humedad' },
        { code: 'mesas_sillas', label: 'Mesas y sillas' },
        { code: 'personal', label: 'Personal *' },
        { code: 'presencia_plagas', label: 'Presencia o signos de plagas' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
        { code: 'lavatorio', label: 'Lavatorio' },
        { code: 'dispensadores', label: 'Dispensadores' },
      ] },
      { area: 'Almacenes: Producto Terminado, Materia Prima, Insumos', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes', label: 'Paredes' },
        { code: 'puertas_ventanas', label: 'Puertas y ventanas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'balanza_plataforma', label: 'Balanza plataforma' },
        { code: 'personal', label: 'Personal *' },
        { code: 'presencia_plagas', label: 'Presencia o signos de plagas' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
      ] },
      { area: 'Productos Químicos - Herramientas - Caseta Eléctrica y Vestuarios', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes', label: 'Paredes' },
        { code: 'puertas_ventanas', label: 'Puertas y ventanas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'lavatorio', label: 'Lavatorio' },
        { code: 'armario', label: 'Armario' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
        { code: 'rotulacion_orden_limpieza', label: 'Rotulación, Orden y limpieza' },
        { code: 'fichas_tecnicas', label: 'Se cuenta con fichas técnicas' },
      ] },
      { area: 'Servicios Higiénicos', items: [
        { code: 'techo', label: 'Techo' },
        { code: 'paredes', label: 'Paredes' },
        { code: 'puertas_ventanas', label: 'Puertas y ventanas' },
        { code: 'pisos', label: 'Pisos' },
        { code: 'sanitarios', label: 'Inodoro, urinario, lavatorio y ducha' },
        { code: 'disposicion_residuos', label: 'Disposición de residuos' },
      ] },
      { area: 'Otros', items: [
        { code: 'dispensadores', label: 'Dispensadores' },
        { code: 'extintores', label: 'Extintores' },
        { code: 'luces_emergencia', label: 'Luces de emergencia' },
        { code: 'lampara_atrapa_insectos', label: 'Lámpara atrapa insectos' },
        { code: 'luminarias', label: 'Luminarias' },
        { code: 'aires_acondicionados', label: 'Aires acondicionados' },
      ] },
      { area: 'Alrededores', items: [
        { code: 'plataforma', label: 'Plataforma' },
        { code: 'pasadizos', label: 'Pasadizos' },
        { code: 'sistema_agua', label: 'Sistema de agua' },
      ] },
      { area: 'Utensilios de Limpieza', items: [
        { code: 'cartilla_colores', label: 'Según cartilla de colores' },
        { code: 'limpios_ordenados', label: 'Limpios y ordenados' },
      ] },
    ], order: 1 },
  ],
  // Áreas y equipos del Control del Programa de Limpieza y Sanitización de
  // Equipos - Utensilios (SIG-GIA-RG-003) -- mismo criterio que
  // verificacion_limpieza_areas (item con código estable + etiqueta), más
  // "tracksProduct: false" para equipos de "Otros" que en el papel físico
  // real solo llevan check, sin producto (H/A/D). "Balanzas" aparece dos
  // veces en Envasado (dos balanzas distintas del área), por eso hay dos
  // códigos separados (`balanzas` y `balanzas_2`).
  limpieza_equipos_areas: [
    { key: 'areas', label: 'Áreas / Equipos', type: 'grouped-list', required: true, options: [
      { area: 'Aduana Sanitaria', items: [
        { code: 'lavatorios', label: 'Lavatorios' },
        { code: 'lockers', label: "Locker's" },
      ] },
      { area: 'Oficina', items: [
        { code: 'mobiliario', label: 'Mobiliario' },
      ] },
      { area: 'Almacenes', items: [
        { code: 'parihuelas', label: 'Parihuelas' },
        { code: 'transpaleta', label: 'Transpaleta' },
        { code: 'carretilla_manual', label: 'Carretilla manual' },
        { code: 'balanza_plataforma', label: 'Balanza plataforma' },
      ] },
      { area: 'Tamizado - Zona de Operaciones', items: [
        { code: 'molino', label: 'Molino' },
        { code: 'homogenizadora', label: 'Homogenizadora' },
        { code: 'tamizadora', label: 'Tamizadora' },
        { code: 'balanza_plataforma', label: 'Balanza plataforma' },
        { code: 'lavatorio', label: 'Lavatorio' },
        { code: 'palanas', label: 'Palanas' },
        { code: 'cucharones', label: 'Cucharones' },
        { code: 'baldes', label: 'Baldes' },
      ] },
      { area: 'Envasado', items: [
        { code: 'balanzas', label: 'Balanzas' },
        { code: 'cucharones', label: 'Cucharones' },
        { code: 'detector_metales', label: 'Detector de Metales' },
        { code: 'envolvedor_pallets', label: 'Envolvedor de pallets' },
        { code: 'recipientes', label: 'Recipientes' },
        { code: 'mesas', label: 'Mesas' },
        { code: 'selladoras', label: 'Selladoras' },
        { code: 'transportador_cajas', label: 'Transportador cajas' },
        { code: 'lavatorio', label: 'Lavatorio' },
        { code: 'balanzas_2', label: 'Balanzas' },
        { code: 'utensilios', label: 'Utensilios' },
      ] },
      { area: 'Vestuarios y SS.HH', items: [
        { code: 'inodoro', label: 'Inodoro' },
        { code: 'lavatorios', label: 'Lavatorios' },
        { code: 'duchas', label: 'Duchas' },
        { code: 'lockers', label: "Locker's" },
      ] },
      { area: 'Material Limpieza', items: [
        { code: 'implementos', label: 'Implementos' },
        { code: 'depositos_residuos', label: 'Depósitos (residuos)' },
      ] },
      { area: 'Otros', items: [
        { code: 'dispensadores_agua', label: 'Dispensadores de agua', tracksProduct: false },
        { code: 'extintores', label: 'Extintores', tracksProduct: false },
        { code: 'luces_emergencia', label: 'Luces de emergencia', tracksProduct: false },
        { code: 'lamparas_atrapa_insectos', label: 'Lámparas atrapa insectos', tracksProduct: false },
        { code: 'luminarias', label: 'Luminarias', tracksProduct: false },
        { code: 'aires_acondicionados', label: 'Aires acondicionados', tracksProduct: false },
      ] },
    ], order: 1 },
  ],
}
