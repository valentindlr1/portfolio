import { describe, expect, it } from "vitest";
import { COOLDOWN_MIN, OPEN_MIN, shouldNotify } from "./shouldNotify.ts";

describe("shouldNotify", () => {
  it("stays quiet while the chat is open, even if no email was ever sent", () => {
    expect(shouldNotify({ seenAgo: 0, notifiedAgo: null })).toEqual({ send: false, reason: "open" });
    expect(shouldNotify({ seenAgo: 0, notifiedAgo: 120 })).toEqual({ send: false, reason: "open" });
  });

  it("stops treating the chat as open at exactly OPEN_MIN", () => {
    expect(shouldNotify({ seenAgo: OPEN_MIN - 0.01, notifiedAgo: null }).send).toBe(false);
    expect(shouldNotify({ seenAgo: OPEN_MIN, notifiedAgo: null })).toEqual({ send: true, reason: "first" });
  });

  it("sends the first email to someone who was never notified", () => {
    expect(shouldNotify({ seenAgo: null, notifiedAgo: null })).toEqual({ send: true, reason: "first" });
  });

  it("does not email twice within the cooldown if they haven't come back", () => {
    expect(shouldNotify({ seenAgo: null, notifiedAgo: 10 })).toEqual({ send: false, reason: "cooldown" });
    expect(shouldNotify({ seenAgo: 60, notifiedAgo: 10 })).toEqual({ send: false, reason: "cooldown" });
  });

  it("ends the cooldown at exactly COOLDOWN_MIN", () => {
    expect(shouldNotify({ seenAgo: null, notifiedAgo: COOLDOWN_MIN - 0.01 }).send).toBe(false);
    expect(shouldNotify({ seenAgo: null, notifiedAgo: COOLDOWN_MIN })).toEqual({ send: true, reason: "longAgo" });
  });

  it("skips the cooldown when they came back after the last email", () => {
    expect(shouldNotify({ seenAgo: 5, notifiedAgo: 10 })).toEqual({ send: true, reason: "cameBack" });
  });

  it("does not count a visit at the same moment as the email as coming back", () => {
    expect(shouldNotify({ seenAgo: 10, notifiedAgo: 10 })).toEqual({ send: false, reason: "cooldown" });
  });
});
