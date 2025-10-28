import { ClassModelCreateNestedManyWithoutTeachersInput } from "./ClassModelCreateNestedManyWithoutTeachersInput";
import { CourseCreateNestedManyWithoutTeachersInput } from "./CourseCreateNestedManyWithoutTeachersInput";

export type TeacherCreateInput = {
  classes?: ClassModelCreateNestedManyWithoutTeachersInput;
  courses?: CourseCreateNestedManyWithoutTeachersInput;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phoneNumber?: string | null;
};
