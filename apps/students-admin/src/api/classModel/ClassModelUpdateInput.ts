import { StudentUpdateManyWithoutClassModelsInput } from "./StudentUpdateManyWithoutClassModelsInput";
import { TeacherWhereUniqueInput } from "../teacher/TeacherWhereUniqueInput";

export type ClassModelUpdateInput = {
  name?: string | null;
  students?: StudentUpdateManyWithoutClassModelsInput;
  teacher?: TeacherWhereUniqueInput | null;
};
