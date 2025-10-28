import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { BookContentWhereUniqueInput } from "../bookContent/BookContentWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { ReadingTaskProgressListRelationFilter } from "../readingTaskProgress/ReadingTaskProgressListRelationFilter";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type AnnotationWhereInput = {
  book?: BookWhereUniqueInput;
  bookContent?: BookContentWhereUniqueInput;
  comment?: StringNullableFilter;
  id?: StringFilter;
  readingTaskProgresses?: ReadingTaskProgressListRelationFilter;
  section?: StringNullableFilter;
  student?: StudentWhereUniqueInput;
};
