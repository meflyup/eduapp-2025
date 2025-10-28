import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StudentListRelationFilter } from "../student/StudentListRelationFilter";
import { TeacherWhereUniqueInput } from "../teacher/TeacherWhereUniqueInput";

export type ClassModelWhereInput = {
  id?: StringFilter;
  name?: StringNullableFilter;
  students?: StudentListRelationFilter;
  teacher?: TeacherWhereUniqueInput;
};
