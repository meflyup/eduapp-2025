import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  DateTimeInput,
  TextInput,
} from "react-admin";

import { AnnotationTitle } from "../annotation/AnnotationTitle";
import { ReadingTaskTitle } from "../readingTask/ReadingTaskTitle";
import { StudentTitle } from "../student/StudentTitle";

export const ReadingTaskProgressCreate = (
  props: CreateProps
): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput
          source="annotation.id"
          reference="Annotation"
          label="Annotation"
        >
          <SelectInput optionText={AnnotationTitle} />
        </ReferenceInput>
        <DateTimeInput label="completionDate" source="completionDate" />
        <TextInput label="progressNotes" multiline source="progressNotes" />
        <ReferenceInput
          source="readingTask.id"
          reference="ReadingTask"
          label="ReadingTask"
        >
          <SelectInput optionText={ReadingTaskTitle} />
        </ReferenceInput>
        <TextInput label="status" source="status" />
        <ReferenceInput source="student.id" reference="Student" label="Student">
          <SelectInput optionText={StudentTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
