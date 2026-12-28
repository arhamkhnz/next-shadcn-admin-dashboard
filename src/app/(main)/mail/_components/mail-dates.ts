import { differenceInDays } from "date-fns/differenceInDays";
import { format } from "date-fns/format";
import { formatDistance } from "date-fns/formatDistance";

export function formatMailDates(receivedAt: string, now: Date) {
  const date = new Date(receivedAt);
  return {
    listDate:
      differenceInDays(now, date) <= 3 ? formatDistance(date, now, { addSuffix: true }) : format(date, "d MMM yyyy"),
    detailDate: format(date, "EEE, d MMM yyyy, h:mm a"),
  };
}
