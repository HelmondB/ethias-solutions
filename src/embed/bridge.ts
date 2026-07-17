/**
 * postMessage bridge between the Ethias Solutions embed and its host (AEM page).
 *
 * Outbound message envelope:
 *   { source: 'ethias-embed', type: string, payload?: unknown }
 *
 * Inbound (host -> embed) messages are accepted with the same envelope and
 * a matching `source: 'ethias-host'`.
 */

export const EMBED_SOURCE = 'ethias-embed';
export const HOST_SOURCE = 'ethias-host';

export type EmbedMessageType =
  | 'embed:ready'
  | 'embed:resize'
  | 'embed:navigate'
  | 'embed:submitQuote'
  | 'embed:track';

export type HostMessageType =
  | 'host:config'
  | 'host:submitResult';

interface EmbedMessage {
  source: typeof EMBED_SOURCE;
  type: EmbedMessageType;
  payload?: unknown;
}

interface HostMessage {
  source: typeof HOST_SOURCE;
  type: HostMessageType;
  payload?: unknown;
}

/** Send a message to the parent window (the AEM page hosting the iframe). */
export function sendToHost(type: EmbedMessageType, payload?: unknown, targetOrigin: string = '*') {
  if (typeof window === 'undefined' || window.parent === window) return;
  const msg: EmbedMessage = { source: EMBED_SOURCE, type, payload };
  window.parent.postMessage(msg, targetOrigin);
}

/** Subscribe to messages coming from the host. Returns an unsubscribe. */
export function onHostMessage(handler: (type: HostMessageType, payload: unknown, origin: string) => void) {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: MessageEvent) => {
    const data = e.data as HostMessage | undefined;
    if (!data || data.source !== HOST_SOURCE) return;
    handler(data.type, data.payload, e.origin);
  };
  window.addEventListener('message', listener);
  return () => window.removeEventListener('message', listener);
}

/** Observe document height and emit `embed:resize` so the host can autosize the iframe. */
export function startResizeReporter(targetOrigin: string = '*') {
  if (typeof window === 'undefined' || typeof ResizeObserver === 'undefined') return () => {};
  let last = 0;
  const emit = () => {
    const h = Math.max(
      document.documentElement.scrollHeight,
      document.body?.scrollHeight ?? 0,
    );
    if (h !== last) {
      last = h;
      sendToHost('embed:resize', { height: h }, targetOrigin);
    }
  };
  const ro = new ResizeObserver(() => emit());
  ro.observe(document.documentElement);
  if (document.body) ro.observe(document.body);
  const interval = window.setInterval(emit, 1000); // safety net
  emit();
  return () => {
    ro.disconnect();
    window.clearInterval(interval);
  };
}
