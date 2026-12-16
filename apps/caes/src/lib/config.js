import { LISTAS } from './listasControles'

// Esta app es SIEMPRE CAES -- a diferencia del viejo src/lib/config.js
// (todavía en el web-react raíz, se borra al final de la migración), acá no
// hace falta resolver la cooperativa desde VITE_COOPERATIVE_ID: cada app del
// monorepo ya sabe cuál es la suya por construcción (ver
// [[project overview]] / plan de migración a monorepo).
//
// features: comportamientos propios de CAES. Se mantiene el objeto completo
// (aunque algunos flags dejen de tener efecto una vez que el archivo que los
// leía se separó físicamente por cooperativa en la Fase 4) -- podarlos es
// limpieza de mantenibilidad, no una condición para que esto funcione, y se
// hace incremental a medida que cada consumidor deja de mirarlos (ver Fase 5
// del plan de migración).
export const COOPERATIVE = {
  id: '550e8400-e29b-41d4-a716-446655440002',
  name: 'Cooperativa Agraria Ecológica y Solidaria Piura',
  code: 'CAES',
  logo: '/logos/caes.png',
  ruc: null,
  features: {
    certificacion: false, loteLabel: 'Lote de envasado', loteLabelPorVenta: { exportacion: 'Lote de exportación', nacional: 'Lote nacional' }, bunqueLabel: 'Lote de producción', pallets: false, detectorMetales: false,
    limpiezaUnificada: true, cloroPreparacionMonitoreo: true, higieneGrillaMensual: true, plagasEventosMensuales: true,
    liberacionProductoTerminado: true, controlesPlantaCAES: true, ventaNacionalExportacion: true,
    personalCheckNote: 'Personal *: Revisar el correcto uso del uniforme; uñas y manos limpias; cabello limpio y recogido; sin joyas y accesorios; conducta adecuada; ni signos de enfermedad.',
    precintoPropioLabel: 'Precinto de CAES',
    verificacionLimpiezaLabel: 'Inspección de Ambientes, Equipos y Personal',
    verificacionLimpiezaTab: 'Inspección Ambientes',
    verificacionLimpiezaNombre: 'inspección',
  },
  // Parámetros de cálculo (antes en la tabla form_configurations).
  // Listas de los controles (áreas, puntos, ítems), ver listasControles.js.
  listas: LISTAS,
  parametros: {
    // Vida útil: 4 años para todas las presentaciones, sin excepciones.
    vidaUtil: { defaultMonths: 48, overrides: [] },
    kgPorQuintal: 50,
    kgPorSacoTamizado: 50,
    mermaUmbralPct: 5,
  },
  // Código oficial de cada formato físico (clave = key del documento en
  // formatos/index.js), por defecto: el admin puede cambiarlo en Catálogos
  // (tabla document_format_codes). Solo se imprime en el PDF/Excel generado.
  // Sin código confirmado en el papel: registro_trazabilidad,
  // registro_homogenizado_tamizado, control_envasado, orden_salida,
  // packing_list (exportación).
  codigosFormato: {
    control_calidad_lote: 'CAESP-PP-BPM-RE-LPT-001',
    control_higiene_personal_caes: 'CAESP-PP-HYS-RE-HSP-003',
    control_limpieza_general: 'CAESP-PP-HYS-RE-HYS-001',
    control_verificacion_limpieza: 'CAESP-PP-HYS-RE-HYS-002',
    control_cloro_residual_caes: 'CAESP-PP-HYS-RE-CDA-001',
    control_plagas_caes: 'CAESP-PP-HYS-RE-CDP-001',
    monitoreo_tamizado_caes: 'CAESP-PP-BPM-RE-CPR-002',
    sellado_envasado_caes: 'CAESP-PP-BPM-RE-CPR-003',
    hermeticidad_envases_caes: 'CAESP-PP-BPM-RE-CPR-007',
    calibracion_balanzas_caes: 'CAESP-CC-PP-BPM-RE-MYC-002',
    temp_humedad_ambientes_caes: 'CAESP-PP-BPM-RE-RMP-003',
    lavado_manos_caes: 'CAESP-PP-HYS-RE-HSP-004',
    preparacion_soluciones_caes: 'CAESP-PP-HYS-RE-HYS-003',
    manejo_residuos_caes: 'CAESP-PP-HYS-RE-MDR-001',
    packing_list_nacional_caes: 'CAESP-PP-BPM-RE-CPR-006',
    resumen_trazabilidad_nacional: 'CAESP-PP-BPM-RE-TRA-002',
    resumen_trazabilidad_exportacion: 'CAESP-CC-PP-BPM-RE-EJT-003',
    // No es un documento generado: su código aparece dentro del Resumen.
    control_unidad_transporte: 'CAESP-PP-BPM-RE-CUT-001',
  },
}

export const COOPERATIVE_ID = COOPERATIVE.id
