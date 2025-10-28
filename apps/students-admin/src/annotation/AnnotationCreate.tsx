import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceInput,
  SelectInput,
  TextInput,
  ReferenceArrayInput,
  SelectArrayInput,
} from "react-admin";

import { BookTitle } from "../book/BookTitle";
import { BookContentTitle } from "../bookContent/BookContentTitle";
import { ReadingTaskProgressTitle } from "../readingTaskProgress/ReadingTaskProgressTitle";
import { StudentTitle } from "../student/StudentTitle";

export const AnnotationCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceInput source="book.id" reference="Book" label="Book">
          <SelectInput optionText={BookTitle} />
        </ReferenceInput>
        <ReferenceInput
          source="bookContent.id"
          reference="BookContent"
          label="BookContent"
        >
          <SelectInput optionText={BookContentTitle} />
        </ReferenceInput>
        <TextInput label="comment" multiline source="comment" />
        <ReferenceArrayInput
          source="readingTaskProgresses"
          reference="ReadingTaskProgress"
        >
          <SelectArrayInput
            optionText={ReadingTaskProgressTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="section" source="section" />
        <ReferenceInput source="student.id" reference="Student" label="Student">
          <SelectInput optionText={StudentTitle} />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  );
};
