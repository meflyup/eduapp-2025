import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { BookContentWhereUniqueInput } from "../bookContent/BookContentWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { ReadingTaskProgressListRelationFilter } from "../readingTaskProgress/ReadingTaskProgressListRelationFilter";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type ReadingTaskWhereInput = {
  book?: BookWhereUniqueInput;
  bookContent?: BookContentWhereUniqueInput;
  description?: StringNullableFilter;
  dueDate?: DateTimeNullableFilter;
  id?: StringFilter;
  readingTaskProgresses?: ReadingTaskProgressListRelationFilter;
  student?: StudentWhereUniqueInput;
  title?: StringNullableFilter;
};
