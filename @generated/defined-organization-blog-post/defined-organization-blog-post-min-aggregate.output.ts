import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '../prisma/defined-organization-blog-post-status.enum';

@ObjectType()
export class DefinedOrganizationBlogPostMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => String, {nullable:true})
    slug?: string;

    @Field(() => String, {nullable:true})
    title?: string;

    @Field(() => String, {nullable:true})
    excerpt?: string;

    @Field(() => String, {nullable:true})
    body?: string;

    @Field(() => String, {nullable:true})
    coverImageUrl?: string;

    @Field(() => String, {nullable:true})
    authorName?: string;

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:true})
    status?: keyof typeof DefinedOrganizationBlogPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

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
