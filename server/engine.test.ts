import { describe, expect, it } from "vitest";
import {
  DEFAULT_PARAMS,
  buildStrategySignals,
  sizeBacktestLots,
  type Candle,
} from "../client/src/lib/engine";

function candles(
  values: Array<[number, number, number, number, number]>,
  start = Date.UTC(2026, 0, 1, 7)
) {
  return values.map(
    ([o, h, l, c, v], i): Candle => ({ t: start + i * 300_000, o, h, l, c, v })
  );
}

const config = {
  strategy: "liquidity" as const,
  params: { ...DEFAULT_PARAMS, lookback: 8, rr: 2, atrMult: 1.5 },
  interval: "5m" as const,
  bars: 100,
  balance: 10_000,
  spread: 0,
  commissionPerLot: 0,
};

describe("backtest risk sizing", () => {
  it("rejects risk budgets below the minimum lot instead of increasing risk", () => {
    expect(sizeBacktestLots(10, 1, 100)).toBeNull();
    expect(sizeBacktestLots(0, 1, 10)).toBeNull();
    expect(sizeBacktestLots(10_000, 0, 10)).toBeNull();
  });

  it("rounds lot size down so modeled stop loss stays within the budget", () => {
    const lots = sizeBacktestLots(10_000, 1, 40);
    expect(lots).toBe(0.02);
    expect(lots! * 40 * 100).toBeLessThanOrEqual(100);
  });

  it("includes round-trip spread and commissions in the stop-risk budget", () => {
    const lots = sizeBacktestLots(10_000, 1, 40, 0.5, 5);
    expect(lots).toBe(0.02);
    expect(lots! * ((40 + 0.5) * 100 + 5 * 2)).toBeLessThanOrEqual(100);
    expect(sizeBacktestLots(10_000, 1, 40, -0.1, 0)).toBeNull();
  });
});

describe("Liquidity Sweep + MSS engine", () => {
  it("fails closed when there are not enough candles", () => {
    const signals = buildStrategySignals(
      candles([[100, 101, 99, 100, 1]]),
      config
    );
    expect(signals.every(signal => signal === null)).toBe(true);
  });

  it("does not enter on a sweep spike without MSS and retrace", () => {
    const rows: Array<[number, number, number, number, number]> = [];
    for (let i = 0; i < 20; i++) rows.push([100, 101, 99, 100, 1]);
    rows.push([100, 101, 95, 99.5, 1]);
    rows.push([99.5, 100, 98, 99, 1]);
    rows.push([99, 99.5, 97, 98, 1]);
    expect(
      buildStrategySignals(candles(rows), config).every(
        signal => signal === null
      )
    ).toBe(true);
  });

  it("keeps every buy signal's stop below entry and target above entry", () => {
    const rows: Array<[number, number, number, number, number]> = [];
    for (let i = 0; i < 20; i++) rows.push([100, 101, 99, 100, 1]);
    rows.push([100, 101, 95, 99.5, 1]);
    rows.push([99.5, 100, 98, 99, 1]);
    rows.push([99, 103, 98.8, 102.5, 1]);
    rows.push([102.5, 103, 100.5, 101.5, 1]);
    const signals = buildStrategySignals(candles(rows), config).filter(Boolean);
    for (const signal of signals) {
      expect(signal!.side).toBe("buy");
      expect(signal!.stop).toBeLessThan(signal!.ref);
      expect(signal!.target).toBeGreaterThan(signal!.ref);
    }
  });

  it("keeps every sell signal's stop above entry and target below entry", () => {
    const rows: Array<[number, number, number, number, number]> = [];
    for (let i = 0; i < 20; i++) rows.push([100, 101, 99, 100, 1]);
    rows.push([100, 105, 99, 100.5, 1]); // BSL sweep
    rows.push([100.5, 102, 99.5, 101, 1]);
    rows.push([101, 101.2, 96, 97, 1]); // bearish MSS/displacement
    rows.push([97, 99.5, 96.5, 98.8, 1]); // bearish gap/order-block retrace
    const signals = buildStrategySignals(candles(rows), config).filter(Boolean);
    for (const signal of signals) {
      expect(signal!.side).toBe("sell");
      expect(signal!.stop).toBeGreaterThan(signal!.ref);
      expect(signal!.target).toBeLessThan(signal!.ref);
    }
  });
});
