import { AnnotationCreateNestedManyWithoutBookContentsInput } from "./AnnotationCreateNestedManyWithoutBookContentsInput";
import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { ReadingTaskCreateNestedManyWithoutBookContentsInput } from "./ReadingTaskCreateNestedManyWithoutBookContentsInput";

export type BookContentCreateInput = {
  annotations?: AnnotationCreateNestedManyWithoutBookContentsInput;
  book?: BookWhereUniqueInput | null;
  fileUrl?: string | null;
  format?: string | null;
  readingTasks?: ReadingTaskCreateNestedManyWithoutBookContentsInput;
};
