import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { ReadingTaskService } from "./readingTask.service";
import { ReadingTaskControllerBase } from "./base/readingTask.controller.base";

@swagger.ApiTags("readingTasks")
@common.Controller("readingTasks")
export class ReadingTaskController extends ReadingTaskControllerBase {
  constructor(protected readonly service: ReadingTaskService) {
    super(service);
  }
}
