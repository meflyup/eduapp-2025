import { Student } from "../student/Student";
import { Teacher } from "../teacher/Teacher";

export type ClassModel = {
  createdAt: Date;
  id: string;
  name: string | null;
  students?: Array<Student>;
  teacher?: Teacher | null;
  updatedAt: Date;
};
