// One list for every course the Assignment Maker supports: IGNOU-wide priority
// courses plus the existing BCA (old + BCA_NEWOL) subjects.
import { prioritySubjects } from "./ignou-catalogue";
import { subjects as bcaSubjects } from "./data";

export type AssignmentProgramme = "UG" | "BAG" | "BCA_NEWOL" | "BCA";
export type AssignmentSubject = {
  courseCode: string;
  title: string;
  hindi?: string;
  semester: number;
  programme: AssignmentProgramme;
};

export const assignmentProgrammes: {
  code: AssignmentProgramme;
  label: string;
  hindi: string;
  hasSemesters: boolean;
}[] = [
  {
    code: "UG",
    label: "Compulsory UG (all BA / B.Com / BSc)",
    hindi: "अनिवार्य स्नातक विषय",
    hasSemesters: false,
  },
  { code: "BAG", label: "BA General (BAG)", hindi: "बीए सामान्य", hasSemesters: false },
  { code: "BCA_NEWOL", label: "BCA_NEWOL (current)", hindi: "बीसीए (नया)", hasSemesters: true },
  { code: "BCA", label: "BCA (old)", hindi: "बीसीए (पुराना)", hasSemesters: true },
];

export const assignmentSubjects: AssignmentSubject[] = [
  ...prioritySubjects.map((s) => ({
    courseCode: s.courseCode,
    title: s.title,
    hindi: s.hindi,
    semester: 1,
    programme: s.programme as AssignmentProgramme,
  })),
  ...bcaSubjects.map((s) => ({
    courseCode: s.courseCode,
    title: s.title,
    semester: s.semester,
    programme: s.programme as AssignmentProgramme,
  })),
];

export function programmeHasSemesters(p: AssignmentProgramme) {
  return assignmentProgrammes.find((x) => x.code === p)?.hasSemesters ?? false;
}

export function assignmentSubjectsFor(programme: AssignmentProgramme, semester?: number) {
  return assignmentSubjects.filter(
    (s) =>
      s.programme === programme &&
      (!programmeHasSemesters(programme) || semester === undefined || s.semester === semester),
  );
}

export function findAssignmentSubject(courseCode: string, programme?: AssignmentProgramme) {
  const code = courseCode.toUpperCase();
  return (
    assignmentSubjects.find(
      (s) => s.courseCode.toUpperCase() === code && (!programme || s.programme === programme),
    ) ?? assignmentSubjects.find((s) => s.courseCode.toUpperCase() === code)
  );
}

/** Find which programme a saved course belongs to (BCA_NEWOL wins for shared BCA codes). */
export function programmeOf(courseCode: string): AssignmentProgramme {
  return findAssignmentSubject(courseCode)?.programme ?? "BCA_NEWOL";
}
