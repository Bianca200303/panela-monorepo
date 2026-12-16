// Formularios de CAES definidos en código (antes en la tabla
// form_configurations de la BD, que se dejó de usar: cada cooperativa tiene
// su propia app, así que sus campos viven aquí y un cambio de nombre u
// obligatoriedad es solo un cambio de código, sin migración).
//
// Formato de cada campo (lo consume DynamicForm/validateDynamicForm):
//   key, label, type ('text'|'number'|'date'|'select'|'checkbox'|'textarea'),
//   required, y opcionales options/default/min/max.
// Los keys que no son columna de la tabla se guardan en extra_data (ver
// CONTAINER_FIXED_COLS/DISPATCH_FIXED_COLS en EmbarquePage.jsx).

// "Registrar/Editar contenedor" y "Registrar despacho nacional" (Embarque).
// Todos opcionales: el mismo formulario sirve para exportación y nacional;
// en una orden nacional se ocultan los de exportación (CAES_EXPORT_ONLY_KEYS
// en EmbarquePage.jsx).
export const CONTENEDOR_FIELDS = [
  { key: 'container_number', label: 'Serie de contenedor', type: 'text', required: false },
  { key: 'seal_number', label: 'Nro. Sello', type: 'text', required: false },
  { key: 'precinto_aduana', label: 'Precinto de aduana', type: 'text', required: false },
  { key: 'container_size', label: 'Tamaño (pies)', type: 'select', required: false, options: ['20', '40'], default: '20' },
  { key: 'max_capacity_kg', label: 'Capacidad máx. (kg)', type: 'number', required: false, min: 0 },
  { key: 'booking_number', label: 'Nro. Reserva (Booking)', type: 'text', required: false },
  { key: 'bill_of_lading', label: 'Conocimiento de embarque (BL)', type: 'text', required: false },
  { key: 'shipping_line', label: 'Naviera', type: 'text', required: false },
  { key: 'vessel', label: 'Vessel', type: 'text', required: false },
  { key: 'destination_port', label: 'Puerto destino', type: 'text', required: false },
  { key: 'departure_date', label: 'Fecha de salida', type: 'date', required: false },
  { key: 'estimated_arrival', label: 'Fecha estimada de llegada', type: 'date', required: false },
  { key: 'factura_comercial', label: 'Factura Comercial', type: 'text', required: false },
  { key: 'certificado_transaccion', label: 'N° Certificado de Transacción (TC)', type: 'text', required: false },
  { key: 'certificado_origen', label: 'Certificado de Origen', type: 'text', required: false },
  { key: 'carta_rendimiento_azucar', label: 'Carta de Rendimiento del Azúcar', type: 'text', required: false },
  { key: 'puerto_salida', label: 'Puerto de salida', type: 'text', required: false, default: 'Paita' },
]

// "Registrar despacho" (Embarque). Guías, empresa y conductor no van aquí:
// salen de los tramos del Control de Unidad de Transporte.
export const DESPACHO_FIELDS = [
  { key: 'dispatch_date', label: 'Fecha de despacho', type: 'date', required: true },
  { key: 'seal_verified', label: 'Sello verificado al cerrar', type: 'checkbox', required: false, default: false },
  { key: 'temperature_at_load', label: 'Temperatura al cargar (°C)', type: 'number', required: false },
  { key: 'humidity_at_load', label: 'Humedad relativa al cargar (%)', type: 'number', required: false, min: 0, max: 100 },
  { key: 'fecha_ingreso_almacen_portuario', label: 'Fecha de ingreso al almacén portuario', type: 'date', required: false },
  { key: 'documento_number', label: 'N° de documento (Orden de Salida)', type: 'text', required: false },
  { key: 'autorizado_por', label: 'Autorizado por', type: 'select', required: false, options: ['Comercialización'], default: 'Comercialización' },
  { key: 'otro_precinto', label: 'Otro precinto', type: 'text', required: false },
  { key: 'notes', label: 'Observaciones', type: 'textarea', required: false },
]
