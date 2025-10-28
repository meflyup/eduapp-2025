import { AnnotationListRelationFilter } from "../annotation/AnnotationListRelationFilter";
import { BookWhereUniqueInput } from "../book/BookWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { ReadingTaskListRelationFilter } from "../readingTask/ReadingTaskListRelationFilter";

export type BookContentWhereInput = {
  annotations?: AnnotationListRelationFilter;
  book?: BookWhereUniqueInput;
  fileUrl?: StringNullableFilter;
  format?: StringNullableFilter;
  id?: StringFilter;
  readingTasks?: ReadingTaskListRelationFilter;
};
