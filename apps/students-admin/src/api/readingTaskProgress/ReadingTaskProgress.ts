import { Annotation } from "../annotation/Annotation";
import { ReadingTask } from "../readingTask/ReadingTask";
import { Student } from "../student/Student";

export type ReadingTaskProgress = {
  annotation?: Annotation | null;
  completionDate: Date | null;
  createdAt: Date;
  id: string;
  progressNotes: string | null;
  readingTask?: ReadingTask | null;
  status: string | null;
  student?: Student | null;
  updatedAt: Date;
};
