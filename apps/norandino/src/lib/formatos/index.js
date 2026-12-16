import { COOPERATIVE } from '../config'
import { buildFieldDocs } from '@panela/core/lib/formatos/fieldDocs'
import { fetchOrdenProduccionData, ordenProduccionPdf, ordenProduccionExcel } from '@panela/core/lib/formatos/ordenProduccion'
import { fetchControlCalidadLoteData, controlCalidadLotePdf, controlCalidadLoteExcel } from '@panela/core/lib/formatos/controlCalidadLote'
import { fetchControlEnvasadoData, controlEnvasadoPdf, controlEnvasadoExcel } from '@panela/core/lib/formatos/controlEnvasado'
import { getLoteLabel } from '@panela/core/lib/labels'
import { fetchRegistroTrazabilidad, registroTrazabilidadPdf, registroTrazabilidadExcel } from '@panela/core/lib/formatos/registroTrazabilidad'
import { fetchHomogenizadoTamizadoData, registroHomogenizadoTamizadoPdf, registroHomogenizadoTamizadoExcel } from '@panela/core/lib/formatos/homogenizadoTamizado'
import { fetchControlCuerposExtranosData, controlCuerposExtranosPdf, controlCuerposExtranosExcel } from './cuerposExtranos'
import { fetchControlSaludHigienePersonalData, controlSaludHigienePersonalPdf, controlSaludHigienePersonalExcel } from './saludHigienePersonal'
import { fetchControlLimpiezaAmbientesData, controlLimpiezaAmbientesPdf, controlLimpiezaAmbientesExcel } from './limpiezaAmbientes'
import { fetchControlLimpiezaEquiposData, controlLimpiezaEquiposPdf, controlLimpiezaEquiposExcel } from './limpiezaEquipos'
import { fetchControlVerificacionLimpiezaData, controlVerificacionLimpiezaPdf, controlVerificacionLimpiezaExcel } from '@panela/core/lib/formatos/verificacionLimpieza'
import { fetchControlCloroResidualData, controlCloroResidualPdf, controlCloroResidualExcel } from './cloroResidual'
import { fetchControlPlagasData, controlPlagasPdf, controlPlagasExcel } from './controlPlagas'
import { fetchOrdenSalidaQuickDoc, ordenSalidaQuickDocPdf, ordenSalidaQuickDocExcel } from '@panela/core/lib/formatos/ordenSalida'
import { fetchPackingListQuickDoc, packingListQuickDocPdf, packingListQuickDocExcel } from '@panela/core/lib/formatos/packingList'
import { fetchResumenTrazabilidadData, resumenTrazabilidadPdf, resumenTrazabilidadExcel } from './resumenTrazabilidad'

