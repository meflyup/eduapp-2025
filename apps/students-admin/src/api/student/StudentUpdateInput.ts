import { AnnotationUpdateManyWithoutStudentsInput } from "./AnnotationUpdateManyWithoutStudentsInput";
import { ClassModelWhereUniqueInput } from "../classModel/ClassModelWhereUniqueInput";
import { ParentWhereUniqueInput } from "../parent/ParentWhereUniqueInput";
import { ReadingTaskProgressUpdateManyWithoutStudentsInput } from "./ReadingTaskProgressUpdateManyWithoutStudentsInput";
import { ReadingTaskUpdateManyWithoutStudentsInput } from "./ReadingTaskUpdateManyWithoutStudentsInput";

export type StudentUpdateInput = {
  annotations?: AnnotationUpdateManyWithoutStudentsInput;
  classModel?: ClassModelWhereUniqueInput | null;
  dateOfBirth?: Date | null;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  parent?: ParentWhereUniqueInput | null;
  phoneNumber?: string | null;
  readingTaskProgresses?: ReadingTaskProgressUpdateManyWithoutStudentsInput;
  readingTasks?: ReadingTaskUpdateManyWithoutStudentsInput;
};
