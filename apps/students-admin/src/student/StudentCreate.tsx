import * as React from "react";

import {
  Create,
  SimpleForm,
  CreateProps,
  ReferenceArrayInput,
  SelectArrayInput,
  ReferenceInput,
  SelectInput,
  DateTimeInput,
  TextInput,
} from "react-admin";

import { AnnotationTitle } from "../annotation/AnnotationTitle";
import { ClassModelTitle } from "../classModel/ClassModelTitle";
import { ParentTitle } from "../parent/ParentTitle";
import { ReadingTaskProgressTitle } from "../readingTaskProgress/ReadingTaskProgressTitle";
import { ReadingTaskTitle } from "../readingTask/ReadingTaskTitle";

export const StudentCreate = (props: CreateProps): React.ReactElement => {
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
        <ReferenceInput
          source="classModel.id"
          reference="ClassModel"
          label="ClassModel"
        >
          <SelectInput optionText={ClassModelTitle} />
        </ReferenceInput>
        <DateTimeInput label="dateOfBirth" source="dateOfBirth" />
        <TextInput label="email" source="email" type="email" />
        <TextInput label="firstName" source="firstName" />
        <TextInput label="lastName" source="lastName" />
        <ReferenceInput source="parent.id" reference="Parent" label="Parent">
          <SelectInput optionText={ParentTitle} />
        </ReferenceInput>
        <TextInput label="phoneNumber" source="phoneNumber" />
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
        <ReferenceArrayInput source="readingTasks" reference="ReadingTask">
          <SelectArrayInput
            optionText={ReadingTaskTitle}
            parse={(value: any) => value && value.map((v: any) => ({ id: v }))}
            format={(value: any) => value && value.map((v: any) => v.id)}
          />
        </ReferenceArrayInput>
      </SimpleForm>
    </Create>
  );
};
