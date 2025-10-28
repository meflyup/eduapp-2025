import { AnnotationListRelationFilter } from "../annotation/AnnotationListRelationFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { BookContentListRelationFilter } from "../bookContent/BookContentListRelationFilter";
import { StringFilter } from "../../util/StringFilter";
import { IntNullableFilter } from "../../util/IntNullableFilter";
import { ReadingTaskListRelationFilter } from "../readingTask/ReadingTaskListRelationFilter";

export type BookWhereInput = {
  annotations?: AnnotationListRelationFilter;
  author?: StringNullableFilter;
  bookContents?: BookContentListRelationFilter;
  id?: StringFilter;
  isbn?: StringNullableFilter;
  publishedYear?: IntNullableFilter;
  readingTasks?: ReadingTaskListRelationFilter;
  title?: StringNullableFilter;
};
