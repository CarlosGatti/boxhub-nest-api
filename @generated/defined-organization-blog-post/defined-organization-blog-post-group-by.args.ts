import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostWhereInput } from './defined-organization-blog-post-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationBlogPostOrderByWithAggregationInput } from './defined-organization-blog-post-order-by-with-aggregation.input';
import { DefinedOrganizationBlogPostScalarFieldEnum } from './defined-organization-blog-post-scalar-field.enum';
import { DefinedOrganizationBlogPostScalarWhereWithAggregatesInput } from './defined-organization-blog-post-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCountAggregateInput } from './defined-organization-blog-post-count-aggregate.input';
import { DefinedOrganizationBlogPostAvgAggregateInput } from './defined-organization-blog-post-avg-aggregate.input';
import { DefinedOrganizationBlogPostSumAggregateInput } from './defined-organization-blog-post-sum-aggregate.input';
import { DefinedOrganizationBlogPostMinAggregateInput } from './defined-organization-blog-post-min-aggregate.input';
import { DefinedOrganizationBlogPostMaxAggregateInput } from './defined-organization-blog-post-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationBlogPostGroupByArgs {

    @Field(() => DefinedOrganizationBlogPostWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationBlogPostWhereInput)
    where?: DefinedOrganizationBlogPostWhereInput;

    @Field(() => [DefinedOrganizationBlogPostOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationBlogPostOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationBlogPostScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationBlogPostScalarFieldEnum>;

    @Field(() => DefinedOrganizationBlogPostScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationBlogPostScalarWhereWithAggregatesInput;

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
