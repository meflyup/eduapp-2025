import { AnnotationListRelationFilter } from "../annotation/AnnotationListRelationFilter";
import { ClassModelWhereUniqueInput } from "../classModel/ClassModelWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { ParentWhereUniqueInput } from "../parent/ParentWhereUniqueInput";
import { ReadingTaskProgressListRelationFilter } from "../readingTaskProgress/ReadingTaskProgressListRelationFilter";
import { ReadingTaskListRelationFilter } from "../readingTask/ReadingTaskListRelationFilter";

export type StudentWhereInput = {
  annotations?: AnnotationListRelationFilter;
  classModel?: ClassModelWhereUniqueInput;
  dateOfBirth?: DateTimeNullableFilter;
  email?: StringNullableFilter;
  firstName?: StringNullableFilter;
  id?: StringFilter;
  lastName?: StringNullableFilter;
  parent?: ParentWhereUniqueInput;
  phoneNumber?: StringNullableFilter;
  readingTaskProgresses?: ReadingTaskProgressListRelationFilter;
  readingTasks?: ReadingTaskListRelationFilter;
};
