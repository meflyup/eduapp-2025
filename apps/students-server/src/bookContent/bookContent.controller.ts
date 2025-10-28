import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { BookContentService } from "./bookContent.service";
import { BookContentControllerBase } from "./base/bookContent.controller.base";

@swagger.ApiTags("bookContents")
@common.Controller("bookContents")
export class BookContentController extends BookContentControllerBase {
  constructor(protected readonly service: BookContentService) {
    super(service);
  }
}
