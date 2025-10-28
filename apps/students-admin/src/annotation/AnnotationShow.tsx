import * as React from "react";

import {
  Show,
  SimpleShowLayout,
  ShowProps,
  ReferenceField,
  TextField,
  DateField,
  ReferenceManyField,
  Datagrid,
} from "react-admin";

import { ANNOTATION_TITLE_FIELD } from "./AnnotationTitle";
import { READINGTASK_TITLE_FIELD } from "../readingTask/ReadingTaskTitle";
import { STUDENT_TITLE_FIELD } from "../student/StudentTitle";
import { BOOK_TITLE_FIELD } from "../book/BookTitle";
import { BOOKCONTENT_TITLE_FIELD } from "../bookContent/BookContentTitle";

export const AnnotationShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <ReferenceField label="Book" source="book.id" reference="Book">
          <TextField source={BOOK_TITLE_FIELD} />
        </ReferenceField>
        <ReferenceField
          label="BookContent"
          source="bookcontent.id"
          reference="BookContent"
        >
          <TextField source={BOOKCONTENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="comment" source="comment" />
        <DateField source="createdAt" label="Created At" />
        <TextField label="ID" source="id" />
        <TextField label="section" source="section" />
        <ReferenceField label="Student" source="student.id" reference="Student">
          <TextField source={STUDENT_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceManyField
          reference="ReadingTaskProgress"
          target="annotationId"
          label="ReadingTaskProgresses"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
            <ReferenceField
              label="Annotation"
              source="annotation.id"
              reference="Annotation"
            >
              <TextField source={ANNOTATION_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="completionDate" source="completionDate" />
            <DateField source="createdAt" label="Created At" />
            <TextField label="ID" source="id" />
            <TextField label="progressNotes" source="progressNotes" />
            <ReferenceField
              label="ReadingTask"
              source="readingtask.id"
              reference="ReadingTask"
            >
              <TextField source={READINGTASK_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="status" source="status" />
            <ReferenceField
              label="Student"
              source="student.id"
              reference="Student"
            >
              <TextField source={STUDENT_TITLE_FIELD} />
            </ReferenceField>
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
