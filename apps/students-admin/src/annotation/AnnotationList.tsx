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
import { BOOK_TITLE_FIELD } from "../book/BookTitle";
import { BOOKCONTENT_TITLE_FIELD } from "../bookContent/BookContentTitle";
import { STUDENT_TITLE_FIELD } from "../student/StudentTitle";

export const AnnotationList = (props: ListProps): React.ReactElement => {
  return (
    <List
      {...props}
      title={"Annotations"}
      perPage={50}
      pagination={<Pagination />}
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
        <ReferenceField label="Student" source="student.id" reference="Student">
          <TextField source={STUDENT_TITLE_FIELD} />
        </ReferenceField>
        <DateField source="updatedAt" label="Updated At" />{" "}
      </Datagrid>
    </List>
  );
};
