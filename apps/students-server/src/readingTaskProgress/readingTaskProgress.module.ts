import { Module } from "@nestjs/common";
import { ReadingTaskProgressModuleBase } from "./base/readingTaskProgress.module.base";
import { ReadingTaskProgressService } from "./readingTaskProgress.service";
import { ReadingTaskProgressController } from "./readingTaskProgress.controller";
import { ReadingTaskProgressResolver } from "./readingTaskProgress.resolver";

@Module({
  imports: [ReadingTaskProgressModuleBase],
  controllers: [ReadingTaskProgressController],
  providers: [ReadingTaskProgressService, ReadingTaskProgressResolver],
  exports: [ReadingTaskProgressService],
})
export class ReadingTaskProgressModule {}
