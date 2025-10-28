import { AnnotationCreateNestedManyWithoutStudentsInput } from "./AnnotationCreateNestedManyWithoutStudentsInput";
import { ClassModelWhereUniqueInput } from "../classModel/ClassModelWhereUniqueInput";
import { ParentWhereUniqueInput } from "../parent/ParentWhereUniqueInput";
import { ReadingTaskProgressCreateNestedManyWithoutStudentsInput } from "./ReadingTaskProgressCreateNestedManyWithoutStudentsInput";
import { ReadingTaskCreateNestedManyWithoutStudentsInput } from "./ReadingTaskCreateNestedManyWithoutStudentsInput";

export type StudentCreateInput = {
  annotations?: AnnotationCreateNestedManyWithoutStudentsInput;
  classModel?: ClassModelWhereUniqueInput | null;
  dateOfBirth?: Date | null;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  parent?: ParentWhereUniqueInput | null;
  phoneNumber?: string | null;
  readingTaskProgresses?: ReadingTaskProgressCreateNestedManyWithoutStudentsInput;
  readingTasks?: ReadingTaskCreateNestedManyWithoutStudentsInput;
};
