/** Use lowercase keys and keep personal data out of the event name and params. */
export function getEventProps(name: string, params: Record<string, string> = {}) {
  const attributes: Record<string, string> = { "data-kobbe-event": name };

  for (const [key, value] of Object.entries(params)) {
    attributes[`data-kobbe-event-${key}`] = value;
  }

  return attributes;
}
