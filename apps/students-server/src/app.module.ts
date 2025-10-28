import { Module } from "@nestjs/common";
import { StudentModule } from "./student/student.module";
import { ClassModelModule } from "./classModel/classModel.module";
import { TeacherModule } from "./teacher/teacher.module";
import { ParentModule } from "./parent/parent.module";
import { CourseModule } from "./course/course.module";
import { ReadingTaskModule } from "./readingTask/readingTask.module";
import { BookModule } from "./book/book.module";
import { AnnotationModule } from "./annotation/annotation.module";
import { BookContentModule } from "./bookContent/bookContent.module";
import { ReadingTaskProgressModule } from "./readingTaskProgress/readingTaskProgress.module";
import { HealthModule } from "./health/health.module";
import { PrismaModule } from "./prisma/prisma.module";
import { SecretsManagerModule } from "./providers/secrets/secretsManager.module";
import { ServeStaticModule } from "@nestjs/serve-static";
import { ServeStaticOptionsService } from "./serveStaticOptions.service";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { GraphQLModule } from "@nestjs/graphql";
import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";

@Module({
  controllers: [],
  imports: [
    StudentModule,
    ClassModelModule,
    TeacherModule,
    ParentModule,
    CourseModule,
    ReadingTaskModule,
    BookModule,
    AnnotationModule,
    BookContentModule,
    ReadingTaskProgressModule,
    HealthModule,
    PrismaModule,
    SecretsManagerModule,
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRootAsync({
      useClass: ServeStaticOptionsService,
    }),
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: (configService: ConfigService) => {
        const playground = configService.get("GRAPHQL_PLAYGROUND");
        const introspection = configService.get("GRAPHQL_INTROSPECTION");
        return {
          autoSchemaFile: "schema.graphql",
          sortSchema: true,
          playground,
          introspection: playground || introspection,
        };
      },
      inject: [ConfigService],
      imports: [ConfigModule],
    }),
  ],
  providers: [],
})
export class AppModule {}
