import { describe, expect, it } from "vitest";
import {
  assignmentSubjectsFor,
  findAssignmentSubject,
  programmeOf,
} from "../lib/assignment-subjects";
import { whatsappLink } from "../lib/business";

describe("assignment subjects", () => {
  it("lists compulsory UG courses without semesters", () => {
    const codes = assignmentSubjectsFor("UG", 3).map((s) => s.courseCode);
    expect(codes).toContain("BEVAE-181");
    expect(codes).toContain("BEGAE-182");
  });
  it("filters BCA by semester", () => {
    const s1 = assignmentSubjectsFor("BCA_NEWOL", 1);
    expect(s1.length).toBeGreaterThan(0);
    expect(s1.every((s) => s.semester === 1)).toBe(true);
  });
  it("finds IGNOU-wide and BCA courses", () => {
    expect(findAssignmentSubject("bpsc-131")?.programme).toBe("BAG");
    expect(programmeOf("BCS-111")).toBe("BCA_NEWOL");
  });
  it("hides WhatsApp links until a number is configured", () => {
    expect(whatsappLink("hi")).toBeNull();
  });
});
