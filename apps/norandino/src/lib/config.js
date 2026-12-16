import { LISTAS } from './listasControles'

// Esta app es SIEMPRE Norandino -- a diferencia del viejo src/lib/config.js
// (todavía en el web-react raíz, se borra al final de la migración), acá no
// hace falta resolver la cooperativa desde VITE_COOPERATIVE_ID: cada app del
// monorepo ya sabe cuál es la suya por construcción.
//
// features: comportamientos propios de Norandino. Se mantiene el objeto
// completo (aunque algunos flags dejen de tener efecto una vez que el
// archivo que los leía se separó físicamente por cooperativa en la Fase 4)
// -- podarlos es limpieza de mantenibilidad, no una condición para que esto
// funcione, y se hace incremental a medida que cada consumidor deja de
// mirarlos (ver Fase 5 del plan de migración).
export const COOPERATIVE = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  name: 'Cooperativa Agraria Norandino',
  code: 'NORANDINO',
  logo: '/logos/norandino.png',
  ruc: '20525416543',
  features: {
    certificacion: true, loteLabel: 'Lote', bunqueLabel: 'Bunque', pallets: true, detectorMetales: true,
    limpiezaUnificada: false, cloroPreparacionMonitoreo: false, higieneGrillaMensual: false, plagasEventosMensuales: false,
    liberacionProductoTerminado: false, controlesPlantaCAES: false, ventaNacionalExportacion: false,
    personalCheckNote: 'Personal *: Revisar correcto uso del uniforme, uñas y manos limpias, cabello limpio y recogido, sin joyas y accesorios, conducta adecuada, sin maquillaje.',
    precintoPropioLabel: 'Precinto de Norandino',
    // Oportunidades de mejora nov 2026, punto 15: el puerto que Norandino
    // registra en el contenedor (destination_port) es el de salida.
    puertoContenedorLabel: 'Puerto de salida',
    // Puntos 16/18: en Registrar carga, "N° de documento" es el N° del Packing
    // List (el "N°: PA-0232" del papel) y la GR de remitente se escribe ahí
    // (antes en Registrar despacho como "Guía de Remisión Cliente").
    documentoCargaLabel: 'N° Packing List',
    grRemitenteEnCarga: true,
    // Punto 19: el precinto de aduana se escribe en Registrar carga (antes en
    // el formulario del contenedor); el Packing List lo muestra en lugar del
    // Precinto Norandino y la Orden de Salida muestra los dos.
    precintoAduanaEnCarga: true,
    // Puntos 22/23: sin temperatura/humedad al cargar (no están en sus papeles).
    sinTempHumedadDespacho: true,
    verificacionLimpiezaLabel: 'Verificación de Limpieza y Sanitización',
    verificacionLimpiezaTab: 'Verificación Limpieza',
    verificacionLimpiezaNombre: 'verificación',
  },
  // Parámetros de cálculo (antes en la tabla form_configurations).
  // Listas de los controles (áreas, puntos, ítems), ver listasControles.js.
  listas: LISTAS,
  parametros: {
    // Vida útil para sugerir "Consumir preferentemente antes de": la primera
    // excepción cuyo texto aparezca en el empaque (ej. "saco 50 kg") gana.
    vidaUtil: {
      defaultMonths: 18,
      overrides: [
        { presentation_contains: '25 kg', months: 12 },
        { presentation_contains: '50 kg', months: 12 },
        { presentation_contains: 'saco', months: 12 },
      ],
    },
    kgPorQuintal: 50,
    kgPorSacoTamizado: 50,
    mermaUmbralPct: 5,
  },
  // Código oficial de cada formato físico (clave = key del documento en
  // formatos/index.js), por defecto: el admin puede cambiarlo en Catálogos
  // (tabla document_format_codes). Solo se imprime en el PDF/Excel generado.
  // Sin código en el papel: orden_produccion (01.-), registro_trazabilidad (02.-).
  codigosFormato: {
    registro_homogenizado_tamizado: 'COA-PPA-OIM-RG-001',
    control_envasado: 'COA-PPA-OIM-RG-002',
    control_calidad_lote: 'COA-PPA-GCA-RG-003',
    inspeccion_cuerpos_extranos: 'SIG-PPA-GIA-RG-001',
    control_salud_higiene_personal: 'SIG-GIA-RG-005',
    control_limpieza_ambientes: 'SIG-GIA-RG-002',
    control_limpieza_equipos: 'SIG-GIA-RG-003',
    control_verificacion_limpieza: 'SIG-GIA-RG-009',
    control_cloro_residual: 'SIG-GIA-RG-001',
    control_plagas: 'SIG-GIA-RG-007',
    orden_salida: 'COA-OIM-RG-007',
    packing_list: 'COA-GCA-RG-001',
  },
}

export const COOPERATIVE_ID = COOPERATIVE.id
