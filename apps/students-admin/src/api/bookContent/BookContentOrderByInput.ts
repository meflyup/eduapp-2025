import { SortOrder } from "../../util/SortOrder";

export type BookContentOrderByInput = {
  bookId?: SortOrder;
  createdAt?: SortOrder;
  fileUrl?: SortOrder;
  format?: SortOrder;
  id?: SortOrder;
  updatedAt?: SortOrder;
};
