import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '../prisma/defined-organization-blog-post-status.enum';
import { DefinedOrganizationBlogPostCountAggregate } from './defined-organization-blog-post-count-aggregate.output';
import { DefinedOrganizationBlogPostAvgAggregate } from './defined-organization-blog-post-avg-aggregate.output';
import { DefinedOrganizationBlogPostSumAggregate } from './defined-organization-blog-post-sum-aggregate.output';
import { DefinedOrganizationBlogPostMinAggregate } from './defined-organization-blog-post-min-aggregate.output';
import { DefinedOrganizationBlogPostMaxAggregate } from './defined-organization-blog-post-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationBlogPostGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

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

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:false})
    status!: keyof typeof DefinedOrganizationBlogPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt?: Date | string;

    @Field(() => [String], {nullable:true})
    tags?: Array<string>;

    @Field(() => String, {nullable:true})
    seoTitle?: string;

    @Field(() => String, {nullable:true})
    seoDescription?: string;

    @Field(() => Int, {nullable:true})
    readingTimeMinutes?: number;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => DefinedOrganizationBlogPostCountAggregate, {nullable:true})
    _count?: DefinedOrganizationBlogPostCountAggregate;

    @Field(() => DefinedOrganizationBlogPostAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationBlogPostAvgAggregate;

    @Field(() => DefinedOrganizationBlogPostSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationBlogPostSumAggregate;

    @Field(() => DefinedOrganizationBlogPostMinAggregate, {nullable:true})
    _min?: DefinedOrganizationBlogPostMinAggregate;

    @Field(() => DefinedOrganizationBlogPostMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationBlogPostMaxAggregate;
}
