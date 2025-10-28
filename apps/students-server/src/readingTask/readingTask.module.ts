import { Module } from "@nestjs/common";
import { ReadingTaskModuleBase } from "./base/readingTask.module.base";
import { ReadingTaskService } from "./readingTask.service";
import { ReadingTaskController } from "./readingTask.controller";
import { ReadingTaskResolver } from "./readingTask.resolver";

@Module({
  imports: [ReadingTaskModuleBase],
  controllers: [ReadingTaskController],
  providers: [ReadingTaskService, ReadingTaskResolver],
  exports: [ReadingTaskService],
})
export class ReadingTaskModule {}
