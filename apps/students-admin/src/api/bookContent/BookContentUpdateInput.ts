import { AnnotationUpdateManyWithoutBookContentsInput } from "./AnnotationUpdateManyWithoutBookContentsInput";
import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { ReadingTaskUpdateManyWithoutBookContentsInput } from "./ReadingTaskUpdateManyWithoutBookContentsInput";

export type BookContentUpdateInput = {
  annotations?: AnnotationUpdateManyWithoutBookContentsInput;
  book?: BookWhereUniqueInput | null;
  fileUrl?: string | null;
  format?: string | null;
  readingTasks?: ReadingTaskUpdateManyWithoutBookContentsInput;
};
