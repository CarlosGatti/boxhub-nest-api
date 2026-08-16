import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCountAggregate } from './defined-organization-blog-post-count-aggregate.output';
import { DefinedOrganizationBlogPostAvgAggregate } from './defined-organization-blog-post-avg-aggregate.output';
import { DefinedOrganizationBlogPostSumAggregate } from './defined-organization-blog-post-sum-aggregate.output';
import { DefinedOrganizationBlogPostMinAggregate } from './defined-organization-blog-post-min-aggregate.output';
import { DefinedOrganizationBlogPostMaxAggregate } from './defined-organization-blog-post-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationBlogPost {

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
