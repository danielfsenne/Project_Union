import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  getPollStatus,
  formatDate,
  getTotalVotes,
  getVotePercentage,
  STATUS_LABELS,
} from "@/lib/utils";

describe("getPollStatus", () => {
  it("returns not_started when current time is before start_date", () => {
    const poll = {
      start_date: new Date(Date.now() + 86400000).toISOString(),
      end_date: new Date(Date.now() + 86400000 * 7).toISOString(),
    };
    expect(getPollStatus(poll)).toBe("not_started");
  });

  it("returns ongoing when current time is between start and end", () => {
    const poll = {
      start_date: new Date(Date.now() - 86400000).toISOString(),
      end_date: new Date(Date.now() + 86400000).toISOString(),
    };
    expect(getPollStatus(poll)).toBe("ongoing");
  });

  it("returns finished when current time is after end_date", () => {
    const poll = {
      start_date: new Date(Date.now() - 86400000 * 7).toISOString(),
      end_date: new Date(Date.now() - 86400000).toISOString(),
    };
    expect(getPollStatus(poll)).toBe("finished");
  });
});

describe("getTotalVotes", () => {
  it("sums all option votes", () => {
    const options = [{ votes: 10 }, { votes: 5 }, { votes: 3 }];
    expect(getTotalVotes(options)).toBe(18);
  });

  it("returns 0 for empty array", () => {
    expect(getTotalVotes([])).toBe(0);
  });

  it("returns 0 when all options have 0 votes", () => {
    const options = [{ votes: 0 }, { votes: 0 }];
    expect(getTotalVotes(options)).toBe(0);
  });
});

describe("getVotePercentage", () => {
  it("calculates percentage correctly", () => {
    expect(getVotePercentage(30, 100)).toBe(30);
  });

  it("rounds to nearest integer", () => {
    expect(getVotePercentage(1, 3)).toBe(33);
  });

  it("returns 0 when total is 0", () => {
    expect(getVotePercentage(0, 0)).toBe(0);
  });

  it("returns 100 when all votes are for one option", () => {
    expect(getVotePercentage(10, 10)).toBe(100);
  });
});

describe("STATUS_LABELS", () => {
  it("has correct labels for all statuses", () => {
    expect(STATUS_LABELS.not_started).toBe("Não iniciado");
    expect(STATUS_LABELS.ongoing).toBe("Em andamento");
    expect(STATUS_LABELS.finished).toBe("Finalizado");
  });
});
