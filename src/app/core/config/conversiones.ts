/**
 * Conversiones de Google Ads: se registran cuando el backend confirma el envío de un formulario propio
 * (contacto, captación o recorrido), en lugar de la visita a /formulario-enviado-con-exito que dejó de existir
 * con los formularios de LeadConnector.
 *
 * Conversión "FORMULARIO LEAD GA (1)" (cuenta AW-17494656614, valor 1 COP). La etiqueta `gtag` se carga en index.html.
 * Además se empuja `evento` al dataLayer para que Google Tag Manager siga pudiendo reaccionar.
 */

const ENVIO_A = 'AW-17494656614/CSx-COvoypkbEOaMjZZB';

/** Avisa a Google Ads (y al dataLayer) de un lead enviado con éxito. Sin datos personales. */
export function registrarConversionLead(evento: string, datos: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as any;
  try {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: evento, ...datos });
    if (typeof w.gtag === 'function') {
      w.gtag('event', 'conversion', { send_to: ENVIO_A, value: 1.0, currency: 'COP' });
    }
  } catch {
    // El seguimiento nunca debe romper el formulario.
  }
}
