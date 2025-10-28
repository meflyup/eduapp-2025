import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { BookContentWhereUniqueInput } from "../bookContent/BookContentWhereUniqueInput";
import { ReadingTaskProgressCreateNestedManyWithoutAnnotationsInput } from "./ReadingTaskProgressCreateNestedManyWithoutAnnotationsInput";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type AnnotationCreateInput = {
  book?: BookWhereUniqueInput | null;
  bookContent?: BookContentWhereUniqueInput | null;
  comment?: string | null;
  readingTaskProgresses?: ReadingTaskProgressCreateNestedManyWithoutAnnotationsInput;
  section?: string | null;
  student?: StudentWhereUniqueInput | null;
};
