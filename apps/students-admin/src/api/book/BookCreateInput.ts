import { AnnotationCreateNestedManyWithoutBooksInput } from "./AnnotationCreateNestedManyWithoutBooksInput";
import { BookContentCreateNestedManyWithoutBooksInput } from "./BookContentCreateNestedManyWithoutBooksInput";
import { ReadingTaskCreateNestedManyWithoutBooksInput } from "./ReadingTaskCreateNestedManyWithoutBooksInput";

export type BookCreateInput = {
  annotations?: AnnotationCreateNestedManyWithoutBooksInput;
  author?: string | null;
  bookContents?: BookContentCreateNestedManyWithoutBooksInput;
  isbn?: string | null;
  publishedYear?: number | null;
  readingTasks?: ReadingTaskCreateNestedManyWithoutBooksInput;
  title?: string | null;
};
