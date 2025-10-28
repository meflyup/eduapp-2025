import { Book } from "../book/Book";
import { BookContent } from "../bookContent/BookContent";
import { ReadingTaskProgress } from "../readingTaskProgress/ReadingTaskProgress";
import { Student } from "../student/Student";

export type Annotation = {
  book?: Book | null;
  bookContent?: BookContent | null;
  comment: string | null;
  createdAt: Date;
  id: string;
  readingTaskProgresses?: Array<ReadingTaskProgress>;
  section: string | null;
  student?: Student | null;
  updatedAt: Date;
};
