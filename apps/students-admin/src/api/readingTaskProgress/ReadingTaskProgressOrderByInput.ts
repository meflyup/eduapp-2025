import { SortOrder } from "../../util/SortOrder";

export type ReadingTaskProgressOrderByInput = {
  annotationId?: SortOrder;
  completionDate?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  progressNotes?: SortOrder;
  readingTaskId?: SortOrder;
  status?: SortOrder;
  studentId?: SortOrder;
  updatedAt?: SortOrder;
};
