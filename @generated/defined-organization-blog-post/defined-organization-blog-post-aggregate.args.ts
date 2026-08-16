import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostOrderByWithRelationInput } from './defined-organization-blog-post-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationBlogPostWhereUniqueInput } from './defined-organization-blog-post-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCountAggregateInput } from './defined-organization-blog-post-count-aggregate.input';
import { DefinedOrganizationBlogPostAvgAggregateInput } from './defined-organization-blog-post-avg-aggregate.input';
import { DefinedOrganizationBlogPostSumAggregateInput } from './defined-organization-blog-post-sum-aggregate.input';
import { DefinedOrganizationBlogPostMinAggregateInput } from './defined-organization-blog-post-min-aggregate.input';
import { DefinedOrganizationBlogPostMaxAggregateInput } from './defined-organization-blog-post-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationBlogPostAggregateArgs {

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereInput)
    where?: DefinedOrganizationBlogPostWhereInput;

    @Field(() => [DefinedOrganizationBlogPostOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationBlogPostOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationBlogPostWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationBlogPostWhereUniqueInput, 'id' | 'organizationId_slug'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationBlogPostCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationBlogPostCountAggregateInput;

    @Field(() => DefinedOrganizationBlogPostAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationBlogPostAvgAggregateInput;

    @Field(() => DefinedOrganizationBlogPostSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationBlogPostSumAggregateInput;

    @Field(() => DefinedOrganizationBlogPostMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationBlogPostMinAggregateInput;

    @Field(() => DefinedOrganizationBlogPostMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationBlogPostMaxAggregateInput;
}
