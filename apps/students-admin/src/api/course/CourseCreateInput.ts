import { TeacherWhereUniqueInput } from "../teacher/TeacherWhereUniqueInput";

export type CourseCreateInput = {
  description?: string | null;
  endDate?: Date | null;
  startDate?: Date | null;
  teacher?: TeacherWhereUniqueInput | null;
  title?: string | null;
};
