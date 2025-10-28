import { Annotation } from "../annotation/Annotation";
import { Book } from "../book/Book";
import { ReadingTask } from "../readingTask/ReadingTask";

export type BookContent = {
  annotations?: Array<Annotation>;
  book?: Book | null;
  createdAt: Date;
  fileUrl: string | null;
  format: string | null;
  id: string;
  readingTasks?: Array<ReadingTask>;
  updatedAt: Date;
};
