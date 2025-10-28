import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  ReferenceInput,
  SelectInput,
  TextInput,
  DateTimeInput,
  ReferenceArrayInput,
  SelectArrayInput,
} from "react-admin";

import { BookTitle } from "../book/BookTitle";
import { BookContentTitle } from "../bookContent/BookContentTitle";
import { ReadingTaskProgressTitle } from "../readingTaskProgress/ReadingTaskProgressTitle";
import { StudentTitle } from "../student/StudentTitle";

export const ReadingTaskEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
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
        <TextInput label="description" multiline source="description" />
        <DateTimeInput label="dueDate" source="dueDate" />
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
        <ReferenceInput source="student.id" reference="Student" label="Student">
          <SelectInput optionText={StudentTitle} />
        </ReferenceInput>
        <TextInput label="title" source="title" />
      </SimpleForm>
    </Edit>
  );
};
