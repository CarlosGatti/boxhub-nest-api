import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationCountOrderByAggregateInput } from './defined-organization-count-order-by-aggregate.input';
import { DefinedOrganizationAvgOrderByAggregateInput } from './defined-organization-avg-order-by-aggregate.input';
import { DefinedOrganizationMaxOrderByAggregateInput } from './defined-organization-max-order-by-aggregate.input';
import { DefinedOrganizationMinOrderByAggregateInput } from './defined-organization-min-order-by-aggregate.input';
import { DefinedOrganizationSumOrderByAggregateInput } from './defined-organization-sum-order-by-aggregate.input';

@InputType()
export class DefinedOrganizationOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    legalName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    website?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    timezone?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedOrganizationCountOrderByAggregateInput;

    @Field(() => DefinedOrganizationAvgOrderByAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationAvgOrderByAggregateInput;

    @Field(() => DefinedOrganizationMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedOrganizationMaxOrderByAggregateInput;

    @Field(() => DefinedOrganizationMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedOrganizationMinOrderByAggregateInput;

    @Field(() => DefinedOrganizationSumOrderByAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationSumOrderByAggregateInput;
}
