import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '../prisma/defined-organization-blog-post-status.enum';
import { DefinedOrganizationBlogPostCreatetagsInput } from './defined-organization-blog-post-createtags.input';

@InputType()
export class DefinedOrganizationBlogPostUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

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

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;
}
