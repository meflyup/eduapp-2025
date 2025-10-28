import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { BookContentWhereUniqueInput } from "../bookContent/BookContentWhereUniqueInput";
import { ReadingTaskProgressCreateNestedManyWithoutReadingTasksInput } from "./ReadingTaskProgressCreateNestedManyWithoutReadingTasksInput";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type ReadingTaskCreateInput = {
  book?: BookWhereUniqueInput | null;
  bookContent?: BookContentWhereUniqueInput | null;
  description?: string | null;
  dueDate?: Date | null;
  readingTaskProgresses?: ReadingTaskProgressCreateNestedManyWithoutReadingTasksInput;
  student?: StudentWhereUniqueInput | null;
  title?: string | null;
};
