import { SortOrder } from "../../util/SortOrder";

export type StudentOrderByInput = {
  classModelId?: SortOrder;
  createdAt?: SortOrder;
  dateOfBirth?: SortOrder;
  email?: SortOrder;
  firstName?: SortOrder;
  id?: SortOrder;
  lastName?: SortOrder;
  parentId?: SortOrder;
  phoneNumber?: SortOrder;
  updatedAt?: SortOrder;
};
