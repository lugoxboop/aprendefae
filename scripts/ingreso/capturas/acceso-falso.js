/* Sustituye a src/docente/useAccesoDocente.js en el banco: siempre «no docente». */
export function useAccesoDocente() { return { esDocente: false, pendiente: false }; }
export function recordadoComoDocente() { return false; }
