import { SortOrder } from "../../util/SortOrder";

export type AnnotationOrderByInput = {
  bookId?: SortOrder;
  bookContentId?: SortOrder;
  comment?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  section?: SortOrder;
  studentId?: SortOrder;
  updatedAt?: SortOrder;
};
