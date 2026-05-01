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

  describe("holidays", () => {
    it("returns false if the given date is a weekday but in the holidays list", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 1), {
        holidays: [new Date(2024, 0, 1)],
      });
      expect(result).toBe(false);
    });

    it("returns false if the given date is a weekend and also in the holidays list", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 6), {
        holidays: [new Date(2024, 0, 6)],
      });
      expect(result).toBe(false);
    });

    it("behaves the same as without holidays when an empty holidays array is passed", () => {
      expect(
        isBusinessDay(new Date(2014, 8 /* Sep */, 22), { holidays: [] }),
      ).toBe(true);
      expect(
        isBusinessDay(new Date(2014, 9 /* Oct */, 4), { holidays: [] }),
      ).toBe(false);
    });

    it("ignores time components when comparing dates", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 1, 14, 30, 0), {
        holidays: [new Date(2024, 0, 1, 9, 0, 0)],
      });
      expect(result).toBe(false);
    });

    it("accepts timestamps in the holidays list", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 1), {
        holidays: [new Date(2024, 0, 1).getTime()],
      });
      expect(result).toBe(false);
    });

    it("accepts date strings in the holidays list", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 1), {
        holidays: ["2024-01-01"],
      });
      expect(result).toBe(false);
    });

    it("returns true if the given date is a weekday and not in the holidays list", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 2), {
        holidays: [new Date(2024, 0, 1)],
      });
      expect(result).toBe(true);
    });

    it("checks against multiple holidays", () => {
      const result = isBusinessDay(new Date(2024, 0 /* Jan */, 1), {
        holidays: [
          new Date(2023, 11, 25),
          new Date(2024, 0, 1),
          new Date(2024, 0, 15),
        ],
      });
      expect(result).toBe(false);
    });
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

    it("allows to specify the context with holidays", () => {
      expect(
        isBusinessDay("2024-01-01T15:00:00Z", {
          in: tz("Asia/Singapore"),
          holidays: ["2024-01-01"],
        }),
      ).toBe(false);
      expect(
        isBusinessDay("2024-01-01T16:00:00Z", {
          in: tz("Asia/Singapore"),
          holidays: ["2024-01-03"],
        }),
      ).toBe(true);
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
