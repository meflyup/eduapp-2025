import { Module } from "@nestjs/common";
import { BookContentModuleBase } from "./base/bookContent.module.base";
import { BookContentService } from "./bookContent.service";
import { BookContentController } from "./bookContent.controller";
import { BookContentResolver } from "./bookContent.resolver";

@Module({
  imports: [BookContentModuleBase],
  controllers: [BookContentController],
  providers: [BookContentService, BookContentResolver],
  exports: [BookContentService],
})
export class BookContentModule {}
