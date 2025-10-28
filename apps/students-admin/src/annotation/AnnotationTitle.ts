import { Annotation as TAnnotation } from "../api/annotation/Annotation";

export const ANNOTATION_TITLE_FIELD = "section";

export const AnnotationTitle = (record: TAnnotation): string => {
  return record.section?.toString() || String(record.id);
};
