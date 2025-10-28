import React, { useEffect, useState } from "react";
import { Admin, DataProvider, Resource } from "react-admin";
import dataProvider from "./data-provider/graphqlDataProvider";
import { theme } from "./theme/theme";
import Login from "./Login";
import "./App.scss";
import Dashboard from "./pages/Dashboard";
import { StudentList } from "./student/StudentList";
import { StudentCreate } from "./student/StudentCreate";
import { StudentEdit } from "./student/StudentEdit";
import { StudentShow } from "./student/StudentShow";
import { ClassModelList } from "./classModel/ClassModelList";
import { ClassModelCreate } from "./classModel/ClassModelCreate";
import { ClassModelEdit } from "./classModel/ClassModelEdit";
import { ClassModelShow } from "./classModel/ClassModelShow";
import { TeacherList } from "./teacher/TeacherList";
import { TeacherCreate } from "./teacher/TeacherCreate";
import { TeacherEdit } from "./teacher/TeacherEdit";
import { TeacherShow } from "./teacher/TeacherShow";
import { ParentList } from "./parent/ParentList";
import { ParentCreate } from "./parent/ParentCreate";
import { ParentEdit } from "./parent/ParentEdit";
import { ParentShow } from "./parent/ParentShow";
import { CourseList } from "./course/CourseList";
import { CourseCreate } from "./course/CourseCreate";
import { CourseEdit } from "./course/CourseEdit";
import { CourseShow } from "./course/CourseShow";
import { ReadingTaskList } from "./readingTask/ReadingTaskList";
import { ReadingTaskCreate } from "./readingTask/ReadingTaskCreate";
import { ReadingTaskEdit } from "./readingTask/ReadingTaskEdit";
import { ReadingTaskShow } from "./readingTask/ReadingTaskShow";
import { BookList } from "./book/BookList";
import { BookCreate } from "./book/BookCreate";
import { BookEdit } from "./book/BookEdit";
import { BookShow } from "./book/BookShow";
import { AnnotationList } from "./annotation/AnnotationList";
import { AnnotationCreate } from "./annotation/AnnotationCreate";
import { AnnotationEdit } from "./annotation/AnnotationEdit";
import { AnnotationShow } from "./annotation/AnnotationShow";
import { BookContentList } from "./bookContent/BookContentList";
import { BookContentCreate } from "./bookContent/BookContentCreate";
import { BookContentEdit } from "./bookContent/BookContentEdit";
import { BookContentShow } from "./bookContent/BookContentShow";
import { ReadingTaskProgressList } from "./readingTaskProgress/ReadingTaskProgressList";
import { ReadingTaskProgressCreate } from "./readingTaskProgress/ReadingTaskProgressCreate";
import { ReadingTaskProgressEdit } from "./readingTaskProgress/ReadingTaskProgressEdit";
import { ReadingTaskProgressShow } from "./readingTaskProgress/ReadingTaskProgressShow";
import { jwtAuthProvider } from "./auth-provider/ra-auth-jwt";

const App = (): React.ReactElement => {
  return (
    <div className="App">
      <Admin
        title={"students"}
        dataProvider={dataProvider}
        authProvider={jwtAuthProvider}
        theme={theme}
        dashboard={Dashboard}
        loginPage={Login}
      >
        <Resource
          name="Student"
          list={StudentList}
          edit={StudentEdit}
          create={StudentCreate}
          show={StudentShow}
        />
        <Resource
          name="ClassModel"
          list={ClassModelList}
          edit={ClassModelEdit}
          create={ClassModelCreate}
          show={ClassModelShow}
        />
        <Resource
          name="Teacher"
          list={TeacherList}
          edit={TeacherEdit}
          create={TeacherCreate}
          show={TeacherShow}
        />
        <Resource
          name="Parent"
          list={ParentList}
          edit={ParentEdit}
          create={ParentCreate}
          show={ParentShow}
        />
        <Resource
          name="Course"
          list={CourseList}
          edit={CourseEdit}
          create={CourseCreate}
          show={CourseShow}
        />
        <Resource
          name="ReadingTask"
          list={ReadingTaskList}
          edit={ReadingTaskEdit}
          create={ReadingTaskCreate}
          show={ReadingTaskShow}
        />
        <Resource
          name="Book"
          list={BookList}
          edit={BookEdit}
          create={BookCreate}
          show={BookShow}
        />
        <Resource
          name="Annotation"
          list={AnnotationList}
          edit={AnnotationEdit}
          create={AnnotationCreate}
          show={AnnotationShow}
        />
        <Resource
          name="BookContent"
          list={BookContentList}
          edit={BookContentEdit}
          create={BookContentCreate}
          show={BookContentShow}
        />
        <Resource
          name="ReadingTaskProgress"
          list={ReadingTaskProgressList}
          edit={ReadingTaskProgressEdit}
          create={ReadingTaskProgressCreate}
          show={ReadingTaskProgressShow}
        />
      </Admin>
    </div>
  );
};

export default App;
