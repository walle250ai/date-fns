import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

export interface IsBusinessDayOptions extends ContextOptions<Date> {}

export function isBusinessDay(
  date: DateArg<Date> & {},
  options?: IsBusinessDayOptions | undefined,
): boolean {
  const day = toDate(date, options?.in).getDay();
  return day >= 1 && day <= 5;
}
