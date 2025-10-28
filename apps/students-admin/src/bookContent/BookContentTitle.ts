import { BookContent as TBookContent } from "../api/bookContent/BookContent";

export const BOOKCONTENT_TITLE_FIELD = "fileUrl";

export const BookContentTitle = (record: TBookContent): string => {
  return record.fileUrl?.toString() || String(record.id);
};
