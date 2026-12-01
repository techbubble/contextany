import { describe, it, expect } from "vitest";
import { composeContext } from "../src/lib/compose.js";
import { scanSecrets } from "../src/lib/secrets.js";
import { validateHandle, checkSize } from "../src/lib/text.js";
import { newToken, isTokenShape } from "../src/lib/tokens.js";

describe("composeContext", () => {
  const base = { handle: "dana", displayName: "Dana", personaName: "Work", name: "Code review", description: "Review PRs", body: "## Rules\n- Be specific" };

  it("orders global, persona, named", () => {
    const out = composeContext({ ...base, globalBody: "I am Dana.", personaBody: "Staff engineer." });
    const g = out.indexOf("# About me");
    const p = out.indexOf("# Persona: Work");
    const n = out.indexOf("# Task context: Code review");
    expect(g).toBeGreaterThan(0);
    expect(p).toBeGreaterThan(g);
    expect(n).toBeGreaterThan(p);
    expect(out).toContain("- Be specific");
  });

  it("skips empty layers", () => {
    const out = composeContext({ ...base, globalBody: "  ", personaBody: "" });
    expect(out).not.toContain("# About me");
    expect(out).not.toContain("# Persona:");
    expect(out).toContain("# Task context: Code review");
  });
});

describe("scanSecrets", () => {
  it("flags common credentials", () => {
    expect(scanSecrets("key AKIAABCDEFGHIJKLMNOP")).toContain("AWS access key");
    expect(scanSecrets("-----BEGIN RSA PRIVATE KEY-----")).toContain("private key block");
    expect(scanSecrets("postgres://user:hunter2@db.example.com/x")).toContain("connection string with password");
    expect(scanSecrets("card 4242 4242 4242 4242")).toContain("card number");
  });

  it("passes ordinary text", () => {
    expect(scanSecrets("## Rules\n- Use short sentences. Call 555-0100 for help.")).toEqual([]);
  });
});

describe("validateHandle", () => {
  it("accepts valid handles", () => {
    expect(validateHandle("Dana-K").handle).toBe("dana-k");
  });
  it("rejects bad or reserved handles", () => {
    expect(validateHandle("ab").error).toBeTruthy();
    expect(validateHandle("-dana").error).toBeTruthy();
    expect(validateHandle("admin").error).toBeTruthy();
    expect(validateHandle("da--na").error).toBeTruthy();
  });
});

describe("limits and tokens", () => {
  it("enforces layer caps", () => {
    expect(checkSize("global", "x".repeat(12000))).toBeNull();
    expect(checkSize("global", "x".repeat(12001))).toMatch(/Condense/);
  });
  it("generates well-formed tokens", () => {
    const t = newToken();
    expect(isTokenShape(t)).toBe(true);
    expect(newToken()).not.toBe(t);
  });
});

describe("placeholder note", () => {
  it("is included in composed and library markdown", async () => {
    const { PLACEHOLDER_NOTE } = await import("../src/lib/config.js");
    const { libraryMarkdown } = await import("../src/lib/library-markdown.js");
    const composed = composeContext({ handle: "d", personaName: "W", name: "N", body: "x" });
    expect(composed).toContain(PLACEHOLDER_NOTE);
    expect(libraryMarkdown({ title: "T", description: "D", body: "B" })).toContain(PLACEHOLDER_NOTE);
  });
});
