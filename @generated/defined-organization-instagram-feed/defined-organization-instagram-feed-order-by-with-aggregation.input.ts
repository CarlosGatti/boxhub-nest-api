import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationInstagramFeedCountOrderByAggregateInput } from './defined-organization-instagram-feed-count-order-by-aggregate.input';
import { DefinedOrganizationInstagramFeedAvgOrderByAggregateInput } from './defined-organization-instagram-feed-avg-order-by-aggregate.input';
import { DefinedOrganizationInstagramFeedMaxOrderByAggregateInput } from './defined-organization-instagram-feed-max-order-by-aggregate.input';
import { DefinedOrganizationInstagramFeedMinOrderByAggregateInput } from './defined-organization-instagram-feed-min-order-by-aggregate.input';
import { DefinedOrganizationInstagramFeedSumOrderByAggregateInput } from './defined-organization-instagram-feed-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationInstagramFeedOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageEnabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageLimit?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    username?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    profileUrl?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationInstagramFeedCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationInstagramFeedCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationInstagramFeedAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationInstagramFeedMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationInstagramFeedMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationInstagramFeedSumOrderByAggregateInput;
}
