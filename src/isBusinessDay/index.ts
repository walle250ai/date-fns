import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link isBusinessDay} function options.
 */
export interface IsBusinessDayOptions extends ContextOptions<Date> {}

/**
 * @name isBusinessDay
 * @category Weekday Helpers
 * @summary Does the given date fall on a business day?
 *
 * @description
 * Does the given date fall on a business day? A business day is Monday (`1`) to Friday (`5`).
 *
 * @param date - The date to check
 * @param options - An object with options
 *
 * @returns The date falls on a business day
 *
 * @example
 * // Does 1 September 2014 fall on a business day?
 * const result = isBusinessDay(new Date(2014, 8, 1))
 * //=> true
 *
 * @example
 * // Does 4 October 2014 (Saturday) fall on a business day?
 * const result = isBusinessDay(new Date(2014, 9, 4))
 * //=> false
 */
export function isBusinessDay(
  date: DateArg<Date> & {},
  options?: IsBusinessDayOptions | undefined,
): boolean {
  const day = toDate(date, options?.in).getDay();
  return day >= 1 && day <= 5;
}
