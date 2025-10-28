import { AnnotationWhereUniqueInput } from "../annotation/AnnotationWhereUniqueInput";
import { ReadingTaskWhereUniqueInput } from "../readingTask/ReadingTaskWhereUniqueInput";
import { StudentWhereUniqueInput } from "../student/StudentWhereUniqueInput";

export type ReadingTaskProgressCreateInput = {
  annotation?: AnnotationWhereUniqueInput | null;
  completionDate?: Date | null;
  progressNotes?: string | null;
  readingTask?: ReadingTaskWhereUniqueInput | null;
  status?: string | null;
  student?: StudentWhereUniqueInput | null;
};