// Copia SOLO Norandino de este registro (originalmente compartido en
// web-react/src/lib/formatos/index.js, ver plan de migración a monorepo) --
// se sacaron los módulos/entradas exclusivos de CAES (Higiene, Cloro y
// Plagas "grilla mensual", Limpieza fusionada, Packing List-Nacional, y los
// 8 controles de Fase 2 sin equivalente acá) porque esos archivos ya no
// existen en esta app, viven en apps/caes/. El filtro por feature flag que
// antes decidía cuál de los dos mostrar ya no hace falta -- acá solo existe
// la variante Norandino.
//
// Orden = numeración de los formatos físicos de referencia (01.-, 02.-,
// 05.-, 06.-, 08.-, 09.-, 11.- a 16.-); Orden de Salida y Packing List no
// tienen número en esa serie (son documentos de logística/embarque), van al
// final.
// fetchPorRango (punto 25): solo los controles que se registran por fecha/mes
// en Controles, independientes de la orden -- permite emitirlos desde
// Controles sin orden (EmitirControlModal). Los demás pertenecen a una orden.
export const QUICK_DOCS = [
  {
    key: 'orden_produccion',
    label: 'Orden de Producción',
    category: 'bpm',
    needsFirmantes: true,
    fetchData: fetchOrdenProduccionData,
    buildPdfHtml: (order, containerNumber, data, firmantes) => ordenProduccionPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => ordenProduccionExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'registro_trazabilidad',
    label: 'Registro de Trazabilidad',
    category: 'bpm',
    needsFirmantes: true,
    fetchData: fetchRegistroTrazabilidad,
    buildPdfHtml: (order, containerNumber, data, firmantes) => registroTrazabilidadPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => registroTrazabilidadExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'registro_homogenizado_tamizado',
    label: 'Registro de Homogenizado y Tamizado',
    category: 'bpm',
    needsFirmantes: true,
    fetchData: fetchHomogenizadoTamizadoData,
    buildPdfHtml: (order, containerNumber, data, firmantes) => registroHomogenizadoTamizadoPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => registroHomogenizadoTamizadoExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'control_envasado',
    label: 'Control del Envasado',
    category: 'bpm',
    needsFirmantes: true,
    fetchData: fetchControlEnvasadoData,
    buildPdfHtml: (order, containerNumber, data, firmantes) => controlEnvasadoPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => controlEnvasadoExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'control_calidad_lote',
    label: `Control de Calidad por ${getLoteLabel(COOPERATIVE)}`,
    category: 'bpm',
    needsFirmantes: true,
    fetchData: fetchControlCalidadLoteData,
    buildPdfHtml: (order, containerNumber, data, firmantes) => controlCalidadLotePdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => controlCalidadLoteExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'inspeccion_cuerpos_extranos',
    label: 'Inspección de Cuerpos Extraños',
    category: 'hys',
    needsFirmantes: true,
    fetchData: fetchControlCuerposExtranosData,
    buildPdfHtml: controlCuerposExtranosPdf,
    buildExcel: controlCuerposExtranosExcel,
  },
  {
    key: 'control_salud_higiene_personal',
    label: 'Control de Salud e Higiene del Personal',
    category: 'hys',
    needsFirmantes: true,
    fetchData: fetchControlSaludHigienePersonalData,
    fetchPorRango: (rango) => fetchControlSaludHigienePersonalData(null, rango),
    buildPdfHtml: controlSaludHigienePersonalPdf,
    buildExcel: controlSaludHigienePersonalExcel,
  },
  {
    key: 'control_limpieza_ambientes',
    label: 'Control de Limpieza y Sanitización de Ambientes',
    category: 'hys',
    needsFirmantes: true,
    needsRangoFechas: true,
    fetchData: fetchControlLimpiezaAmbientesData,
    fetchPorRango: (rango) => fetchControlLimpiezaAmbientesData(null, null, null, null, rango),
    buildPdfHtml: controlLimpiezaAmbientesPdf,
    buildExcel: controlLimpiezaAmbientesExcel,
  },
  {
    key: 'control_limpieza_equipos',
    label: 'Control de Limpieza y Sanitización de Equipos - Utensilios',
    category: 'hys',
    needsFirmantes: true,
    needsRangoFechas: true,
    fetchData: fetchControlLimpiezaEquiposData,
    fetchPorRango: (rango) => fetchControlLimpiezaEquiposData(null, null, null, null, rango),
    buildPdfHtml: controlLimpiezaEquiposPdf,
    buildExcel: controlLimpiezaEquiposExcel,
  },
  {
    key: 'control_verificacion_limpieza',
    label: 'Verificación del Programa de Limpieza y Sanitización',
    category: 'hys',
    needsFirmantes: true,
    // fetchData/buildPdfHtml: verificacionLimpieza.js vive en packages/core
    // (compartido, ya no conoce la cooperativa) -- se envuelve para
    // pasarle COOPERATIVE local, preservando la misma forma de llamada que
    // usa QuickDocsModal.jsx para cualquier doc de esta
    // lista (fetchData(order, kgPerQuintal, batch, tipo), buildPdfHtml(order,
    // containerNumber, data, firmantes)).
    fetchData: (order) => fetchControlVerificacionLimpiezaData(COOPERATIVE, order),
    fetchPorRango: (rango) => fetchControlVerificacionLimpiezaData(COOPERATIVE, null, rango),
    buildPdfHtml: (order, containerNumber, data, firmantes) => controlVerificacionLimpiezaPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => controlVerificacionLimpiezaExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'control_cloro_residual',
    label: 'Control de Cloro Residual',
    category: 'hys',
    needsFirmantes: true,
    fetchData: fetchControlCloroResidualData,
    fetchPorRango: (rango) => fetchControlCloroResidualData(null, rango),
    buildPdfHtml: controlCloroResidualPdf,
    buildExcel: controlCloroResidualExcel,
  },
  {
    key: 'control_plagas',
    label: 'Control de Plagas',
    category: 'hys',
    needsFirmantes: true,
    fetchData: fetchControlPlagasData,
    fetchPorRango: (rango) => fetchControlPlagasData(null, rango),
    buildPdfHtml: controlPlagasPdf,
    buildExcel: controlPlagasExcel,
  },
  {
    key: 'orden_salida',
    label: 'Orden de Salida de Productos',
    category: 'logistica',
    needsFirmantes: false,
    fetchData: (order) => fetchOrdenSalidaQuickDoc(COOPERATIVE, order),
    buildPdfHtml: (order, containerNumber, data, firmantes) => ordenSalidaQuickDocPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => ordenSalidaQuickDocExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'packing_list',
    label: 'Packing List',
    category: 'logistica',
    needsFirmantes: false,
    fetchData: (order) => fetchPackingListQuickDoc(COOPERATIVE, order),
    buildPdfHtml: (order, containerNumber, data, firmantes) => packingListQuickDocPdf(COOPERATIVE, order, containerNumber, data, firmantes),
    buildExcel: (order, containerNumber, data) => packingListQuickDocExcel(COOPERATIVE, order, containerNumber, data),
  },
  {
    key: 'resumen_trazabilidad',
    label: 'Resumen de Trazabilidad',
    category: 'logistica',
    needsFirmantes: true,
    needsLoteSelector: true,
    needsTipoSelector: false,
    fetchData: fetchResumenTrazabilidadData,
    buildPdfHtml: resumenTrazabilidadPdf,
    buildExcel: resumenTrazabilidadExcel,
  },
]

// Documentos de campo por orden (pestaña Campo de QuickDocsModal) -- misma
// lista para las dos cooperativas, ver packages/core/src/lib/formatos/fieldDocs.js.
export const FIELD_DOCS = buildFieldDocs(COOPERATIVE)

// Documentos cuyo código oficial edita el admin en Catálogos → Códigos de
// formato.
export const DOCUMENTOS_CODIGO = QUICK_DOCS.map(d => ({ key: d.key, label: typeof d.label === 'function' ? d.label(null) : d.label }))
