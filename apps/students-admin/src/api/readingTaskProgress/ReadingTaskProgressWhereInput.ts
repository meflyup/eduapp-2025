import { AnnotationWhereUniqueInput } from "../annotation/AnnotationWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { ReadingTaskWhereUniqueInput } from "../readingTask/ReadingTaskWhereUniqueInput";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type ReadingTaskProgressWhereInput = {
  annotation?: AnnotationWhereUniqueInput;
  completionDate?: DateTimeNullableFilter;
  id?: StringFilter;
  progressNotes?: StringNullableFilter;
  readingTask?: ReadingTaskWhereUniqueInput;
  status?: StringNullableFilter;
  student?: StudentWhereUniqueInput;
};
