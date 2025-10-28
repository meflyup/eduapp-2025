import { ReadingTask as TReadingTask } from "../api/readingTask/ReadingTask";

export const READINGTASK_TITLE_FIELD = "title";

export const ReadingTaskTitle = (record: TReadingTask): string => {
  return record.title?.toString() || String(record.id);
};
