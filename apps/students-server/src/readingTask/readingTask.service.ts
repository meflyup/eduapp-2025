import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ReadingTaskServiceBase } from "./base/readingTask.service.base";

@Injectable()
export class ReadingTaskService extends ReadingTaskServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
