import { Field, Int, ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '@generated/prisma/defined-organization-blog-post-status.enum';

@ObjectType()
export class DefinedOrganizationBlogPostType {
  @Field(() => String)
  id: string;

  @Field(() => Int)
  organizationId: number;

  @Field(() => String)
  slug: string;

  @Field(() => String)
  title: string;

  @Field(() => String, { nullable: true })
  excerpt?: string | null;

  @Field(() => String)
  body: string;

  @Field(() => String, { nullable: true })
  coverImageUrl?: string | null;

  @Field(() => String, { nullable: true })
  authorName?: string | null;

  @Field(() => DefinedOrganizationBlogPostStatus)
  status: keyof typeof DefinedOrganizationBlogPostStatus;

  @Field(() => Date, { nullable: true })
  publishedAt?: Date | null;

  @Field(() => [String])
  tags: string[];

  @Field(() => String, { nullable: true })
  seoTitle?: string | null;

  @Field(() => String, { nullable: true })
  seoDescription?: string | null;

  @Field(() => Int, { nullable: true })
  readingTimeMinutes?: number | null;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}

@ObjectType()
export class DefinedPublicBlogPostListItemType {
  @Field(() => String)
  slug: string;

  @Field(() => String)
  title: string;

  @Field(() => String, { nullable: true })
  excerpt?: string | null;

  @Field(() => String, { nullable: true })
  coverImageUrl?: string | null;

  @Field(() => String, { nullable: true })
  authorName?: string | null;

  @Field(() => Date, { nullable: true })
  publishedAt?: Date | null;

  @Field(() => [String])
  tags: string[];

  @Field(() => Int, { nullable: true })
  readingTimeMinutes?: number | null;
}

@ObjectType()
export class DefinedPublicBlogPostType extends DefinedPublicBlogPostListItemType {
  @Field(() => String)
  body: string;

  @Field(() => String, { nullable: true })
  seoTitle?: string | null;

  @Field(() => String, { nullable: true })
  seoDescription?: string | null;
}

@ObjectType()
export class DefinedPublicBlogFeedType {
  @Field(() => Boolean)
  enabled: boolean;

  @Field(() => String, { nullable: true })
  organizationName?: string | null;

  @Field(() => [DefinedPublicBlogPostListItemType])
  items: DefinedPublicBlogPostListItemType[];

  @Field(() => Int)
  total: number;
}

import { DefinedOrganizationBlogPost } from '@prisma/client';

export type BlogPostEntity = DefinedOrganizationBlogPost;

export function parseTagsJson(value: string[] | null | undefined): string[] {
  return value ?? [];
}
