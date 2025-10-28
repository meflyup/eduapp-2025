import { ClassModel } from "../classModel/ClassModel";
import { Course } from "../course/Course";

export type Teacher = {
  classes?: Array<ClassModel>;
  courses?: Array<Course>;
  createdAt: Date;
  email: string | null;
  firstName: string | null;
  id: string;
  lastName: string | null;
  phoneNumber: string | null;
  updatedAt: Date;
};
