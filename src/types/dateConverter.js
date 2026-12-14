
/**
 * Convierte cualquier entrada de fecha válida en Date.
 * @param {Date | string | number} input
 * @returns {Date}
 */
function parseDate(input) {
  if (input instanceof Date) return new Date(input.getTime());

  if (typeof input === "number") {
    // Si viene en segundos (10 dígitos), convertir a milisegundos
    return new Date(input < 1e12 ? input * 1000 : input);
  }

  if (typeof input === "string") {
    // Soporte directo para formato DD/MM/YYYY
    const dmyMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.trim());
    if (dmyMatch) {
      const [, day, month, year] = dmyMatch;
      return new Date(Number(year), Number(month) - 1, Number(day));
    }
  }

  return new Date(input);
}

/**
 * Convierte una fecha a múltiples formatos comunes.
 * @param {Date | string | number} input - Fecha en texto, timestamp o instancia Date.
 * @param {string} [timeZone="America/Bogota"] - Zona horaria IANA.
 */
export function convertDate(input, timeZone = "America/Bogota") {
  const date = parseDate(input);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Fecha inválida: ${String(input)}`);
  }

  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "0000";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";

  const spanishLong = new Intl.DateTimeFormat("es-CO", {
    timeZone,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  return {
    iso: date.toISOString(),
    ymd: `${year}-${month}-${day}`,
    dmy: `${day}/${month}/${year}`,
    mdy: `${month}/${day}/${year}`,
    unixSeconds: Math.floor(date.getTime() / 1000),
    unixMillis: date.getTime(),
    spanishLong,
  };
}