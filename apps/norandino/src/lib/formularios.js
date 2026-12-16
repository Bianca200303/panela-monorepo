// Formularios de Norandino definidos en código (antes en la tabla
// form_configurations de la BD, que se dejó de usar: cada cooperativa tiene
// su propia app, así que sus campos viven aquí y un cambio de nombre u
// obligatoriedad es solo un cambio de código, sin migración).
//
// Formato de cada campo (lo consume DynamicForm/validateDynamicForm):
//   key, label, type ('text'|'number'|'date'|'select'|'checkbox'|'textarea'),
//   required, y opcionales options/default/min/max.
// Los keys que no son columna de la tabla se guardan en extra_data (ver
// CONTAINER_FIXED_COLS/DISPATCH_FIXED_COLS en EmbarquePage.jsx).

// "Registrar/Editar contenedor" (Embarque).
export const CONTENEDOR_FIELDS = [
  { key: 'container_number', label: 'Serie de contenedor', type: 'text', required: true },
  { key: 'seal_number', label: 'Nro. Sello', type: 'text', required: false },
  // Precinto de aduana: ya no va aquí, se escribe en Registrar carga (punto 19).
  { key: 'container_size', label: 'Tamaño (pies)', type: 'select', required: true, options: ['20', '40'], default: '20' },
  { key: 'max_capacity_kg', label: 'Capacidad máx. (kg)', type: 'number', required: false, min: 0 },
  { key: 'booking_number', label: 'Nro. Reserva (Booking)', type: 'text', required: true },
  { key: 'bill_of_lading', label: 'Conocimiento de embarque (BL)', type: 'text', required: false },
  { key: 'vessel', label: 'Vessel', type: 'text', required: false },
  // Columna destination_port, pero para Norandino es el puerto de salida
  // (Oportunidades de mejora nov 2026, punto 15).
  { key: 'destination_port', label: 'Puerto de salida', type: 'text', required: true },
  { key: 'departure_date', label: 'Fecha de salida', type: 'date', required: false },
  { key: 'estimated_arrival', label: 'Fecha estimada de llegada', type: 'date', required: false },
  // Documentos de exportación: opcionales, se completan cuando se conocen.
  { key: 'factura_comercial', label: 'Factura Comercial', type: 'text', required: false },
  { key: 'certificado_transaccion', label: 'N° Certificado de Transacción (TC)', type: 'text', required: false },
  { key: 'certificado_origen', label: 'Certificado de Origen', type: 'text', required: false },
  // Carta de Rendimiento del Azúcar: eliminada (punto 23).
]

// "Registrar despacho" (Embarque). Los datos de transporte/documento son
// los que imprime la Orden de Salida de Productos. La GR de remitente
// ("Guía de Remisión Cliente") ya no va aquí: se escribe en Registrar carga.
export const DESPACHO_FIELDS = [
  { key: 'dispatch_date', label: 'Fecha de despacho', type: 'date', required: true },
  { key: 'seal_verified', label: 'Sello verificado al cerrar', type: 'checkbox', required: false, default: false },
  // Temperatura/humedad al cargar: eliminadas (puntos 22/23).
  { key: 'documento_number', label: 'N° de documento (Orden de Salida)', type: 'text', required: false },
  { key: 'autorizado_por', label: 'Autorizado por', type: 'select', required: false, options: ['Comercialización'], default: 'Comercialización' },
  { key: 'empresa_transporte', label: 'Empresa de transporte', type: 'text', required: false },
  { key: 'guia_remision_transportista', label: 'G.R. transportista', type: 'text', required: false },
  { key: 'nombre_conductor', label: 'Nombre de conductor', type: 'text', required: false },
  { key: 'otro_precinto', label: 'Otro precinto', type: 'text', required: false },
  { key: 'notes', label: 'Observaciones', type: 'textarea', required: false },
]
