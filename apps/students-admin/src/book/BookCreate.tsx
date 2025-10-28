import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceArrayInput,
  SelectArrayInput,
  TextInput,
  NumberInput,
} from "react-admin";

import { AnnotationTitle } from "../annotation/AnnotationTitle";
import { BookContentTitle } from "../bookContent/BookContentTitle";
import { ReadingTaskTitle } from "../readingTask/ReadingTaskTitle";

export const BookCreate = (props: CreateProps): React.ReactElement => {
  return (
    <Create {...props}>
      <SimpleForm>
        <ReferenceArrayInput source="annotations" reference="Annotation">
          <SelectArrayInput
            optionText={AnnotationTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="author" source="author" />
        <ReferenceArrayInput source="bookContents" reference="BookContent">
          <SelectArrayInput
            optionText={BookContentTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="isbn" source="isbn" />
        <NumberInput step={1} label="publishedYear" source="publishedYear" />
        <ReferenceArrayInput source="readingTasks" reference="ReadingTask">
          <SelectArrayInput
            optionText={ReadingTaskTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
        <TextInput label="title" source="title" />
      </SimpleForm>
    </Create>
  );
};
