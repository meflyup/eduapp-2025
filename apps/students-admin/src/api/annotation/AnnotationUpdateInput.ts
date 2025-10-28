import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { BookContentWhereUniqueInput } from "../bookContent/BookContentWhereUniqueInput";
import { ReadingTaskProgressUpdateManyWithoutAnnotationsInput } from "./ReadingTaskProgressUpdateManyWithoutAnnotationsInput";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type AnnotationUpdateInput = {
  book?: BookWhereUniqueInput | null;
  bookContent?: BookContentWhereUniqueInput | null;
  comment?: string | null;
  readingTaskProgresses?: ReadingTaskProgressUpdateManyWithoutAnnotationsInput;
  section?: string | null;
  student?: StudentWhereUniqueInput | null;
};
