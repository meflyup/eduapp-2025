import { ReadingTaskWhereInput } from "./ReadingTaskWhereInput";
import { ReadingTaskOrderByInput } from "./ReadingTaskOrderByInput";

export type ReadingTaskFindManyArgs = {
  where?: ReadingTaskWhereInput;
  orderBy?: Array<ReadingTaskOrderByInput>;
  skip?: number;
  take?: number;
};
