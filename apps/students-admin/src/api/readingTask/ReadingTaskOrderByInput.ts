import { SortOrder } from "../../util/SortOrder";

export type ReadingTaskOrderByInput = {
  bookId?: SortOrder;
  bookContentId?: SortOrder;
  createdAt?: SortOrder;
  description?: SortOrder;
  dueDate?: SortOrder;
  id?: SortOrder;
  studentId?: SortOrder;
  title?: SortOrder;
  updatedAt?: SortOrder;
};
