import { AnnotationUpdateManyWithoutBooksInput } from "./AnnotationUpdateManyWithoutBooksInput";
import { BookContentUpdateManyWithoutBooksInput } from "./BookContentUpdateManyWithoutBooksInput";
import { ReadingTaskUpdateManyWithoutBooksInput } from "./ReadingTaskUpdateManyWithoutBooksInput";

export type BookUpdateInput = {
  annotations?: AnnotationUpdateManyWithoutBooksInput;
  author?: string | null;
  bookContents?: BookContentUpdateManyWithoutBooksInput;
  isbn?: string | null;
  publishedYear?: number | null;
  readingTasks?: ReadingTaskUpdateManyWithoutBooksInput;
  title?: string | null;
};
