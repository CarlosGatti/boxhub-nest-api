import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationBlogPostCountOrderByAggregateInput } from './defined-organization-blog-post-count-order-by-aggregate.input';
import { DefinedOrganizationBlogPostAvgOrderByAggregateInput } from './defined-organization-blog-post-avg-order-by-aggregate.input';
import { DefinedOrganizationBlogPostMaxOrderByAggregateInput } from './defined-organization-blog-post-max-order-by-aggregate.input';
import { DefinedOrganizationBlogPostMinOrderByAggregateInput } from './defined-organization-blog-post-min-order-by-aggregate.input';
import { DefinedOrganizationBlogPostSumOrderByAggregateInput } from './defined-organization-blog-post-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationBlogPostOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    title?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    excerpt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    body?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    coverImageUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    authorName?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    publishedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    tags?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    seoTitle?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    seoDescription?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    readingTimeMinutes?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    createdByUserId?: SortOrderInput;

    @Field(() => DefinedOrganizationBlogPostCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationBlogPostCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationBlogPostAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationBlogPostAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationBlogPostMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationBlogPostMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationBlogPostMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationBlogPostMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationBlogPostSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationBlogPostSumOrderByAggregateInput;
}
