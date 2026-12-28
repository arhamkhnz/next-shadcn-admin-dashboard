export const MAIL_LAYOUT_COOKIE = "mail_panel_layout";

export const MAIL_LIST_PANEL_ID = "mail-message-list-panel";
export const MAIL_DETAIL_PANEL_ID = "mail-message-detail-panel";

const DEFAULT_MAIL_LAYOUT = [38, 62] as const;

export function getMailLayout(cookie?: string): readonly [number, number] {
  if (!cookie) return DEFAULT_MAIL_LAYOUT;

  try {
    const sizes: unknown = JSON.parse(cookie);
    if (!Array.isArray(sizes) || sizes.length !== 2 || !sizes.every(Number.isFinite)) return DEFAULT_MAIL_LAYOUT;

    const [list, detail] = sizes;
    if (list < 30 || detail < 30 || Math.abs(list + detail - 100) > 0.01) return DEFAULT_MAIL_LAYOUT;
    return [list, detail];
  } catch {
    return DEFAULT_MAIL_LAYOUT;
  }
}
