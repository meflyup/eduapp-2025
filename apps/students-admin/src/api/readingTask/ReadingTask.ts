import { Book } from "../book/Book";
import { BookContent } from "../bookContent/BookContent";
import { ReadingTaskProgress } from "../readingTaskProgress/ReadingTaskProgress";
import { Student } from "../student/Student";

export type ReadingTask = {
  book?: Book | null;
  bookContent?: BookContent | null;
  createdAt: Date;
  description: string | null;
  dueDate: Date | null;
  id: string;
  readingTaskProgresses?: Array<ReadingTaskProgress>;
  student?: Student | null;
  title: string | null;
  updatedAt: Date;
};
