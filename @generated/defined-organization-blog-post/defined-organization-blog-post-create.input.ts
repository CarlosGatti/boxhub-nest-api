import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '../prisma/defined-organization-blog-post-status.enum';
import { DefinedOrganizationBlogPostCreatetagsInput } from './defined-organization-blog-post-createtags.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCreateNestedOneWithoutBlogPostsInput } from '../defined-organization/defined-organization-create-nested-one-without-blog-posts.input';
import { UserCreateNestedOneWithoutDefinedOrganizationBlogPostsCreatedInput } from '../user/user-create-nested-one-without-defined-organization-blog-posts-created.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationBlogPostCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:true})
    excerpt?: string;

    @Field(() => String, {nullable:false})
    body!: string;

    @Field(() => String, {nullable:true})
    coverImageUrl?: string;

    @Field(() => String, {nullable:true})
    authorName?: string;

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:true})
    status?: keyof typeof DefinedOrganizationBlogPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => DefinedOrganizationBlogPostCreatetagsInput, {nullable:true})
    tags?: DefinedOrganizationBlogPostCreatetagsInput;

    @Field(() => String, {nullable:true})
    seoTitle?: string;

    @Field(() => String, {nullable:true})
    seoDescription?: string;

    @Field(() => Int, {nullable:true})
    readingTimeMinutes?: number;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutBlogPostsInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutBlogPostsInput;

    @Field(() => UserCreateNestedOneWithoutDefinedOrganizationBlogPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateNestedOneWithoutDefinedOrganizationBlogPostsCreatedInput)
    createdBy?: UserCreateNestedOneWithoutDefinedOrganizationBlogPostsCreatedInput;
}
