export function convertirACentimos(importeEscrito) {
  const coincidencia = /^([0-9]{1,9})(?:[,.]([0-9]{1,2}))?$/.exec(importeEscrito.trim());
  if (!coincidencia) return null;

  const [, unidades, decimales = ""] = coincidencia;
  const centimos = Number(unidades) * 100 + Number(decimales.padEnd(2, "0"));
  return centimos > 0 ? centimos : null;
}
