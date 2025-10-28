import { StudentCreateNestedManyWithoutClassModelsInput } from "./StudentCreateNestedManyWithoutClassModelsInput";
import { TeacherWhereUniqueInput } from "../teacher/TeacherWhereUniqueInput";

export type ClassModelCreateInput = {
  name?: string | null;
  students?: StudentCreateNestedManyWithoutClassModelsInput;
  teacher?: TeacherWhereUniqueInput | null;
};
