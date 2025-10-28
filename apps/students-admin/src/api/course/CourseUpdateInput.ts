import { TeacherWhereUniqueInput } from "../teacher/TeacherWhereUniqueInput";

export type CourseUpdateInput = {
  description?: string | null;
  endDate?: Date | null;
  startDate?: Date | null;
  teacher?: TeacherWhereUniqueInput | null;
  title?: string | null;
};
