import { StudentUpdateManyWithoutParentsInput } from "./StudentUpdateManyWithoutParentsInput";

export type ParentUpdateInput = {
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  phoneNumber?: string | null;
  students?: StudentUpdateManyWithoutParentsInput;
};
