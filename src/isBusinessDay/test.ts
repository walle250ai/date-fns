import { tz } from "@date-fns/tz";
import { describe, expect, it } from "vitest";
import type { ContextOptions, DateArg } from "../types.ts";
import { isBusinessDay } from "./index.ts";

describe("isBusinessDay", () => {
  it("returns true if the given date is Monday", () => {
    const result = isBusinessDay(new Date(2014, 8 /* Sep */, 22));
    expect(result).toBe(true);
  });

  it("returns true if the given date is Friday", () => {
    const result = isBusinessDay(new Date(2014, 8 /* Sep */, 26));
    expect(result).toBe(true);
  });

  it("returns false if the given date is Saturday", () => {
    const result = isBusinessDay(new Date(2014, 9 /* Oct */, 4));
    expect(result).toBe(false);
  });

  it("returns false if the given date is Sunday", () => {
    const result = isBusinessDay(new Date(2014, 9 /* Oct */, 5));
    expect(result).toBe(false);
  });

  it("accepts a timestamp", () => {
    const result = isBusinessDay(new Date(2014, 8 /* Sep */, 22).getTime());
    expect(result).toBe(true);
  });

  it("returns false if the given date is `Invalid Date`", () => {
    const result = isBusinessDay(new Date(NaN));
    expect(result).toBe(false);
  });

  describe("context", () => {
    it("allows to specify the context", () => {
      expect(
        isBusinessDay("2024-08-18T15:00:00Z", {
          in: tz("Asia/Singapore"),
        }),
      ).toBe(false);
      expect(
        isBusinessDay("2024-08-18T16:00:00Z", {
          in: tz("Asia/Singapore"),
        }),
      ).toBe(true);
      expect(
        isBusinessDay("2024-08-16T15:00:00Z", {
          in: tz("America/New_York"),
        }),
      ).toBe(true);
      expect(
        isBusinessDay("2024-08-17T04:00:00Z", {
          in: tz("America/New_York"),
        }),
      ).toBe(false);
    });

    it("doesn't enforce argument and context to be of the same type", () => {
      function _test<DateType extends Date, ResultDate extends Date = DateType>(
        arg: DateArg<DateType>,
        options?: ContextOptions<ResultDate>,
      ) {
        isBusinessDay(arg, { in: options?.in });
      }
    });
  });
});
