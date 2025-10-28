import * as graphql from "@nestjs/graphql";
import { BookContentResolverBase } from "./base/bookContent.resolver.base";
import { BookContent } from "./base/BookContent";
import { BookContentService } from "./bookContent.service";

@graphql.Resolver(() => BookContent)
export class BookContentResolver extends BookContentResolverBase {
  constructor(protected readonly service: BookContentService) {
    super(service);
  }
}
