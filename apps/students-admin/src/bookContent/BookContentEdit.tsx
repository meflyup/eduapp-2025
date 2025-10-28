import * as React from "react";

import {
  Edit,
  SimpleForm,
  EditProps,
  ReferenceArrayInput,
  SelectArrayInput,
  ReferenceInput,
  SelectInput,
  TextInput,
} from "react-admin";

import { AnnotationTitle } from "../annotation/AnnotationTitle";
import { BookTitle } from "../book/BookTitle";
import { ReadingTaskTitle } from "../readingTask/ReadingTaskTitle";

export const BookContentEdit = (props: EditProps): React.ReactElement => {
  return (
    <Edit {...props}>
      <SimpleForm>
        <ReferenceArrayInput source="annotations" reference="Annotation">
          <SelectArrayInput
            optionText={AnnotationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <ReferenceInput source="book.id" reference="Book" label="Book">
          <SelectInput optionText={BookTitle} />
        </ReferenceInput>
        <TextInput label="fileUrl" source="fileUrl" />
        <TextInput label="format" source="format" />
        <ReferenceArrayInput source="readingTasks" reference="ReadingTask">
          <SelectArrayInput
            optionText={ReadingTaskTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
      </SimpleForm>
    </Edit>
  );
};
