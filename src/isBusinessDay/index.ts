import { startOfDay } from "../startOfDay/index.ts";
import { toDate } from "../toDate/index.ts";
import type { ContextOptions, DateArg } from "../types.ts";

/**
 * The {@link isBusinessDay} function options.
 */
export interface IsBusinessDayOptions extends ContextOptions<Date> {
  /**
   * An array of dates to be considered as holidays.
   * Holidays are checked by comparing the year, month, and day only
   * (time components are ignored).
   */
  holidays?: Array<DateArg<Date> & {}>;
}

/**
 * @name isBusinessDay
 * @category Weekday Helpers
 * @summary Does the given date fall on a business day?
 *
 * @description
 * Does the given date fall on a business day? A business day is Monday (`1`) to Friday (`5`),
 * excluding any dates specified in the `holidays` option.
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
 *
 * @example
 * // Does 1 January 2024 (Monday, New Year's Day) fall on a business day?
 * const result = isBusinessDay(new Date(2024, 0, 1), {
 *   holidays: [new Date(2024, 0, 1)]
 * })
 * //=> false
 */
export function isBusinessDay(
  date: DateArg<Date> & {},
  options?: IsBusinessDayOptions | undefined,
): boolean {
  const context = options?.in;
  const _date = toDate(date, context);

  if (options?.holidays && options.holidays.length > 0) {
    const dateStart = +startOfDay(_date, { in: context });
    for (const holiday of options.holidays) {
      const holidayDate = toDate(holiday, context);
      if (+startOfDay(holidayDate, { in: context }) === dateStart) {
        return false;
      }
    }
  }

  const day = _date.getDay();
  return day >= 1 && day <= 5;
}
