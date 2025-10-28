import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { ReadingTaskProgressService } from "./readingTaskProgress.service";
import { ReadingTaskProgressControllerBase } from "./base/readingTaskProgress.controller.base";

@swagger.ApiTags("readingTaskProgresses")
@common.Controller("readingTaskProgresses")
export class ReadingTaskProgressController extends ReadingTaskProgressControllerBase {
  constructor(protected readonly service: ReadingTaskProgressService) {
    super(service);
  }
}
