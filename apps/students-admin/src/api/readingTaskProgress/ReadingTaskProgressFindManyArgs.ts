import { ReadingTaskProgressWhereInput } from "./ReadingTaskProgressWhereInput";
import { ReadingTaskProgressOrderByInput } from "./ReadingTaskProgressOrderByInput";

export type ReadingTaskProgressFindManyArgs = {
  where?: ReadingTaskProgressWhereInput;
  orderBy?: Array<ReadingTaskProgressOrderByInput>;
  skip?: number;
  take?: number;
};
