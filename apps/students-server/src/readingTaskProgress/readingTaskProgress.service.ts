import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { ReadingTaskProgressServiceBase } from "./base/readingTaskProgress.service.base";

@Injectable()
export class ReadingTaskProgressService extends ReadingTaskProgressServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
