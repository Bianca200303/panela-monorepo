// Parámetros y listas de cada cooperativa, y utilidades de formularios.
//
// Ya no se lee la tabla form_configurations: cada app define en código
//   - sus formularios (apps/<cooperativa>/src/lib/formularios.js),
//   - sus parámetros (COOPERATIVE.parametros en apps/<cooperativa>/src/lib/config.js),
//   - las listas de sus controles (COOPERATIVE.listas, listasControles.js).
// Las funciones load*() se mantienen async para no cambiar a quien las llama.

// Lista de un control, desde COOPERATIVE.listas.
function listaDe(cooperative, key) {
  return cooperative.listas?.[key] ?? []
}

/**
 * Carga los límites del proceso de tamizado/procesamiento.
 * @returns {Promise<{ mermaThresholdPct: number }>}
 */
export async function loadProcessingLimits(cooperative) {
  return {
    mermaThresholdPct: cooperative.parametros.mermaUmbralPct,
  }
}

/**
 * Carga el factor de conversión kg → quintal (configurable por cooperativa).
 * @returns {Promise<number>}
 */
export async function loadKgPerQuintal(cooperative) {
  return cooperative.parametros.kgPorQuintal
}

/**
 * Carga el factor de conversión kg → saco de tamizado (configurable por
 * cooperativa) -- separado de kg_per_quintal a propósito: son unidades
 * distintas (saco de tamizado vs. quintal de envasado), pueden no pesar lo
 * mismo en la práctica de cada cooperativa.
 * @returns {Promise<number>}
 */
export async function loadKgPerSacoTamizado(cooperative) {
  return cooperative.parametros.kgPorSacoTamizado
}

/**
 * Carga las opciones de los desplegables del control de calidad del
 * envasado (color/sabor/textura) -- devuelve { color: string[], sabor:
 * string[], textura: string[] } listo para usar en un <select>.
 * @returns {Promise<{color: string[], sabor: string[], textura: string[]}>}
 */
export async function loadCalidadEnvasadoOptions(cooperative) {
  const fields = listaDe(cooperative, 'calidad_envasado')
  const optionsFor = (key) => fields.find(f => f.key === key)?.options ?? []
  return {
    color: optionsFor('color'),
    sabor: optionsFor('sabor'),
    textura: optionsFor('textura'),
  }
}

/**
 * Carga las áreas disponibles para el Control de Salud e Higiene del
 * Personal (SIG-GIA-RG-005).
 * @returns {Promise<string[]>}
 */
export async function loadHigienePersonalAreas(cooperative) {
  const fields = listaDe(cooperative, 'higiene_personal')
  return fields.find(f => f.key === 'area')?.options ?? []
}

/**
 * Carga las áreas físicas disponibles para el Control del Programa de
 * Limpieza y Sanitización de Ambientes (SIG-GIA-RG-002).
 * @returns {Promise<string[]>}
 */
export async function loadLimpiezaAmbientesAreas(cooperative) {
  const fields = listaDe(cooperative, 'limpieza_ambientes')
  return fields.find(f => f.key === 'area')?.options ?? []
}

/**
 * Carga los puntos de control del Control de Cloro Residual (SIG-GIA-RG-001).
 * @returns {Promise<string[]>}
 */
export async function loadCloroResidualPuntos(cooperative) {
  const fields = listaDe(cooperative, 'cloro_residual_puntos')
  return fields.find(f => f.key === 'punto')?.options ?? []
}

/**
 * Carga las áreas e ítems de la Verificación del Programa de Limpieza y
 * Sanitización (SIG-GIA-RG-009).
 * @returns {Promise<Array<{area: string, items: Array<{code: string, label: string}>}>>}
 */
export async function loadVerificacionLimpiezaAreas(cooperative) {
  const fields = listaDe(cooperative, 'verificacion_limpieza_areas')
  return fields.find(f => f.key === 'areas')?.options ?? []
}

/**
 * Carga las áreas y equipos del Control del Programa de Limpieza y
 * Sanitización de Equipos - Utensilios (SIG-GIA-RG-003).
 * @returns {Promise<Array<{area: string, items: Array<{code: string, label: string, tracksProduct?: boolean}>}>>}
 */
export async function loadLimpiezaEquiposAreas(cooperative) {
  const fields = listaDe(cooperative, 'limpieza_equipos_areas')
  return fields.find(f => f.key === 'areas')?.options ?? []
}

/**
 * Carga las áreas e ítems del Control de Limpieza fusionado de CAES
 * (CAESP-PP-HYS-RE-HYS-001) -- ver COOPERATIVE.features.limpiezaUnificada.
 * @returns {Promise<Array<{area: string, items: Array<{code: string, label: string, tipoLimpieza: string[], producto: string[]}>}>>}
 */
export async function loadLimpiezaGeneralAreas(cooperative) {
  const fields = listaDe(cooperative, 'limpieza_general_areas')
  return fields.find(f => f.key === 'areas')?.options ?? []
}

/**
 * Separa valores del formulario en columnas fijas (de la tabla) y extra_data (JSONB).
 *
 * Uso: al guardar, los campos que tienen columna propia van directo a la tabla,
 * y los campos configurables adicionales van a extra_data.
 *
 * @param {Object} values - Todos los valores del formulario { key: value }
 * @param {string[]} fixedColumns - Keys que son columnas fijas de la tabla
 * @returns {{ fixed: Object, extraData: Object }}
 */
export function splitFixedAndExtra(values, fixedColumns) {
  const fixedSet = new Set(fixedColumns)
  const fixed = {}
  const extraData = {}

  for (const [key, value] of Object.entries(values)) {
    if (fixedSet.has(key)) {
      // '' -> null: un campo opcional vacío (ej. una fecha sin completar) no
      // es un string vacío válido para una columna date/numeric de Postgres
      // -- "" tira 'invalid input syntax for type date', null se guarda bien.
      fixed[key] = value === '' ? null : value
    } else if (value !== '' && value !== null && value !== undefined) {
      extraData[key] = value
    }
  }

  return { fixed, extraData }
}

/**
 * Combina columnas fijas con extra_data para reconstruir los valores completos
 * de un registro (útil al cargar un registro para mostrarlo o editarlo).
 *
 * @param {Object} record - Registro de la BD (con sus columnas fijas)
 * @param {string[]} fixedColumns - Keys que son columnas fijas
 * @returns {Object} Valores combinados
 */
export function mergeRecordValues(record, fixedColumns) {
  const values = {}
  const fixedSet = new Set(fixedColumns)

  // Primero las columnas fijas
  for (const key of fixedColumns) {
    if (record[key] !== undefined) {
      values[key] = record[key]
    }
  }

  // Luego extra_data (si existe)
  if (record.extra_data && typeof record.extra_data === 'object') {
    for (const [key, value] of Object.entries(record.extra_data)) {
      if (!fixedSet.has(key)) {
        values[key] = value
      }
    }
  }

  return values
}
