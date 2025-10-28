import { Annotation } from "../annotation/Annotation";
import { BookContent } from "../bookContent/BookContent";
import { ReadingTask } from "../readingTask/ReadingTask";

export type Book = {
  annotations?: Array<Annotation>;
  author: string | null;
  bookContents?: Array<BookContent>;
  createdAt: Date;
  id: string;
  isbn: string | null;
  publishedYear: number | null;
  readingTasks?: Array<ReadingTask>;
  title: string | null;
  updatedAt: Date;
};
