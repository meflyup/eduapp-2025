import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { BookContentServiceBase } from "./base/bookContent.service.base";

@Injectable()
export class BookContentService extends BookContentServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
