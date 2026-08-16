import { Field, InputType, Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '@generated/prisma/defined-organization-blog-post-status.enum';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

@InputType()
export class CreateDefinedOrganizationBlogPostInput {
  @Field(() => String)
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  slug?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  excerpt?: string;

  @Field(() => String)
  @IsString()
  @MinLength(1)
  body: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsUrl({ require_protocol: true })
  coverImageUrl?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  authorName?: string;

  @Field(() => DefinedOrganizationBlogPostStatus, { nullable: true })
  @IsOptional()
  @IsEnum(DefinedOrganizationBlogPostStatus)
  status?: DefinedOrganizationBlogPostStatus;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(70)
  seoTitle?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  seoDescription?: string;
}

@InputType()
export class UpdateDefinedOrganizationBlogPostInput {
  @Field(() => String)
  @IsString()
  id: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(200)
  title?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  slug?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  excerpt?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  body?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsUrl({ require_protocol: true })
  coverImageUrl?: string | null;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  authorName?: string | null;

  @Field(() => DefinedOrganizationBlogPostStatus, { nullable: true })
  @IsOptional()
  @IsEnum(DefinedOrganizationBlogPostStatus)
  status?: DefinedOrganizationBlogPostStatus;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(70)
  seoTitle?: string | null;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  seoDescription?: string | null;
}

@InputType()
export class PublishDefinedOrganizationBlogPostInput {
  @Field(() => String)
  @IsString()
  id: string;

  @Field(() => Boolean, { nullable: true })
  @IsOptional()
  publish?: boolean;
}

@InputType()
export class DefinedOrganizationBlogPostsFilterInput {
  @Field(() => DefinedOrganizationBlogPostStatus, { nullable: true })
  @IsOptional()
  @IsEnum(DefinedOrganizationBlogPostStatus)
  status?: DefinedOrganizationBlogPostStatus;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  tag?: string;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  take?: number;

  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  skip?: number;
}
