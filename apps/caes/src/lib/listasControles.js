// Listas de los controles de CAES (áreas, puntos, ítems y opciones de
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
  // Inspección de Ambientes, Equipos y Personal (CAES): catálogo propio,
  // distinto del de Norandino (antes fila de CAES en form_configurations,
  // migración 20260913150000 / seed.sql).
  verificacion_limpieza_areas: [
    {
      "key": "areas",
      "label": "Áreas",
      "type": "grouped-list",
      "required": true,
      "order": 1,
      "options": [
        {
          "area": "Recepción",
          "items": [
            {
              "code": "paredes_techo",
              "label": "Paredes y Techo"
            },
            {
              "code": "pisos_ventanas",
              "label": "Pisos y ventanas"
            },
            {
              "code": "porton_puertas",
              "label": "Portón - puertas"
            },
            {
              "code": "parihuelas_tachos",
              "label": "Parihuelas y tachos de basura"
            },
            {
              "code": "personal",
              "label": "Personal *"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Almacén de Materia Prima",
          "items": [
            {
              "code": "paredes",
              "label": "Paredes"
            },
            {
              "code": "puertas_ventanas_mallas",
              "label": "Puertas, ventanas y mallas"
            },
            {
              "code": "pisos_techo",
              "label": "Pisos y techo"
            },
            {
              "code": "balanza_plataforma",
              "label": "Balanza plataforma"
            },
            {
              "code": "parihuelas",
              "label": "Parihuelas"
            },
            {
              "code": "personal",
              "label": "Personal *"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Tamizado, Homogenizado y Envasado",
          "items": [
            {
              "code": "paredes_pisos_canaletas",
              "label": "Paredes, pisos y canaletas"
            },
            {
              "code": "techo",
              "label": "Techo"
            },
            {
              "code": "zarandas_bunques",
              "label": "Zarandas y bunques"
            },
            {
              "code": "parihuelas",
              "label": "Parihuelas"
            },
            {
              "code": "utensilios",
              "label": "Utensilios"
            },
            {
              "code": "balanza_plataforma",
              "label": "Balanza plataforma"
            },
            {
              "code": "personal",
              "label": "Personal *"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Almacén de Producto Terminado",
          "items": [
            {
              "code": "paredes_pisos_techo",
              "label": "Paredes, pisos y techo"
            },
            {
              "code": "puertas_ventanas",
              "label": "Puertas y ventanas"
            },
            {
              "code": "parihuelas",
              "label": "Parihuelas"
            },
            {
              "code": "personal",
              "label": "Personal *"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Almacén de Materiales e Insumos",
          "items": [
            {
              "code": "paredes_pisos_techo",
              "label": "Paredes, pisos, techo"
            },
            {
              "code": "puertas_ventanas",
              "label": "Puertas y ventanas"
            },
            {
              "code": "parihuelas",
              "label": "Parihuelas"
            },
            {
              "code": "anaqueles_estantes",
              "label": "Anaqueles o estantes"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Laboratorio",
          "items": [
            {
              "code": "paredes_pisos_techo",
              "label": "Paredes, pisos, techo"
            },
            {
              "code": "puertas_ventanas",
              "label": "Puertas y ventanas"
            },
            {
              "code": "utensilios",
              "label": "Utensilios"
            },
            {
              "code": "material_vidrio",
              "label": "Material de vidrio"
            },
            {
              "code": "equipos",
              "label": "Equipos"
            },
            {
              "code": "estantes_mesas",
              "label": "Estantes y mesas"
            },
            {
              "code": "personal",
              "label": "Personal *"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Vestuarios",
          "items": [
            {
              "code": "paredes_pisos_techo",
              "label": "Paredes, pisos, techo"
            },
            {
              "code": "puertas_ventanas",
              "label": "Puertas y ventanas"
            },
            {
              "code": "armario_lockers",
              "label": "Armario/lockers"
            },
            {
              "code": "personal",
              "label": "Personal *"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Oficina",
          "items": [
            {
              "code": "paredes_pisos_techo",
              "label": "Paredes, pisos, techo"
            },
            {
              "code": "puertas_ventanas",
              "label": "Puertas y ventanas"
            },
            {
              "code": "estantes_escritorios_sillas",
              "label": "Estantes, escritorios, sillas, etc."
            },
            {
              "code": "equipos",
              "label": "Equipos"
            },
            {
              "code": "presencia_plagas",
              "label": "Presencia o signos de plagas"
            }
          ]
        },
        {
          "area": "Servicios Higiénicos",
          "items": [
            {
              "code": "paredes",
              "label": "Paredes"
            },
            {
              "code": "puertas_ventanas",
              "label": "Puertas y ventanas"
            },
            {
              "code": "pisos",
              "label": "Pisos"
            },
            {
              "code": "banos_lavatorios_duchas",
              "label": "Baños, lavatorios y duchas"
            }
          ]
        },
        {
          "area": "Utensilios de Limpieza",
          "items": [
            {
              "code": "cartilla_colores",
              "label": "Según cartilla colores"
            },
            {
              "code": "tachos_recipientes",
              "label": "Tachos y recipientes de basura"
            },
            {
              "code": "limpieza_orden",
              "label": "Limpieza y orden"
            }
          ]
        },
        {
          "area": "Reservorio",
          "items": [
            {
              "code": "tanque_1",
              "label": "Tanque N°01"
            },
            {
              "code": "tanque_2",
              "label": "Tanque N°02"
            },
            {
              "code": "tanque_3",
              "label": "Tanque N°03"
            }
          ]
        }
      ]
    }
  ],
  // Áreas e ítems del Control de Limpieza fusionado de CAES (SIG papel:
  // CAESP-PP-HYS-RE-HYS-001, ver COOPERATIVE.features.limpiezaUnificada) --
  // a diferencia de limpieza_ambientes/limpieza_equipos_areas, acá cada
  // ítem mezcla superficies físicas y equipos puntuales bajo la misma área,
  // y trae metadata de referencia (no capturada a diario): tipoLimpieza
  // (subconjunto de D=Diaria, G=General, P=Profunda) y producto (subconjunto
  // de C=Cloro, D=Detergente Industrial, A=Alcohol) -- se muestran en el
  // documento generado como referencia, la grilla diaria es un solo check
  // por ítem por día (sin producto por celda, a diferencia de Equipos de
  // Norandino).
  limpieza_general_areas: [
    { key: 'areas', label: 'Áreas / Ítems', type: 'grouped-list', required: true, options: [
      { area: 'Recepción', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G', 'P'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas', label: 'Puertas, ventanas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'parihuelas_tachos', label: 'Parihuelas, tachos de basura', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Almacén de Materia Prima', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G', 'P'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas_mallas', label: 'Puertas, ventanas y mallas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'balanza_plataforma', label: 'Balanza plataforma', tipoLimpieza: ['G'], producto: ['A'] },
        { code: 'parihuelas', label: 'Parihuelas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Tamizado, Homogenizado y Envasado', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G', 'P'], producto: ['C', 'D', 'A'] },
        { code: 'puertas_ventanas_mallas', label: 'Puertas, ventanas y mallas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'bunques', label: 'Bunques', tipoLimpieza: ['D', 'G', 'P'], producto: ['C', 'D', 'A'] },
        { code: 'zarandas', label: 'Zarandas', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'utensilios', label: 'Utensilios (paletas, baldes, cucharones, etc.)', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'parihuelas', label: 'Parihuelas', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'balanza_plataforma', label: 'Balanza de plataforma', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'extintor', label: 'Extintor', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Almacén de Producto Terminado', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas_mallas', label: 'Puertas, ventanas y mallas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'parihuelas', label: 'Parihuelas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'extintor', label: 'Extintor', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Almacén de Materiales e Insumos', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas', label: 'Puertas, ventanas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'anaqueles_parihuelas', label: 'Anaqueles o estantes, parihuelas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Laboratorio', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas', label: 'Puertas, ventanas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'utensilios_vidrio', label: 'Utensilios y material de vidrio (vasos, probetas, etc.)', tipoLimpieza: ['G'], producto: ['A'] },
        { code: 'estantes_mesas', label: 'Estantes, mesas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'equipos', label: 'Equipos (filtración, campana, bomba, horno, cocina, etc.)', tipoLimpieza: ['G'], producto: ['A'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Vestuarios', items: [
        { code: 'paredes_pisos_techo', label: 'Paredes, pisos, techo', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas', label: 'Puertas, ventanas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'armario', label: 'Armario', tipoLimpieza: ['G'], producto: ['A'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Oficina', items: [
        { code: 'paredes_piso_techo', label: 'Paredes, piso y techo', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas', label: 'Puertas, ventanas', tipoLimpieza: ['G'], producto: ['D'] },
        { code: 'escritorios_muebles', label: 'Escritorios, muebles, etc.', tipoLimpieza: ['G'], producto: ['A'] },
        { code: 'equipos', label: 'Equipos (computadoras, laptops, impresoras, etc.)', tipoLimpieza: ['G'], producto: ['A'] },
        { code: 'extintor', label: 'Extintor', tipoLimpieza: ['G'], producto: [] },
        { code: 'botiquin', label: 'Botiquín', tipoLimpieza: ['G'], producto: [] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Servicios Higiénicos', items: [
        { code: 'paredes', label: 'Paredes', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'puertas_ventanas', label: 'Puertas, ventanas', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'pisos', label: 'Pisos', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'banos_lavatorios_duchas', label: 'Baños, lavatorios y duchas', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Utensilios de Limpieza', items: [
        { code: 'tachos_recipientes', label: 'Tachos y recipientes de basura', tipoLimpieza: ['D', 'G'], producto: ['C', 'D'] },
        { code: 'escobas_escobillones', label: 'Escobas, escobillones, otros', tipoLimpieza: ['G'], producto: ['C', 'D'] },
        { code: 'otros', label: 'Otros', tipoLimpieza: ['D', 'G'], producto: [] },
      ] },
      { area: 'Reservorio', items: [
        { code: 'tanque_1', label: 'Tanque N°01', tipoLimpieza: [], producto: [] },
        { code: 'tanque_2', label: 'Tanque N°02', tipoLimpieza: [], producto: [] },
        { code: 'tanque_3', label: 'Tanque N°03', tipoLimpieza: [], producto: [] },
      ] },
    ], order: 1 },
  ],
}
