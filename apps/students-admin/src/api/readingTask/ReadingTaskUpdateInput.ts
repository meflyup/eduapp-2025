import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { BookContentWhereUniqueInput } from "../bookContent/BookContentWhereUniqueInput";
import { ReadingTaskProgressUpdateManyWithoutReadingTasksInput } from "./ReadingTaskProgressUpdateManyWithoutReadingTasksInput";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type ReadingTaskUpdateInput = {
  book?: BookWhereUniqueInput | null;
  bookContent?: BookContentWhereUniqueInput | null;
  description?: string | null;
  dueDate?: Date | null;
  readingTaskProgresses?: ReadingTaskProgressUpdateManyWithoutReadingTasksInput;
  student?: StudentWhereUniqueInput | null;
  title?: string | null;
};
