import { ReadingTaskProgress as TReadingTaskProgress } from "../api/readingTaskProgress/ReadingTaskProgress";

export const READINGTASKPROGRESS_TITLE_FIELD = "status";

export const ReadingTaskProgressTitle = (
  record: TReadingTaskProgress
): string => {
  return record.status?.toString() || String(record.id);
};
