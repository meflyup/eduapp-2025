import * as graphql from "@nestjs/graphql";
import { ReadingTaskResolverBase } from "./base/readingTask.resolver.base";
import { ReadingTask } from "./base/ReadingTask";
import { ReadingTaskService } from "./readingTask.service";

@graphql.Resolver(() => ReadingTask)
export class ReadingTaskResolver extends ReadingTaskResolverBase {
  constructor(protected readonly service: ReadingTaskService) {
    super(service);
  }
}
