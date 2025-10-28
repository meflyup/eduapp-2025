import { BookContentWhereInput } from "./BookContentWhereInput";
import { BookContentOrderByInput } from "./BookContentOrderByInput";

export type BookContentFindManyArgs = {
  where?: BookContentWhereInput;
  orderBy?: Array<BookContentOrderByInput>;
  skip?: number;
  take?: number;
};
