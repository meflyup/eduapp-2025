import * as React from "react";
import {
  List,
  Datagrid,
  ListProps,
  ReferenceField,
  TextField,
  DateField,
} from "react-admin";
import Pagination from "../Components/Pagination";
import { ANNOTATION_TITLE_FIELD } from "../annotation/AnnotationTitle";
import { READINGTASK_TITLE_FIELD } from "../readingTask/ReadingTaskTitle";
import { STUDENT_TITLE_FIELD } from "../student/StudentTitle";

export const ReadingTaskProgressList = (
  props: ListProps
): React.ReactElement => {
  return (
    <List
      {...props}
      title={"ReadingTaskProgresses"}
      perPage={50}
      pagination={<Pagination />}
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
        <ReferenceField label="Student" source="student.id" reference="Student">
          <TextField source={STUDENT_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
