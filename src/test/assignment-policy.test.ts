import { describe, expect, it } from "vitest";
import { academicSession, assignmentAction, isOfficialIgnouUrl } from "../lib/assignment-policy";
describe("original assignment policy", () => {
  it("fetches the original paper when no upload or text exists", () => expect(assignmentAction("", false, false, false)).toBe("fetch_original"));
  it("never substitutes questions for an unread upload", () => expect(assignmentAction("", true, false, false)).toBe("upload_unread"));
  it("blocks solving until the official paper is approved", () => expect(assignmentAction("Q1 real question", false, false, true)).toBe("blocked"));
  it("blocks solving while OCR is running", () => expect(assignmentAction("old text", true, true, false)).toBe("blocked"));
  it("solves only supplied or approved text", () => expect(assignmentAction("Q1 real question", false, false, false)).toBe("solve"));
  it("maps July to its academic year", () => expect(academicSession(2026, "July")).toBe("2026-27"));
  it("maps January to the previous July academic year", () => expect(academicSession(2027, "January")).toBe("2026-27"));
  it("accepts only HTTPS official IGNOU hosts", () => {
    expect(isOfficialIgnouUrl("https://webservices.ignou.ac.in/assignments/a.pdf")).toBe(true);
    expect(isOfficialIgnouUrl("https://ignou.ac.in/a.pdf")).toBe(true);
    expect(isOfficialIgnouUrl("https://ignou.ac.in.evil.example/a.pdf")).toBe(false);
    expect(isOfficialIgnouUrl("https://example.org/ignou.ac.in/a.pdf")).toBe(false);
    expect(isOfficialIgnouUrl("http://ignou.ac.in/a.pdf")).toBe(false);
  });
});
