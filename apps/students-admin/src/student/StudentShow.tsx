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

import { BOOK_TITLE_FIELD } from "../book/BookTitle";
import { BOOKCONTENT_TITLE_FIELD } from "../bookContent/BookContentTitle";
import { STUDENT_TITLE_FIELD } from "./StudentTitle";
import { ANNOTATION_TITLE_FIELD } from "../annotation/AnnotationTitle";
import { READINGTASK_TITLE_FIELD } from "../readingTask/ReadingTaskTitle";
import { CLASSMODEL_TITLE_FIELD } from "../classModel/ClassModelTitle";
import { PARENT_TITLE_FIELD } from "../parent/ParentTitle";

export const StudentShow = (props: ShowProps): React.ReactElement => {
  return (
    <Show {...props}>
      <SimpleShowLayout>
        <ReferenceField
          label="ClassModel"
          source="classmodel.id"
          reference="ClassModel"
        >
          <TextField source={CLASSMODEL_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="createdAt" label="Created At" />
        <TextField label="dateOfBirth" source="dateOfBirth" />
        <TextField label="email" source="email" />
        <TextField label="firstName" source="firstName" />
        <TextField label="ID" source="id" />
        <TextField label="lastName" source="lastName" />
        <ReferenceField label="Parent" source="parent.id" reference="Parent">
          <TextField source={PARENT_TITLE_FIELD} />
        </ReferenceField>
        <TextField label="phoneNumber" source="phoneNumber" />
        <DateField source="updatedAt" label="Updated At" />
        <ReferenceManyField
          reference="Annotation"
          target="studentId"
          label="Annotations"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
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
        <ReferenceManyField
          reference="ReadingTaskProgress"
          target="studentId"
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
        <ReferenceManyField
          reference="ReadingTask"
          target="studentId"
          label="ReadingTasks"
        >
          <Datagrid rowClick="show" bulkActionButtons={false}>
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
            <DateField source="createdAt" label="Created At" />
            <TextField label="description" source="description" />
            <TextField label="dueDate" source="dueDate" />
            <TextField label="ID" source="id" />
            <ReferenceField
              label="Student"
              source="student.id"
              reference="Student"
            >
              <TextField source={STUDENT_TITLE_FIELD} />
            </ReferenceField>
            <TextField label="title" source="title" />
            <DateField source="updatedAt" label="Updated At" />
          </Datagrid>
        </ReferenceManyField>
      </SimpleShowLayout>
    </Show>
  );
};
