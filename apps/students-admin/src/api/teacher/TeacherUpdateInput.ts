import { ClassModelUpdateManyWithoutTeachersInput } from "./ClassModelUpdateManyWithoutTeachersInput";
import { CourseUpdateManyWithoutTeachersInput } from "./CourseUpdateManyWithoutTeachersInput";

export type TeacherUpdateInput = {
  classes?: ClassModelUpdateManyWithoutTeachersInput;
  courses?: CourseUpdateManyWithoutTeachersInput;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phoneNumber?: string | null;
};
