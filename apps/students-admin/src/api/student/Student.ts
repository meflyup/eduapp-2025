import { Annotation } from "../annotation/Annotation";
import { ClassModel } from "../classModel/ClassModel";
import { Parent } from "../parent/Parent";
import { ReadingTaskProgress } from "../readingTaskProgress/ReadingTaskProgress";
import { ReadingTask } from "../readingTask/ReadingTask";

export type Student = {
  annotations?: Array<Annotation>;
  classModel?: ClassModel | null;
  createdAt: Date;
  dateOfBirth: Date | null;
  email: string | null;
  firstName: string | null;
  id: string;
  lastName: string | null;
  parent?: Parent | null;
  phoneNumber: string | null;
  readingTaskProgresses?: Array<ReadingTaskProgress>;
  readingTasks?: Array<ReadingTask>;
  updatedAt: Date;
};
