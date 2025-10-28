import * as graphql from "@nestjs/graphql";
import { ReadingTaskProgressResolverBase } from "./base/readingTaskProgress.resolver.base";
import { ReadingTaskProgress } from "./base/ReadingTaskProgress";
import { ReadingTaskProgressService } from "./readingTaskProgress.service";

@graphql.Resolver(() => ReadingTaskProgress)
export class ReadingTaskProgressResolver extends ReadingTaskProgressResolverBase {
  constructor(protected readonly service: ReadingTaskProgressService) {
    super(service);
  }
}
